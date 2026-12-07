/* Datos del taller en Supabase: entrada, lectura y guardado.
   Usa variables y funciones definidas en taller.html (C, ESP, REGLAS, MSJ, SIL, dia, pintar, $, esc, avisar).
   Los datos de clientes viven solo en memoria; en el navegador queda únicamente la sesión. */
'use strict';
const SB=window.SUPABASE||{},TERMINA='@sanve.local',CLAVE_SESION='sanve-sesion';
let sesion=null;try{sesion=JSON.parse(localStorage.getItem(CLAVE_SESION))}catch(e){}
const pendientes=new Map();
let ajustesT=null;

function recordar(s){sesion=s;try{s?localStorage.setItem(CLAVE_SESION,JSON.stringify(s)):localStorage.removeItem(CLAVE_SESION)}catch(e){}}
async function token(tipo,cuerpo){
 const r=await fetch(SB.url+'/auth/v1/token?grant_type='+tipo,{method:'POST',headers:{apikey:SB.key,'Content-Type':'application/json'},body:JSON.stringify(cuerpo)});
 const j=await r.json().catch(()=>({}));
 if(!r.ok){const e=new Error(j.msg||'error');e.estado=r.status;throw e}
 recordar({access:j.access_token,refresh:j.refresh_token,vence:Date.now()+j.expires_in*1000})}
async function api(ruta,op={}){
 if(!sesion)throw new Error('sin sesión');
 if(Date.now()>sesion.vence-60000){try{await token('refresh_token',{refresh_token:sesion.refresh})}catch(e){if(e.estado===400||e.estado===401)salir();throw e}}
 const r=await fetch(SB.url+'/rest/v1/'+ruta,{...op,headers:{apikey:SB.key,Authorization:'Bearer '+sesion.access,'Content-Type':'application/json',...op.headers}});
 if(r.status===401){salir();throw new Error('sesión vencida')}
 if(!r.ok){const e=new Error('No se pudo conectar ('+r.status+')');e.estado=r.status;throw e}
 const t=await r.text();return t?JSON.parse(t):null}

/* La idea llega desde la página pública: se normaliza para que un envío raro no rompa el taller. */
function cliente(f){
 const envios=(f.envios||[]).slice().sort((a,b)=>b.creado.localeCompare(a.creado)),u=envios[0]||{};
 const idea=u.idea&&typeof u.idea==='object'?u.idea:null;
 const e=idea&&Object.hasOwn(ESP,idea.c)?idea.c:Object.hasOwn(ESP,f.espacio)?f.espacio:'cocina';
 return{id:f.id,token:f.token,cod:u.codigo||'',nombre:f.nombre,tel:f.telefono,zona:f.zona||'',etapa:f.etapa,e,idea,
  paso:f.proximo_paso||'Responder la idea',cuando:f.proximo_fecha?new Date(f.proximo_fecha+'T00:00'):dia(0),
  correo:f.correo||'',direccion:f.direccion||'',creado:new Date(f.creado),
  nota:f.notas||'',pedido:u.nota||'',hist:Array.isArray(f.historial)?f.historial.map(String):[]}}
const enlace=c=>new URL('mi-proyecto.html?t='+encodeURIComponent(c.token),location.href).href;

async function cargar(){
 await vaciar();
 const[l,a]=await Promise.all([api('clientes?select=*,envios(*)&order=creado.desc'),api('ajustes?select=datos')]);
 C=l.map(cliente);
 const d=a&&a[0]&&a[0].datos||{};
 if(d.mensajes)for(const k in MSJ)if(typeof d.mensajes[k]==='string')MSJ[k]=d.mensajes[k];
 if(Array.isArray(d.reglas))d.reglas.forEach((v,i)=>{if(REGLAS[i]&&Array.isArray(v))REGLAS[i].splice(2,4,...v)});
 if(Array.isArray(d.silencio))SIL=d.silencio}

function guardarCliente(c){
 clearTimeout((pendientes.get(c.id)||{}).t);
 pendientes.set(c.id,{c,t:setTimeout(()=>subir(c),700)})}
