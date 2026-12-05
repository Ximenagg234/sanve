/* Configurador "Diseña tu espacio". Script clásico para que funcione abriendo el archivo. */
window.CONFIG=function(h){
const {THREE,OrbitControls,RoomEnvironment,motor,ajustar,veta,io}=h;
const $=id=>document.getElementById(id),V=(x,y,z)=>new THREE.Vector3(x,y,z);
const quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
const cc=$('c-coc'),rc=motor(cc,.95),ec=new THREE.Scene(),cm=new THREE.PerspectiveCamera(40,1,.1,60);
io.observe(cc);rc.shadowMap.enabled=true;rc.shadowMap.type=THREE.PCFSoftShadowMap;
ec.background=new THREE.Color('#d8cebf');ec.environment=new THREE.PMREMGenerator(rc).fromScene(new RoomEnvironment(),.04).texture;ec.environmentIntensity=.55;
const sol=new THREE.DirectionalLight('#fff4e4',1.6);sol.position.set(4,5,5);sol.castShadow=true;sol.shadow.mapSize.set(1024,1024);Object.assign(sol.shadow.camera,{left:-6,right:6,top:6,bottom:-6});sol.shadow.bias=-.0005;ec.add(sol);
const ctr=new OrbitControls(cm,cc);ctr.enableDamping=true;ctr.enablePan=false;ctr.enableZoom=false;ctr.minPolarAngle=.7;ctr.maxPolarAngle=1.55;

/* ---------- materiales ---------- */
const ACABADOS={
 'Tono nogal':{t:veta('#5e4030','#1f1009')},'Tono roble':{t:veta('#b89a76','#6e5036')},'Tono roble gris':{t:veta('#a39a8c','#5c544a')},
 'Lino mate':{c:'#d9cfc0'},'Blanco':{c:'#eeebe5'},'Antracita':{c:'#3a3a3b'},'Verde salvia':{c:'#9aa58c'},'Arena':{c:'#b9ab98'},'Terracota':{c:'#a9674a'},'Azul niebla':{c:'#7f8f9c'},
 'Claro tipo piedra':{c:'#e6e1d8',r:.25},'Gris piedra':{c:'#8d8a86',r:.3},'Negro':{c:'#1d1c1b',r:.25},'Acero inoxidable':{c:'#c2c2c0',r:.28,m:.9},'Acero negro':{c:'#55565a',r:.3,m:.85},'Negro mate':{c:'#242424',r:.7},'Beige':{c:'#d8c7a8',r:.35},'Rojo vino':{c:'#6e2a2c',r:.3},'Herraje negro':{c:'#161514',r:.4},'Metálico':{c:'#c9c7c2',r:.25,m:1}};
const MADERAS=['Tono nogal','Tono roble','Tono roble gris','Antracita','Verde salvia','Lino mate','Blanco'];
const MUROS=['Lino mate','Blanco','Arena','Verde salvia','Terracota','Azul niebla'];
const HERR=['Herraje negro','Metálico'];
const cache={};
const mat=n=>cache[n]||=(()=>{const a=ACABADOS[n];return new THREE.MeshStandardMaterial({map:a.t||null,color:a.c||'#ffffff',roughness:a.r??.62,metalness:a.m??0})})();
const cf={};const fijo=(c,r=.5,m=0)=>cf[c+r+m]||=new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m});
const acero=fijo('#b9b9b7',.28,.9),negro=fijo('#151515',.2,.4),interior=fijo('#8d7760',.8),loza=fijo('#f6f3ec',.3),led=new THREE.MeshBasicMaterial({color:'#ffd9a3'});
const vidrio=new THREE.MeshStandardMaterial({color:'#cfe0e2',transparent:true,opacity:.22,roughness:.05,metalness:.3,depthWrite:false});
const espejo=fijo('#dfe6e8',.03,1),SUELO=fijo('#bfb3a2',.55);
const ROPA=['#d8cfc0','#7b6a58','#2f3a45','#a9674a','#8f9b84','#e9e4da','#4b3b30'];

/* ---------- piezas ---------- */
let escena,moviles=[],abierto=false,E,S;
function caja(g,w,hh,d,x,y,z,m){const o=new THREE.Mesh(new THREE.BoxGeometry(w,hh,d),m);o.position.set(x+w/2,y+hh/2,z+d/2);o.castShadow=o.receiveShadow=m!==vidrio;g.add(o);return o}
function cil(g,r,hh,x,y,z,m){const o=new THREE.Mesh(new THREE.CylinderGeometry(r,r,hh,18),m);o.position.set(x,y+hh/2,z);o.castShadow=true;g.add(o);return o}
const grupo=(g,x=0,y=0,z=0)=>{const n=new THREE.Group();n.position.set(x,y,z);g.add(n);return n};
const mover=(o,tipo,eje,delta)=>moviles.push({o,tipo,eje,a:o[tipo][eje],b:o[tipo][eje]+delta});
const col=k=>mat(S.col[k]);
const tiene=k=>S.nec.has(k);
function manija(g,x,y,z,w,hh){if(!tiene('presion'))caja(g,w,hh,.022,x,y,z,col('manija'))}
/* cajón: x,y esquina del frente; fondo = plano z del frente */
function cajon(g,x,y,w,hh,frente,m,carga,sale=.38){const c=grupo(g),d=Math.min(frente-.06,.48);caja(c,w-.008,hh-.008,.02,x+.004,y+.004,frente,m);manija(c,x+w*.275,y+hh-.05,frente+.02,w*.45,.014);
 if(carga){caja(c,w-.07,.015,d,x+.035,y+.02,frente-d,interior);[x+.035,x+w-.05].forEach(px=>caja(c,.015,hh*.55,d,px,y+.02,frente-d,interior));carga(c,x,y+.035,w,hh,frente-d)}mover(c,'position','z',sale);return c}
/* puerta batiente; lado -1 bisagra a la izquierda, 1 a la derecha */
function puerta(g,x,y,w,hh,z,m,lado=-1,cara){const px=lado<0?x:x+w,c=grupo(g,px,0,z),dx=lado<0?.004:-w+.004;caja(c,w-.008,hh-.008,.02,dx,y+.004,0,m);
 if(cara)caja(c,w-.08,hh-.1,.004,dx+.036,y+.054,.021,cara);manija(c,lado<0?w-.05:-w+.036,y+hh*.5-.09,.022,.014,.18);mover(c,'rotation','y',lado*1.5);return c}
