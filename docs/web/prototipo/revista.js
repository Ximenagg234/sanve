/* Portafolio como revista. Escritorio: doble página. Celular: una página. */
window.OBRAS_LISTAS.then(()=>{
const $=i=>document.getElementById(i),libro=$('libro');
const quieto=matchMedia('(prefers-reduced-motion:reduce)').matches,angosto=matchMedia('(max-width:760px)');
const foto=(o,n=0,cls='')=>`<img class="${cls}" src="${o.f[n]}" alt="${o.n}" draggable="false">`;
const wa=o=>'https://wa.me/573205827678?text='+encodeURIComponent('Hola, Sanvé. Vi "'+o.n+'" en la página de Sanvé y quiero algo así.');
const datos=o=>'<dl>'+[['Materiales',o.m],['Zona',o.z]].filter(d=>d[1]).map(d=>`<div><dt>${d[0]}</dt><dd>${d[1]}</dd></div>`).join('')+'</dl>';
const botones=(o,i)=>`<p class="acc"><button type="button" data-ver="${i}">Ver las fotos</button><a href="${wa(o)}" target="_blank" rel="noopener">Quiero algo así</a></p>`;
const portada=()=>`<div class="pag tapa"><small>Portafolio</small><b>SANVÉ</b><i></i><h3>Nuestras obras</h3><small>Interiores a tu medida</small><em>Pasa la página &#8594;</em></div>`;
const indice=n=>`<div class="pag indice"><small>En esta edición</small><h3>Índice</h3><ol>${OBRAS.map((o,i)=>`<li><button type="button" data-obra="${i}"><span>${o.n}</span><u></u><span>${n(i)}</span></button></li>`).join('')}</ol></div>`;
const grande=(o,i)=>`<div class="pag lamina">${foto(o)}<span class="num">${2*i+3}</span></div>`;
const texto=(o,i)=>`<div class="pag info"><small>${o.t}</small><h3>${o.n}</h3>${o.f[1]?foto(o,1,'detalle'):''}${datos(o)}${botones(o,i)}<span class="num">${2*i+4}</span></div>`;
const junta=(o,i)=>`<div class="pag junta">${foto(o)}<div><small>${o.t}</small><h3>${o.n}</h3>${datos(o)}${botones(o,i)}</div><span class="num">${i+3}</span></div>`;

let doble,pliegos,act=0,vuelo=null,anim=0;
/* cada pliego es [izquierda, derecha] en escritorio y [página] en celular */
function armar(){const obra=pliegos?act-(doble?1:2):-9;doble=!angosto.matches;
 pliegos=doble?[[portada(),indice(i=>2*i+3)],...OBRAS.map((o,i)=>[grande(o,i),texto(o,i)])]
  :[[portada()],[indice(i=>i+3)],...OBRAS.map((o,i)=>[junta(o,i)])];
 act=obra>=0?obra+(doble?1:2):0;libro.classList.toggle('doble',doble);reposo()}
const hoja=i=>libro.querySelector(i);
const pon=(sel,html)=>{const e=hoja(sel);if(e._h!==html){e._h=html;e.innerHTML=html}};
function reposo(){vuelo=null;const p=pliegos[act];
 pon('.izq',doble?p[0]:'');pon('.der',doble?p[1]:p[0]);hoja('.vuela').hidden=true;
 const o=act-(doble?1:2);
 $('rv-donde').textContent=act===0?'Portada':o<0?'Índice':OBRAS[o].n+' · '+(o+1)+' de '+OBRAS.length;
 $('rv-ant').disabled=act===0;$('rv-sig').disabled=act===pliegos.length-1}
/* muestra el giro entre el pliego a (menor) y el b (mayor); p va de 0 a 1 */
function giro(a,b,p){const A=pliegos[a],B=pliegos[b];
 pon('.izq',doble?A[0]:'');pon('.der',doble?B[1]:B[0]);
 pon('.frente .hueco',doble?A[1]:A[0]);pon('.dorso .hueco',doble?B[0]:'<div class="pag"></div>');
 const v=hoja('.vuela');v.hidden=false;v.style.transform=`rotateY(${-180*p}deg)`;
 v.style.setProperty('--sombra',Math.sin(Math.PI*p)*.45)}
function animar(a,b,desde,hasta){cancelAnimationFrame(anim);const t0=performance.now(),dur=quieto?0:850*Math.max(.35,Math.abs(hasta-desde));
 vuelo={a,b,p:desde,destino:hasta?b:a};
 const paso=t=>{const k=dur?Math.min(1,(t-t0)/dur):1,s=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;
  vuelo.p=desde+(hasta-desde)*s;giro(a,b,vuelo.p);if(k<1)anim=requestAnimationFrame(paso);else{act=vuelo.destino;reposo()}};
 paso(t0)}
const terminar=()=>{if(vuelo){cancelAnimationFrame(anim);act=vuelo.destino;reposo()}};
function ir(n){terminar();n=Math.max(0,Math.min(pliegos.length-1,n));if(n===act)return;n>act?animar(act,n,0,1):animar(n,act,1,0)}

let dedo=null,arrastro=false;
libro.onpointerdown=e=>{terminar();arrastro=false;dedo={x:e.clientX,y:e.clientY,d:0,p:0}};
addEventListener('pointermove',e=>{if(!dedo)return;const dx=e.clientX-dedo.x;
 if(!dedo.d){if(Math.abs(dx)<10||Math.abs(dx)<Math.abs(e.clientY-dedo.y))return;const d=dx<0?1:-1;if(!pliegos[act+d])return;dedo.d=d;arrastro=true}
 const ancho=libro.clientWidth*(doble?.7:1),r=Math.max(0,Math.min(1,-dx*dedo.d/ancho));
 dedo.p=dedo.d>0?r:1-r;giro(Math.min(act,act+dedo.d),Math.max(act,act+dedo.d),dedo.p)});
function soltar(cancelado){if(!dedo)return;const{d,p}=dedo;dedo=null;if(!d)return;
 const a=Math.min(act,act+d),pasa=!cancelado&&(d>0?p>.22:p<.78);animar(a,a+1,p,(d>0)===pasa?1:0)}
addEventListener('pointerup',()=>soltar(false));addEventListener('pointercancel',()=>soltar(true));
libro.onclick=e=>{if(arrastro){e.preventDefault();return}
 const b=e.target.closest('[data-obra],[data-ver],a');
 if(b){if(b.dataset.obra)ir(+b.dataset.obra+(doble?1:2));if(b.dataset.ver)abrirFicha(OBRAS[+b.dataset.ver]);return}
 const r=libro.getBoundingClientRect();ir(act+(e.clientX-r.left>r.width*(doble?.5:.3)?1:-1))};
libro.onkeydown=e=>{if(e.key==='ArrowRight')ir(act+1);if(e.key==='ArrowLeft')ir(act-1)};
$('rv-ant').onclick=()=>ir(act-1);$('rv-sig').onclick=()=>ir(act+1);$('rv-indice').onclick=()=>ir(doble?0:1);
angosto.addEventListener('change',()=>{cancelAnimationFrame(anim);dedo=null;armar()});
armar();
});
