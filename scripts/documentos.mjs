export async function collectDocumentRepository(config,client,previous,time){
 try{
  await client.get(`/repos/${config.repository}`);
  const branches=await client.pages(`/repos/${config.repository}/branches?per_page=100`);
  return {id:config.id,name:config.name,repository:config.repository,status:branches.length?'contenido_por_revisar':'vacio',indexedAt:time,lastAttemptAt:time,
   branches:branches.map(b=>({name:b.name,sha:b.commit.sha})),coverage:'Solo metadatos y ramas; el contenido documental requiere revision.'};
 }catch{return {...previous,id:config.id,name:config.name,repository:config.repository,status:'error',indexedAt:previous?.indexedAt??null,lastAttemptAt:time,
   branches:previous?.branches??[],coverage:'Consulta fallida. No se confirmo vigencia documental.'};}
}