function elevable(g,x,y,w,hh,z,m){const c=grupo(g,0,y+hh,z);caja(c,w-.008,hh-.008,.018,x+.004,-hh+.004,0,m);manija(c,x+w/2-.09,-hh+.04,.018,.18,.014);mover(c,'rotation','x',-1.35)}
function cuelga(g,x,y,w,largo,z){caja(g,w,.018,.018,x,y,z,acero);let i=0;for(let px=x+.04;px<x+w-.05;px+=.062,i++){caja(g,.032,largo-(i%3)*.05,.36,px,y-largo+(i%3)*.05-.03,z-.17,fijo(ROPA[i%7],.9));caja(g,.006,.04,.006,px+.013,y-.03,z,acero)}}
function zapatos(g,x,y,w,z){for(let px=x+.04;px<x+w-.2;px+=.24){const m=fijo(ROPA[Math.round(px*9)%7],.6);[0,.09].forEach(d=>caja(g,.07,.07,.24,px+d,y,z,m))}}
function libros(g,x,y,w,z){let i=0;for(let px=x+.03;px<x+w-.08;px+=.045,i++)caja(g,.032,.18+(i%4)*.025,.16,px,y,z,fijo(ROPA[(i*3)%7],.8))}
function planta(g,x,y,z){cil(g,.06,.1,x,y,z,fijo('#b88a6a',.8));for(let i=0;i<9;i++){const e=new THREE.Mesh(new THREE.SphereGeometry(.045,8,8),fijo('#5f7350',.9));e.position.set(x+Math.cos(i*2.1)*.06,y+.14+(i%3)*.04,z+Math.sin(i*2.1)*.06);g.add(e)}}
function casco(g,x,y,w,hh,d,m,fondo=interior){caja(g,w,.018,d,x,y,0,m);caja(g,w,.018,d,x,y+hh-.018,0,m);caja(g,.018,hh,d,x,y,0,m);caja(g,.018,hh,d,x+w-.018,y,0,m);caja(g,w,hh,.015,x,y,0,fondo)}
function cuarto(w,hondo,muro){caja(escena,w+.9,.05,hondo+.1,-.45,-.05,-.1,SUELO);caja(escena,w+.9,2.8,.1,-.45,0,-.1,muro)}

/* ---------- COCINA ---------- */
/* ancho que ocupa cada tipo de nevera */
const NEVERAS={'Congelador abajo':.75,'Congelador arriba':.7,'Nevecón dos puertas':.94,'Puertas francesas':.92,'Panelada (oculta)':.7};
function nevera(x,W){const t=S.nev,oculta=t==='Panelada (oculta)',M=oculta?col('bajos'):col('nevera');
 const claro=!oculta&&['Acero negro','Negro mate','Rojo vino'].includes(S.col.nevera),T=oculta?col('manija'):claro?acero:negro;
 const x0=x+.02,w=W-.04,y0=.02,H=1.82,z=.6;
 casco(escena,x0,y0,w,H,z,M,loza);
 const comida=(px,py,an)=>{for(let i=0,p=px+.07;p<px+an-.05;p+=.11,i++)cil(escena,.035,.09+(i%3)*.045,p,py,.36,fijo(['#a4502c','#c79a3a','#5f6b3d','#e9e4da','#7f8f9c'][i%5],.6))};
 const repisas=(px,an,ys)=>ys.forEach(py=>{caja(escena,an-.04,.012,.52,px+.02,py,.03,vidrio);comida(px,py+.012,an)});
 const hoja=(px,py,an,al,lado,mx,my,mh)=>{const bx=lado<0?px:px+an,g=grupo(escena,bx,0,z),dx=lado<0?.003:-an+.003;caja(g,an-.006,al-.006,.045,dx,py+.003,0,M);if(!oculta||!tiene('presion'))caja(g,.02,mh,.025,mx-bx,my,.05,T);mover(g,'rotation','y',lado*1.45);return g};
 const gaveta=(py,al)=>{const g=grupo(escena);caja(g,w-.006,al-.006,.045,x0+.003,py+.003,z,M);if(!oculta||!tiene('presion'))caja(g,w*.6,.022,.025,x0+w*.2,py+al-.08,z+.05,T);caja(g,w-.07,.015,.45,x0+.035,py+.06,z-.46,interior);[x0+.035,x0+w-.05].forEach(p=>caja(g,.015,al*.5,.45,p,py+.06,z-.46,loza));mover(g,'position','z',.38)};
 const sep=py=>caja(escena,w,.03,z,x0,py,0,M);
 if(t==='Nevecón dos puertas'){const a=w*.42,b=w-a,m=x0+a;caja(escena,.03,H,z,m-.015,y0,0,M);
  repisas(x0,a,[.35,.65,.95,1.25,1.55]);repisas(m,b,[.4,.8,1.15,1.5]);
  const g=hoja(x0,y0,a,H,-1,m-.06,.65,.8);caja(g,a*.62,.36,.008,a*.16,1.12,.046,negro);caja(g,a*.4,.04,.012,a*.27,1.16,.054,acero);
  hoja(m,y0,b,H,1,m+.04,.65,.8)}
 else if(t==='Puertas francesas'){const c=.66,m=x0+w/2;sep(c);repisas(x0,w,[.98,1.28,1.58]);
  hoja(x0,c,w/2,y0+H-c,-1,m-.055,.9,.65);hoja(m,c,w/2,y0+H-c,1,m+.035,.9,.65);gaveta(y0,c-y0)}
 else if(t==='Congelador arriba'){const c=1.28;sep(c);repisas(x0,w,[.35,.65,.95,1.56]);
  hoja(x0,y0,w,c-y0,1,x0+.07,.7,.45);hoja(x0,c,w,y0+H-c,1,x0+.07,c+.08,.28)}
 else{const c=.66;sep(c);repisas(x0,w,[.98,1.28,1.58]);
  hoja(x0,c,w,y0+H-c,1,x0+.07,.95,oculta?.3:.6);gaveta(y0,c-y0)}
 caja(escena,W,.28,.58,x,1.87,0,col('altos'))}
