const CLOUDS=[
  ['Cirrus','high','Cirrus_cloud','Thin, wispy ice-crystal streaks high in the atmosphere.','High, fair-weather signal; can precede a warm front.'],
  ['Cirrostratus','high','Cirrostratus_cloud','A high, pale veil that can make a halo around the Sun or Moon.','High, thin veil; watch for halos.'],
  ['Cirrocumulus','high','Cirrocumulus_cloud','Small rippled white patches sometimes called a mackerel sky.','High, tiny ripples; no shadows.'],
  ['Altocumulus','middle','Altocumulus_cloud','White or grey middle-level heaps or rolls, larger than cirrocumulus.','Middle height, patches or banks with shading.'],
  ['Altostratus','middle','Altostratus_cloud','A broad grey-blue sheet that can leave the Sun dimly visible.','Middle height, uniform veil.'],
  ['Stratus','low','Stratus_cloud','A low, flat grey layer, often like fog lifted from the ground.','Low, featureless blanket.'],
  ['Stratocumulus','low','Stratocumulus_cloud','Low, lumpy rolls or patches with breaks of sky between them.','Low, broad rounded clumps.'],
  ['Nimbostratus','low','Nimbostratus_cloud','A dark, widespread rain or snow cloud without thunderstorm structure.','Low-to-middle, steady precipitation.'],
  ['Cumulus','vertical','Cumulus_cloud','Detached cotton-like clouds with crisp tops and flatter bases.','Vertical growth, fair-weather when small.'],
  ['Cumulonimbus','vertical','Cumulonimbus_cloud','A towering thunderstorm cloud, often with an anvil top.','Vertical tower, heavy showers or thunderstorms.']
].map(([name,family,wiki,description,cue])=>({name,family,wiki,description,cue}));
const DETAILS={
  Cirrus:['6–13 km','Ice crystals','No precipitation at ground level'],Cirrostratus:['6–13 km','Ice crystals','May signal a warm front within a day'],Cirrocumulus:['6–13 km','Ice crystals','Usually dry at ground level'],
  Altocumulus:['2–7 km','Water droplets / ice','Can precede thunderstorms when towering'],Altostratus:['2–7 km','Water droplets / ice','Light, steady precipitation possible'],
  Stratus:['Surface–2 km','Water droplets','Mist or light drizzle possible'],Stratocumulus:['Surface–2 km','Water droplets','Usually dry or a little drizzle'],Nimbostratus:['Surface–4 km','Water droplets / ice','Persistent rain or snow'],
  Cumulus:['Base below 2 km','Water droplets','Fair weather unless growing rapidly'],Cumulonimbus:['Base below 2 km; top up to 18 km','Water droplets, ice, hail','Heavy rain, lightning, hail, gusts']
};
CLOUDS.forEach(c=>[c.altitude,c.composition,c.weather]=DETAILS[c.name]);
const state={mode:'drill',focus:'all',cloud:null,options:[],selectedAnswer:null,answered:false,hint:false,hits:0,attempts:0,request:0};const $=s=>document.querySelector(s);const pick=a=>a[Math.floor(Math.random()*a.length)];
const pool=()=>CLOUDS.filter(c=>state.focus==='all'||c.family===state.focus);const familyName=f=>({high:'High clouds',middle:'Middle clouds',low:'Low clouds',vertical:'Vertical development'})[f];
const WORD_PARTS={cirro:['high','Cirro: high altitude'],alto:['middle','Alto: middle height'],nimbo:['rain','Nimbo: precipitating'],nimbus:['rain','Nimbus: precipitating'],strato:['layer','Strato: layered'],stratus:['layer','Stratus: layered'],cumulo:['heap','Cumulo: heaped'],cumulus:['heap','Cumulus: heaped']};
function nameMarkup(name,focusable=false){
  return name.replace(/Cirro|Alto|Nimbo|nimbus|Strato|stratus|Cumulo|cumulus/gi,part=>{
    const [kind,meaning]=WORD_PARTS[part.toLowerCase()];
    const focusAttributes=focusable?` tabindex="0" aria-description="${meaning}"`:'';
    return `<span class="word-part word-${kind}" data-word-meaning="${meaning}"${focusAttributes}>${part}</span>`;
  });
}

