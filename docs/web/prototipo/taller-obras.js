/* Portafolio en el taller: ver, editar y agregar obras.
   Usa api, sesion, SB (taller-nube.js) y $, esc, abrir, avisar, pintar, cab, I (taller.html). */
'use strict';
const TIPOS=['Cocina','Clóset','Baño','Sala','Habitación','Otro'];
let OB=null,borrador=null,fallo=false;
const urlFoto=f=>esc(f);

async function leerObras(){
 try{OB=await api('obras?select=*&order=orden,creado.desc');fallo=false}catch(e){fallo=true}
 if(location.hash==='#portafolio')pintar()}

const faltan=o=>[!o.materiales&&'materiales',!o.zona&&'zona',!o.render&&'render'].filter(Boolean);
function portafolio(){
 if(OB===null&&!fallo){OB=false;leerObras()}
 const cuerpo=fallo?'<p class="sub">No se pudo cargar. Revisa la conexión.</p><br><button class="btn mini sec" data-ob-leer>Reintentar</button>'
  :!OB?'<p class="sub">Cargando…</p>'
  :`<div class="obras">${OB.map(o=>`<button class="caja obra" data-ob="${o.id}"><img src="${urlFoto(o.fotos[0])}" alt="" loading="lazy"><span><b>${esc(o.nombre)}</b><span class="sub">${esc(o.tipo)} · ${o.fotos.length} ${o.fotos.length===1?'foto':'fotos'}</span>
   ${o.visible?'':'<span class="punto">Oculta</span> '}${faltan(o).length?`<span class="punto">Falta: ${faltan(o).join(', ')}</span>`:''}</span></button>`).join('')}</div>`;
 return `${cab('Portafolio')}<p class="sub">Lo que ven tus clientes en la página. Toca una obra para completarla.</p><br><button class="btn mini" data-ob="nueva">Agregar obra</button><br><br>${cuerpo}`}

function formulario(){
 const b=borrador;
 abrir(`<h2>${b.id?'Editar obra':'Nueva obra'}</h2><form id="of" style="display:grid;gap:12px">
 <label class="sub">Nombre<input type="text" name="nombre" value="${esc(b.nombre)}" required minlength="2" maxlength="80" placeholder="Cocina roble claro"></label>
 <label class="sub">Tipo<select name="tipo">${[...new Set([...TIPOS,b.tipo])].map(t=>`<option ${t===b.tipo?'selected':''}>${esc(t)}</option>`).join('')}</select></label>
 <label class="sub">Materiales (el material real: RH, MDF, madera…)<input type="text" name="materiales" value="${esc(b.materiales)}" maxlength="200"></label>
 <label class="sub">Barrio o municipio<input type="text" name="zona" value="${esc(b.zona)}" maxlength="60"></label>
 <div class="sub">Fotos (la primera es la portada)<div class="minis-t">${b.fotos.map((f,i)=>`<figure><img src="${urlFoto(f)}" alt="Foto ${i+1}">${i?`<button type="button" data-ob-portada="${i}">Hacer portada</button>`:'<i>Portada</i>'}<button type="button" class="x" data-ob-quitar="${i}" aria-label="Quitar foto ${i+1}">×</button></figure>`).join('')}
  <label class="mas-foto">+ Fotos<input type="file" accept="image/*" multiple data-ob-subir="fotos" hidden></label></div></div>
 <div class="sub">Render (opcional)<div class="minis-t">${b.render?`<figure><img src="${urlFoto(b.render)}" alt="Render"><button type="button" class="x" data-ob-sinrender aria-label="Quitar render">×</button></figure>`:'<label class="mas-foto">+ Render<input type="file" accept="image/*" data-ob-subir="render" hidden></label>'}</div></div>
 <label class="si-t"><input type="checkbox" class="sw" name="visible" ${b.visible?'checked':''}> Mostrar en la página</label>
 <label class="si-t"><input type="checkbox" name="permiso" required ${b.id?'checked':''}> El cliente autorizó publicar y no salen personas ni datos privados.</label>
 <p class="sub" id="ob-aviso" role="alert"></p><button class="btn">Guardar</button>
 ${b.id?'<button type="button" class="btn sec" data-ob-borrar>Borrar obra</button>':''}</form>`)}