const frenteB=.56;
function cargaOllas(c,x,y,w,hh,z){for(let i=0;i<2;i++){const px=x+w*(.28+.44*i);cil(c,Math.min(w*.17,.14),hh*.45,px,y,z+.28,acero);cil(c,.018,.025,px,y+hh*.45,z+.28,negro)}}
function cargaCubiertos(c,x,y,w,hh,z){if(tiene('cubertero')){for(let j=0;j<=5;j++)caja(c,.01,.045,.4,x+.05+j*(w-.11)/5,y,z+.04,mat('Tono roble'))}for(let j=0;j<5;j++)caja(c,.022,.012,.28,x+.08+j*(w-.11)/5,y,z+.09,acero)}
function modulo(g,tipo,x,w){const B=col('bajos');caja(g,w,.1,.5,x,0,0,negro);
 if(tipo==='especias'){const c=grupo(g);caja(c,w-.008,.752,.02,x+.004,.104,frenteB+.02,B);manija(c,x+w/2-.007,.5,frenteB+.04,.014,.3);
  for(let n=0;n<3;n++){caja(c,w-.05,.012,.5,x+.025,.16+n*.23,.08,acero);[x+.025,x+w-.033].forEach(px=>caja(c,.008,.06,.5,px,.17+n*.23,.08,acero));for(let j=0;j<5;j++){cil(c,.03,.11,x+w/2,.172+n*.23,.14+j*.095,fijo(['#a4502c','#c79a3a','#5f6b3d','#7b3b2e','#d8c9a8'][(j+n)%5]));cil(c,.031,.02,x+w/2,.282+n*.23,.14+j*.095,negro)}}mover(c,'position','z',.45);return}
 if(tipo==='despensa'){const c=grupo(g);caja(c,w-.008,2.02,.02,x+.004,.104,frenteB+.02,B);manija(c,x+w/2-.007,.9,frenteB+.04,.014,.45);for(let n=0;n<6;n++){caja(c,w-.05,.012,.5,x+.025,.16+n*.32,.08,acero);for(let j=0;j<4;j++)cil(c,.05,.16+(n%2)*.06,x+w/2,.172+n*.32,.16+j*.12,fijo(ROPA[(n+j)%7],.7))}mover(c,'position','z',.46);caja(g,.018,2.02,.56,x,.1,0,B);caja(g,.018,2.02,.56,x+w-.018,.1,0,B);caja(g,w,.018,.56,x,2.11,0,B);return}
 casco(g,x,.1,w,.76,.56,B);
 if(tipo==='ollas'){cajon(g,x,.1,w,.38,frenteB,B,cargaOllas);cajon(g,x,.48,w,.38,frenteB,B,cargaOllas,.28)}
 else if(tipo==='sink'){const s=Math.min(.55,w-.16);
  if(tiene('basura')){const c=grupo(g);caja(c,w/2-.008,.752,.02,x+.004,.104,frenteB+.02,B);manija(c,x+w/4-.09,.78,frenteB+.04,.18,.014);caja(c,w/2-.06,.012,.46,x+.03,.14,.1,acero);[.12,.34].forEach((d,i)=>caja(c,w/2-.09,.4,.2,x+.045,.155,d,fijo(i?'#5f7350':'#4a4a4c',.6)));mover(c,'position','z',.45)}
  else puerta(g,x,.1,w/2,.76,frenteB+.02,B,-1);
  puerta(g,x+w/2,.1,w/2,.76,frenteB+.02,B,1);caja(g,s,.008,.38,x+(w-s)/2,.901,.12,acero);cil(g,.018,.3,x+w/2,.9,.08,negro);caja(g,.025,.025,.2,x+w/2-.012,1.18,.08,negro)}
 else{cajon(g,x,.1,w,.2533,frenteB,B,null,.16);cajon(g,x,.353,w,.2533,frenteB,B,null,.26);cajon(g,x,.606,w,.254,frenteB,B,cargaCubiertos)}
 if(tipo==='estufa'){const s=Math.min(.6,w-.04);caja(g,s,.012,.46,x+(w-s)/2,.901,.07,negro);[[-.14,.19],[.14,.19],[-.14,.4],[.14,.4]].forEach(([a,b])=>cil(g,.065,.012,x+w/2+a,.912,b,fijo('#444',.4,.8)))}}
function alto(g,tipo,x,w){const A=col('altos');
 if(tipo==='campana'){caja(g,w-.02,.08,.45,x+.01,1.55,0,negro);caja(g,.26,.52,.26,x+w/2-.13,1.63,0,negro);return}
 if(tipo==='vinos'){casco(g,x,1.45,w,.7,.35,A);const n=Math.max(2,Math.floor(w/.15));for(let i=1;i<n;i++)caja(g,.012,.68,.33,x+i*w/n,1.46,0,A);for(let j=1;j<5;j++)caja(g,w,.012,.33,x,1.45+j*.14,0,A);for(let i=0;i<n;i++)for(let j=0;j<5;j++)if((i+j)%2){const b=cil(g,.042,.3,0,0,0,fijo('#27382a',.15,.3));b.rotation.x=Math.PI/2;b.position.set(x+(i+.5)*w/n,1.51+j*.138,.18)}return}
 casco(g,x,1.45,w,.7,.34,A,A);caja(g,w-.04,.012,.3,x+.02,1.79,.02,A);
 const platos=f=>{for(let px=x+.07;px<x+w-.06;px+=.055){const p=cil(g,.11-f*.015,.012,px,0,0,loza);p.position.set(px,1.585+f*.34,.18);p.rotation.z=Math.PI/2}};
 if(tipo==='platos'){platos(0);platos(1);if(tiene('escurridor')){caja(g,w-.04,.008,.3,x+.02,1.47,.02,acero)}return}
 [1.47,1.81].forEach(y=>{for(let px=x+.09;px<x+w-.07;px+=.12)cil(g,.035,.12,px,y,.18,loza)});
 if(tiene('elevable'))elevable(g,x,1.45,w,.7,.34,A);else puerta(g,x,1.45,w,.7,.34,A,-1)}
function repartir(ini,fin,pedidos){const out=[],fuera=[];let x=ini;for(const [t,w] of pedidos){if(x+w<=fin+.001){out.push([t,x,w]);x+=w}else fuera.push([t,w])}
 const libre=fin-x;if(libre>=.28){const n=Math.max(1,Math.round(libre/.6));for(let i=0;i<n;i++)out.push(['cajonera',x+i*libre/n,libre/n])}else if(libre>.001&&out.length)out[out.length-1][2]+=libre;return{out,fuera}}
function cocina(){const L=S.forma==='En L',A=S.med.a,Bl=S.med.b,anev=NEVERAS[S.nev],torre=tiene('horno')?.62:0,desp=tiene('despensa')?.42:0,fin=A-anev-torre-desp,hondo=L?Bl+.6:2.8;
 caja(escena,A+.9,.05,hondo,-.1,-.05,-.1,SUELO);caja(escena,A+.9,2.7,.1,-.1,0,-.1,col('muro'));caja(escena,.1,2.7,hondo,-.1,0,0,col('muro'));
 nevera(A-anev,anev);
 if(torre){const x=fin+desp;caja(escena,torre,2.13,.58,x,.02,0,col('bajos'));[.9,1.36].forEach(y=>{caja(escena,torre-.07,.4,.02,x+.035,y,.58,negro);caja(escena,torre-.2,.016,.025,x+.1,y+.34,.6,acero)})}
 const pa=[['sink',.8]];if(!L)pa.push(['estufa',.65]);if(tiene('ollas'))pa.push(['ollas',.8]);if(tiene('especias'))pa.push(['especias',.24]);
 const ra=repartir(L?.62:0,fin,pa);let fuera=ra.fuera,rb={out:[]};if(L){rb=repartir(0,Bl-.6,[['estufa',.65],...fuera]);fuera=rb.fuera}
 const tramo=(g,mods,ini,largo)=>{mods.forEach(([t,x,w])=>modulo(g,t,x,w));caja(g,largo,.04,.63,ini,.86,0,col('meson'));caja(g,largo,.55,.015,ini,.9,0,col('pared'))};
 let platos=tiene('platos'),vinos=tiene('vinos');
 const altos=(g,mods)=>mods.forEach(([t,x,w])=>{if(t==='estufa')return alto(g,'campana',x,w);let tipo='puerta';if(w>=.4){if(platos){tipo='platos';platos=false}else if(vinos&&t!=='sink'){tipo='vinos';vinos=false}}alto(g,tipo,x,w);if(tiene('luz'))caja(g,w-.04,.008,.02,x+.02,1.442,.27,led)});
 const ga=grupo(escena);tramo(ga,ra.out,0,fin);if(desp)modulo(ga,'despensa',fin,desp);altos(ga,ra.out);
 if(L){caja(ga,.35,.7,.35,0,1.45,0,col('altos'));
  if(tiene('esquinero')){caja(ga,.6,.018,.56,0,.1,0,col('bajos'));const eje=grupo(ga,.34,0,.34);[.22,.54].forEach(y=>{cil(eje,.25,.015,0,y,0,acero);for(let i=0;i<4;i++)cil(eje,.065,.13+(i%2)*.05,Math.cos(i*1.6)*.15,y+.015,Math.sin(i*1.6)*.15,fijo(ROPA[i+1],.5))});cil(eje,.015,.76,0,.1,0,acero);mover(eje,'rotation','y',3.4)}
  else caja(ga,.6,.76,.56,0,.1,0,col('bajos'));
  const gb=grupo(escena,0,0,Bl);gb.rotation.y=Math.PI/2;tramo(gb,rb.out,0,Bl-.6);altos(gb,rb.out)}
 const n={ollas:'gavetas para ollas',especias:'condimentero',estufa:'estufa',sink:'lavaplatos'};
 const falta=[...fuera.map(f=>n[f[0]]),...(platos?['platero']:[]),...(vinos?['cava']:[]),...(tiene('esquinero')&&!L?['esquinero (solo cocina en L)']:[])];
 return{falta,cx:A*.45,cy:1.05,cz:L?Bl*.3:.3,ancho:Math.max(A,L?Bl:2.4),az:.55,lim:[-.15,1.35]}}

