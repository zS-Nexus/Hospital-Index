import {readFile, writeFile, mkdir, rename} from 'node:fs/promises';
import {dirname} from 'node:path';

export const nowISO = () => new Date().toISOString();
export async function readJSON(path, fallback) {
  try { return JSON.parse(await readFile(path, 'utf8')); }
  catch (error) { if (error.code === 'ENOENT' && fallback !== undefined) return fallback; throw error; }
}
export async function atomicJSON(path, value) {
  await mkdir(dirname(path), {recursive:true});
  const temp = `${path}.${process.pid}.tmp`;
  await writeFile(temp, JSON.stringify(value, null, 2) + '\n');
  await rename(temp, path);
}
export function validRepository(value) {
  return typeof value === 'string' && /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(value);
}
export function validateConfig(project, requirements, coordination) {
  if (!project.repositories?.length || !Number.isInteger(project.expectedTeams) || project.expectedTeams < 1) throw new Error('Catálogo de proyecto inválido');
  const ids = new Set();
  const repos = new Set();
  for (const repo of project.repositories) {
    if (!/^[a-z0-9-]+$/.test(repo.id) || ids.has(repo.id) || repos.has(repo.repository) || !validRepository(repo.repository)) throw new Error('Repo inválida o duplicada');
    ids.add(repo.id); repos.add(repo.repository);
  }
  const reqIds = new Set();
  for (const req of requirements) {
    if (!/^SEG-(?:DOC-)?CU\d{2}(?:-[A-Z-]+)?$/.test(req.id) || reqIds.has(req.id) || !req.title || !project.documents.some(x=>x.id===req.source)) throw new Error('Requisito inválido');
    reqIds.add(req.id);
  }
  const taskIds = coordination.tasks.map(x=>x.id);
  if (new Set(taskIds).size !== taskIds.length) throw new Error('Tareas duplicadas');
}

export class GitHubClient {
  constructor({token=process.env.GH_TOKEN || process.env.GITHUB_TOKEN, fetchImpl=fetch}={}) {
    this.token=token; this.fetchImpl=fetchImpl;
  }
  async get(path) {
    if (!path.startsWith('/repos/')) throw new Error('Ruta API fuera del alcance');
    const headers = {'Accept':'application/vnd.github+json', 'User-Agent':'Hospital-Index-Spider/0.1', 'X-GitHub-Api-Version':'2022-11-28'};
    if (this.token) headers.Authorization=`Bearer ${this.token}`;
    const response = await this.fetchImpl(`https://api.github.com${path}`, {headers, signal:AbortSignal.timeout(25000), redirect:'error'});
    if (!response.ok) throw new Error(`GitHub HTTP ${response.status}; revisar acceso, cuota o disponibilidad`);
    return response.json();
  }
  async pages(path, key) {
    const items=[];
    for (let page=1; page<=30; page++) {
      const value=await this.get(`${path}${path.includes('?')?'&':'?'}per_page=100&page=${page}`);
      const rows=key ? value[key] : value;
      if (!Array.isArray(rows)) throw new Error('Respuesta de paginación inválida');
      items.push(...rows);
      if (rows.length<100) return items;
    }
    throw new Error('Límite de paginación; cobertura incompleta');
  }
}

