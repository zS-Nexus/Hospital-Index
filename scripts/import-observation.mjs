// Importa una captura real obtenida por el conector; no simula una consulta en vivo.
import {readJSON,collectRepository,linkRequirements,atomicJSON,buildMarkdown} from './core.mjs';
import {writeFile} from 'node:fs/promises';
export function observationClient(observation) {
  return {
    async get(path) {
      if (path.endsWith('/TAIH_Seguridad')) return observation.meta;
      if (path.includes('/git/trees/')) {const sha=path.split('/git/trees/')[1].split('?')[0];if(!observation.trees[sha])throw new Error('SHA no capturado');return observation.trees[sha];}
      if(path.includes('/actions/runs'))return observation.runs;
      throw new Error('Ruta no capturada');
    },
    async pages(path) {
      if(path.includes('/branches'))return observation.branches;
      if(path.includes('/issues'))return observation.issues;
      if(path.includes('/pulls'))return observation.pulls;
      throw new Error('Ruta no capturada');
    }
  };
}
if(process.argv.includes('--write')) {
  const sourceIndex=process.argv.indexOf('--source');
  const observed=await readJSON(sourceIndex>=0?process.argv[sourceIndex+1]:'evidence/github-observation.json');
  const original=await readJSON('evidence/github-observation.json');
  observed.trees={...original.trees,...observed.trees};
  const project=await readJSON('config/project.json');
  const repositories=[await collectRepository(project.repositories[0],observationClient(observed),undefined,observed.capturedAt)];
  const snapshot={schemaVersion:1,generatedAt:observed.capturedAt,collectionMethod:'connector-import',project,repositories,requirements:linkRequirements(await readJSON('config/requirements.json'),repositories),coordination:await readJSON('config/coordination.json'),audit:await readJSON('config/audit.json'),clinicalRoles:await readJSON('config/roles-departamentales.json',null)};
  await atomicJSON('docs/data/index.json',snapshot);
  await writeFile('docs/STATUS.md',buildMarkdown(snapshot));
  console.log('Captura real importada; automatización aún no activada.');
}
