(()=>{
'use strict';
const slot=document.querySelector('#results');
const dataNode=document.querySelector('#work-cases');
if(!slot||!dataNode||slot.dataset.diptychReady==='true')return;
let cases;try{cases=JSON.parse(dataNode.textContent)}catch{return}if(!Array.isArray(cases)||!cases.length)return;
const labels={0:'Татуировки',1:'Рубцы',2:'Татуаж век',3:'Татуаж губ',4:'Татуаж бровей'};
const cardHost=slot.querySelector('.stack-card')||slot;
cardHost.innerHTML=`<section data-chapter="results" class="wrap section diptych-section" aria-labelledby="works-title">
 <header class="diptych-head"><h2 id="works-title">Наши работы</h2><div class="diptych-head-side"><p>Реальные результаты процедур — два кадра рядом, без наложений и визуальных эффектов.</p><a class="diptych-all" href="/nashi_raboty" aria-label="Смотреть все работы"><svg class="icon" aria-hidden="true"><use href="#i-external"/></svg></a></div></header>
 <div class="diptych-toolbar"><div class="diptych-filters" role="group" aria-label="Фильтр работ"></div><div class="diptych-nav"><button type="button" data-diptych-prev aria-label="Предыдущие работы"><svg class="icon" aria-hidden="true"><use href="#i-prev"/></svg></button><button type="button" data-diptych-next aria-label="Следующие работы"><svg class="icon" aria-hidden="true"><use href="#i-next"/></svg></button></div></div>
 <div class="diptych-viewport"><div class="diptych-track" role="region" aria-label="Результаты процедур" tabindex="0"></div></div>
 <footer class="diptych-footer"><p class="diptych-note"><svg class="icon" aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="10" cy="10" r="8"/><path d="M10 5.7v5.5m0 3h.01"/></svg>Результаты индивидуальны.</p><span class="diptych-progress" aria-hidden="true"><i></i></span></footer>
</section>`;
const section=cardHost.querySelector('.diptych-section'),filters=section.querySelector('.diptych-filters'),track=section.querySelector('.diptych-track');
function crop(item,frame){const [x,y,w,h]=item.frames[frame],[iw,ih]=item.size;const box=document.createElement('div');box.className='diptych-photo';box.style.cssText=`--case-ratio:${item.ratio};--img-w:${iw/w*100}%;--img-h:${ih/h*100}%;--img-x:${-x/w*100}%;--img-y:${-y/h*100}%`;const image=new Image;image.src=item.src;image.alt=item.title+(frame===0?' — до процедуры':' — после процедуры');image.loading='lazy';image.decoding='async';box.append(image);return box}
function makeCard(item){const card=document.createElement('article');card.className='diptych-card';const pair=document.createElement('div');pair.className='diptych-pair';pair.append(crop(item,0),crop(item,1));const caption=document.createElement('div');caption.className='diptych-caption';caption.innerHTML=`<h3>${item.title}</h3><span>До&nbsp;&nbsp;→&nbsp;&nbsp;После</span>`;card.append(pair,caption);return card}
let visible=cases;
function syncTrackHeight(){const cards=[...track.children];if(!cards.length)return;const step=(cards[0].offsetWidth||1)+14;const index=Math.max(0,Math.min(cards.length-1,Math.round(track.scrollLeft/step)));track.style.height=cards[index].offsetHeight+'px'}
function render(group='all'){visible=group==='all'?cases:cases.filter(item=>String(item.category)===group);track.style.height='auto';track.replaceChildren(...visible.map(makeCard));track.scrollLeft=0;requestAnimationFrame(()=>{syncTrackHeight();updateProgress()})}
const groups=[['all','Все'],['0','Татуировки'],['1','Рубцы'],['2','Татуаж век'],['3','Татуаж губ'],['4','Татуаж бровей']];
groups.forEach(([key,label],index)=>{const b=document.createElement('button');b.type='button';b.className='diptych-filter';b.textContent=label;b.dataset.group=key;b.setAttribute('aria-pressed',String(index===0));b.onclick=()=>{filters.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));render(key)};filters.append(b)});
function page(direction){track.scrollBy({left:direction*track.clientWidth*.86,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}
section.querySelector('[data-diptych-prev]').onclick=()=>page(-1);section.querySelector('[data-diptych-next]').onclick=()=>page(1);
function updateProgress(){const max=track.scrollWidth-track.clientWidth;const fraction=max>0?track.scrollLeft/max:1;section.style.setProperty('--diptych-progress',Math.max(8,fraction*100)+'%')}
track.addEventListener('scroll',()=>{updateProgress();syncTrackHeight()},{passive:true});addEventListener('resize',()=>{track.style.height='auto';requestAnimationFrame(()=>{syncTrackHeight();updateProgress()})});render();slot.dataset.diptychReady='true';
})();