/* ---------- CLÓSET ---------- */
function closet(){const W=S.med.a,H=S.med.h,d=.58,M=col('mueble'),I=col('interior');cuarto(W,1.9,col('muro'));
 casco(escena,0,0,W,H,d,M,I);caja(escena,W,.018,d,0,H-.46,0,M);
 const quiere=[];if(tiene('largo'))quiere.push('largo');if(tiene('camisas'))quiere.push('camisas');if(tiene('zapatos'))quiere.push('zapatos');if(tiene('doblada'))quiere.push('doblada');if(tiene('accesorios')||tiene('pantalon'))quiere.push('cajones');
 const max=Math.max(2,Math.floor(W/.55)),dentro=quiere.slice(0,max),falta=quiere.slice(max);while(dentro.length<Math.min(max,Math.max(2,Math.round(W/.75))))dentro.push(dentro.length%2?'doblada':'camisas');
 const w=W/dentro.length,techo=H-.46;
 dentro.forEach((t,i)=>{const x=i*w;if(i)caja(escena,.018,H,d,x-.009,0,0,I);
  if(tiene('luz'))caja(escena,w-.05,.008,.015,x+.025,techo-.012,d-.1,led);
  if(t==='largo'){const g=grupo(escena);cuelga(g,x+.03,techo-.12,w-.06,1.25,.3);if(tiene('abatible'))mover(g,'position','z',.12);zapatos(escena,x,.03,w,.2)}
  if(t==='camisas'){const g=grupo(escena);cuelga(g,x+.03,techo-.1,w-.06,.72,.3);if(tiene('abatible')){mover(g,'position','y',-.45);mover(g,'position','z',.42)}cuelga(escena,x+.03,.92,w-.06,.72,.3)}
  if(t==='zapatos')for(let y=.12;y<techo-.2;y+=.21){const r=grupo(escena,0,y,.3);r.rotation.x=.22;caja(r,w-.04,.015,.42,x+.02,0,-.21,I);zapatos(r,x,.016,w,-.12)}
  if(t==='doblada')for(let y=.34;y<techo-.15;y+=.34){caja(escena,w-.03,.018,.52,x+.015,y,.01,I);for(let px=x+.05;px<x+w-.26;px+=.28)for(let k=0;k<4;k++)caja(escena,.23,.045,.32,px,y+.019+k*.047,.1,fijo(ROPA[(k+Math.round(px*7))%7],.9))}
  if(t==='cajones'){for(let k=0;k<4;k++)cajon(escena,x+.012,.04+k*.21,w-.024,.21,d-.04,M,(c,x,y,w,hh,z)=>{if(tiene('accesorios')){for(let j=0;j<4;j++){caja(c,.008,.05,.38,x+.06+j*(w-.1)/4,y,z+.03,I);caja(c,.05,.025,.05,x+.1+j*(w-.1)/4,y,z+.3,fijo('#c9a45c',.25,.9))}}},.2+k*.06);
   if(tiene('pantalon')){const g=grupo(escena);caja(g,w-.05,.015,.015,x+.025,1.5,.45,acero);for(let px=x+.07;px<x+w-.07;px+=.085){caja(g,.012,.012,.42,px,1.5,.05,acero);caja(g,.04,.55,.34,px-.014,.95,.09,fijo(ROPA[Math.round(px*11)%7],.9))}mover(g,'position','z',.42)}
   else cuelga(escena,x+.03,techo-.1,w-.06,.7,.3)}
  if(tiene('maletas'))caja(escena,Math.min(w-.12,.62),.3,.42,x+.06,techo+.03,.08,fijo(ROPA[(i*2+2)%7],.5));
  if(tiene('cesto')&&i===0){const g=grupo(escena);caja(g,w-.1,.42,.4,x+.05,.04,.14,fijo('#b99f7e',.95));mover(g,'position','z',.4)}});
 if(S.forma==='Batientes'){const n=Math.max(2,Math.round(W/.5)),p=W/n;for(let i=0;i<n;i++){puerta(escena,i*p,0,p,techo,d,col('puertas'),i%2?1:-1,tiene('espejo')&&i===1?espejo:null);puerta(escena,i*p,techo,p,H-techo,d,col('puertas'),i%2?1:-1)}}
 if(S.forma==='Corredizas'){const n=W>2.8?3:2,p=W/n;for(let i=0;i<n;i++){const c=grupo(escena,0,0,d+(i%2)*.028);caja(c,p+.02,techo-.02,.022,i*p-.01,.01,0,col('puertas'));if(tiene('espejo')&&i===1)caja(c,p-.12,techo-.18,.004,i*p+.06,.09,.023,espejo);manija(c,i*p+(i%2?.04:p-.06),.9,.024,.016,.35);if(i%2===0)mover(c,'position','x',i?-(p*.9):p*.9)}const n2=n;for(let i=0;i<n2;i++)puerta(escena,i*p,techo,p,H-techo,d,col('puertas'),i%2?1:-1)}
 const nm={largo:'ropa larga',camisas:'doble colgador',zapatos:'zapatera',doblada:'entrepaños',cajones:'cajonera'};
 return{falta:falta.map(f=>nm[f]),cx:W/2,cy:H/2,cz:.3,ancho:Math.max(W,H),az:.3,lim:[-.8,.8]}}

