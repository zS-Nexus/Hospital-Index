import {execFileSync} from 'node:child_process';
import {readFileSync,writeFileSync,existsSync} from 'node:fs';
import {resolve,basename} from 'node:path';
const root=process.cwd();
const sources=resolve(process.argv[2]||'../silerio-fuentes-lectura');
const project=JSON.parse(readFileSync(resolve(root,'config/project.json'),'utf8'));
const previous=existsSync('config/auditoria-integracion.json')?JSON.parse(readFileSync('config/auditoria-integracion.json','utf8')):{repositories:[]};
const git=(dir,...args)=>execFileSync('git',['-C',dir,'-c','core.quotepath=false',...args],{encoding:'utf8',maxBuffer:16*1024*1024,windowsHide:true}).trim();
const patterns={jwks:/\.well-known\/jwks/i,token:/\/connect\/token/i,sso:/\/connect\/authorize|authorization_code|code_challenge/i,
  login:/\/api\/auth\/login/i,bitacora:/\/api\/bitacora|bitacora\/eventos/i,servicio:/client_credentials/i,jwt:/AddJwtBearer|TokenValidationParameters|jwtVerify|JwtSecurityTokenHandler/i,
  rls:/ENABLE\s+ROW\s+LEVEL\s+SECURITY|CREATE\s+POLICY/i,todo:/\bTODO\b|\bFIXME\b|NotImplementedException/};
const textFile=/\.(cs|ts|tsx|js|mjs|json|md|ya?ml|sql|xml|csproj|py|txt|java|properties)$/i;
const rows=[];
for(const repo of project.repositories){
 const dir=resolve(sources,repo.repository.split('/')[1]);
 git(dir,'remote','set-url','--push','origin','DISABLED_READ_ONLY');
 const refs=git(dir,'for-each-ref','--format=%(refname:strip=3) %(objectname)','refs/remotes/origin').split('\n').filter(x=>!x.startsWith('HEAD ')).map(x=>{const [name,sha]=x.split(' ');return {name,sha};});
 if(refs.some(x=>!x.name))throw Error('Referencia remota sin nombre');
 const selected=refs.find(x=>x.name===repo.integrationBranch);if(!selected)throw Error('Rama no encontrada: '+repo.repository);
 const workingHead=git(dir,'rev-parse','HEAD');
 const clean=git(dir,'status','--porcelain')==='';
 const files=git(dir,'ls-tree','-r','--name-only',selected.sha).split('\n');
 const contents=new Map();
 if(workingHead!==selected.sha||!clean){
  const paths=files.filter(path=>textFile.test(path)&&!/(^|\/)(node_modules|bin|obj)\/|package-lock\.json|\.min\.|\.log$|(^|\/)\.env($|\.)|\.pem$|\.key$/i.test(path));
  const batch=execFileSync('git',['-C',dir,'cat-file','--batch'],{input:paths.map(path=>`${selected.sha}:${path}\n`).join(''),maxBuffer:64*1024*1024,windowsHide:true});
  let offset=0;
  for(const path of paths){
   const end=batch.indexOf(10,offset);if(end<0)throw Error('Respuesta git incompleta');
   const header=batch.subarray(offset,end).toString('utf8'),match=/^[0-9a-f]+ blob (\d+)$/.exec(header);
   if(!match)throw Error('Objeto no disponible: '+path);
   const size=Number(match[1]);offset=end+1;
   if(offset+size>=batch.length)throw Error('Objeto truncado: '+path);
   if(size<=1000000)contents.set(path,batch.subarray(offset,offset+size).toString('utf8'));
   offset+=size+1;
  }
 }
 const manifests=[],evidence=Object.fromEntries(Object.keys(patterns).map(x=>[x,[]]));
 for(const path of files){
  if(!textFile.test(path)||/(^|\/)(node_modules|bin|obj)\/|package-lock\.json|\.min\.|\.log$|(^|\/)\.env($|\.)|\.pem$|\.key$/i.test(path))continue;
  let content;try{content=workingHead===selected.sha&&clean?readFileSync(resolve(dir,path),'utf8'):contents.get(path);}catch{continue;}if(content===undefined||content.length>1000000)continue;
  if(path.endsWith('.csproj')){
   const packages=[...content.matchAll(/<PackageReference\s+Include="([^"]+)"[^>]*Version="([^"]+)"/g)].map(m=>({name:m[1],version:m[2]}));
   manifests.push({path,type:'nuget',frameworks:[...content.matchAll(/<TargetFrameworks?>([^<]+)</g)].map(m=>m[1]),packages});
  }else if(basename(path)==='package.json'){
   try{const p=JSON.parse(content);manifests.push({path,type:'npm',engines:p.engines||{},packages:Object.entries({...p.dependencies,...p.devDependencies}).map(([name,version])=>({name,version})),scriptNames:Object.keys(p.scripts||{})});}catch{}
  }
  for(const [index,line]of content.split(/\r?\n/).entries())for(const [kind,re]of Object.entries(patterns))if(evidence[kind].length<25&&re.test(line))evidence[kind].push({path,line:index+1,url:`https://github.com/${repo.repository}/blob/${selected.sha}/${path}#L${index+1}`});
 }
 rows.push({id:repo.id,module:repo.module,name:repo.name,repository:repo.repository,selectedBranch:selected.name,sha:selected.sha,
  branchSelection:'Rama configurada; aceptacion por confirmar. Los nombres de rama no acreditan entrega.',branches:refs,fileCount:files.length,
  manifests,dockerFiles:files.filter(x=>/Dockerfile|(^|\/)docker-compose[^/]*\.ya?ml$|(^|\/)compose[^/]*\.ya?ml$/i.test(x)),
  readmes:files.filter(x=>/README\.md$/i.test(x)),evidence,sourceWorktreeClean:git(dir,'status','--porcelain')==='',
  findings:previous.repositories.find(x=>x.id===repo.id)?.findings||[],
  roleComparison:previous.repositories.find(x=>x.id===repo.id&&x.sha===selected.sha)?.roleComparison||null});
 console.log(`${repo.module}: ${selected.sha.slice(0,7)}, ${files.length} archivos, ${manifests.length} manifiestos; lectura sin ejecutar codigo externo`);
}
const report={schemaVersion:1,observedAt:new Date().toISOString(),method:'Lectura estatica de clones fijados por SHA; sin ejecutar codigo de los equipos ni ataques.',limitations:'Coincidencias son referencias para revision, no pruebas de seguridad ni de compatibilidad. No se copian valores de configuracion, secretos, logs o datos clinicos.',repositories:rows};
writeFileSync(resolve(root,'config/auditoria-integracion.json'),JSON.stringify(report,null,2)+'\n');
