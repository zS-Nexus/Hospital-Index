import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';

// Verificación de interacción sin navegador: DOM mínimo, red y portapapeles controlados.
class Element {
  constructor(tag){this.tag=tag;this.children=[];this.handlers={};this.dataset={};this.classList={toggle(){}};this.value='';this._text='';}
  set textContent(value){this._text=String(value);this.children=[];}
  get textContent(){return this._text+this.children.map(x=>x.textContent).join(' ');}
  append(...nodes){this.children.push(...nodes);}
  prepend(...nodes){this.children.unshift(...nodes);}
  replaceChildren(...nodes){this._text='';this.children=[...nodes];}
  addEventListener(name,fn){this.handlers[name]=fn;}
  async trigger(name,event={}){return this.handlers[name]?.(event);}
}
test('tablero: requisitos, búsqueda, fallos de validación y contexto copiable',async()=>{
  const snapshot=JSON.parse(await readFile(new URL('../docs/data/index.json',import.meta.url),'utf8'));
  const ids=new Map(['view-title','notice','metrics','search','count','content','check','copy'].map(id=>[id,new Element('div')]));
  const nav=['overview','requirements','tasks','contracts','sources','roles'].map(view=>{const e=new Element('button');e.dataset.view=view;return e;});
  globalThis.document={getElementById:id=>ids.get(id),createElement:tag=>new Element(tag),querySelectorAll:()=>nav};
  globalThis.location=new URL('http://localhost/');
  let copied='';Object.defineProperty(globalThis,'navigator',{configurable:true,value:{clipboard:{writeText:async text=>{copied=text;}}}});
  globalThis.fetch=async url=>{if(String(url).includes('api.github.com'))throw new Error('offline');return {ok:true,json:async()=>snapshot};};
  const interval=globalThis.setInterval,timeout=globalThis.setTimeout;
  globalThis.setInterval=()=>0;globalThis.setTimeout=()=>0;
  try{
    await import('../docs/app.js');
    assert.match(ids.get('content').textContent,/Seguridad informática/);
    assert.match(ids.get('content').textContent,/sin verificar|Sin ejecución/i);
    await nav[1].trigger('click');
    assert.equal(ids.get('count').textContent,snapshot.requirements.length+' registros');
    assert.match(ids.get('content').textContent,/CU21/);
    await nav[5].trigger('click');
    assert.equal(ids.get('count').textContent,snapshot.clinicalRoles.departments.length+' registros');
    assert.match(ids.get('content').textContent,/40 roles/);
    assert.match(ids.get('content').textContent,/URG_ADMIN/);
    await ids.get('search').trigger('input',{target:{value:'inexistente-xyz'}});
    assert.match(ids.get('content').textContent,/No hay coincidencias/);
    await ids.get('search').trigger('input',{target:{value:''}});
    await nav[0].trigger('click');
    await ids.get('check').trigger('click');
    assert.match(ids.get('content').textContent,/No se pudieron comprobar/);
    assert.equal(ids.get('check').disabled,false);
    await ids.get('copy').trigger('click');
    assert.match(copied,/CU01/);assert.match(copied,/No se pudieron comprobar/);
  }finally{globalThis.setInterval=interval;globalThis.setTimeout=timeout;}
});
