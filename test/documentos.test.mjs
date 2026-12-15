import test from 'node:test';import assert from 'node:assert/strict';
import {collectDocumentRepository} from '../scripts/documentos.mjs';
const config={id:'institucional',name:'Documentacion',repository:'ITD-CoordinacionCC/itd.siit.docs'};
test('un repositorio documental vacio no se confunde con un modulo faltante',async()=>{
 const r=await collectDocumentRepository(config,{get:async()=>({}),pages:async()=>[]},null,'2026-12-14T00:00:00Z');
 assert.equal(r.status,'vacio');assert.equal(r.branches.length,0);assert.equal(r.indexedAt,'2026-12-14T00:00:00Z');
});
test('nuevo contenido documental conserva SHA y exige revision',async()=>{
 const r=await collectDocumentRepository(config,{get:async()=>({}),pages:async()=>[{name:'main',commit:{sha:'abc'}}]},null,'2026-12-14T00:00:00Z');
 assert.equal(r.status,'contenido_por_revisar');assert.equal(r.branches[0].sha,'abc');
});
test('un fallo documental conserva la ultima fecha y evidencia',async()=>{
 const previous={indexedAt:'2026-12-10T00:00:00Z',branches:[{name:'main',sha:'antiguo'}]};
 const r=await collectDocumentRepository(config,{get:async()=>{throw Error('Sin acceso');}},previous,'2026-12-14T00:00:00Z');
 assert.equal(r.status,'error');assert.equal(r.indexedAt,previous.indexedAt);assert.equal(r.branches[0].sha,'antiguo');
});