async function subir(c){
 clearTimeout((pendientes.get(c.id)||{}).t);pendientes.delete(c.id);
 try{await api('clientes?id=eq.'+encodeURIComponent(c.id),{method:'PATCH',headers:{Prefer:'return=minimal'},
   body:JSON.stringify({etapa:c.etapa,proximo_paso:c.paso,proximo_fecha:c.cuando.toLocaleDateString('sv'),notas:c.nota,historial:c.hist.slice(0,50)})})}
 catch(e){avisar('No se guardó','Revisa la conexión y vuelve a cambiarlo.')}}
function guardarAjustes(){clearTimeout(ajustesT);ajustesT=setTimeout(subirAjustes,700)}
async function subirAjustes(){
 clearTimeout(ajustesT);ajustesT=null;
 try{await api('ajustes',{method:'POST',headers:{Prefer:'resolution=merge-duplicates,return=minimal'},
   body:JSON.stringify({id:1,datos:{mensajes:MSJ,reglas:REGLAS.map(r=>r.slice(2)),silencio:SIL}})})}
 catch(e){avisar('No se guardó','Revisa la conexión y vuelve a cambiarlo.')}}
const vaciar=()=>Promise.all([...[...pendientes.values()].map(p=>subir(p.c)),...(ajustesT?[subirAjustes()]:[])]);

async function crear(v,form){
 let tel=v.tel.replace(/\D/g,'');if(tel.length===12&&tel.startsWith('57'))tel=tel.slice(2);
 const error=t=>{$('nf-error').textContent=t;form.querySelector('button').disabled=false};
 if(tel.length!==10)return error('El WhatsApp debe tener 10 dígitos.');
 form.querySelector('button').disabled=true;
 try{const[f]=await api('clientes',{method:'POST',headers:{Prefer:'return=representation'},
   body:JSON.stringify({nombre:v.nombre.trim(),telefono:tel,zona:v.zona.trim(),espacio:v.espacio,proximo_paso:'Responder',proximo_fecha:dia(0).toLocaleDateString('sv'),historial:[corta(new Date())+': registrado en el taller']})});
  C.unshift(cliente(f));$('hoja').close();ultimo=f.id;location.hash='c/'+f.id}
 catch(e){error(e.estado===409?'Ya hay un cliente con ese número.':'No se pudo guardar. Revisa la conexión.')}}
async function editar(id,v,form){
 let tel=v.tel.replace(/\D/g,'');if(tel.length===12&&tel.startsWith('57'))tel=tel.slice(2);
 const b=form.querySelector('button'),error=t=>{$('nf-error').textContent=t;b.disabled=false};
 if(tel.length!==10)return error('El WhatsApp debe tener 10 dígitos.');
 const d={nombre:v.nombre.trim(),telefono:tel,zona:v.zona.trim(),direccion:v.direccion.trim(),correo:v.correo.trim()};
 if(d.nombre.length<2)return error('Revisa el nombre.');
 if(d.correo&&!/^\S+@\S+\.\S+$/.test(d.correo))return error('Revisa el correo.');
 b.disabled=true;
 try{await api('clientes?id=eq.'+encodeURIComponent(id),{method:'PATCH',headers:{Prefer:'return=minimal'},body:JSON.stringify(d)});
  Object.assign(buscar(id),{nombre:d.nombre,tel,zona:d.zona,direccion:d.direccion,correo:d.correo});$('hoja').close();pintar()}
 catch(e){error(e.estado===409?'Ya hay un cliente con ese número.':'No se pudo guardar. Revisa la conexión.')}}
/* Copia de la lista para Excel. El apóstrofo evita que un dato se ejecute como fórmula. */
function descargar(){
 const celda=v=>{v=String(v??'');if(/^[=+\-@\t\r]/.test(v))v="'"+v;return '"'+v.replace(/"/g,'""')+'"'};
 const filas=[['Nombre','WhatsApp','Zona','Dirección','Correo','Etapa','Espacio','Cliente desde','Notas'],
  ...ordenados().map(c=>[c.nombre,c.tel,c.zona,c.direccion,c.correo,c.etapa,ESP[c.e],c.creado.toLocaleDateString('sv'),c.nota])];
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+filas.map(f=>f.map(celda).join(';')).join('\r\n')],{type:'text/csv;charset=utf-8'}));
 a.download='clientes-sanve-'+new Date().toLocaleDateString('sv')+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
 avisar('Lista descargada','Tiene datos personales: guárdala en un lugar seguro.')}
