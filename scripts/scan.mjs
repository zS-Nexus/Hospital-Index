import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {writeFile} from 'node:fs/promises';
import {GitHubClient,readJSON,atomicJSON,validateConfig,collectRepository,failedRepository,linkRequirements,buildMarkdown,nowISO} from './core.mjs';
import {collectDocumentRepository} from './documentos.mjs';

export async function scan(root, client=new GitHubClient()) {
  const project=await readJSON(resolve(root,'config/project.json'));
  const requirements=await readJSON(resolve(root,'config/requirements.json'));
  const coordination=await readJSON(resolve(root,'config/coordination.json'));
  validateConfig(project,requirements,coordination);
  const previous=await readJSON(resolve(root,'docs/data/index.json'),{repositories:[]});
  const time=nowISO();
  const repositories=[];
  for (const config of project.repositories) {
    const old=previous.repositories.find(x=>x.id===config.id);
    try {repositories.push(await collectRepository(config,client,old,time));}
    catch {repositories.push(failedRepository(config,old,time));}
  }
  const audit=await readJSON(resolve(root,'config/audit.json'),[]);
  const documentRepositories=[];
  for(const config of project.documentRepositories||[])documentRepositories.push(await collectDocumentRepository(config,client,previous.documentRepositories?.find(x=>x.id===config.id),time));
  const snapshot={schemaVersion:1,generatedAt:time,collectionMethod:'github-rest',project,repositories,requirements:linkRequirements(requirements,repositories),coordination,audit,clinicalRoles:await readJSON(resolve(root,'config/roles-departamentales.json'),null),securityRisks:await readJSON(resolve(root,'config/catalogo-riesgos-seguridad.json'),null),integrationAudit:await readJSON(resolve(root,'config/auditoria-integracion.json'),null),packageAudit:await readJSON(resolve(root,'config/auditoria-paquetes.json'),null),deliverable:await readJSON(resolve(root,'config/entregable-actual.json'),null)};
  snapshot.documentRepositories=documentRepositories;
  await atomicJSON(resolve(root,'docs/data/index.json'),snapshot);
  await writeFile(resolve(root,'docs/STATUS.md'),buildMarkdown(snapshot));
  return snapshot;
}
if (process.argv[1] && resolve(process.argv[1])===fileURLToPath(import.meta.url)) {
  const result=await scan(resolve(fileURLToPath(new URL('..',import.meta.url))));
  console.log(JSON.stringify({repos:result.repositories.map(x=>({repository:x.repository,status:x.status,indexedAt:x.indexedAt}))}));
  if(result.repositories.some(x=>x.status!=='ok')) process.exitCode=2;
}