/* ---------- SALA DE TV ---------- */
function sala(){const W=S.med.a,M=col('mueble'),tv={'TV 50"':1.12,'TV 65"':1.45,'TV 75"':1.68}[S.forma],th=tv*.57;cuarto(W,2,col('muro'));
 const torres=[];if(tiene('libros'))torres.push('libros');if(tiene('bar'))torres.push('bar');
 const tw=.55,x0=torres.length?tw:0,x1=W-(torres.length>1?tw:0),cw=x1-x0,cxx=(x0+x1)/2,pw=Math.min(cw,Math.max(tv+.35,cw*.82));
 if(S.col.panel!=='Sin panel'){for(let px=cxx-pw/2;px<cxx+pw/2-.03;px+=.075)caja(escena,.048,1.9,.035,px,.5,0,col('panel'))}
 if(tiene('luz'))caja(escena,Math.min(tv,cw)-.08,th-.08,.008,cxx-Math.min(tv,cw)/2+.04,1.02,.04,led);
 const pantalla=Math.min(tv,cw-.04);caja(escena,pantalla,th,.035,cxx-pantalla/2,.98,.075,negro);
 const base=tiene('flotante')?.2:.06,n=Math.max(2,Math.round(cw/.62)),w=cw/n;
 if(!tiene('flotante'))[x0+.08,x1-.12].forEach(px=>caja(escena,.04,.06,.35,px,0,.05,negro));
 caja(escena,cw,.035,.47,x0,base+.38,0,col('tapa'));
 for(let i=0;i<n;i++){const x=x0+i*w;casco(escena,x,base,w,.38,.43,M,M);
  const abiertoM=tiene('juegos')&&i===Math.floor(n/2);
  if(abiertoM){caja(escena,w-.04,.37,.004,x+.02,base+.005,.017,interior);caja(escena,.26,.07,.24,x+w/2-.13,base+.02,.1,negro);caja(escena,.1,.04,.07,x+w/2-.05,base+.095,.27,loza)}
  else if(tiene('cerrado')||i%2===0)puerta(escena,x,base,w,.38,.43,M,i%2?1:-1);
  else cajon(escena,x,base,w,.38,.43,M,(c,x,y,w,hh,z)=>caja(c,w*.5,.05,.2,x+w*.25,y,z+.1,fijo('#33445a')),.25)}
 if(tiene('cables'))caja(escena,.09,.55,.02,cxx-.045,.45,.04,col('muro'));else[-.12,0,.1].forEach(d=>{const c=cil(escena,.006,.56,cxx+d,.44,.5,negro);c.position.z=.09})
 ;if(tiene('repisas'))[1.9,2.22].forEach((y,i)=>{const px=x0+(i?cw*.45:.05),rw=cw*.45;caja(escena,rw,.03,.22,px,y,0,col('tapa'));planta(escena,px+.12,y+.03,.11);libros(escena,px+.24,y+.03,rw*.5,.03);if(tiene('luz'))caja(escena,rw-.06,.006,.012,px+.03,y-.006,.18,led)});
 torres.forEach((t,i)=>{const x=i?W-tw:0;casco(escena,x,.06,tw,2.2,.34,M,t==='bar'?col('tapa'):interior);for(let y=.72;y<2.2;y+=.36){caja(escena,tw-.03,.018,.32,x+.015,y,.01,M);if(t==='libros')libros(escena,x,y+.02,tw,.08);else{for(let px=x+.1;px<x+tw-.06;px+=.12)cil(escena,.032,.24,px,y+.02,.16,fijo('#27382a',.15,.3));if(tiene('luz'))caja(escena,tw-.06,.006,.012,x+.03,y+.35,.28,led)}}
  puerta(escena,x,.06,tw,.66,.34,M,i?1:-1);if(t==='bar'){puerta(escena,x,.72,tw,1.54,.34,vidrio,i?1:-1)}});
 if(!torres.length)planta(escena,x0+.2,base+.42,.22);
 return{falta:pantalla<tv-.01?['el televisor elegido (amplía el ancho)']:[],cx:W/2,cy:1.15,cz:.2,ancho:Math.max(W,2.4),az:.25,lim:[-.8,.8]}}

/* ---------- HABITACIÓN ---------- */
function habitacion(){const W=S.med.a,M=col('mueble'),T=col('textil'),bw={Sencilla:1.0,Doble:1.4,Queen:1.6,King:2.0}[S.forma],largo=1.95,x=(tiene('escritorio')||tiene('tocador'))?.3:(W-bw)/2;cuarto(W,2.7,col('muro'));
 const falta=[];
 /* cabecero */
 if(tiene('tapizado')){const n=Math.round((bw+.2)/.22),p=(bw+.2)/n;for(let i=0;i<n;i++)caja(escena,p-.012,.85,.09,x-.1+i*p,.42,0,col('cabecero'))}else caja(escena,bw+.2,.9,.05,x-.1,.35,0,M);
 if(tiene('luz'))caja(escena,bw+.2,.012,.012,x-.1,1.3,.015,led);
 const by=.1;
 if(tiene('bajocama')&&!tiene('baul')){caja(escena,bw-.04,.3,largo-.04,x+.02,by,.1,interior);[0,1].forEach(i=>{const c=grupo(escena);caja(c,.02,.25,.8,x-.002,by+.03,.25+i*.86,M);caja(c,.55,.015,.76,x+.02,by+.05,.27+i*.86,interior);manija(c,x-.024,by+.2,.5+i*.86,.022,.014);mover(c,'position','x',-.45)})}
 else casco(escena,x,by,bw,.3,largo,M,M),caja(escena,bw,.3,.02,x,by,largo,M);
 const colchon=grupo(escena,0,.4,.08);caja(colchon,bw,.04,largo-.02,x,0,0,M);caja(colchon,bw-.03,.2,largo-.06,x+.015,.04,.02,loza);caja(colchon,bw+.01,.215,largo*.62,x-.005,.04,largo*.37,T);
 for(let i=0,n=bw>1.2?2:1;i<n;i++)caja(colchon,bw/n-.14,.12,.34,x+.07+i*bw/n,.24,.1,loza);
 if(tiene('baul')){mover(colchon,'rotation','x',-.6);for(let i=0;i<3;i++)caja(escena,bw/3-.08,.2,.9,x+.05+i*bw/3,by+.02,.5,fijo(ROPA[i+1],.9))}
 if(tiene('mesas')){const lados=[x+bw+.18];if(x>.55)lados.push(x-.63);lados.forEach(px=>{if(px+.45>W+.4)return;casco(escena,px,.18,.45,.36,.4,M,M);cajon(escena,px,.18,.45,.18,.4,M,null,.18);cil(escena,.015,.22,px+.22,.54,.18,col('manija'));cil(escena,.09,.14,px+.22,.74,.18,led)})}
 const libre=W-(x+bw+(tiene('mesas')?.75:.2));
 const zona=[];if(tiene('escritorio'))zona.push('escritorio');if(tiene('tocador'))zona.push('tocador');
 let zx=W-libre+.05;const zw=Math.min(1.1,(libre-.05)/Math.max(1,zona.length)-.06);
 zona.forEach(z=>{if(zw<.55){falta.push(z);return}caja(escena,zw,.04,.5,zx,.74,0,M);caja(escena,.03,.74,.45,zx+zw-.03,0,0,M);cajon(escena,zx,.56,zw*.45,.18,.45,M,null,.22);
  if(z==='escritorio'){caja(escena,.5,.3,.025,zx+zw*.3,.9,.1,negro);caja(escena,.04,.12,.04,zx+zw*.3+.23,.78,.1,negro);caja(escena,.34,.012,.13,zx+zw*.25,.78,.28,loza)}
  else{caja(escena,zw*.7,.75,.02,zx+zw*.15,.92,0,espejo);if(tiene('luz'))caja(escena,zw*.7+.05,.8,.006,zx+zw*.15-.025,.895,0,led);for(let i=0;i<5;i++)cil(escena,.025,.07+(i%3)*.04,zx+.1+i*.08,.78,.15,fijo(ROPA[i],.2))}
  cil(escena,.17,.06,zx+zw*.6,.43,.72,T);cil(escena,.02,.43,zx+zw*.6,0,.72,negro);zx+=zw+.08});
 if(tiene('repisas'))[1.55,1.9].forEach((y,i)=>{caja(escena,bw*.8,.03,.2,x+i*bw*.2,y,0,M);libros(escena,x+i*bw*.2,y+.03,bw*.4,.02);planta(escena,x+i*bw*.2+bw*.62,y+.03,.1)});
 return{falta,cx:W/2,cy:.75,cz:.8,ancho:Math.max(W,2.8),az:.45,lim:[-.9,1]}}

