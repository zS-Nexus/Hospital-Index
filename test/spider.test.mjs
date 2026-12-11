import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,mkdir,writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {collectRepository,failedRepository,freshness,linkRequirements,readJSON,compareFiles,GitHubClient,validateConfig} from '../scripts/core.mjs';
import {scan} from '../scripts/scan.mjs';
import {observationClient} from '../scripts/import-observation.mjs';
const observed=await readJSON(new URL('../evidence/github-observation.json',import.meta.url));
const project=await readJSON(new URL('../config/project.json',import.meta.url));
const requirements=await readJSON(new URL('../config/requirements.json',import.meta.url));
const coordination=await readJSON(new URL('../config/coordination.json',import.meta.url));
test('captura real: separa tres ramas y no atribuye CI histórico al HEAD actual',async()=>{
  const repo=await collectRepository(project.repositories[0],observationClient(observed),undefined,observed.capturedAt);
  assert.equal(repo.branches.length,3);
  assert.equal(repo.branches.find(x=>x.name==='features/develop').ci.status,'sin_ejecucion_observada');
  assert.equal(repo.recentRuns[0].conclusion,'failure');
  assert.notEqual(repo.branches.find(x=>x.name==='main').sha,repo.branches.find(x=>x.name==='features/develop').sha);
});
test('un árbol truncado no se publica como cobertura completa',async()=>{
  const client=observationClient(observed),get=client.get;
  client.get=async path=>path.includes('/git/trees/')?{tree:[],truncated:true}:get(path);
  await assert.rejects(collectRepository(project.repositories[0],client),/truncado/);
});
test('un fallo conserva la evidencia y su fecha sin anunciar vigencia',()=>{
  const old={indexedAt:'2026-12-01T00:00:00Z',branches:[{sha:'abc'}]};
  const result=failedRepository(project.repositories[0],old,'2026-12-09T00:00:00Z');
  assert.equal(result.indexedAt,old.indexedAt);assert.equal(result.status,'error');assert.equal(result.branches[0].sha,'abc');assert.equal(freshness(result,20),'error');
});
test('CI o issues inaccesibles no se convierten en listas vacías verificadas',async()=>{
  const client=observationClient(observed),pages=client.pages;
  client.pages=async path=>{if(path.includes('/issues'))throw new Error('403');return pages(path);};
  const repo=await collectRepository(project.repositories[0],client);
  assert.equal(repo.status,'parcial');assert.equal(repo.issues,null);assert.equal(repo.components.issues,'error');
});
test('requisito vinculado a issue cerrado permanece sin aceptación verificada',()=>{
  const result=linkRequirements(requirements,[{id:'seguridad',issues:[{title:'CU1 login',state:'closed'}],pulls:[]}]);
  assert.equal(result[0].signals.length,1);assert.equal(result[0].status,'documentado_sin_verificar');assert.equal(result[9].signals.length,0);
});
test('CU6 ambiguo no se adjudica automáticamente a dos requisitos distintos',()=>{
  const result=linkRequirements(requirements,[{id:'seguridad',issues:[{title:'CU6 listo',state:'closed'}],pulls:[]}]);
  const duplicate=result.filter(x=>x.sourceNumber===6);assert.equal(duplicate.length,2);assert.equal(duplicate.every(x=>x.signals.length===0),true);
});
test('las altas, bajas y modificaciones se distinguen por SHA de archivo',()=>{
  assert.deepEqual(compareFiles([{path:'a',sha:'1'},{path:'b',sha:'1'}],[{path:'a',sha:'2'},{path:'c',sha:'1'}]),{added:['c'],modified:['a'],deleted:['b']});
});
test('la antigüedad se calcula sobre cada fuente y no sobre generatedAt',()=>{
  assert.equal(freshness({status:'ok',indexedAt:'2026-12-01T00:00:00Z'},20,Date.parse('2026-12-09T00:00:00Z')),'desactualizado');
});
test('la API pagina resultados más allá de los primeros 100',async()=>{
  const client=new GitHubClient({fetchImpl:async url=>({ok:true,json:async()=>url.includes('page=2')?[{number:101}]:Array.from({length:100},(_,number)=>({number}))})});
  assert.equal((await client.pages('/repos/a/b/issues?state=all')).length,101);
});
test('las credenciales nunca se envían a una URL fuera de GitHub',async()=>{
  let called=false;const client=new GitHubClient({token:'test-only',fetchImpl:()=>{called=true;}});
  await assert.rejects(client.get('https://evil.invalid/repos/a/b'));assert.equal(called,false);
});
test('configuración rechaza repos y requisitos duplicados',()=>{
  const p=structuredClone(project);p.repositories.push(p.repositories[0]);assert.throws(()=>validateConfig(p,requirements,coordination));
});
test('el escaneo escribe un estado explícito incluso con pérdida total de acceso',async()=>{
  const root=await mkdtemp(join(tmpdir(),'spider-test-'));await mkdir(join(root,'config'));
  for(const [file,value]of [['project.json',project],['requirements.json',requirements],['coordination.json',coordination],['audit.json',[]]])await writeFile(join(root,'config',file),JSON.stringify(value));
  const result=await scan(root,{get:async()=>{throw new Error('network');}});
  assert.equal(result.repositories[0].status,'error');assert.equal(result.repositories[0].indexedAt,null);
  const saved=await readJSON(join(root,'docs/data/index.json'));assert.equal(saved.repositories[0].status,'error');
});
