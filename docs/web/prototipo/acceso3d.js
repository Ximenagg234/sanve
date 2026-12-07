/* Escena de la entrada al taller: un mueble que primero es plano (líneas),
   luego se arma en madera y abre sus puertas. "Se ve antes. Se vive después." */
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

const suave=x=>x<0?0:x>1?1:x*x*(3-2*x);
const frena=x=>x<0?0:x>1?1:1-Math.pow(1-x,4);

function veta(base,oscuro,semilla){
 const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d');
 let s=semilla;const azar=()=>(s=(s*16807)%2147483647)/2147483647;
 g.fillStyle=base;g.fillRect(0,0,512,512);
 for(let i=0;i<230;i++){const x=azar()*512,a=azar()*9;g.strokeStyle=azar()>.35?oscuro:'#d9a878';g.globalAlpha=.05+azar()*.2;g.lineWidth=.6+azar()*2.6;g.beginPath();
  for(let y=-10;y<=522;y+=22)g.lineTo(x+Math.sin(y/(60+a*9)+a)*a,y);g.stroke()}
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;return t}

export function montar(lienzo){
 const quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const r=new THREE.WebGLRenderer({canvas:lienzo,antialias:true,alpha:true});
 r.setPixelRatio(Math.min(devicePixelRatio,2));r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;
 r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=1.12;
 const escena=new THREE.Scene();escena.fog=new THREE.Fog(0x17100c,11,22);
 const cam=new THREE.PerspectiveCamera(32,1,.1,60);

 const nogal=new THREE.MeshStandardMaterial({map:veta('#6b4631','#2a170d',11),roughness:.46,metalness:.05});
 const roble=new THREE.MeshStandardMaterial({map:veta('#a8805a','#5b3a22',29),roughness:.55});
 const fondo=new THREE.MeshStandardMaterial({map:veta('#4a2f20','#1c0f08',47),roughness:.7});
 const laton=new THREE.MeshStandardMaterial({color:0xc9a46a,metalness:.9,roughness:.28});
 const ceram=new THREE.MeshStandardMaterial({color:0xe9dfd0,roughness:.35});
 const led=new THREE.MeshBasicMaterial({color:0xffd9a0,transparent:true,opacity:0});

 const mueble=new THREE.Group();escena.add(mueble);
 const piezas=[];
 const linea=new THREE.LineBasicMaterial({color:0xe6cfae,transparent:true,opacity:0});
 function pieza(w,h,d,x,y,z,mat,orden,padre=mueble){
  const geo=new THREE.BoxGeometry(w,h,d),m=new THREE.Mesh(geo,mat.clone());m.castShadow=m.receiveShadow=true;
  m.position.set(x,y,z);m.material.transparent=true;m.material.opacity=0;
  const bordes=new THREE.LineSegments(new THREE.EdgesGeometry(geo),linea.clone());bordes.position.copy(m.position);
  padre.add(m,bordes);
  const lejos=new THREE.Vector3(x*.55,(y-1.2)*.7+((orden%3)-1)*.18,z+.5+(orden%4)*.22);
  piezas.push({m,bordes,casa:m.position.clone(),lejos,orden});return m}

 /* casco: 3,2 x 2,3 */
 let n=0;
 pieza(3.28,.09,.66,0,2.3,0,nogal,n++);pieza(3.28,.09,.66,0,.24,0,nogal,n++);
 pieza(.09,1.98,.66,-1.595,1.27,0,nogal,n++);pieza(.09,1.98,.66,1.595,1.27,0,nogal,n++);
 pieza(3.1,1.98,.04,0,1.27,-.31,fondo,n++);
 pieza(.06,1.98,.6,-.54,1.27,0,nogal,n++);pieza(.06,1.98,.6,.54,1.27,0,nogal,n++);
 [.86,1.56].forEach(y=>pieza(1.02,.05,.56,0,y,0,roble,n++));
 /* patas de latón */
 [[-1.45,.24],[1.45,.24],[-1.45,-.22],[1.45,-.22]].forEach(([x,z])=>pieza(.06,.2,.06,x,.1,z,laton,n++));
 /* puertas de listones, con bisagra afuera */
 const puertas=[-1,1].map(lado=>{const eje=new THREE.Group();eje.position.set(lado*1.55,1.27,.33);mueble.add(eje);
  for(let i=0;i<9;i++)pieza(.098,1.92,.05,-lado*(.062+i*.1085),0,0,i%2?nogal:roble,n+i,eje);
  pieza(.022,.46,.035,-lado*.91,0,.055,laton,n+9,eje);return{eje,lado}});

 /* objetos del centro */
 const objetos=new THREE.Group();mueble.add(objetos);
 const torno=(pts,mat,x,y)=>{const m=new THREE.Mesh(new THREE.LatheGeometry(pts.map(p=>new THREE.Vector2(...p)),40),mat);m.position.set(x,y,0);m.castShadow=true;objetos.add(m);return m};
 torno([[0,0],[.11,0],[.17,.12],[.13,.27],[.05,.34],[.06,.4],[0,.4]],ceram,-.18,.885);
 torno([[0,0],[.14,0],[.2,.07],[.22,.12],[.2,.12],[0,.05]],laton,.12,1.585);
 torno([[0,0],[.08,0],[.09,.2],[.045,.27],[.05,.31],[0,.31]],nogal,.24,.885);
 [0,1,2].forEach(i=>{const l=new THREE.Mesh(new THREE.BoxGeometry(.52-i*.05,.065,.36),i===1?ceram:fondo);l.position.set(-.04,.32+i*.067,0);objetos.add(l)});
 /* luz cálida dentro */
 const tiras=[2.235,1.53,.83].map(y=>{const t=new THREE.Mesh(new THREE.BoxGeometry(.96,.012,.05),led);t.position.set(0,y,-.2);mueble.add(t);return t});
 const dentro=[1.95,1.25].map(y=>{const l=new THREE.PointLight(0xffb066,0,2.6,1.6);l.position.set(0,y,.12);mueble.add(l);return l});

 /* piso y pared de listones al fondo */
 const piso=new THREE.Mesh(new THREE.CircleGeometry(9,64),new THREE.ShadowMaterial({opacity:.45}));piso.rotation.x=-Math.PI/2;piso.receiveShadow=true;escena.add(piso);
 const pared=new THREE.InstancedMesh(new THREE.BoxGeometry(.13,14,.12),new THREE.MeshStandardMaterial({color:0x2e2019,roughness:.75}),70);
 const aux=new THREE.Matrix4();for(let i=0;i<70;i++){aux.setPosition((i-34.5)*.23,2,-1.7);pared.setMatrixAt(i,aux)}escena.add(pared);

 escena.add(new THREE.HemisphereLight(0xf3e4d0,0x170f0a,.75));
 const sol=new THREE.DirectionalLight(0xffe2bd,2.5);sol.position.set(3.5,5,4);sol.castShadow=true;sol.shadow.mapSize.set(1024,1024);sol.shadow.radius=5;
 Object.assign(sol.shadow.camera,{left:-4,right:4,top:4,bottom:-1});escena.add(sol);
 const contra=new THREE.DirectionalLight(0x9db4d8,.55);contra.position.set(-4,2,2);escena.add(contra);
 const paseo=new THREE.PointLight(0xffc386,9,6,1.7);escena.add(paseo);

 /* polvo en la luz */
 const pts=new Float32Array(180*3);for(let i=0;i<180;i++)pts.set([(Math.random()-.5)*7,Math.random()*3.6,(Math.random()-.4)*2.4],i*3);
 const polvo=new THREE.Points(new THREE.BufferGeometry().setAttribute('position',new THREE.BufferAttribute(pts,3)),new THREE.PointsMaterial({color:0xffe3bb,size:.016,transparent:true,opacity:.55,depthWrite:false,blending:THREE.AdditiveBlending}));
 escena.add(polvo);

 let mx=0,my=0,sx=0,sy=0,fin=0;
 const mover=e=>{mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1};
 addEventListener('pointermove',mover);
 let W=0,H=0,dist=9;
 function medir(){const w=lienzo.clientWidth,h=lienzo.clientHeight;if(!w||!h||(w===W&&h===H))return;W=w;H=h;
  r.setSize(w,h,false);cam.aspect=w/h;
  const ancho=w>=900,libre=ancho?(w<1200?.5:.56):1,alto=ancho?1:.5;          /* zona del lienzo que ocupa el mueble */
  const t=Math.tan(cam.fov*Math.PI/360);
  dist=Math.max(4.5/(2*t*cam.aspect*libre),3.1/(2*t*alto));
  /* corre el encuadre: a la izquierda en computador, arriba en celular */
  escena.fog.near=dist+1.5;escena.fog.far=dist+13;
  cam.setViewOffset(w,h,ancho?w*(w<1200?.235:.2):0,ancho?-h*.02:h*.19,w,h);cam.updateProjectionMatrix()}

 const t0=performance.now();
 function cuadro(ahora){
  if(!lienzo.isConnected){r.setAnimationLoop(null);removeEventListener('pointermove',mover);escena.traverse(o=>{o.geometry?.dispose();o.material?.map?.dispose();o.material?.dispose?.()});r.dispose();return}
  medir();
  const t=quieto?20:(ahora-t0)/1000;
  piezas.forEach(p=>{const d=p.orden*.045,traza=suave((t-d*.7)/.7),arma=frena((t-1.15-d)/1.25);
   p.m.position.lerpVectors(p.lejos,p.casa,arma);p.bordes.position.copy(p.m.position);
   p.m.material.opacity=suave(arma*1.7);p.m.material.transparent=arma<.99;p.m.visible=arma>.01;
   p.bordes.material.opacity=traza*(1-suave((arma-.55)/.45)*.93)});
  const abre=suave((t-3.1)/1.9);
  puertas.forEach(({eje,lado})=>eje.rotation.y=lado*abre*1.75);
  objetos.visible=t>2.2;objetos.position.y=(1-frena((t-2.2)/1))*.25;
  const luz=suave((t-3.3)/1.6);led.opacity=luz;tiras.forEach(x=>x.visible=luz>.01);dentro.forEach(l=>l.intensity=luz*2.4);
  sx+=(mx-sx)*.045;sy+=(my-sy)*.045;
  const vivo=quieto?0:1;
  mueble.rotation.y=-.2*(1-suave((t-1)/4))+vivo*Math.sin(t*.22)*.11+sx*.16;
  paseo.position.set(Math.sin(t*.35)*2.8*vivo,2.4+Math.cos(t*.27)*.6,-1.05);
  polvo.rotation.y=t*.018*vivo;polvo.position.y=Math.sin(t*.3)*.08*vivo;
  const entra=fin?suave((ahora-fin)/900):0;
  const d=dist*(1+.22*(1-frena(t/3.5)))*(1-entra*.82);
  cam.position.set(sx*.35*(1-entra),1.35+(.55-sy*.3)*(1-entra),d);cam.lookAt(0,1.22,0);
  r.toneMappingExposure=1.12+entra*2.6;
  r.render(escena,cam)}
 r.setAnimationLoop(cuadro);
 return{salir:()=>new Promise(ok=>{if(quieto)return ok();fin=performance.now();setTimeout(ok,900)})}}