/* ---------- BAÑO ---------- */
function bano(){const W=S.med.a,M=col('mueble'),torre=tiene('columna')?.36:0,falta=[];const ducha=tiene('ducha')?.95:0,total=W+torre+ducha;cuarto(total,1.5,col('pared'));
 let dos=tiene('dos');if(dos&&W<1.2){dos=false;falta.push('dos lavamanos (necesitan 1.2 m)')}
 const base=tiene('flotante')?.38:.1,alto=.84-base,n=Math.max(1,Math.round(W/.5)),w=W/n;
 if(!tiene('flotante'))caja(escena,W,.1,.4,0,0,0,negro);
 for(let i=0;i<n;i++){const x=i*w;casco(escena,x,base,w,alto,.46,M,M);if(tiene('cesto')&&i===n-1){const c=grupo(escena);caja(c,w-.008,alto-.008,.02,x+.004,base+.004,.46,M);manija(c,x+w/2-.09,base+alto-.05,.48,.18,.014);caja(c,w-.08,alto*.7,.36,x+.04,base+.04,.09,fijo('#b99f7e',.95));mover(c,'position','z',.4)}
  else if(i%2){puerta(escena,x,base,w,alto,.46,M,1)}else{cajon(escena,x,base,w,alto/2,.46,M,(c,x,y,w,hh,z)=>{for(let j=0;j<4;j++)cil(c,.03,.1,x+.1+j*(w-.18)/3,y,z+.25,fijo(ROPA[j+1],.2))},.25);cajon(escena,x,base+alto/2,w,alto/2,.46,M,(c,x,y,w,hh,z)=>caja(c,w-.16,.06,.25,x+.08,y,z+.1,loza),.34)}}
 caja(escena,W+.02,.05,.5,-.01,.84,0,col('meson'));
 const lavas=dos?[W*.27,W*.73]:[W/2];
 lavas.forEach(px=>{if(S.forma==='Lavamanos sobrepuesto'){cil(escena,.19,.13,px,.89,.25,loza);cil(escena,.16,.004,px,1.02,.25,fijo('#d7d2c9',.15))}else{caja(escena,.44,.006,.32,px-.22,.891,.1,loza);caja(escena,.38,.004,.26,px-.19,.897,.13,fijo('#cdc8bf',.15))}
  cil(escena,.016,.27,px,.89,.05,col('griferia'));caja(escena,.022,.022,.15,px-.011,1.14,.05,col('griferia'));
  const mw=dos?Math.min(.6,W*.4):Math.min(.9,W*.75);
  if(tiene('gabinete')){casco(escena,px-mw/2,1.33,mw,.7,.14,M,M);[1.56,1.8].forEach(y=>{caja(escena,mw-.03,.012,.12,px-mw/2+.015,y,.01,M);for(let j=0;j<4;j++)cil(escena,.025,.1,px-mw/2+.08+j*(mw-.14)/3,y+.012,.07,fijo(ROPA[j+2],.2))});puerta(escena,px-mw/2,1.33,mw,.7,.14,M,-1,espejo)}else caja(escena,mw,.8,.025,px-mw/2,1.27,0,espejo);
  if(tiene('luz'))caja(escena,mw+.07,tiene('gabinete')?.77:.87,.006,px-mw/2-.035,tiene('gabinete')?1.295:1.235,0,led)});
 if(torre){casco(escena,W+.02,.2,torre-.04,1.9,.32,M);for(let y=.55;y<1.9;y+=.34){caja(escena,torre-.06,.015,.3,W+.03,y,.01,M);for(let k=0;k<3;k++)caja(escena,torre-.12,.05,.22,W+.06,y+.016+k*.052,.05,fijo(ROPA[(k+Math.round(y*5))%7],.95))}puerta(escena,W+.02,.2,torre-.04,1.9,.32,M,1)}
 if(tiene('toallas')){caja(escena,.02,.02,.3,-.2,1.25,0,col('griferia'));caja(escena,.05,.5,.24,-.215,.77,.04,col('textil'))}
 if(ducha){const x=W+torre+.12;caja(escena,.9,.06,.95,x,0,0,fijo('#a39d94',.4));caja(escena,.015,2,.95,x-.02,.06,0,vidrio);caja(escena,.9,2,.012,x,.06,.95,vidrio);caja(escena,.02,.02,.97,x-.022,2.06,0,col('griferia'));cil(escena,.012,1.2,x+.45,.9,.03,col('griferia'));caja(escena,.02,.02,.28,x+.44,2.08,.03,col('griferia'));cil(escena,.11,.02,x+.45,2.05,.31,col('griferia'));caja(escena,.4,.025,.12,x+.25,1.2,0,col('meson'))}
 return{falta,cx:total/2-.05,cy:1.1,cz:.3,ancho:Math.max(total,2),az:.3,lim:[-.8,.8]}}

