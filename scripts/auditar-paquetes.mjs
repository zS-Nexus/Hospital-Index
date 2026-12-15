import {readFileSync,writeFileSync} from 'node:fs';
const audit=JSON.parse(readFileSync('config/auditoria-integracion.json','utf8'));
const packages=[...new Set(audit.repositories.flatMap(r=>r.manifests.filter(m=>m.type==='nuget').flatMap(m=>m.packages.map(p=>p.name.toLowerCase()))))];
const compare=(a,b)=>{const x=a.split('.').map(Number),y=b.split('.').map(Number);for(let i=0;i<Math.max(x.length,y.length);i++){const d=(x[i]||0)-(y[i]||0);if(d)return d;}return 0;};
function inRange(v,range){if(!/^\d+(\.\d+){1,3}$/.test(v))return null;const m=/^([[(])([^,]*),([^\])]*)([\])])$/.exec(range);if(!m)return range===`[${v}]`;
 return (!m[2]||(m[1]==='['?compare(v,m[2])>=0:compare(v,m[2])>0))&&(!m[3]||(m[4]===']'?compare(v,m[3])<=0:compare(v,m[3])<0));}
async function get(url){const r=await fetch(url,{signal:AbortSignal.timeout(20000),redirect:'error'});if(!r.ok)throw Error(`HTTP ${r.status}`);return r.json();}
let vulnerabilityStatus='ok',vulnerabilities={};
try{const index=await get('https://api.nuget.org/v3/vulnerabilities/index.json');for(const page of index){if(!String(page['@id']).startsWith('https://api.nuget.org/'))throw Error('Origen inesperado');const data=await get(page['@id']);for(const [name,items] of Object.entries(data))vulnerabilities[name]=[...(vulnerabilities[name]||[]),...items];}}
catch{vulnerabilityStatus='no_consultado';}
const versions={};let cursor=0;
await Promise.all(Array.from({length:4},async()=>{while(cursor<packages.length){const name=packages[cursor++];try{const data=await get(`https://api.nuget.org/v3-flatcontainer/${name}/index.json`);versions[name]={status:'ok',stable:data.versions.filter(v=>/^\d+(\.\d+){1,3}$/.test(v)).sort(compare)};}catch{versions[name]={status:'error',stable:[]};}}}));
const results=audit.repositories.map(repo=>({module:repo.module,repository:repo.repository,sha:repo.sha,packages:repo.manifests.filter(m=>m.type==='nuget').flatMap(m=>m.packages.map(p=>{
 const name=p.name.toLowerCase(),current=p.version,available=versions[name],exact=/^\d+(\.\d+){1,3}$/.test(current),parts=current.split('.');
 const sameMinor=exact?available.stable.filter(v=>v.split('.')[0]===parts[0]&&v.split('.')[1]===parts[1]).at(-1):null;
 return {manifest:m.path,name:p.name,declared:current,registryStatus:available.status,latestStable:available.stable.at(-1)||null,latestInCurrentMinor:sameMinor,
  advisories:vulnerabilityStatus==='ok'&&exact?(vulnerabilities[name]||[]).filter(a=>inRange(current,a.versions)).map(a=>({url:a.url,severity:a.severity,versions:a.versions})):null,
  scope:exact?'Version declarada directa; no incluye transitivas resueltas':'Rango sin version resuelta; requiere restore y lockfile del propietario'};
}))}));
const result={schemaVersion:1,checkedAt:new Date().toISOString(),sources:['https://api.nuget.org/v3-flatcontainer/','https://api.nuget.org/v3/vulnerabilities/index.json'],vulnerabilityStatus,
 limitations:'Consulta de metadatos oficiales, sin restaurar ni ejecutar proyectos externos. No certifica transitivas ni ausencia de vulnerabilidades. Version nueva no implica compatibilidad; no se actualizan repos del profesor.',repositories:results};
writeFileSync('config/auditoria-paquetes.json',JSON.stringify(result,null,2)+'\n');
console.log(JSON.stringify({repositories:results.length,uniqueNugetPackages:packages.length,vulnerabilityStatus,registriesFailed:Object.values(versions).filter(v=>v.status!=='ok').length,knownDirectAdvisories:results.reduce((n,r)=>n+r.packages.reduce((s,p)=>s+(p.advisories?.length||0),0),0)}));