/* Se reduce y se vuelve a guardar como JPEG: pesa menos y se borra la ubicación de la foto. */
async function reducir(archivo){
 const img=await createImageBitmap(archivo,{imageOrientation:'from-image'}),k=Math.min(1,1600/Math.max(img.width,img.height));
 const c=document.createElement('canvas');c.width=Math.round(img.width*k);c.height=Math.round(img.height*k);
 c.getContext('2d').drawImage(img,0,0,c.width,c.height);img.close();
 return new Promise((ok,mal)=>c.toBlob(x=>x?ok(x):mal(),'image/jpeg',.82))}
async function subirFoto(blob){
 await api('obras?select=id&limit=1'); /* renueva la sesión si está por vencer */
 const nombre=crypto.randomUUID()+'.jpg';
 const r=await fetch(SB.url+'/storage/v1/object/obras/'+nombre,{method:'POST',headers:{apikey:SB.key,Authorization:'Bearer '+sesion.access,'Content-Type':'image/jpeg','cache-control':'max-age=31536000'},body:blob});
 if(!r.ok)throw new Error('subida');
 return SB.url+'/storage/v1/object/public/obras/'+nombre}
function leerCampos(){const f=$('of');if(!f||!borrador)return;Object.assign(borrador,{nombre:f.nombre.value,tipo:f.tipo.value,materiales:f.materiales.value,zona:f.zona.value,visible:f.visible.checked})}

document.addEventListener('change',async e=>{
 const campo=e.target.dataset.obSubir;if(!campo)return;
 const archivos=[...e.target.files],mio=borrador;if(!archivos.length)return;
 leerCampos();const boton=$('of').querySelector('button.btn'),aviso=t=>{if($('ob-aviso'))$('ob-aviso').textContent=t};
 boton.disabled=true;let malas=0;
 for(let i=0;i<archivos.length;i++){
  if(campo==='fotos'&&mio.fotos.length>=20)break;
  aviso(`Subiendo ${i+1} de ${archivos.length}…`);
  try{const u=await subirFoto(await reducir(archivos[i]));if(campo==='render')mio.render=u;else mio.fotos.push(u)}catch(x){malas++}}
 if(borrador!==mio)return;
 leerCampos();formulario();if(malas)aviso(`${malas} no se pudo subir. Prueba con una foto JPG o PNG.`)});

document.addEventListener('submit',async e=>{
 if(e.target.id!=='of')return;e.preventDefault();leerCampos();
 const b=borrador,aviso=t=>$('ob-aviso').textContent=t,boton=e.target.querySelector('button.btn');
 if(!b.fotos.length)return aviso('Agrega al menos una foto.');
 const d={nombre:b.nombre.trim(),tipo:b.tipo,materiales:b.materiales.trim(),zona:b.zona.trim(),fotos:b.fotos,render:b.render||null,visible:b.visible};
 if(d.nombre.length<2)return aviso('Escribe el nombre.');
 boton.disabled=true;
 try{await api(b.id?'obras?id=eq.'+b.id:'obras',{method:b.id?'PATCH':'POST',headers:{Prefer:'return=minimal'},body:JSON.stringify(d)});
  $('hoja').close();borrador=null;await leerObras();avisar('Guardado',d.visible?'Ya se ve en la página.':'Quedó oculta.')}
 catch(x){boton.disabled=false;aviso('No se pudo guardar. Revisa la conexión.')}});

document.addEventListener('click',async e=>{
 const x=e.target.closest('button');if(!x)return;const d=x.dataset;
 if(d.ob){const o=d.ob==='nueva'?null:OB.find(v=>v.id===d.ob);
  borrador=o?{...o,fotos:[...o.fotos]}:{nombre:'',tipo:'Cocina',materiales:'',zona:'',fotos:[],render:null,visible:true};formulario()}
 if('obLeer'in d){OB=null;fallo=false;pintar()}
 if(d.obQuitar){leerCampos();borrador.fotos.splice(+d.obQuitar,1);formulario()}
 if(d.obPortada){leerCampos();borrador.fotos.unshift(...borrador.fotos.splice(+d.obPortada,1));formulario()}
 if('obSinrender'in d){leerCampos();borrador.render=null;formulario()}
 if('obBorrar'in d){
  if(!d.seguro){x.dataset.seguro='1';x.textContent='Toca otra vez para borrarla';return}
  try{await api('obras?id=eq.'+borrador.id,{method:'DELETE',headers:{Prefer:'return=minimal'}});
   $('hoja').close();borrador=null;await leerObras();avisar('Obra borrada','Ya no se ve en la página.')}
  catch(z){$('ob-aviso').textContent='No se pudo borrar. Revisa la conexión.'}}});