/* ---------- definición de espacios ---------- */
const COMUN={presion:['Apertura a presión','Puertas y cajones sin manijas'],lento:['Cierre lento','Puertas y cajones que cierran suave']};
const ESP={
 cocina:{n:'Cocina',t:'Cuéntanos cómo cocinas',formas:['En L','Lineal'],med:{a:['Pared principal',2.4,4.6,3.6],b:['Pared lateral',1.8,3.2,2.4,s=>s.forma==='En L']},
  nec:{ollas:['Muchas ollas','Gavetas profundas'],platos:['Muchos platos','Platero a la vista'],horno:['Horneo seguido','Torre de horno'],vinos:['Guardo botellas','Cava en rejilla']},
  herr:{especias:['Condimentero','Extraíble de tres niveles'],despensa:['Despensa extraíble','Columna alta que sale completa'],esquinero:['Esquinero giratorio','Aprovecha la esquina de la L'],basura:['Basurera extraíble','Dos canecas bajo el lavaplatos'],cubertero:['Cubertero','Divisiones en el primer cajón'],elevable:['Puertas elevables','Muebles altos que abren hacia arriba'],escurridor:['Escurridor integrado','Bandeja bajo el platero'],luz:['Luz cálida','Bajo los muebles altos'],...COMUN},
  partes:[['bajos','Muebles bajos',MADERAS],['altos','Muebles altos',['Blanco','Lino mate','Arena','Tono roble','Tono nogal','Antracita','Verde salvia']],['meson','Mesón',['Claro tipo piedra','Gris piedra','Negro']],['pared','Salpicadero',['Claro tipo piedra','Lino mate','Arena','Verde salvia','Gris piedra']],['muro','Pintura',MUROS],['manija','Manijas',HERR],['nevera','Nevera',['Acero inoxidable','Acero negro','Negro mate','Blanco','Beige','Verde salvia','Azul niebla','Rojo vino']]],
  col:{nevera:'Acero inoxidable',bajos:'Tono nogal',altos:'Lino mate',meson:'Claro tipo piedra',pared:'Claro tipo piedra',muro:'Blanco',manija:'Herraje negro'},ini:['ollas','luz','lento'],nev:'Congelador abajo',build:cocina},
 closet:{n:'Clóset',t:'Cuéntanos qué guardas',formas:['Corredizas','Batientes','Abierto'],med:{a:['Ancho',1.4,4,2.6],h:['Alto',2.2,2.7,2.4]},
  nec:{largo:['Vestidos y abrigos','Colgador de ropa larga'],camisas:['Muchas camisas','Doble colgador'],zapatos:['Muchos zapatos','Zapatera inclinada'],doblada:['Mucha ropa doblada','Entrepaños'],accesorios:['Joyas y accesorios','Cajones con divisiones'],maletas:['Guardo maletas','Maletero superior']},
  herr:{pantalon:['Pantalonero','Barras extraíbles'],abatible:['Colgador abatible','La ropa alta baja hacia ti'],cesto:['Cesto de ropa','Extraíble'],espejo:['Espejo en puerta','Espejo de cuerpo entero'],luz:['Luz interior','En cada módulo'],...COMUN},
  partes:[['mueble','Estructura',MADERAS],['interior','Interior',['Blanco','Lino mate','Tono roble','Tono roble gris','Antracita']],['puertas','Puertas',MADERAS],['muro','Pintura',MUROS],['manija','Manijas',HERR]],
  col:{mueble:'Tono nogal',interior:'Lino mate',puertas:'Tono nogal',muro:'Blanco',manija:'Herraje negro'},ini:['camisas','zapatos','accesorios','luz'],build:closet},
 sala:{n:'Sala de TV',t:'Cuéntanos cómo usas tu sala',formas:['TV 50"','TV 65"','TV 75"'],med:{a:['Ancho de pared',2,4.4,3.2]},
  nec:{libros:['Libros y decoración','Biblioteca lateral'],bar:['Copas y botellas','Vitrina bar'],juegos:['Consola de juegos','Nicho ventilado'],cerrado:['Guardar sin que se vea','Todo con puertas'],repisas:['Mis objetos a la vista','Repisas flotantes'],cables:['Cables ocultos','Canal detrás del TV']},
  herr:{flotante:['Mueble flotante','Sin patas, anclado al muro'],luz:['Luz cálida','Detrás del TV y repisas'],...COMUN},
  partes:[['mueble','Mueble',MADERAS],['tapa','Tapa y repisas',['Tono roble','Tono nogal','Claro tipo piedra','Negro','Blanco']],['panel','Listones',['Tono nogal','Tono roble','Tono roble gris','Antracita','Lino mate']],['muro','Pintura',MUROS],['manija','Manijas',HERR]],
  col:{mueble:'Lino mate',tapa:'Tono roble',panel:'Tono nogal',muro:'Blanco',manija:'Herraje negro'},ini:['libros','repisas','cables','flotante','luz'],build:sala},
 habitacion:{n:'Habitación',t:'Cuéntanos cómo descansas',formas:['Sencilla','Doble','Queen','King'],med:{a:['Ancho de pared',2.4,4.6,3.8]},
  nec:{mesas:['Mesas de noche','Con cajón y lámpara'],escritorio:['Trabajo o estudio','Escritorio'],tocador:['Me arreglo aquí','Tocador con espejo'],repisas:['Libros y recuerdos','Repisas'],tapizado:['Cabecero acolchado','Cabecero tapizado'],bajocama:['Poco espacio','Cajones bajo la cama']},
  herr:{baul:['Cama con baúl','El colchón se levanta'],luz:['Luz cálida','Cabecero y tocador'],...COMUN},
  partes:[['mueble','Muebles',MADERAS],['cabecero','Tapizado',['Arena','Lino mate','Terracota','Verde salvia','Antracita','Azul niebla']],['textil','Tendido',['Arena','Blanco','Terracota','Verde salvia','Azul niebla','Antracita']],['muro','Pintura',MUROS],['manija','Manijas',HERR]],
  col:{mueble:'Tono roble',cabecero:'Arena',textil:'Terracota',muro:'Lino mate',manija:'Herraje negro'},ini:['mesas','tapizado','escritorio','luz'],build:habitacion},
 bano:{n:'Baño',t:'Cuéntanos cómo usas tu baño',formas:['Lavamanos sobrepuesto','Lavamanos empotrado'],med:{a:['Ancho del mueble',.6,1.8,1.1]},
  nec:{dos:['Lo usamos dos','Dos lavamanos'],columna:['Muchos productos','Columna de almacenaje'],gabinete:['Cosas a la mano','Espejo con gabinete'],cesto:['Ropa sucia','Cesto extraíble'],toallas:['Toallas a la mano','Toallero lateral'],ducha:['Renovar la ducha','División en vidrio']},
  herr:{flotante:['Mueble flotante','Sin tocar el piso'],luz:['Espejo con luz','Luz perimetral'],...COMUN},
  partes:[['mueble','Mueble',MADERAS],['meson','Mesón',['Claro tipo piedra','Gris piedra','Negro','Tono roble']],['pared','Pared',['Claro tipo piedra','Gris piedra','Lino mate','Verde salvia','Arena']],['textil','Toallas',['Arena','Blanco','Terracota','Verde salvia','Antracita']],['griferia','Grifería',HERR],['manija','Manijas',HERR]],
  col:{mueble:'Tono nogal',meson:'Claro tipo piedra',pared:'Claro tipo piedra',textil:'Arena',griferia:'Herraje negro',manija:'Herraje negro'},ini:['gabinete','flotante','luz','toallas'],build:bano}};
const estados={};
for(const k in ESP){const d=ESP[k],med={};for(const m in d.med)med[m]=d.med[m][3];estados[k]={forma:d.formas[0],med,nec:new Set(d.ini),col:{...d.col},nev:d.nev}}
let clave='cocina',vista=null,encuadre='';

