/* Red primero: siempre la version nueva; la copia guardada solo sirve sin conexion. */
const CAJA='sanve-v2';
const BASE=['./','index.html','config.js','fotos.js','supabase-config.js','manifest.webmanifest','iconos/favicon.svg','iconos/icon-192.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CAJA).then(c=>c.addAll(BASE)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CAJA).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 if(new URL(e.request.url).hostname.endsWith('.supabase.co'))return; /* nunca guardar datos de clientes */
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const copia=r.clone();caches.open(CAJA).then(c=>c.put(e.request,copia))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});