function compactIssue(x) {
  return {number:x.number,title:x.title,state:x.state,url:x.html_url,updatedAt:x.updated_at,labels:(x.labels||[]).map(y=>typeof y==='string'?y:y.name),assignees:(x.assignees||[]).map(y=>y.login)};
}
export function compactRun(x) {
  return {id:x.id,name:x.name,branch:x.head_branch,sha:x.head_sha,status:x.status,conclusion:x.conclusion,url:x.html_url,updatedAt:x.updated_at};
}
export function compareFiles(previous=[], current=[]) {
  const old=new Map(previous.map(x=>[x.path,x.sha]));
  const next=new Map(current.map(x=>[x.path,x.sha]));
  return {added:current.filter(x=>!old.has(x.path)).map(x=>x.path),modified:current.filter(x=>old.has(x.path)&&old.get(x.path)!==x.sha).map(x=>x.path),deleted:previous.filter(x=>!next.has(x.path)).map(x=>x.path)};
}
export async function collectRepository(config, client, previous, time=nowISO()) {
  if (!validRepository(config.repository)) throw new Error('Repositorio inválido');
  const base=`/repos/${config.repository}`;
  const meta=await client.get(base);
  const branchList=await client.pages(`${base}/branches`);
  const names=branchList.filter(x=>config.branches==='all'||config.branches.includes(x.name));
  const warnings=[];
  const branches=[];
  for (const b of names) {
    const sha=b.commit.sha;
    const tree=await client.get(`${base}/git/trees/${sha}?recursive=1`);
    if (tree.truncated) throw new Error(`Árbol truncado en ${b.name}; no se publicará como completo`);
    const files=tree.tree.filter(x=>x.type==='blob').map(x=>({path:x.path,sha:x.sha,size:x.size??0,url:`${meta.html_url}/blob/${sha}/${x.path.split('/').map(encodeURIComponent).join('/')}`}));
    const old=previous?.branches?.find(x=>x.name===b.name);
    const changes=old?.sha===sha ? (old.changes||null) : old ? compareFiles(old.files,files) : null;
    branches.push({name:b.name,sha,files,changes,lastChangeDetectedAt:old?.sha===sha?old.lastChangeDetectedAt:time});
  }
  const components={};
  async function optional(name, operation, fallback) {
    try {const data=await operation(); components[name]='ok'; return data;}
    catch {components[name]='error'; warnings.push(`No se pudo actualizar ${name}; no equivale a ausencia de actividad.`); return fallback;}
  }
  const issues=await optional('issues',async()=>(await client.pages(`${base}/issues?state=all`)).filter(x=>!x.pull_request).map(compactIssue),null);
  const pulls=await optional('pulls',async()=>(await client.pages(`${base}/pulls?state=all`)).map(x=>({...compactIssue(x),mergedAt:x.merged_at,headSha:x.head.sha,base:x.base.ref})),null);
  const runs=await optional('ci',async()=>(await client.get(`${base}/actions/runs?per_page=30`)).workflow_runs.map(compactRun),null);
  for (const b of branches) {
    b.ci=runs===null ? {status:'desconocido',runs:[]} : {status:runs.some(x=>x.sha===b.sha)?'observado':'sin_ejecucion_observada',runs:runs.filter(x=>x.sha===b.sha)};
  }
  if (!branches.some(x=>x.name===config.integrationBranch)) warnings.push('Rama de integración configurada no encontrada');
  return {id:config.id,name:config.name,team:config.team,repository:config.repository,url:meta.html_url,defaultBranch:meta.default_branch,integrationBranch:config.integrationBranch,visibility:meta.visibility||'unknown',status:warnings.length?'parcial':'ok',indexedAt:time,lastAttemptAt:time,branches,issues,pulls,recentRuns:runs,components,warnings,coverage:{branches:'todas las configuradas',files:'árbol de archivos por SHA; no análisis semántico completo',issues:'todos los estados, paginado',pulls:'todos los estados, paginado',ci:'últimas 30 ejecuciones; no logs de aplicación ni todos los checks externos'}};
}
export function failedRepository(config, previous, time) {
  const preserved=previous ? structuredClone(previous) : {id:config.id,name:config.name,repository:config.repository,url:`https://github.com/${config.repository}`,indexedAt:null,branches:[],issues:null,pulls:null,recentRuns:null};
  return {...preserved,status:'error',lastAttemptAt:time,warnings:['Sincronización fallida. Se conserva la última evidencia disponible; no se verificó el estado actual.']};
}
export function linkRequirements(requirements, repositories) {
  const repo=repositories.find(x=>x.id==='seguridad');
  const signals=[...(repo?.issues||[]).map(x=>({...x,type:'issue'})),...(repo?.pulls||[]).map(x=>({...x,type:'pull_request'}))];
  return requirements.map(req=>{
    const number=req.sourceNumber??Number(req.id.match(/CU(\d+)/)[1]);
    const ambiguous=requirements.filter(q=>(q.sourceNumber??Number(q.id.match(/CU(\d+)/)[1]))===number).length>1;
    const aliases=ambiguous?[req.id]:[req.id,`CU${number}`,`CU${String(number).padStart(2,'0')}`];
    const pattern=new RegExp(`(?:^|[^A-Z0-9])(?:${aliases.join('|')})(?=$|[^A-Z0-9])`,'i');
    return {...req,status:'documentado_sin_verificar',signals:signals.filter(x=>pattern.test(x.title)),verification:'La actividad vinculada no acredita aceptación, pruebas funcionales ni despliegue.'};
  });
}
export function freshness(repo, minutes, date=Date.now()) {
  if (repo.status==='error') return 'error';
  const time=Date.parse(repo.indexedAt);
  if (!Number.isFinite(time)||date-time>minutes*60000) return 'desactualizado';
  return repo.status==='parcial'?'parcial':'reciente';
}
export function buildMarkdown(snapshot) {
  const lines=['# Estado observado de SILERIO', '',`Generado: ${snapshot.generatedAt}. Cada repo conserva su fecha de consulta.`, '', '## Repositorios', '', '| Módulo | Consulta | Estado | Ramas |', '| --- | --- | --- | --- |'];
  for(const r of snapshot.repositories) lines.push(`| ${r.name} | ${r.indexedAt||'sin consulta exitosa'} | ${r.status} | ${r.branches.map(b=>`${b.name}: ${b.sha.slice(0,7)}`).join('; ')} |`);
  lines.push('',`Repos registradas: ${snapshot.repositories.length}. Módulos esperados: ${snapshot.project.expectedModules??snapshot.project.repositories.length}. Equipos informados: ${snapshot.project.expectedTeams}; sus asignaciones a módulos están por confirmar. No se infiere avance por contar repos.`, '', '## Requisitos de seguridad', '');
  for(const q of snapshot.requirements) lines.push(`- ${q.id}: ${q.title}. Estado: ${q.status}.`);
  lines.push('', '## Pendientes de coordinación', '');
  for(const t of snapshot.coordination.tasks) lines.push(`- ${t.id} [${t.priority}; ${t.status}] ${t.title}. Responsable: ${t.owner||'por asignar'}. ${t.reason}`);
  lines.push('', '## Alcance', '', 'Se indexan ramas, rutas, SHA, issues, PR y últimas ejecuciones de Actions. No se ejecuta código externo, no se hacen ataques, no se capturan logs clínicos y no se certifica funcionalidad a partir de un commit. La lectura documental conserva su propia fecha y las discrepancias entre versiones.', '');
  if(snapshot.clinicalRoles)lines.push('## Roles según contrato de referencia','',`${snapshot.clinicalRoles.expectedRoles} roles en ${snapshot.clinicalRoles.expectedDepartments} módulos según ${snapshot.clinicalRoles.source}. No se han asignado usuarios ni permisos.`,'');
  return lines.join('\n');
}