function construir(){if(escena){ec.remove(escena);escena.traverse(o=>o.geometry?.dispose())}escena=new THREE.Group();ec.add(escena);moviles=[];vista=E.build();
 /* al reconstruir con todo abierto, no repetir la animación */
 if(abierto)moviles.forEach(m=>m.o[m.tipo][m.eje]=m.b);
 $('nocabe').textContent=vista.falta.length?'Con estas medidas no cupo en el dibujo: '+vista.falta.join(', ')+'. Julián lo resuelve contigo.':'';resumen()}
function resumen(){const med=Object.entries(E.med).filter(([,d])=>!d[4]||d[4](S)).map(([k,d])=>d[0].toLowerCase()+' '+S.med[k].toFixed(1)+' m').join(', ');
 const lista=o=>Object.keys(o).filter(k=>S.nec.has(k)).map(k=>'• '+o[k][0]+': '+o[k][1].toLowerCase()).join('\n')||'• Nada marcado';
 const oculta=S.nev==='Panelada (oculta)';
 const t=`Mi idea de ${E.n.toLowerCase()}\n${S.forma}\nMedidas aproximadas: ${med}\n\nNecesidades:\n${lista(E.nec)}\n\nHerrajes y detalles:\n${lista(E.herr)}${S.nev?'\n\nNevera: '+S.nev.toLowerCase():''}\n\nAcabados:\n${E.partes.map(([k,n])=>'• '+n+': '+(k==='nevera'&&oculta?'igual a los muebles bajos':S.col[k])).join('\n')}`;
 $('resumen').textContent=t;$('cotizar').href='https://wa.me/573205827678?text='+encodeURIComponent('Hola, Julián. Armé esta idea en la página de Sanvé y quiero cotizarla.\n\n'+t)}
function boton(cont,txt,activo,fn,clase='op',detalle){const b=document.createElement('button');b.type='button';b.className=clase;if(clase==='op')b.textContent=txt;b.title=detalle||txt;b.setAttribute('aria-label',txt);b._a=activo;b.setAttribute('aria-pressed',activo());b.onclick=()=>{fn();pintar();construir()};cont.append(b);return b}
function pintar(){document.querySelectorAll('.panel button,#espacios button').forEach(b=>b._a&&b.setAttribute('aria-pressed',b._a()));
 for(const k in E.med){const d=E.med[k];$('l-'+k).hidden=!!d[4]&&!d[4](S);$('v-'+k).textContent=S.med[k].toFixed(1)+' m'}E.partes.forEach(([k])=>$('n-'+k).textContent=S.col[k]);
 const n=$('n-nevera');if(n)n.parentElement.hidden=S.nev==='Panelada (oculta)'}
const abre=v=>{abierto=v;$('abrir').textContent=v?'Cerrar todo':'Abrir y ver por dentro'};
function elegir(k){clave=k;E=ESP[k];S=estados[k];abre(false);$('titulo').textContent=E.t;
 ['forma','medidas','nec','herr','partes','neveras'].forEach(i=>$(i).replaceChildren());$('b-nev').hidden=!E.nev;
 if(E.nev)Object.keys(NEVERAS).forEach(t=>boton($('neveras'),t,()=>S.nev===t,()=>S.nev=t));$('detalle').textContent='';
 E.formas.forEach(f=>boton($('forma'),f,()=>S.forma===f,()=>S.forma=f));
 for(const m in E.med){const d=E.med[m],l=document.createElement('label');l.id='l-'+m;l.innerHTML=`${d[0]}: <b id="v-${m}"></b><input type="range" min="${d[1]}" max="${d[2]}" step="0.1" value="${S.med[m]}">`;l.querySelector('input').oninput=e=>{S.med[m]=+e.target.value;pintar();construir()};$('medidas').append(l)}
 ['nec','herr'].forEach(g=>Object.entries(E[g]).forEach(([k,[n,det]])=>boton($(g),n,()=>S.nec.has(k),()=>{const on=!S.nec.has(k);on?S.nec.add(k):S.nec.delete(k);$('detalle').textContent=on?n+': '+det+'.':'';
  if(on&&['especias','despensa','esquinero','basura','cubertero','elevable','ollas','pantalon','abatible','cesto','accesorios','baul','bajocama','lento'].includes(k))abre(true)},'op',det)));
 E.partes.forEach(([k,nombre,ops])=>{const d=document.createElement('div');d.className='parte';d.innerHTML=`<span>${nombre}</span><span class="ops"></span><em id="n-${k}"></em>`;$('partes').append(d);
  ops.forEach(o=>{const b=boton(d.children[1],o,()=>S.col[k]===o,()=>S.col[k]=o,'col');const a=ACABADOS[o];b.style.background=a.t?`url(${a.t.image.toDataURL()})`:a.c})});
 pintar();construir()}
for(const k in ESP){const b=document.createElement('button');b.type='button';b.className='op';b.textContent=ESP[k].n;b._a=()=>clave===k;b.onclick=()=>{elegir(k);pintar()};$('espacios').append(b)}
$('abrir').onclick=()=>abre(!abierto);
elegir('cocina');
/* leer y cargar una idea: lo usan el envío de prueba y la maqueta del taller */
window.IDEA={
 leer:()=>({c:clave,espacio:E.n,forma:S.forma,med:{...S.med},nec:[...S.nec],col:{...S.col},nev:S.nev,texto:$('resumen').textContent}),
 cargar(i){const d=ESP[i.c];if(!d)return;const s=estados[i.c];if(d.formas.includes(i.forma))s.forma=i.forma;
  for(const m in d.med){const v=+(i.med||{})[m];if(v)s.med[m]=Math.min(d.med[m][2],Math.max(d.med[m][1],v))}
  if(i.nec)s.nec=new Set(i.nec.filter(k=>d.nec[k]||d.herr[k]));d.partes.forEach(([k,,ops])=>{const v=(i.col||{})[k];if(ops.includes(v))s.col[k]=v});
  if(d.nev&&NEVERAS[i.nev])s.nev=i.nev;elegir(i.c)}};
const q=new URLSearchParams(location.search).get('idea');
if(q)try{window.IDEA.cargar(JSON.parse(q))}catch(e){}
function encuadrar(){const k=clave+JSON.stringify(S.med)+(clave==='cocina'?S.forma+S.nev:'')+(clave==='bano'?[...S.nec]:'')+(cm.aspect<1);if(k===encuadre)return;encuadre=k;const v=vista,d=v.ancho*(cm.aspect<1?1.95:1.4)+.8;
 ctr.minAzimuthAngle=v.lim[0];ctr.maxAzimuthAngle=v.lim[1];ctr.target.set(v.cx,v.cy,v.cz);cm.position.copy(ctr.target).add(V(Math.sin(v.az)*d,d*.28,Math.cos(v.az)*d))}
return function(){if(!ajustar(rc,cm))return;encuadrar();
 /* con cierre lento el regreso frena suave; sin él cierra seco */
 const paso=quieto?1:abierto?.09:(S.nec.has('lento')?.028:.22);
 moviles.forEach(m=>{m.o[m.tipo][m.eje]+=((abierto?m.b:m.a)-m.o[m.tipo][m.eje])*paso});ctr.update();rc.render(ec,cm)}};
