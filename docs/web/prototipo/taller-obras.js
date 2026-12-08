/* Portafolio en el taller: ver, editar y agregar obras.
   Usa api, sesion, SB (taller-nube.js) y $, esc, abrir, avisar, pintar, cab, I (taller.html). */
'use strict';
const TIPOS=['Cocina','Clóset','Baño','Sala','Habitación','Otro'];
let OB=null,borrador=null,fallo=false;
const urlFoto=f=>esc(f);

const VISTAS={carrusel:['Deslizar','Una obra al frente; se pasa con el dedo.'],revista:['Revista','Se hojea como un libro.'],recorrido:['Galería','Un paseo en 3D entre los cuadros.']};
let vistaActual=null,vistaProbada=null;
async function leerObras(){
 try{const[l,s]=await Promise.all([api('obras?select=*&order=orden,creado.desc'),api('sitio?select=vista')]);OB=l;vistaActual=s&&s[0]?s[0].vista:'carrusel';fallo=false}catch(e){fallo=true}
 if(location.hash==='#portafolio')pintar()}

const faltan=o=>[!o.materiales&&'materiales',!o.zona&&'zona',!o.render&&'render'].filter(Boolean);
function portafolio(){
 if(OB===null&&!fallo){OB=false;leerObras()}
 const cuerpo=fallo?'<p class="sub">No se pudo cargar. Revisa la conexión.</p><br><button class="btn mini sec" data-ob-leer>Reintentar</button>'
  :!OB?'<p class="sub">Cargando…</p>'
  :`<div class="obras">${OB.map(o=>`<button class="caja obra" data-ob="${o.id}"><img src="${urlFoto(o.fotos[0])}" alt="" loading="lazy"><span><b>${esc(o.nombre)}</b><span class="sub">${esc(o.tipo)} · ${o.fotos.length} ${o.fotos.length===1?'foto':'fotos'}</span>
   ${o.visible?'':'<span class="punto">Oculta</span> '}${faltan(o).length?`<span class="punto">Falta: ${faltan(o).join(', ')}</span>`:''}</span></button>`).join('')}</div>`;
 return `${cab('Portafolio')}<p class="sub">Lo que ven tus clientes en la página. Toca una obra para completarla.</p><br><button class="btn mini" data-ob="nueva">Agregar obra</button><br><br>${selector()}${cuerpo}`}

function selector(){
 if(!vistaActual)return '';const v=vistaProbada||vistaActual;
 return `<div class="caja regla"><b style="font-weight:500">Cómo se ven en la página</b><p class="sub">Toca una para probarla. Solo cambia cuando la confirmes.</p>
 <div class="chips" style="padding:12px 0 6px">${Object.entries(VISTAS).map(([k,[n]])=>`<button data-vista-ob="${k}" aria-pressed="${k===v}">${n}${k===vistaActual?' ✓':''}</button>`).join('')}</div>
 <p class="sub">${VISTAS[v][1]}</p><div class="previa"><iframe title="Vista previa: ${VISTAS[v][0]}" src="index.html?previa=${v}"></iframe></div>
 ${v===vistaActual?'<p class="sub">Es la que ven tus clientes ahora.</p>':`<button class="btn" data-vista-usar="${v}">Usar ${VISTAS[v][0]} en la página</button>`}</div><br>`}