async function borrar(id){
 try{clearTimeout((pendientes.get(id)||{}).t);pendientes.delete(id);
  await api('clientes?id=eq.'+encodeURIComponent(id),{method:'DELETE',headers:{Prefer:'return=minimal'}});
  C=C.filter(c=>c.id!==id);ultimo=null;$('hoja').close();location.hash='clientes';pintar();avisar('Cliente borrado','Sus datos y diseños se eliminaron.')}
 catch(e){avisar('No se pudo borrar','Revisa la conexión.')}}

function entrada(mensaje){
 $('raiz').innerHTML=`<div class="acceso"><canvas aria-hidden="true"></canvas>
 <div class="firma"><b>SANVÉ</b><span>Interiores a tu medida</span></div>
 <p class="lema">Se ve antes.<em>Se vive después.</em></p>
 <form id="entrar"><img class="sello" src="iconos/favicon.svg" alt=""><h1>Tu taller</h1><p class="bajada">Entra para ver lo que hay por hacer.</p>
  <div class="campo"><input id="a-u" type="text" name="usuario" placeholder=" " required autocomplete="username" autocapitalize="none" spellcheck="false"><label for="a-u">Usuario</label></div>
  <div class="campo"><input id="a-c" type="password" name="clave" placeholder=" " required autocomplete="current-password"><label for="a-c">Clave</label><button type="button" class="ojo" aria-pressed="false">Ver</button></div>
  <button class="entrar">Entrar</button><p class="error" id="e-error" role="alert">${esc(mensaje||'')}</p></form></div>`;
 const caja=$('raiz').firstElementChild,f=$('entrar'),ojo=f.querySelector('.ojo');
 let escena=null;
 import('./acceso3d.js').then(m=>{if(caja.isConnected)escena=m.montar(caja.querySelector('canvas'))}).catch(()=>{});
 ojo.onclick=()=>{const ver=f.clave.type==='password';f.clave.type=ver?'text':'password';ojo.textContent=ver?'Ocultar':'Ver';ojo.setAttribute('aria-pressed',ver)};
 f.onsubmit=async e=>{e.preventDefault();const b=f.querySelector('.entrar'),u=f.usuario.value.trim().toLowerCase();b.disabled=true;b.textContent='Abriendo…';$('e-error').textContent='';
  try{await token('password',{email:u.includes('@')?u:u+TERMINA,password:f.clave.value});await cargar();
   caja.classList.add('entrando');if(escena)await escena.salir();pintar()}
  catch(x){b.disabled=false;b.textContent='Entrar';$('e-error').textContent=x.estado===400?'Usuario o clave incorrectos.':'No se pudo entrar. Revisa la conexión.'}}}
function salir(){
 if(sesion)fetch(SB.url+'/auth/v1/logout?scope=local',{method:'POST',headers:{apikey:SB.key,Authorization:'Bearer '+sesion.access}}).catch(()=>{});
 recordar(null);pendientes.clear();C=[];if($('hoja').open)$('hoja').close();entrada()}
async function cerrarSesion(){await vaciar();salir()}

/* Vuelve a leer sin pisar lo que se esté escribiendo. */
let leyendo=false;
async function refrescar(){
 if(!sesion||leyendo)return;leyendo=true;
 try{const antes=JSON.stringify(C);await cargar();
  const f=document.activeElement;
  if(JSON.stringify(C)!==antes&&!$('hoja').open&&!(f&&/^(INPUT|TEXTAREA|SELECT)$/.test(f.tagName)))pintar()}
 catch(e){if(sesion)avisar('Sin conexión','Puede que veas datos atrasados.')}
 finally{leyendo=false}}

function iniciar(){
 document.addEventListener('visibilitychange',()=>{document.hidden?vaciar():refrescar()});
 if(!SB.url){$('raiz').innerHTML='<p class="entrada">Falta configurar la conexión en supabase-config.js.</p>';return}
 if(sesion)cargar().then(pintar).catch(()=>entrada('Vuelve a entrar.'));else entrada()}
