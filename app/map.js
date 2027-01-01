import {shapes,markers} from './map-data.js';
import {lookup} from './countries.js';
export const ALL_BOX=[0,0,1080,540];
const boxes={'África':[440,135,305,260],'América':[0,10,470,455],'Asia':[590,35,490,300],'Europa':[445,38,310,175],'Oceanía':[855,185,322,255],'Antártida':[0,415,1080,125]};
export const mapCodes=new Set([...shapes.map(x=>x[0]),...Object.keys(markers)]);
export function mapView(container,{continent='Mundo',selected='',onSelect=()=>{},mode='study',correct='',wrong='',hero=false}={}){
 const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');
 const initial=boxes[continent]||ALL_BOX;let box=[...initial];
 const apply=()=>svg.setAttribute('viewBox',box.join(' '));apply();
 svg.setAttribute('role','group');svg.setAttribute('aria-label',hero?'Mapa político mundial':'Mapa político interactivo: selecciona un país');
 if(hero)svg.classList.add('hero-map');
 const active=code=>lookup[code]&&(continent==='Mundo'||lookup[code].continent===continent);
 const setup=(el,code,name,isDot=false)=>{
   const eligible=active(code);
   el.classList.add(isDot?'map-dot':'map-shape');
   if(!eligible)el.classList.add(lookup[code]?'outside':code==='AQ'?'antarctica':'territory');
   if(code===selected)el.classList.add('selected');
   if(code===correct)el.classList.add('correct');
   if(code===wrong)el.classList.add('incorrect');
   if(mode==='quiz'&&!isDot)el.classList.add('mute');
   if(!hero&&eligible){el.setAttribute('tabindex','0');el.setAttribute('role','button');el.setAttribute('aria-label',mode==='quiz'?'País sin etiqueta (posición en el mapa)':lookup[code].name);
    if(mode!=='quiz'){const t=document.createElementNS(ns,'title');t.textContent=lookup[code].name;el.append(t)}
    el.addEventListener('click',()=>onSelect(code));el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();onSelect(code)}});}
 };
 for(const [code,name,d] of shapes){const p=document.createElementNS(ns,'path');p.setAttribute('d',d);p.setAttribute('fill-rule','evenodd');setup(p,code,name);svg.append(p);if(continent==='Oceanía'&&!hero){const copy=document.createElementNS(ns,'path');copy.setAttribute('d',d);copy.setAttribute('fill-rule','evenodd');copy.setAttribute('transform','translate(1080 0)');setup(copy,code,name);copy.removeAttribute('tabindex');svg.append(copy)}}
 for(const [code,[x,y]] of Object.entries(markers)){if(hero)continue;const c=document.createElementNS(ns,'circle');c.setAttribute('cx',continent==='Oceanía'&&x<150?x+1080:x);c.setAttribute('cy',y);c.setAttribute('r',Math.max(1.7,Math.min(3,box[2]/250)));setup(c,code,lookup[code]?.name,true);svg.append(c)}
 container.replaceChildren(svg);
 if(hero)return;
 const clamp=()=>{box[0]=Math.max(0,Math.min((continent==='Oceanía'?1440:1080)-box[2],box[0]));box[1]=Math.max(0,Math.min(540-box[3],box[1]));apply()};
 const adjust=scale=>{const w=Math.min(1080,Math.max(42,box[2]*scale)),h=Math.min(540,Math.max(21,box[3]*scale));box=[box[0]+(box[2]-w)/2,box[1]+(box[3]-h)/2,w,h];clamp()};
 const pan=(x,y)=>{box[0]+=box[2]*x;box[1]+=box[3]*y;clamp()};
 const controls=document.createElement('div');controls.className='map-controls';
 for(const [label,aria,fn] of [['+','Acercar',()=>adjust(.72)],['−','Alejar',()=>adjust(1.4)],['←','Desplazar oeste',()=>pan(-.25,0)],['→','Desplazar este',()=>pan(.25,0)],['↑','Desplazar norte',()=>pan(0,-.25)],['↓','Desplazar sur',()=>pan(0,.25)],['Restablecer','Restablecer mapa',()=>{box=[...initial];apply()}]]){const b=document.createElement('button');b.textContent=label;b.setAttribute('aria-label',aria);b.onclick=fn;controls.append(b)}
 const hint=document.createElement('span');hint.textContent='Amplía para identificar islas y microestados.';controls.append(hint);
 container.after(controls);
}
