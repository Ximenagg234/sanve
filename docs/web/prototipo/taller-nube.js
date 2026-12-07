/* Taller conectado a Supabase: entrada con usuario y clave, lectura y guardado.
   Usa variables y funciones definidas en taller.html (D, ETAPAS, dia, pintar, $, esc).
   Los datos de clientes viven solo en memoria; en el navegador queda únicamente la sesión. */
'use strict';
const SB=window.SUPABASE||{},REAL=!!(SB.url&&SB.key),TERMINA='@sanve.local',CLAVE_SESION='sanve-sesion';
let sesion=null;try{sesion=JSON.parse(localStorage.getItem(CLAVE_SESION))}catch(e){}
const pendientes=new Map();

function recordar(s){sesion=s;try{s?localStorage.setItem(CLAVE_SESION,JSON.stringify(s)):localStorage.removeItem(CLAVE_SESION)}catch(e){}}
async function token(tipo,cuerpo){
 const r=await fetch(SB.url+'/auth/v1/token?grant_type='+tipo,{method:'POST',headers:{apikey:SB.key,'Content-Type':'application/json'},body:JSON.stringify(cuerpo)});
 const j=await r.json().catch(()=>({}));
 if(!r.ok){const e=new Error(j.error_description||j.msg||'error');e.estado=r.status;throw e}
 recordar({access:j.access_token,refresh:j.refresh_token,vence:Date.now()+j.expires_in*1000})}
async function api(ruta,op={}){
 if(!sesion)throw new Error('sin sesión');
 if(Date.now()>sesion.vence-60000){try{await token('refresh_token',{refresh_token:sesion.refresh})}catch(e){if(e.estado===400||e.estado===401)salir();throw e}}
 const r=await fetch(SB.url+'/rest/v1/'+ruta,{...op,headers:{apikey:SB.key,Authorization:'Bearer '+sesion.access,'Content-Type':'application/json',...op.headers}});
 if(r.status===401){salir();throw new Error('sesión vencida')}
 if(!r.ok)throw new Error('No se pudo conectar ('+r.status+')');
 return r.status===204?null:r.json()}

/* La idea llega desde la página pública: se normaliza para que un envío raro no rompa el taller. */
function limpia(i){i=i&&typeof i==='object'?i:{};
 return{...i,espacio:String(i.espacio||'Diseño'),forma:String(i.forma||''),med:i.med&&typeof i.med==='object'?i.med:{},texto:typeof i.texto==='string'?i.texto:''}}
function cliente(f){
 const envios=(f.envios||[]).slice().sort((a,b)=>b.creado.localeCompare(a.creado)),u=envios[0]||{};
 return{id:f.id,cod:u.codigo||f.id,alias:envios.map(e=>e.codigo),nombre:f.nombre,tel:f.telefono,zona:f.zona||'',etapa:f.etapa,
  paso:f.proximo_paso||'Responder la solicitud',cuando:f.proximo_fecha?new Date(f.proximo_fecha+'T00:00').getTime():dia(0),
  fecha:new Date(u.creado||f.creado).getTime(),nota:f.notas||'',pedido:u.nota||'',idea:limpia(u.idea),
  hist:Array.isArray(f.historial)?f.historial.map(String):[]}}

async function cargar(){
 await vaciar();
 D.clientes=(await api('clientes?select=*,envios(*)&order=creado.desc')).map(cliente)}

function guardarCliente(c){
 clearTimeout((pendientes.get(c.id)||{}).t);
 pendientes.set(c.id,{c,t:setTimeout(()=>subir(c),700)})}
async function subir(c){
 clearTimeout((pendientes.get(c.id)||{}).t);pendientes.delete(c.id);
 try{await api('clientes?id=eq.'+encodeURIComponent(c.id),{method:'PATCH',headers:{Prefer:'return=minimal'},
   body:JSON.stringify({etapa:c.etapa,proximo_paso:c.paso,proximo_fecha:new Date(c.cuando).toLocaleDateString('sv'),notas:c.nota,historial:c.hist.slice(0,50)})});
  estado('Guardado')}
 catch(e){estado('No se guardó. Revisa la conexión y vuelve a cambiarlo.')}}
const vaciar=()=>Promise.all([...pendientes.values()].map(p=>subir(p.c)));
function estado(t){const e=$('estado');if(!e)return;e.textContent=t;e.hidden=false;clearTimeout(e._t);e._t=setTimeout(()=>e.hidden=true,t==='Guardado'?1500:6000)}

function entrada(mensaje){
 $('nav').hidden=true;
 $('m').innerHTML=`<form id="entrar" class="card" style="max-width:380px;margin:40px auto"><h1>Entrar al taller</h1>
 <label>Usuario<br><input name="usuario" required autocomplete="username" autocapitalize="none" style="width:100%"></label><br>
 <label>Clave<br><input name="clave" type="password" required autocomplete="current-password" style="width:100%"></label>
 <p class="sub" id="e-error" role="alert">${esc(mensaje||'')}</p><div class="ops"><button>Entrar</button></div></form>`;
 $('entrar').onsubmit=async e=>{e.preventDefault();const f=e.target,b=f.querySelector('button'),u=f.usuario.value.trim().toLowerCase();b.disabled=true;
  try{await token('password',{email:u.includes('@')?u:u+TERMINA,password:f.clave.value});await abrir()}
  catch(x){b.disabled=false;$('e-error').textContent=x.estado===400?'Usuario o clave incorrectos.':'No se pudo entrar. Revisa la conexión.'}}}
async function abrir(){
 await cargar();
 $('nav').hidden=false;$('salir').hidden=false;pintar()}
function salir(){
 if(sesion)fetch(SB.url+'/auth/v1/logout?scope=local',{method:'POST',headers:{apikey:SB.key,Authorization:'Bearer '+sesion.access}}).catch(()=>{});
 recordar(null);pendientes.clear();D.clientes=[];$('salir').hidden=true;entrada()}

async function refrescar(){
 if(!sesion)return;
 try{await cargar();if(!['ficha','cotizar','mas'].includes(ruta()[0]))pintar()}catch(e){estado('Sin conexión: puede que veas datos atrasados.')}}

function iniciar(){
 $('modo').textContent='Taller privado';
 $('salir').onclick=async()=>{await vaciar();salir()};
 document.addEventListener('visibilitychange',()=>{document.hidden?vaciar():refrescar()});
 if(sesion)abrir().catch(()=>entrada('Vuelve a entrar.'));else entrada()}
