import {readFileSync,writeFileSync} from 'node:fs';
const audit=JSON.parse(readFileSync('config/auditoria-integracion.json','utf8'));
const packages=JSON.parse(readFileSync('config/auditoria-paquetes.json','utf8'));
const md=x=>String(x).replaceAll('|',' / ').replaceAll('\n',' ');
const escape=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const count={repos:audit.repositories.length,branches:audit.repositories.reduce((s,r)=>s+r.branches.length,0),files:audit.repositories.reduce((s,r)=>s+r.fileCount,0),manifests:audit.repositories.reduce((s,r)=>s+r.manifests.length,0)};
const lines=['# Revision integral de SILERIO','',`Revision estatica: ${audit.observedAt}. ${count.repos} repos, ${count.branches} ramas inventariadas, ${count.files} archivos inventariados en las ramas seleccionadas y ${count.manifests} manifiestos.`,
 '',audit.method,audit.limitations,'','Las repos del profesor permanecen de solo lectura. No se ejecutaron aplicaciones, pruebas de carga ni ataques de los equipos durante el inventario. La ejecucion del modulo propio se verifica por separado.','',
 '## Fuentes fijadas','', '| Modulo | Repo y SHA | Rama revisada | Archivos | Manifiestos |','| --- | --- | --- | --- | --- |'];
for(const r of audit.repositories)lines.push(`| ${r.module} | [${r.repository} ${r.sha.slice(0,7)}](https://github.com/${r.repository}/tree/${r.sha}) | ${md(r.selectedBranch)} | ${r.fileCount} | ${r.manifests.length} |`);
lines.push('','Banco de Sangre se encontro como TAHI_BancoSangre. Once repos no implican once equipos: se conservan los diez equipos informados y queda pendiente asignar responsables.','', '## Hallazgos y acciones por equipo','');
for(const r of audit.repositories){lines.push(`### ${r.module} - ${r.name}`,'');for(const f of r.findings||[])lines.push(`- **${f.priority} ${f.title}.** ${f.detail} [Fuente inmutable](${f.url}).`);}
lines.push('','## Paquetes','',`Consulta oficial: ${packages.checkedAt}. Estado de fuentes de avisos NuGet: ${packages.vulnerabilityStatus}.`,'',packages.limitations,'',
 'Se conservan versiones declaradas por cada propietario. Las recomendaciones siguientes son parches de la misma familia menor, pendientes de probar; no son cambios aplicados a las repos de los equipos.','');
for(const r of packages.repositories){const items=r.packages.filter(p=>p.latestInCurrentMinor&&p.latestInCurrentMinor!==p.declared);lines.push(`### Dependencias ${r.module}`,'');if(!items.length)lines.push('Sin parche posterior observado en las familias menores exactas consultadas. Esto no certifica transitivas ni rangos flotantes.');for(const p of items)lines.push(`- ${p.name}: ${p.declared} -> ${p.latestInCurrentMinor} (${md(p.manifest)}).`);}
lines.push('','## Decisiones que requieren informacion del profesor o los propietarios','',
 '1. Confirmar rama de integracion y responsable de cada modulo; CI y commits no sustituyen aceptacion funcional.',
 '2. Resolver CE_JEFE_SERVICIO frente a CE_ADMIN y sus permisos. Quirófano y Expediente coinciden con el catalogo vigente; no crear aliases o privilegios por inferencia.',
 '3. Confirmar URL HTTPS de SEG, infraestructura TLS, IP del proxy, URLs de cada consumidor, client_id, retornos y cierres SSO exactos.',
 '4. Ratificar los once UUID del catalogo y aclarar el significado de ID de consultas oculto. Un UUID no sustituye autorizacion.',
 '5. Confirmar fuente de UUID de personal y responsable de altas, bajas, recuperacion de cuentas y permisos clinicos.',
 '6. Definir aislamiento de datos y alcance de RLS antes de aplicar politicas sobre conexiones compartidas.',
 '7. Acordar identificador estable de eventos QX, zona horaria, paginacion y limites para importar bitacoras sin perdida o duplicacion.',
 '8. Acordar revocacion entre consumidores, periodicidad/retencion y destino aislado de respaldos, RPO/RTO y aceptacion de pruebas conjuntas.',
 '9. Definir Back attack y el punto 24 vacio de la lista de riesgos.','',
 'No se declara el hospital completo operativo: los clientes y URLs reales no se inventan. Se puede revisar y probar la propuesta local de Seguridad, sus respaldos y preparacion HTTPS sin escribir en las fuentes.');
writeFileSync('docs/REVISION_INTEGRAL.md',lines.join('\n')+'\n');
const url='https://zs-nexus.github.io/Hospital-Index/integracion.html';
const body=audit.repositories.map(r=>`<section><h2>${escape(r.module+' · '+r.name)}</h2><p>Rama ${escape(r.selectedBranch)} · <a href="https://github.com/${escape(r.repository)}/tree/${r.sha}">${r.sha}</a></p>${r.findings.map(f=>`<article><h3>${escape(f.priority+' · '+f.title)}</h3><p>${escape(f.detail)}</p><a href="${escape(f.url)}">Evidencia por commit</a></article>`).join('')}</section>`).join('');
writeFileSync('docs/integracion.html',`<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Integracion de los 11 modulos | SILERIO Hospital Index</title><meta name="description" content="Revision de contratos, autenticacion, dependencias y pendientes de los once modulos hospitalarios, con evidencia por commit y decisiones de integracion."><meta name="robots" content="index,follow"><link rel="canonical" href="${url}"><style>body{font:17px/1.65 system-ui;background:#f3f7fa;color:#173647;margin:0}main{max-width:1000px;margin:auto;padding:32px}section{padding:24px;background:white;border-radius:16px;margin:20px 0}a{color:#08728a}article{border-top:1px solid #dce7ec}h1{line-height:1.2}</style></head><body><main><nav><a href="./">Tablero Spider</a> · <a href="seguridad.html">Seguridad</a> · <a href="estandares.html">Estandares</a> · <a href="entrega-local.html">Entrega local</a></nav><h1>Integracion de los once modulos</h1><p>${count.repos} repos, ${count.branches} ramas inventariadas, ${count.files} archivos inventariados y ${count.manifests} manifiestos. ${escape(audit.method)}</p><p>${escape(audit.limitations)}</p><p>Banco de Sangre se encontro como TAHI_BancoSangre. Los diez equipos informados se conservan; su relacion con los once modulos debe confirmarse.</p>${body}<footer><a href="REVISION_INTEGRAL.md">Informe y preguntas pendientes</a> · <a href="sitemap.xml">Sitemap</a></footer></main></body></html>`);
console.log(JSON.stringify(count));
let sitemap=readFileSync('docs/sitemap.xml','utf8');
if(!sitemap.includes('/integracion.html'))sitemap=sitemap.replace('</urlset>','  <url><loc>https://zs-nexus.github.io/Hospital-Index/integracion.html</loc></url>\n</urlset>');
writeFileSync('docs/sitemap.xml',sitemap);
let home=readFileSync('docs/index.html','utf8');
if(!home.includes('href="integracion.html"'))home=home.replace('<a href="entrega-local.html">Entrega local</a>','<a href="entrega-local.html">Entrega local</a> · <a href="integracion.html">Integración</a>');
writeFileSync('docs/index.html',home);
