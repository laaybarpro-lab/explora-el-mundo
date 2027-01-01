import {countries,lookup,CONTINENTS,counts,SOURCES,SPECIAL_CASES} from './countries.js';
import {mapView} from './map.js';
import {makeQuiz,checkAnswer,score,record,normalize,shuffle} from './quiz.js';
const $=s=>document.querySelector(s), root=$('#screen');
const escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const storageKey='explora-mundo-v1';
function load(){try{const val=JSON.parse(localStorage.getItem(storageKey)||'{}');return {countries:val.countries||{},exams:Array.isArray(val.exams)?val.exams:[]}}catch{return {countries:{},exams:[]}}}
let progress=load(),screen='inicio',region='Mundo',selected='',query='',cardDeck=[],cardIndex=0,flipped=false,quiz=null;
function save(){try{localStorage.setItem(storageKey,JSON.stringify(progress))}catch{}updateTop()}
const titles={inicio:'Explora el mundo',atlas:'Atlas interactivo',tarjetas:'Tarjetas de estudio',examen:'Practica y examínate',progreso:'Mi progreso',fuentes:'Fuentes y criterios'};
const icons={'África':'◈','América':'◒','Asia':'◉','Europa':'▣','Oceanía':'✦','Antártida':'❄'};
const studied=c=>!!progress.countries[c.code]?.seen;
const mastered=c=>progress.countries[c.code]?.lastCorrect===true && progress.countries[c.code]?.right>=2;
const wrongCodes=()=>countries.filter(c=>progress.countries[c.code]?.lastCorrect===false).map(c=>c.code);
const percent=(n,d)=>d?Math.round(n/d*100):0;
function updateTop(){$('#top-progress').textContent=countries.filter(studied).length+' de 195 estudiados'}
function getCountries(continent=region){return countries.filter(c=>continent==='Mundo'||c.continent===continent)}
function regionChips(){return '<div class="chiprow" aria-label="Filtrar por continente">'+['Mundo',...CONTINENTS].map(c=>'<button class="chip '+(c===region?'active':'')+'" data-region="'+c+'" aria-pressed="'+(c===region)+'">'+c+'</button>').join('')+'</div>'}
function progressBar(n,d){return '<div class="bar" role="progressbar" aria-valuenow="'+percent(n,d)+'" aria-valuemin="0" aria-valuemax="100" aria-label="Avance"><span style="width:'+percent(n,d)+'%"></span></div>'}
function go(next,reset=true){
 if(!Object.hasOwn(titles,next))next='inicio';
 if(reset&&next!==screen){region='Mundo';selected='';query='';cardDeck=[];cardIndex=0;flipped=false;}
 screen=next;history.replaceState(null,'','#'+next);
 $('#page-title').textContent=titles[next];
 document.querySelectorAll('[data-screen]').forEach(b=>{b.classList.toggle('active',b.dataset.screen===next);if(b.dataset.screen===next)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});
 render();
}
function render(){
 updateTop();
 ({inicio:home,atlas,tarjetas:cards,examen:exam,progreso:stats,fuentes:sources}[screen])();
}
function home(){
 const n=countries.filter(studied).length,master=countries.filter(mastered).length;
 root.innerHTML=`<section class="hero"><div><p class="eyebrow">TU ATLAS PERSONAL</p><h2>Descubre y domina la geografía mundial</h2><p>Aprende a localizar los países y relacionarlos con sus capitales. Estudia a tu ritmo, practica con mapas mudos y mide tu aprendizaje.</p><div class="actions"><button class="btn accent" data-go="atlas">Explorar el atlas</button><button class="btn ghost" data-go="examen">Hacer un examen</button></div></div><div id="hero-map"></div></section>
 <div class="metrics"><div class="metric"><strong>6</strong><span>Continentes</span></div><div class="metric"><strong>195</strong><span>Estados del catálogo</span></div><div class="metric"><strong>${master}</strong><span>Países dominados</span></div></div>
 <div class="section-row"><h2>Estudia por continente</h2><button class="link-button" data-go="progreso">Ver mi avance</button></div>
 <div class="continent-grid">${CONTINENTS.map(c=>{const studiedN=getCountries(c).filter(studied).length;return `<button class="continent-card" data-continent="${c}"><span class="symbol" aria-hidden="true">${icons[c]}</span><strong>${c}</strong><small>${counts[c]?counts[c]+' países · '+studiedN+' estudiados':'Sin Estados soberanos'}</small>${progressBar(studiedN,counts[c])}</button>`}).join('')}</div>
 <div class="section-row"><h2>Tu siguiente paso</h2></div><section class="panel"><h3>${wrongCodes().length?'Repasa las respuestas pendientes':'Practica las capitales'}</h3><p class="subtle">${wrongCodes().length?'Tienes '+wrongCodes().length+' países para repasar.':'Empieza con un cuestionario de 10 preguntas y combina países, capitales, continentes y mapas.'}</p><button class="btn" data-action="${wrongCodes().length?'review':'quick'}">${wrongCodes().length?'Repasar errores':'Empezar práctica'}</button></section>`;
 mapView($('#hero-map'),{hero:true});
}
function detail(c){
 if(!c)return '<p class="empty">Selecciona un país en el mapa o en la lista para abrir su ficha.</p>';
 return `<div class="detail-card"><h3><span class="flag" aria-hidden="true">${c.flag}</span>${escape(c.name)}</h3><p class="subtle">Capital o sede</p><p class="capital">${escape(c.capital)}</p><p class="subtle">${c.continent} · ${c.code}</p>${c.note?'<div class="note">'+escape(c.note)+'</div>':''}<p class="source-line">Referencias: <a href="${c.source}" target="_blank" rel="noopener">fuente institucional</a> · <a href="${SOURCES.mae}" target="_blank" rel="noopener">fichas del Ministerio</a></p><button class="btn" data-action="mark-seen" data-code="${c.code}">${studied(c)?'Ficha estudiada ✓':'Marcar como estudiada'}</button></div>`;
}
function atlas(){
 const c=lookup[selected];
 root.innerHTML=`${regionChips()}<section class="atlas-grid"><div class="panel"><div class="section-row" style="margin-top:0"><h2>${region==='Mundo'?'Mapa mundial':region}</h2><span class="subtle">${getCountries().length} países</span></div><div id="atlas-map" class="map-wrap"></div><p class="map-legend">Contornos: Natural Earth 1:110m. Los puntos representan Estados pequeños. Fronteras generalizadas para estudio, sin implicar reconocimiento jurídico.</p>${region==='Antártida'?'<div class="note">La Antártida no tiene Estados soberanos ni capitales nacionales.</div>':''}<div id="detail">${detail(c)}</div></div><div class="panel"><h2>Países y capitales</h2><div class="search"><input id="country-search" type="search" aria-label="Buscar país o capital" placeholder="Buscar país o capital…" value="${escape(query)}"></div><p id="list-count" class="subtle"></p><div id="country-list" class="country-list"></div></div></section>`;
 mapView($('#atlas-map'),{continent:region,selected,onSelect:pickCountry});
 const search=$('#country-search');search.addEventListener('input',()=>{query=search.value;renderList()});
 renderList();
}
function renderList(){
 const q=normalize(query);const list=getCountries().filter(c=>normalize(c.name+' '+c.capital+' '+c.code).includes(q)).sort((a,b)=>a.name.localeCompare(b.name,'es'));
 $('#list-count').textContent=list.length+' de '+getCountries().length+' países';
 $('#country-list').innerHTML=list.length?list.map(c=>`<button class="country-row ${selected===c.code?'selected':''}" data-country="${c.code}"><span class="flag" aria-hidden="true">${c.flag}</span><div><b>${escape(c.name)}</b><small>${escape(c.capital)}</small></div><span class="arrow" aria-hidden="true">›</span></button>`).join(''):'<p class="empty">No hay países en esta selección.</p>';
}
function pickCountry(code){
 selected=code;
 $('#detail').innerHTML=detail(lookup[code]);renderList();
 document.querySelectorAll('#atlas-map .selected').forEach(el=>el.classList.remove('selected'));
 // map highlights without resetting the current zoom: accessible label matches selected country.
 const label=lookup[code]?.name;
 for(const el of document.querySelectorAll('#atlas-map [aria-label]'))if(el.getAttribute('aria-label')===label)el.classList.add('selected');
}
function newDeck(){cardDeck=shuffle(getCountries());cardIndex=0;flipped=false}
function cards(){
 if(!cardDeck.length)newDeck();
 const c=cardDeck[cardIndex];
 root.innerHTML=`${regionChips()}<div class="study-shell"><section class="panel"><div class="quiz-top"><span>Tarjeta ${cardDeck.length?cardIndex+1:0} de ${cardDeck.length}</span><span>${region}</span></div><div style="margin:12px 0">${progressBar(cardDeck.length?cardIndex+1:0,cardDeck.length)}</div>${c?`<button class="flashcard ${flipped?'flipped':''}" data-action="flip" aria-label="${flipped?'Ocultar respuesta':'Mostrar respuesta'}"><span class="flag" aria-hidden="true">${c.flag}</span><span class="prompt">${flipped?'Capital o sede':'¿Cuál es la capital de…?'}</span><span class="big">${escape(flipped?c.capital:c.name)}</span>${flipped&&c.note?'<span class="note">'+escape(c.note)+'</span>':''}<span class="reveal-hint">${flipped?'Pulsa para volver a la pregunta':'Pulsa para revelar la respuesta'}</span></button><div class="study-controls"><button class="btn secondary" data-action="prev-card">Anterior</button><button class="btn secondary" data-action="next-card">Siguiente</button></div>${flipped?'<div class="study-controls"><button class="btn danger" data-action="again-card">Necesito repasar</button><button class="btn" data-action="know-card">Lo sabía</button></div>':''}<p class="source-line">Referencia: <a href="${c.source}" target="_blank" rel="noopener">nomenclatura institucional</a></p>`:'<div class="empty">No existen países ni capitales nacionales en la Antártida.</div>'}</section></div>`;
}
function exam(){
 if(quiz){if(quiz.index>=quiz.questions.length){result();return}question();return}
 root.innerHTML=`<section class="panel study-shell"><h2>Configura tu examen</h2><p class="subtle">Elige el continente, la modalidad y el número de preguntas. La nota final es sobre 10.</p><div class="form-grid"><div class="field"><label for="exam-region">Continente</label><select id="exam-region">${['Mundo',...CONTINENTS.filter(c=>counts[c])].map(c=>'<option>'+c+'</option>').join('')}</select></div><div class="field"><label for="exam-mode">Modalidad</label><select id="exam-mode"><option value="mixed">Mixto · capitales, países, continentes y mapas</option><option value="capital">País → capital (opciones)</option><option value="country">Capital → país (opciones)</option><option value="continent">País → continente</option><option value="written">Respuesta escrita: capital</option><option value="map">Mapa mudo: localizar país</option></select></div><div class="field"><label for="exam-length">Preguntas</label><select id="exam-length"><option>10</option><option>20</option><option>30</option><option>50</option></select></div><div class="field"><label for="exam-pool">Contenido</label><select id="exam-pool"><option value="all">Todos los países seleccionados</option><option value="errors" ${wrongCodes().length?'':'disabled'}>Solo errores pendientes (${wrongCodes().length})</option></select></div></div><div class="actions"><button class="btn" data-action="start-exam">Comenzar examen</button></div><p id="exam-error" role="status" class="note" hidden></p><div class="safe">Los casos especiales se presentan con sus matices. El examen usa la clasificación didáctica M49 y no incluye territorios dependientes ni casos de reconocimiento parcial.</div></section>`;
 $('#exam-region').value=region==='Antártida'?'Mundo':region;
}
function startExam(opts){
 const questions=makeQuiz(opts);if(!questions.length){const el=$('#exam-error');if(el){el.hidden=false;el.textContent='No hay países pendientes en este continente.';}return}
 quiz={questions,index:0,results:[],continent:opts.continent,type:opts.type,answer:null};screen='examen';go('examen',false);
}
function question(){
 const q=quiz.questions[quiz.index],done=quiz.answer!==null,a=quiz.answer;
 root.innerHTML=`<section class="panel study-shell"><div class="quiz-top"><span>Pregunta ${quiz.index+1} de ${quiz.questions.length}</span><span>${quiz.results.filter(x=>x.correct).length} aciertos</span></div><div style="margin:12px 0">${progressBar(quiz.index+1,quiz.questions.length)}</div><div class="question">${escape(q.prompt)}</div>
 ${q.mode==='map'?'<div id="quiz-map" class="map-wrap"></div><p class="map-legend">Selecciona una silueta o un punto en el mapa mudo. Usa el zoom si es necesario.</p>':q.mode==='written'?'<form id="written-form"><label for="written" class="subtle">Escribe la capital o sede</label><div class="actions"><input id="written" type="text" autocomplete="off" placeholder="Respuesta" '+(done?'disabled value="'+escape(a.value)+'"':'required')+'><button type="submit" class="btn" '+(done?'disabled':'')+'>Comprobar</button></div></form>':'<div class="options">'+q.options.map(o=>'<button class="option '+(done?(o===q.answer?'good':o===a.value?'bad':''):'')+'" data-option="'+escape(o)+'" '+(done?'disabled':'')+'>'+escape(o)+'</button>').join('')+'</div>'}
 ${done?`<div class="feedback ${a.correct?'':'wrong'}" role="status"><strong>${a.correct?'Correcto ✓':'Respuesta incorrecta'}</strong><p style="margin:6px 0 0">${escape(q.country.name)} · ${escape(q.country.capital)} · ${q.country.continent}</p>${q.country.note?'<p style="margin:8px 0 0">'+escape(q.country.note)+'</p>':''}</div><div class="actions"><button class="btn" data-action="next-question">${quiz.index+1===quiz.questions.length?'Ver resultado':'Siguiente pregunta'}</button></div>`:''}
 <div class="actions"><button class="link-button" data-action="quit-exam">Abandonar examen</button></div></section>`;
 if(q.mode==='map')mapView($('#quiz-map'),{continent:quiz.continent==='Mundo'?q.country.continent:quiz.continent,mode:'quiz',correct:done?q.code:'',wrong:done&&!a.correct?a.value:'',onSelect:code=>answer(code)});
 const form=$('#written-form');if(form)form.addEventListener('submit',e=>{e.preventDefault();answer($('#written').value)});
}
function answer(value){
 if(!quiz||quiz.answer!==null)return;
 const q=quiz.questions[quiz.index],correct=checkAnswer(q,value);
 quiz.answer={value,correct};quiz.results.push({code:q.code,prompt:q.prompt,answer:q.answer,value,correct,mode:q.mode});record(progress.countries,q.code,correct);save();question();
}
function result(){
 const s=score(quiz.results),right=quiz.results.filter(x=>x.correct).length;
 root.innerHTML=`<section class="panel study-shell"><p class="eyebrow">EXAMEN COMPLETADO</p><h2>Tu resultado</h2><span class="result-score">${s.toLocaleString('es-ES')}<span style="font-size:24px;letter-spacing:0">/10</span></span><p>${right} de ${quiz.results.length} respuestas correctas</p>${progressBar(right,quiz.results.length)}<div class="actions"><button class="btn" data-action="new-exam">Nuevo examen</button><button class="btn secondary" data-action="review">Repasar errores</button></div></section><section class="panel study-shell"><h2>Revisión de respuestas</h2><ul class="review-list">${quiz.results.map(r=>`<li><div><strong>${r.correct?'✓':'✗'} ${escape(r.prompt)}</strong><p class="subtle">${r.correct?'':'Tu respuesta: '+escape(r.mode==='map'?(lookup[r.value]?.name||r.value):r.value)}</p></div><span class="correct-label">${escape(r.mode==='map'?lookup[r.answer].name:r.answer)}</span></li>`).join('')}</ul></section>`;
}
function stats(){
 const seen=countries.filter(studied).length,master=countries.filter(mastered).length,wrong=wrongCodes();const exams=progress.exams;
 root.innerHTML=`<div class="metrics"><div class="metric"><strong>${seen}/195</strong><span>Países estudiados</span></div><div class="metric"><strong>${master}</strong><span>Dominados (2 aciertos y último correcto)</span></div><div class="metric"><strong>${wrong.length}</strong><span>Pendientes de repaso</span></div></div><section class="panel"><h2>Avance por continente</h2>${CONTINENTS.map(c=>{const n=getCountries(c).filter(studied).length;return '<div class="progress-row"><strong>'+c+'</strong>'+progressBar(n,counts[c])+'<span>'+n+'/'+counts[c]+'</span></div>'}).join('')}</section><section class="panel"><h2>Últimos exámenes</h2>${exams.length?'<ul class="review-list">'+[...exams].reverse().slice(0,8).map(e=>'<li><span>'+escape(e.continent)+' · '+new Date(e.date).toLocaleDateString('es-ES')+'</span><strong>'+e.grade.toLocaleString('es-ES')+'/10 ('+e.total+' preguntas)</strong></li>').join('')+'</ul>':'<p class="subtle">Todavía no has terminado ningún examen.</p>'}</section><section class="panel"><h2>Repaso de errores</h2>${wrong.length?'<p>Refuerza los países de tu último intento incorrecto.</p><div class="actions"><button class="btn" data-action="review">Practicar '+wrong.length+' países</button></div><ul class="review-list">'+wrong.map(code=>'<li><strong>'+lookup[code].name+'</strong><span>'+lookup[code].capital+'</span></li>').join('')+'</ul>':'<p class="subtle">No tienes errores pendientes.</p>'}</section><section class="panel"><h2>Datos de estudio</h2><p class="subtle">Tu progreso se conserva únicamente en este navegador. No se envía a ningún servidor.</p><button class="btn danger" data-action="reset">Borrar progreso local</button></section>`;
}
function sources(){
 root.innerHTML=`<section class="panel"><h2>Qué estudia esta edición</h2><p>Seis continentes: África, América, Asia, Europa, Oceanía y Antártida. El catálogo incluye los 193 Estados miembros de Naciones Unidas y sus dos Estados observadores permanentes (Santa Sede y Palestina): 195 Estados. No cuenta territorios dependientes ni entidades con reconocimiento parcial como Estados adicionales.</p><p>Utilizamos la agrupación geográfica M49 con América unificada y Antártida como sexto continente didáctico. Rusia se clasifica en Europa, mientras que Turquía, Chipre, Armenia, Georgia, Azerbaiyán y Kazajistán se clasifican en Asia.</p><h3>Nivel educativo</h3><p>Herramienta complementaria de Bachillerato, centrada en mapas políticos, localización y memorización de capitales. No significa que el currículo oficial exija aprender de memoria las 195 capitales.</p><h3>Casos especiales</h3>${SPECIAL_CASES.map(c=>'<div class="note"><strong>'+c.name+'</strong> · '+c.text+'</div>').join('')}</section><section class="panel"><h2>Referencias institucionales</h2><p>Edición del catálogo: enero de 2027. Las fichas enlazan con las referencias generales y las fuentes específicas de cambios recientes. Se recomienda consultar la ficha oficial de cada país ante cambios de capital o de estatus.</p><ul class="sources-list">${[['Estados miembros de Naciones Unidas',SOURCES.un],['Estados observadores de Naciones Unidas',SOURCES.obs],['División de Estadística de la ONU · M49',SOURCES.m49],['UNGEGN · Base mundial de nombres geográficos y capitales',SOURCES.capitals],['Ministerio de Asuntos Exteriores de España · Fichas de países y territorios',SOURCES.mae],['Instituto Geográfico Nacional · Mapa político del mundo',SOURCES.ign],['BOE · Real Decreto 243/2022 · Bachillerato',SOURCES.curriculum],['Gobierno de Guinea Ecuatorial · Decreto Ley 1/2026',SOURCES.guinea],['Ministerio de Asuntos Exteriores · Ficha de Indonesia',SOURCES.indonesia],['Natural Earth · Cartografía vectorial 1:110m (dominio público)',SOURCES.map]].map(([label,url])=>'<li><a href="'+url+'" target="_blank" rel="noopener">'+label+'</a></li>').join('')}</ul><p class="note">Cartografía generalizada: no representa fronteras exactas ni una posición sobre soberanía. Los microestados y algunas islas se señalan mediante puntos aproximados para facilitar su localización.</p></section>`;
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button[data-screen],button[data-go],button[data-region],button[data-continent],button[data-country],button[data-action],button[data-option]');if(!b)return;
 if(b.dataset.screen||b.dataset.go){go(b.dataset.screen||b.dataset.go);return}
 if(b.dataset.continent){go('atlas');region=b.dataset.continent;atlas();return}
 if(b.dataset.region){region=b.dataset.region;selected='';query='';cardDeck=[];render();return}
 if(b.dataset.country){pickCountry(b.dataset.country);return}
 if(b.dataset.option!==undefined){answer(b.dataset.option);return}
 const a=b.dataset.action;
 if(a==='mark-seen'){const p=progress.countries[b.dataset.code]||{right:0,wrong:0,seen:0};p.seen=Math.max(1,p.seen);progress.countries[b.dataset.code]=p;save();$('#detail').innerHTML=detail(lookup[b.dataset.code]);return}
 if(a==='flip'){flipped=!flipped;cards();return}
 if(['prev-card','next-card','know-card','again-card'].includes(a)){if(!cardDeck.length)return;if(a==='know-card'||a==='again-card'){record(progress.countries,cardDeck[cardIndex].code,a==='know-card');save()}cardIndex=(cardIndex+(a==='prev-card'?-1:1)+cardDeck.length)%cardDeck.length;flipped=false;cards();return}
 if(a==='quick'){startExam({continent:'Mundo',type:'mixed',length:10});return}
 if(a==='review'){const errors=wrongCodes();if(!errors.length){quiz=null;go('progreso');return}startExam({continent:'Mundo',type:'mixed',length:Math.min(20,errors.length),review:errors});return}
 if(a==='start-exam'){startExam({continent:$('#exam-region').value,type:$('#exam-mode').value,length:Number($('#exam-length').value),review:$('#exam-pool').value==='errors'?wrongCodes():[]});return}
 if(a==='next-question'){quiz.index++;quiz.answer=null;if(quiz.index>=quiz.questions.length){progress.exams.push({date:new Date().toISOString(),continent:quiz.continent,grade:score(quiz.results),total:quiz.results.length});save()}exam();return}
 if(a==='new-exam'||a==='quit-exam'){quiz=null;exam();return}
 if(a==='reset'&&confirm('¿Borrar todo tu progreso y tus exámenes de este navegador?')){progress={countries:{},exams:[]};save();stats()}
});
window.addEventListener('hashchange',()=>go(location.hash.slice(1)||'inicio'));
go(location.hash.slice(1)||'inicio',false);
