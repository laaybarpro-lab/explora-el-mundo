import {countries,CONTINENTS} from './countries.js';
export const normalize=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const aliases={UA:['Kyiv','Kiev'],US:['Washington','Washington DC'],CI:['Yamoussoukro','Yamusukro'],BF:['Ouagadougou'],TD:['N Djamena','Ndjamena'],MM:['Naypyidaw','Nay Pyi Taw'],PS:['Jerusalén Oriental','Jerusalén Este'],NR:['Yaren'],LK:['Sri Jayewardenepura Kotte','Sri Jayawardenapura Kotte','Sri Jayawardenepura Kotte','Kotte'],SZ:['Mbabane y Lobamba','Lobamba y Mbabane'],ZA:['Pretoria Ciudad del Cabo Bloemfontein','Pretoria Bloemfontein Ciudad del Cabo'],YE:['Sanaa'],CD:['Kinshasa'],TL:['Dili'],KI:['South Tarawa','Tarawa Sur','Tarawa del Sur'],PH:['Manila'],VN:['Hanoi'],KZ:['Astana'],BT:['Thimphu'],NP:['Kathmandu'],BD:['Dhaka'],KH:['Phnom Penh'],KP:['Pyongyang'],MG:['Antananarivo'],MW:['Lilongwe'],SD:['Khartoum'],SS:['Juba'],CG:['Brazzaville'],NG:['Abuja'],MR:['Nouakchott'],ET:['Addis Abeba','Addis Ababa'],LR:['Monrovia'],ML:['Bamako'],GM:['Banjul'],GQ:['Ciudad de la Paz'],GT:['Guatemala','Ciudad de Guatemala'],MX:['México DF','Ciudad de México'],PA:['Panamá','Ciudad de Panamá'],TT:['Port of Spain'],QA:['Doha'],PY:['Asunción'],BR:['Brasilia'],CV:['Praia'],ST:['São Tomé','Santo Tomé']};
export function shuffle(items,rng=Math.random){const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
export function questionPool(continent='Mundo',review=[]){let a=countries.filter(c=>continent==='Mundo'||c.continent===continent);if(review.length)a=a.filter(c=>review.includes(c.code));return a}
export function makeQuiz({continent='Mundo',type='mixed',length=10,review=[]}={},rng=Math.random){
 const pool=questionPool(continent,review);
 const selected=shuffle(pool,rng).slice(0,Math.min(length,pool.length));
 return selected.map((c,i)=>{
  const mode=type==='mixed'?['capital','country','continent','map'][i%4]:type;
  const alt=shuffle(countries.filter(x=>x.code!==c.code&&x.continent===c.continent),rng);
  const worldwide=shuffle(countries.filter(x=>x.code!==c.code&&x.continent!==c.continent),rng);
  let prompt,answer,options;
  if(mode==='country'){prompt='¿A qué país corresponde '+c.capital+'?';answer=c.name;options=[...alt,...worldwide].map(x=>x.name)}
  else if(mode==='continent'){prompt='¿En qué continente se clasifica '+c.name+'?';answer=c.continent;options=CONTINENTS.filter(x=>x!==answer)}
  else if(mode==='map'){prompt='Localiza '+c.name+' en el mapa.';answer=c.code;options=[]}
  else {prompt=mode==='written'&&c.code==='ZA'?'Escribe las tres capitales de Sudáfrica.':mode==='written'&&c.code==='SZ'?'Escribe las dos sedes de Esuatini.':'¿Qué capital o sede corresponde a '+c.name+'?';answer=c.capital;options=[...alt,...worldwide].map(x=>x.capital)}
  options=mode==='map'||mode==='written'?[]:shuffle([answer,...shuffle([...new Set(options.filter(x=>normalize(x)!==normalize(answer)))],rng).slice(0,3)],rng);
  return {code:c.code,country:c,mode,prompt,answer,options};
 });
}
export function checkAnswer(q,value){
 if(q.mode==='map')return q.answer===value;
 if(normalize(q.answer)===normalize(value))return true;
 if(q.mode==='written'){const n=normalize(value);if(q.code==='ZA')return ['pretoria','ciudad del cabo','bloemfontein'].every(x=>n.includes(x));if(q.code==='SZ')return ['mbabane','lobamba'].every(x=>n.includes(x));return (aliases[q.code]||[]).some(a=>normalize(a)===n);}
 return false;
}
export function score(results){return results.length?Math.round(results.filter(x=>x.correct).length/results.length*100)/10:0}
export function record(progress,code,correct){const p=progress[code]||{right:0,wrong:0,seen:0};progress[code]={...p,right:p.right+(correct?1:0),wrong:p.wrong+(correct?0:1),seen:p.seen+1,lastCorrect:correct};return progress}
