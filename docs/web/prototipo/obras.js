/* Portafolio: se lee de la base (lo edita el taller). Si no responde, se muestra esta copia. */
(()=>{
const limpio=v=>String(v??'').replace(/[<>"`]/g,'');
const aObra=f=>({n:limpio(f.nombre),t:limpio(f.tipo),m:limpio(f.materiales),z:limpio(f.zona),f:(f.fotos||[]).map(limpio),r:limpio(f.render)});
const COPIA=[['Cocina roble claro','Cocina',['3124','3129']],['Cocina antracita','Cocina',['7334','7338']],['Clóset con luz','Clóset',['4932','4934']],
 ['Baño claro','Baño',['3357','3354']],['Mueble de TV con listones','Sala',['9538']],['Cocina gris en zigzag','Cocina',['6470']],['Baño con ducha','Baño',['1023']]]
 .map(([nombre,tipo,f])=>aObra({nombre,tipo,fotos:f.map(k=>'obras/'+k+'.jpg')}));
window.OBRAS=COPIA;
const SB=window.SUPABASE||{};
window.OBRAS_LISTAS=!SB.url?Promise.resolve():
 fetch(SB.url+'/rest/v1/obras?select=*&visible=is.true&order=orden,creado.desc',{headers:{apikey:SB.key},signal:AbortSignal.timeout(4000)})
 .then(r=>r.ok?r.json():Promise.reject()).then(l=>{const o=l.map(aObra).filter(x=>x.f.length);if(o.length)window.OBRAS=o}).catch(()=>{});
})();
