let snapshot;
let view='overview';
let query='';
const liveChecks=new Map();
const $=id=>document.getElementById(id);
const titles={overview:'Panorama del hospital',requirements:'Requisitos de seguridad',roles:'Roles por departamento',tasks:'Pendientes y bloqueos',contracts:'Conexiones entre equipos',sources:'Fuentes y cobertura'};
titles.audit='Compatibilidad y paquetes';
function el(tag,text,cls){const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;}
function link(text,url){const n=el('a',text);try{const u=new URL(url,location.href);if(u.protocol==='https:'||u.origin===location.origin){n.href=u.href;n.target='_blank';n.rel='noopener noreferrer';}}catch{}return n;}
function badge(text,tone=''){return el('span',text,'badge '+tone);}
function date(value){return value?new Date(value).toLocaleString('es-MX',{dateStyle:'medium',timeStyle:'short'}):'Sin consulta exitosa';}
function normalize(text){return String(text).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();}
function matches(value){return !query||normalize(JSON.stringify(value)).includes(query);}
function requirementContext(q){const e=q.codeEvidence;return q.id+': '+q.title+' — aceptación sin verificar'+(e?`; evidencia ${e.level} en ${e.sha.slice(0,7)}: ${e.note} ${e.url}`:'');}
function fresh(repo){if(repo.status==='error')return 'error';if(!repo.indexedAt||Date.now()-Date.parse(repo.indexedAt)>snapshot.project.staleAfterMinutes*60000)return 'desactualizado';return repo.status==='parcial'?'parcial':'reciente';}
function metric(value,label){const n=el('article',undefined,'metric');n.append(el('strong',value),el('span',label));return n;}
function notice(){const bad=snapshot.repositories.filter(r=>fresh(r)!=='reciente').length;const n=$('notice');n.className='notice'+(snapshot.repositories.some(r=>r.status==='error')?' error':'');n.textContent=`Índice generado: ${date(snapshot.generatedAt)}. ${bad?bad+' repo(s) con evidencia antigua, parcial o sin verificar.':'Consultas recientes dentro del umbral de '+snapshot.project.staleAfterMinutes+' minutos.'} Comprobar commits solo compara ramas y SHA; no actualiza requisitos, PR, CI ni certifica funcionamiento.`;}
function repoCard(r){
  const card=el('article',undefined,'card');const top=el('div',undefined,'card-top');const title=el('div');title.append(el('h2',r.name),link(r.repository,r.url));const f=fresh(r);top.append(title,badge(f,f==='reciente'?'good':f==='error'?'bad':'warn'));card.append(top);
  const meta=el('div',undefined,'meta');meta.append(el('span',r.team||'Responsable por confirmar'),el('span','Consulta: '+date(r.indexedAt)));card.append(meta);
  const live=liveChecks.get(r.id);if(live)card.append(el('p',live.message,'small'));
  const wrap=el('div',undefined,'table-wrap'),table=el('table',undefined,'branches'),head=el('tr');['Rama','Versión observada','Archivos','CI en ese commit'].forEach(t=>head.append(el('th',t)));const thead=el('thead');thead.append(head);table.append(thead);const body=el('tbody');
  for(const b of r.branches){const row=el('tr');const ci=b.ci?.runs||[];let label=ci.length?ci.map(x=>x.name+': '+(x.conclusion||x.status)).join('; '):'Sin ejecución observada';const sha=el('td');sha.append(link(b.sha.slice(0,7),r.url+'/commit/'+b.sha));row.append(el('td',b.name+(b.name===r.integrationBranch?' · integración configurada':'')),sha,el('td',b.files.length),el('td',label));body.append(row);}
  table.append(body);wrap.append(table);card.append(wrap);
  for(const warning of r.warnings||[])card.append(el('p',warning));
  const audit=snapshot.audit.filter(a=>a.repository===r.repository);
  for(const a of audit){const current=r.branches.some(b=>b.sha===a.sha);const box=el('div',undefined,'finding');box.append(badge(current?'Observación ligada a este commit':'Observación histórica; revisar de nuevo',current?'warn':''),el('p',a.text),link('Ver evidencia',a.url));card.append(box);}
  if(r.recentRuns?.length){const d=el('details');d.append(el('summary','Últimas ejecuciones de CI disponibles'));const ul=el('ul');for(const run of r.recentRuns){const li=el('li');li.append(link(`${run.name}: ${run.conclusion||run.status} · ${run.sha.slice(0,7)}`,run.url));ul.append(li);}d.append(ul);card.append(d);}
  const d=el('details');d.append(el('summary','Explorar archivos y cambios por rama'));for(const b of r.branches){d.append(el('h3',b.name));if(b.changes)d.append(el('p',`Último cambio detectado: ${b.changes.added.length} altas, ${b.changes.modified.length} modificaciones, ${b.changes.deleted.length} bajas.`));const list=el('ul',undefined,'file-list');for(const file of b.files){const li=el('li');li.append(link(file.path,file.url));list.append(li);}d.append(list);}card.append(d);
  card.append(el('p',`Issues: ${r.issues===null?'consulta pendiente o fallida':r.issues.length} · PR: ${r.pulls===null?'consulta pendiente o fallida':r.pulls.length}. Aceptación funcional sin verificar: estos conteos no miden avance.`,'small'));return card;
}
function render(){
  $('view-title').textContent=titles[view];notice();
  const metrics=$('metrics');metrics.replaceChildren(metric(snapshot.repositories.length+'/'+(snapshot.project.expectedModules??snapshot.project.repositories.length),'repos registradas / módulos esperados'),metric(snapshot.requirements.length,'requisitos documentados de seguridad'),metric(snapshot.coordination.tasks.filter(x=>x.status==='bloqueado').length,'pendientes bloqueados registrados'),metric(snapshot.repositories.filter(r=>fresh(r)==='reciente').length,'repos con consulta reciente y completa'));
  const content=$('content');content.replaceChildren();const cards=el('div',undefined,'cards');let rows=[];
  if(view==='overview'){
    rows=snapshot.repositories.filter(matches);rows.forEach(r=>cards.append(repoCard(r)));
    content.append(cards);const remaining=(snapshot.project.expectedModules??snapshot.project.repositories.length)-snapshot.repositories.length;if(remaining>0)content.append(el('h2',remaining+' módulos por registrar','section-label'),el('div','Faltan enlaces de repos, nombres de módulos y responsables. No se infiere su avance.','empty'));for(const missing of snapshot.project.missingModules||[])content.append(el('h2',missing.name+' · fuente pendiente','section-label'),el('div',missing.reason,'empty'));
  }else if(view==='requirements'){
    rows=snapshot.requirements.filter(matches);for(const q of rows){const c=el('article',undefined,'card req-card');c.append(el('span',q.id,'req-id'));const body=el('div');body.append(el('h2',q.title),badge('Documentado · aceptación sin verificar','warn'),el('p',q.group+' · Fuente: '+snapshot.project.documents.find(d=>d.id===q.source)?.title));if(q.codeEvidence){const e=q.codeEvidence;const current=snapshot.repositories.some(r=>r.branches.some(b=>b.sha===e.sha));body.append(badge((current?'Código: ':'Evidencia histórica: ')+e.level),el('p',e.note),link('Evidencia en '+e.sha.slice(0,7),e.url));}if(q.question)body.append(el('p',q.question));for(const s of q.signals)body.append(link(s.type+' #'+s.number+': '+s.title,s.url));c.append(body);cards.append(c);}content.append(cards);
  }else if(view==='audit'){
    const audit=snapshot.integrationAudit;
    content.append(el('p',audit?`${audit.method} Fecha de revisión: ${date(audit.observedAt)}. ${audit.limitations}`:'La revisión estática aún no está disponible en este índice.','notice'));
    rows=(audit?.repositories||[]).filter(matches);
    for(const r of rows){const c=el('article',undefined,'card'),current=snapshot.repositories.find(x=>x.repository===r.repository)?.branches.find(x=>x.name===r.selectedBranch);
      c.append(el('h2',r.name+' · '+r.module),badge(current?.sha===r.sha?'Revisión de la rama actual':'Revisión histórica: comprobar cambios','warn'),el('p',`${r.selectedBranch}: ${r.sha}`));
      for(const f of r.findings||[])c.append(el('h3',f.priority+' · '+f.title),el('p',f.detail),link('Fuente por SHA',f.url));
      const role=r.roleComparison;if(role)c.append(el('p','Roles canónicos: '+role.expectedCanonical.join(', ')),el('p',role.observedCodes.length?'Literales observados en archivos de roles: '+role.observedCodes.join(', '):'Sin literales recuperados con este método; no significa ausencia de roles.'),el('p',role.method,'small'));
      const details=el('details');details.append(el('summary','Manifiestos y dependencias declaradas'));
      for(const m of r.manifests)details.append(el('h3',m.path),el('p',m.packages.map(p=>p.name+' '+p.version).join(' · ')));
      c.append(details);const p=snapshot.packageAudit?.repositories.find(x=>x.module===r.module);
      if(p){const updates=p.packages.filter(x=>x.latestInCurrentMinor&&x.latestInCurrentMinor!==x.declared);c.append(el('p',updates.length+' declaraciones tienen parche posterior dentro de su familia menor; recomendación para revisar y probar por el propietario. No se modifica su repo.'));
        for(const u of updates)c.append(el('p',u.name+': '+u.declared+' → '+u.latestInCurrentMinor,'small'));}
      cards.append(c);
    }content.append(cards);
  }else if(view==='roles'){
    content.append(el('div',`Referencia documental: ${snapshot.clinicalRoles?.expectedRoles||0} roles en ${snapshot.clinicalRoles?.expectedDepartments||0} módulos según el contrato publicado. Las listas anteriores de 34 y 38 quedan como historial. El índice no crea usuarios ni concede permisos. Consultar fuente y vigencia antes de aplicar cambios.`,'notice'));
    rows=(snapshot.clinicalRoles?.departments||[]).filter(matches);
    for(const department of rows){const c=el('article',undefined,'card');c.append(el('h2',department.nombre+' · '+department.modulo),badge('Permisos por definir','warn'));const list=el('ul');for(const role of department.roles)list.append(el('li',role.nombre+' → '+department.modulo+'_'+role.codigo));c.append(list);cards.append(c);}content.append(cards);
  }else if(view==='tasks'){
    rows=snapshot.coordination.tasks.filter(matches);for(const t of rows){const c=el('article',undefined,'card');const top=el('div',undefined,'card-top'),left=el('div');left.append(el('div',t.id+' / '+t.priority,'task-priority'),el('h2',t.title));top.append(left,badge(t.status,t.status==='bloqueado'?'bad':'warn'));c.append(top,el('p','Responsable: '+(t.owner||'por asignar')),el('p',t.reason));cards.append(c);}content.append(cards);
  }else if(view==='contracts'){
    rows=snapshot.coordination.contracts.filter(matches);for(const c of rows){const card=el('article',undefined,'card');card.append(el('h2',c.topic),badge('Contrato por acordar','warn'));const relation=el('div',undefined,'contract');relation.append(el('strong',c.from),el('span','→','arrow'),el('strong',c.to));card.append(relation,el('p','Relación requerida por el alcance de seguridad. No acredita una API existente ni integración probada.'));cards.append(card);}content.append(cards);
  }else{
    rows=snapshot.project.documents.filter(matches);for(const d of rows){const c=el('article',undefined,'card');c.append(el('h2',d.title),badge(d.readStatus,d.readStatus==='leido'?'good':'warn'),el('p',d.scope));if(d.url)c.append(link('Abrir fuente',d.url));cards.append(c);}content.append(cards,el('h2','Qué cubre esta versión','section-label'),el('div','Inventario de archivos de todas las ramas configuradas, commits observados, issues, PR y últimas ejecuciones de Actions. No lee conversaciones privadas, trabajo sin subir, bases de datos ni logs de aplicación. No ejecuta el código de los equipos. Las rutas de archivos no equivalen a un análisis completo de su contenido.','empty'));
  }
  $('count').textContent=rows.length+' registros';if(!rows.length)content.prepend(el('div','No hay coincidencias en esta vista.','empty'));
}
async function load(){try{const response=await fetch('data/index.json',{cache:'no-store'});if(!response.ok)throw new Error();snapshot=await response.json();render();}catch{$('notice').className='notice error';$('notice').textContent='No se pudo cargar el índice. Ejecuta npm run serve o revisa el despliegue y la última sincronización.';}}
document.querySelectorAll('nav button').forEach(b=>b.addEventListener('click',()=>{view=b.dataset.view;document.querySelectorAll('nav button').forEach(n=>n.classList.toggle('active',n===b));if(snapshot)render();}));
$('search').addEventListener('input',e=>{query=normalize(e.target.value.trim());if(snapshot)render();});
$('check').addEventListener('click',async()=>{
  if(!snapshot)return;const button=$('check');button.disabled=true;button.textContent='Consultando GitHub…';
  try{for(const r of snapshot.repositories){try{const branches=[];for(let page=1;page<=30;page++){const response=await fetch(`https://api.github.com/repos/${r.repository}/branches?per_page=100&page=${page}`,{signal:AbortSignal.timeout(15000),credentials:'omit'});if(!response.ok)throw new Error();const batch=await response.json();branches.push(...batch);if(batch.length<100)break;if(page===30)throw new Error();}
    const changed=branches.length!==r.branches.length||branches.some(b=>r.branches.find(x=>x.name===b.name)?.sha!==b.commit.sha);liveChecks.set(r.id,{message:(changed?'Hay cambios de ramas o commits pendientes de indexar. Ejecuta Spider antes de basarte en este estado.':'Las ramas y commits coinciden con el índice. Requisitos, PR y CI conservan su fecha original.')+' Comprobación: '+date(new Date().toISOString())});
  }catch{liveChecks.set(r.id,{message:'No se pudieron comprobar los commits. No se confirmó vigencia; revisa conexión, cuota o permisos.'});}}render();}finally{button.disabled=false;button.textContent='Comprobar commits';}
});
$('copy').addEventListener('click',async()=>{
  if(!snapshot)return;const text=['Consulta de SILERIO / Hospital Index','Generado: '+snapshot.generatedAt,'Antes de proponer cambios, verifica antigüedad, rama y SHA. No asumas que documentado significa implementado.',...snapshot.repositories.map(r=>`${r.name}: ${fresh(r)}; consulta ${r.indexedAt}; ${r.branches.map(b=>b.name+'='+b.sha).join(', ')}. ${liveChecks.get(r.id)?.message||''}`),...snapshot.requirements.map(requirementContext),`Roles según referencia: ${snapshot.clinicalRoles?.expectedRoles}; fuente ${snapshot.clinicalRoles?.source}. No asignar SEG_ADMIN por ser administrador departamental.`,'Contratos:',...snapshot.coordination.contracts.map(c=>c.topic+': '+c.status),'Pendientes:',...snapshot.coordination.tasks.map(t=>`${t.id} ${t.priority} ${t.status}: ${t.title}`),'La V0.3 no incluye un chat IA ni un servidor MCP. Fuente JSON: '+new URL('data/index.json',location.href)].join('\n');
  try{await navigator.clipboard.writeText(text);$('copy').textContent='Contexto copiado';setTimeout(()=>$('copy').textContent='Copiar contexto para mi chat',2500);}catch{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));a.download='silerio-contexto.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);}
});
await load();setInterval(load,60000);