function formulario(){
 const b=borrador;
 abrir(`<h2>${b.id?'Editar obra':'Nueva obra'}</h2><form id="of" style="display:grid;gap:12px">
 <label class="sub">Nombre<input type="text" name="nombre" value="${esc(b.nombre)}" required minlength="2" maxlength="80" placeholder="Cocina roble claro"></label>
 <label class="sub">Tipo<select name="tipo">${[...new Set([...TIPOS,b.tipo])].map(t=>`<option ${t===b.tipo?'selected':''}>${esc(t)}</option>`).join('')}</select></label>
 <label class="sub">Materiales (el material real: RH, MDF, madera…)<input type="text" name="materiales" value="${esc(b.materiales)}" maxlength="200"></label>
 <label class="sub">Barrio o municipio<input type="text" name="zona" value="${esc(b.zona)}" maxlength="60"></label>
 <div class="sub">Fotos (la primera es la portada). «Mejorar» ajusta luz y nitidez.<div class="minis-t">${b.fotos.map((f,i)=>`<figure><img src="${urlFoto(f)}" alt="Foto ${i+1}">${i?`<button type="button" data-ob-portada="${i}">Hacer portada</button>`:'<i>Portada</i>'}<button type="button" class="x" data-ob-quitar="${i}" aria-label="Quitar foto ${i+1}">×</button><button type="button" class="mejorar" data-ob-mejorar="${i}">${b.antes[f]?'Deshacer':'✨ Mejorar'}</button></figure>`).join('')}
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
/* Ajusta contraste, luz y nitidez en el mismo celular. No agrega nada que no esté en la foto. */
function realzar(px,w,h){
 const hist=new Uint32Array(256);let suma=0;const n=w*h;
 for(let i=0;i<px.length;i+=4){const l=(px[i]*54+px[i+1]*183+px[i+2]*19)>>8;hist[l]++;suma+=l}
 const corte=n*.005;let bajo=0,alto=255;for(let a=0;bajo<255&&(a+=hist[bajo])<corte;)bajo++;for(let a=0;alto>0&&(a+=hist[alto])<corte;)alto--;
 bajo=Math.min(bajo,40);const gana=Math.min(1.3,255/Math.max(1,alto-bajo)),gamma=suma/n<105?.86:1;
 const curva=new Uint8ClampedArray(256);for(let v=0;v<256;v++)curva[v]=255*Math.pow(Math.min(1,Math.max(0,(v-bajo)*gana/255)),gamma);
 for(let i=0;i<px.length;i+=4){const r=curva[px[i]],g=curva[px[i+1]],b=curva[px[i+2]],l=(r*54+g*183+b*19)/256;
  px[i]=l+(r-l)*1.07;px[i+1]=l+(g-l)*1.07;px[i+2]=l+(b-l)*1.07}
 const copia=px.slice(),f=w*4;
 for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){const i=y*f+x*4;
  for(let c=0;c<3;c++){const j=i+c,m=(copia[j-4]+copia[j+4]+copia[j-f]+copia[j+f])/4;px[j]=copia[j]+(copia[j]-m)*.45}}}
async function mejorarFoto(i,boton){
 const mio=borrador,url=mio.fotos[i];leerCampos();
 if(mio.antes[url]){mio.fotos[i]=mio.antes[url];delete mio.antes[url];formulario();return}
 boton.disabled=true;boton.textContent='Mejorando…';const guardar=$('of').querySelector('button.btn');guardar.disabled=true;
 try{const img=await createImageBitmap(await(await fetch(url)).blob()),c=document.createElement('canvas');c.width=img.width;c.height=img.height;
  const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(img,0,0);img.close();
  const datos=g.getImageData(0,0,c.width,c.height);realzar(datos.data,c.width,c.height);g.putImageData(datos,0,0);
  const nueva=await subirFoto(await new Promise((ok,mal)=>c.toBlob(x=>x?ok(x):mal(),'image/jpeg',.86)));
  if(borrador!==mio)return;const k=mio.fotos.indexOf(url);if(k>=0){mio.fotos[k]=nueva;mio.antes[nueva]=url}leerCampos();formulario()}
 catch(e){if(borrador===mio){boton.disabled=false;boton.textContent='✨ Mejorar';guardar.disabled=false;$('ob-aviso').textContent='No se pudo mejorar esa foto.'}}}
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
  borrador=o?{...o,fotos:[...o.fotos],antes:{}}:{nombre:'',tipo:'Cocina',materiales:'',zona:'',fotos:[],render:null,visible:true,antes:{}};formulario()}
 if(d.vistaOb){vistaProbada=d.vistaOb;pintar()}
 if(d.vistaUsar){x.disabled=true;
  try{await api('sitio?id=eq.1',{method:'PATCH',headers:{Prefer:'return=minimal'},body:JSON.stringify({vista:d.vistaUsar})});vistaActual=d.vistaUsar;vistaProbada=null;pintar();avisar('Listo','Tus clientes ya ven '+VISTAS[vistaActual][0]+'.')}
  catch(z){x.disabled=false;avisar('No se guardó','Revisa la conexión.')}}
 if(d.obMejorar)mejorarFoto(+d.obMejorar,x)
 if('obLeer'in d){OB=null;fallo=false;pintar()}
 if(d.obQuitar){leerCampos();borrador.fotos.splice(+d.obQuitar,1);formulario()}
 if(d.obPortada){leerCampos();borrador.fotos.unshift(...borrador.fotos.splice(+d.obPortada,1));formulario()}
 if('obSinrender'in d){leerCampos();borrador.render=null;formulario()}
 if('obBorrar'in d){
  if(!d.seguro){x.dataset.seguro='1';x.textContent='Toca otra vez para borrarla';return}
  try{await api('obras?id=eq.'+borrador.id,{method:'DELETE',headers:{Prefer:'return=minimal'}});
   $('hoja').close();borrador=null;await leerObras();avisar('Obra borrada','Ya no se ve en la página.')}
  catch(z){$('ob-aviso').textContent='No se pudo borrar. Revisa la conexión.'}}});
