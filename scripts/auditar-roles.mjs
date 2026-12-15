import {readFileSync,writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {execFileSync} from 'node:child_process';
const audit=JSON.parse(readFileSync('config/auditoria-integracion.json','utf8'));
const catalog=JSON.parse(readFileSync('config/roles-departamentales.json','utf8'));
for(const repo of audit.repositories){
 const dir=join(process.argv[2]||'../silerio-fuentes-lectura',repo.repository.split('/')[1]);
 const files=execFileSync('git',['-C',dir,'-c','core.quotepath=false','ls-tree','-r','--name-only',repo.sha],{encoding:'utf8',windowsHide:true}).trim().split('\n');
 const expected=(catalog.departments.find(d=>d.modulo===repo.module)?.roles||[]).map(r=>`${repo.module}_${r.codigo}`).sort();
 const observed=[];
 for(const path of files.filter(p=>/roles[^/]*\.cs$/i.test(p)&&!/test/i.test(p))){
  const content=execFileSync('git',['-C',dir,'show',`${repo.sha}:${path}`],{encoding:'utf8',windowsHide:true});
  for(const [index,line]of content.split(/\r?\n/).entries()){
   const re=new RegExp(`"(${repo.module}_[A-Z0-9_]+)"`,'g');
   for(const m of line.matchAll(re))observed.push({code:m[1],path,line:index+1,url:`https://github.com/${repo.repository}/blob/${repo.sha}/${path}#L${index+1}`});
  }
 }
 const codes=[...new Set(observed.map(x=>x.code))].sort();
 repo.roleComparison={method:'Literales en archivos Roles*.cs de la rama revisada; no es resolucion completa de politicas ni permisos efectivos.',expectedCanonical:expected,observedCodes:codes,
  additionalObserved:codes.filter(c=>!expected.includes(c)),canonicalNotObservedInThoseFiles:expected.filter(c=>!codes.includes(c)),evidence:observed};
 console.log(`${repo.module}: ${expected.length} canonicos, ${codes.length} literales observados, ${repo.roleComparison.additionalObserved.length} adicionales por revisar`);
}
writeFileSync('config/auditoria-integracion.json',JSON.stringify(audit,null,2)+'\n');