const wordTooltip=$('#word-tooltip');
let tooltipAnchor=null,tooltipHideTimer;
function showWordTooltip(anchor,meaning){
  clearTimeout(tooltipHideTimer);
  tooltipAnchor=anchor;
  wordTooltip.textContent=meaning;
  wordTooltip.hidden=false;
  positionWordTooltip();
}
function positionWordTooltip(){
  if(!tooltipAnchor)return;
  const {top,bottom,left,width}=tooltipAnchor.getBoundingClientRect();
  const {clientWidth,clientHeight}=document.documentElement;
  if(bottom<=0||top>=clientHeight){
    hideWordTooltip();
    return;
  }
  const {offsetWidth,offsetHeight}=wordTooltip;
  const gap=8,edge=8;
  const center=left+width/2;
  const tooltipLeft=Math.max(edge,Math.min(center-offsetWidth/2,clientWidth-offsetWidth-edge));
  const below=top<offsetHeight+gap+edge;
  wordTooltip.style.left=`${tooltipLeft}px`;
  wordTooltip.style.top=`${below?bottom+gap:top-offsetHeight-gap}px`;
  wordTooltip.style.setProperty('--tooltip-arrow',`${Math.max(10,Math.min(center-tooltipLeft,offsetWidth-10))}px`);
  wordTooltip.classList.toggle('is-below',below);
}
function hideWordTooltip(){
  clearTimeout(tooltipHideTimer);
  tooltipAnchor=null;
  wordTooltip.hidden=true;
}
document.addEventListener('pointerover',event=>{
  if(event.pointerType==='touch')return;
  if(wordTooltip.contains(event.target)){
    clearTimeout(tooltipHideTimer);
    return;
  }
  const word=event.target.closest('.word-part');
  if(word)showWordTooltip(word,word.dataset.wordMeaning);
});
document.addEventListener('pointerout',event=>{
  if(!tooltipAnchor||(!tooltipAnchor.contains(event.target)&&!wordTooltip.contains(event.target)))return;
  if(tooltipAnchor.contains(event.relatedTarget)||wordTooltip.contains(event.relatedTarget))return;
  tooltipHideTimer=setTimeout(hideWordTooltip,100);
});
document.addEventListener('focusin',event=>{
  const anchor=event.target;
  const meaning=anchor.getAttribute('aria-description');
  if(meaning&&anchor.matches(':focus-visible')&&anchor.matches('.word-part,[data-guide]'))showWordTooltip(anchor,meaning);
});
document.addEventListener('focusout',event=>{
  if(tooltipAnchor===event.target)hideWordTooltip();
});
window.addEventListener('scroll',positionWordTooltip,true);
window.addEventListener('resize',positionWordTooltip);
function score(){$('#score').textContent=`${state.hits} correct · ${state.attempts} attempts`}
function options(){
  const matching=pool().filter(c=>c!==state.cloud);
  const other=CLOUDS.filter(c=>c!==state.cloud&&!matching.includes(c));
  const choices=[state.cloud];
  while(choices.length<4){
    const candidates=matching.length?matching:other;
    const [choice]=candidates.splice(Math.floor(Math.random()*candidates.length),1);
    choices.splice(Math.floor(Math.random()*(choices.length+1)),0,choice);
  }
  return choices;
}
function newCard(){state.cloud=pick(pool());state.options=options();state.selectedAnswer=null;state.answered=false;state.hint=false;render()}
function nextDrillCard(){
  newCard();
  $('#answers button').focus();
}
function answer(name){
  if(state.answered)return;
  state.selectedAnswer=name;
  state.answered=true;
  state.attempts++;
  if(name===state.cloud.name)state.hits++;
  score();
  render({refreshPhoto:false});
  $('#next').focus();
}
function render({refreshPhoto=true}={}){
  hideWordTooltip();
  const c=state.cloud,isDrill=state.mode==='drill',isGuide=state.mode==='guide';
  const showResult=isDrill&&state.answered;
  const reveal=!isDrill||showResult;
  $('.work').classList.toggle('is-drill',isDrill);
  $('#mode-label').textContent=isGuide?'Field guide':isDrill?'Drill':'Learn';
  $('#prompt').innerHTML=isGuide?'<h1>Cloud field guide</h1><p>Choose a type below, then compare its shape, altitude, and weather signal.</p>':isDrill?'<h1>What type of cloud is this?</h1>':`<h1>Learn ${c.name}</h1><p>Use the photo, shape, altitude, and weather signal together.</p>`;

  $('#drill-actions').hidden=!isDrill;
  $('#hint').hidden=showResult;
  const answers=$('#answers');
  answers.hidden=!isDrill;
  answers.inert=showResult;
  answers.innerHTML=isDrill?state.options.map((x,i)=>`<button class="answer" type="button" data-answer="${x.name}"><span class="answer-number">${i+1}</span><span class="answer-name">${x.name}</span></button>`).join(''):'';
  const showHint=isDrill&&state.hint&&!showResult;
  $('#drill-hint').hidden=!showHint;
  $('#drill-hint').textContent=showHint?`Hint: ${c.cue}`:'';

  const isCorrect=state.selectedAnswer===c.name;
  $('#drill-result').hidden=!showResult;
  $('#drill-result').classList.toggle('is-correct',isCorrect);
  $('#result-mark').textContent=isCorrect?'✓':'✕';
  $('#result-summary').textContent=showResult?`${isCorrect?'Correct':'Incorrect'} · Your answer: ${state.selectedAnswer}`:'';
  $('#next').setAttribute('aria-describedby',showResult&&!isCorrect?'result-summary cloud-name':'result-summary');

  $('#cloud-facts').hidden=!reveal;
  $('#family').textContent=showResult?'Correct answer':reveal?familyName(c.family):'';
  $('#cloud-name').textContent=reveal?c.name:'';
  $('#cloud-copy').textContent=reveal?c.description:'';
  $('#facts').innerHTML=reveal?`<dt>Family</dt><dd>${familyName(c.family)}</dd><dt>Typical altitude</dt><dd>${c.altitude||'Varies'}</dd><dt>Composition</dt><dd>${c.composition||'Varies'}</dd><dt>Weather signal</dt><dd>${c.weather||c.cue}</dd><dt>Field cue</dt><dd>${c.cue}</dd>`:'';

  $('#guide-answers').hidden=!isGuide;
  $('#guide-answers').innerHTML=isGuide?`<div class="guide-grid">${CLOUDS.map(x=>`<button class="answer ${x===c?'selected':''}" data-guide="${x.name}">${x.name}<small>${familyName(x.family)}</small></button>`).join('')}</div>`:'';
  $('#guide-actions').hidden=!isGuide;
  if(refreshPhoto)loadImage(c);
  renderCues();
}
function decorateCloudNames(){
  const title=$('#cloud-name');
  if(title.textContent)title.innerHTML=nameMarkup(title.textContent,true);
  document.querySelectorAll('.guide-grid [data-guide]').forEach(button=>{
    const detail=button.querySelector('small');
    button.innerHTML=nameMarkup(button.dataset.guide);
    button.append(detail);
  });
  document.querySelectorAll('[data-guide]').forEach(button=>{
    const words=[...button.querySelectorAll('.word-part')];
    if(words.length)button.setAttribute('aria-description',words.map(word=>word.dataset.wordMeaning).join(' · '));
  });
}
function renderCues(){$('#field-cues').innerHTML=CLOUDS.filter(c=>state.focus==='all'||c.family===state.focus).map(c=>`<button class="cue" data-guide="${c.name}"><b>${nameMarkup(c.name)}</b><span>${c.cue}</span></button>`).join('');decorateCloudNames()}
async function loadImage(c){const request=++state.request;$('#cloud-image').hidden=true;$('#photo-fallback').hidden=false;$('#image-credit').textContent='Loading Wikimedia visual…';try{const response=await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(c.wiki)}`);const data=await response.json();if(request!==state.request)return;const image=data.thumbnail?.source||data.originalimage?.source;$('#image-credit').textContent=image?'Wikipedia / Wikimedia reference image':'Wikipedia reference';if(image){$('#cloud-image').src=image;$('#cloud-image').alt=`Reference photo of ${c.name} cloud`;$('#cloud-image').hidden=false;$('#photo-fallback').hidden=true}}catch{if(request===state.request)$('#image-credit').textContent='Reference image unavailable. Use the field cue.'}loadExamples(c)}
async function loadExamples(c){const panel=$('#examples'),safe=value=>String(value||'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));panel.hidden=true;if(state.mode!=='guide')return;try{const query=encodeURIComponent(`${c.name} cloud`);const response=await fetch(`/free-image-finder/api/search.php?q=${query}&sources=wikimedia&media_type=photos&orientation=landscape&per_page=6`);const data=await response.json();if(state.cloud!==c||state.mode!=='guide')return;const examples=(data.photos||[]).filter(photo=>photo.description?.toLowerCase().includes(c.name.toLowerCase())).slice(0,3);if(!examples.length)return;panel.innerHTML=`<span class="examples-label">Reference examples</span><div class="example-grid">${examples.map(photo=>`<a href="${safe(photo.photo_page_url)}" target="_blank" rel="noopener" title="${safe(photo.credit||photo.source)}"><img src="${safe(photo.thumbnail_url)}" alt="${safe(photo.description||`${c.name} cloud example`)}"><span>Wikimedia</span></a>`).join('')}</div>`;panel.querySelectorAll('img').forEach(image=>image.addEventListener('error',()=>{image.closest('a').remove();if(!panel.querySelector('a'))panel.hidden=true},{once:true}));panel.hidden=false}catch{panel.hidden=true}}
document.querySelectorAll('[data-mode]').forEach(button=>button.addEventListener('click',()=>{
  state.mode=button.dataset.mode;
  document.querySelectorAll('[data-mode]').forEach(tab=>tab.classList.toggle('on',tab===button));
  if(state.mode==='drill')state.options=options();
  render();
}));
$('#focus').addEventListener('change',e=>{state.focus=e.target.value;newCard()});
$('#new-card').addEventListener('click',newCard);
$('#hint').addEventListener('click',()=>{state.hint=true;render({refreshPhoto:false})});
$('#next').addEventListener('click',nextDrillCard);
$('#random-cloud').addEventListener('click',newCard);
document.addEventListener('click',e=>{
  const answerButton=e.target.closest('[data-answer]');
  if(answerButton)answer(answerButton.dataset.answer);
  const guide=e.target.closest('[data-guide]');
  if(guide){
    state.cloud=CLOUDS.find(c=>c.name===guide.dataset.guide);
    state.answered=false;
    state.hint=false;
    render();
  }
});
window.addEventListener('keydown',e=>{
  if(e.key==='Escape')hideWordTooltip();
  if(e.target.matches('select,input'))return;
  if(e.key>='1'&&e.key<='4'&&state.mode==='drill'&&!state.answered)document.querySelectorAll('[data-answer]')[+e.key-1]?.click();
  if(e.key.toLowerCase()==='h'&&state.mode==='drill'&&!state.answered)$('#hint').click();
  if(e.key.toLowerCase()==='n'){
    if(state.mode==='drill')nextDrillCard();
    else newCard();
  }
});
newCard();
// Field-cue links are a guide entry point, never a silent replacement in drill/learn.
document.querySelector('#field-cues').addEventListener('click',event=>{const cue=event.target.closest('[data-guide]');if(!cue)return;state.mode='guide';document.querySelectorAll('[data-mode]').forEach(tab=>tab.classList.toggle('on',tab.dataset.mode==='guide'));render()});
$('#data-status').innerHTML='10 WMO cloud genera <a href="https://cloudatlas.wmo.int/en/cloud-classification-summary.html" target="_blank" rel="noopener">classification reference</a>';
