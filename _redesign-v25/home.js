'use strict';
const header = document.querySelector('.top');
const hero = document.querySelector('.hero');
const sheet = document.querySelector('.sheet');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let frame = 0;
function paint() {
  frame = 0;
  const distance = Math.max(0, -hero.getBoundingClientRect().top);
  const progress = reduced.matches ? 0 : Math.min(1, distance / (innerHeight * .54));
  hero.style.setProperty('--p', progress.toFixed(3));
  header.classList.toggle('light', sheet.getBoundingClientRect().top <= header.offsetHeight + 36);
}
function requestPaint() { if (!frame) frame = requestAnimationFrame(paint); }
addEventListener('scroll', requestPaint, {passive:true});
addEventListener('resize', requestPaint);
reduced.addEventListener('change', requestPaint);
paint();
const portrait = document.querySelector('#portrait');
const portraitLayer = portrait.querySelector('.clear');
const resetLens = () => portrait.style.setProperty('--lens-opacity','0');
const moveLens = e => {
  const box = portrait.getBoundingClientRect();
  const x = e.clientX - box.left, y = e.clientY - box.top;
  if (e.pointerType === 'touch' || x < box.width * .45 || y < 0 || y > box.height ||
      !portraitLayer.complete || !portraitLayer.naturalWidth) {resetLens();return;}
  portrait.style.setProperty('--lens-x',x+'px');
  portrait.style.setProperty('--lens-y',y+'px');
  portrait.style.setProperty('--radius',Math.min(155,box.width*.13)+'px');
  portrait.style.setProperty('--lens-opacity','1');
};
hero.addEventListener('pointermove',moveLens,{passive:true});
hero.addEventListener('pointerleave',resetLens);
const menu = document.querySelector('.menu-toggle');
const groups = [...header.querySelectorAll('.nav-group')];
function closeGroups(except) {
  groups.forEach(group=>{if(group!==except)group.open=false;});
}
function setMenu(open) {
  header.classList.toggle('menu-open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
  menu.querySelector('use').setAttribute('href', open ? '#i-close' : '#i-menu');
  if(!open)closeGroups();
}
groups.forEach(group=>group.querySelector('summary').addEventListener('click',()=>{if(!group.open)closeGroups(group);}));
menu.addEventListener('click', () => setMenu(!header.classList.contains('menu-open')));
document.querySelectorAll('#nav a').forEach(a => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('click',e=>{if(!header.contains(e.target))setMenu(false);});
addEventListener('keydown', e => {
  if(e.key!=='Escape')return;
  const active=groups.find(group=>group.open);
  if(active){active.open=false;active.querySelector('summary').focus();}
  else if(header.classList.contains('menu-open')){setMenu(false);menu.focus();}
});
const booking = document.querySelector('#booking-dialog');
const photo = document.querySelector('#photo-dialog');
document.addEventListener('click', event => {
  const open = event.target.closest('[data-book]');
  if (open && typeof booking.showModal === 'function') {
    event.preventDefault();
    if (!booking.open) booking.showModal();
  }
  const close = event.target.closest('[data-close]');
  if (close) close.closest('dialog').close();
  if (event.target instanceof HTMLDialogElement) {
    const r = event.target.getBoundingClientRect();
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) event.target.close();
  }
});
const devices=JSON.parse(document.querySelector('#devices').textContent);
const deviceButtons=[...document.querySelectorAll('[data-device]')];
deviceButtons.forEach((button,i)=>button.addEventListener('click',()=>{
  const d=devices[i];
  deviceButtons.forEach((item,j)=>item.setAttribute('aria-pressed',String(i===j)));
  const image=document.querySelector('#device-img');
  image.src=d.image;image.alt=d.name;
  image.animate([{opacity:.35,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:reduced.matches?0:240});
  document.querySelector('#device-type').textContent=d.kind;
  document.querySelector('#device-name').textContent=d.name;
  document.querySelector('#device-full').textContent=d.full;
  document.querySelector('#device-link').href=d.path;
}));
const serviceExplorer = document.querySelector('.service-explorer');
const serviceTablist = serviceExplorer.querySelector('[role="tablist"]');
const serviceTabs = [...serviceTablist.querySelectorAll('[role="tab"]')];
const servicePanels = serviceTabs.map(t => document.getElementById(t.getAttribute('aria-controls')));
const serviceMobile = matchMedia('(max-width:640px)');
let serviceActive = 0;
let serviceAnimations = [];
reduced.addEventListener('change', () => {if(reduced.matches) {serviceAnimations.forEach(a=>a.cancel());serviceAnimations=[];}});
function syncServiceOrientation(){
  serviceTablist.setAttribute('aria-orientation',serviceMobile.matches?'horizontal':'vertical');
}
syncServiceOrientation();
serviceMobile.addEventListener('change',syncServiceOrientation);
function chooseService(index,focus=false){
  if(index<0 || index>=serviceTabs.length) return;
  if(focus)serviceTabs[index].focus({preventScroll:true});
  if(index===serviceActive)return;
  serviceAnimations.forEach(a=>a.cancel());
  serviceAnimations=[];
  serviceActive=index;
  serviceTabs.forEach((tab,i)=>{
    tab.setAttribute('aria-selected',String(i===index));
    tab.tabIndex=i===index?0:-1;
    servicePanels[i].hidden=i!==index;
  });
  serviceExplorer.style.setProperty('--service-progress',String((index+1)/serviceTabs.length));
  if(reduced.matches)return;
  const ease='cubic-bezier(.21,.7,.29,1)';
  const panel=servicePanels[index];
  serviceAnimations=[
    panel.querySelector('img').animate([{opacity:.38,transform:'scale(1.07)'},{opacity:1,transform:'scale(1)'}],{duration:490,easing:ease}),
    panel.querySelector('.service-feature-content').animate([{opacity:.35,transform:'translateY(11px)'},{opacity:1,transform:'translateY(0)'}],{duration:350,easing:ease}),
  ];
}
serviceTabs.forEach((tab,i)=>{
  tab.addEventListener('click',()=>chooseService(i));
  tab.addEventListener('keydown',e=>{
    let target;
    if(e.key==='Home') target=0;
    if(e.key==='End') target=serviceTabs.length-1;
    if(e.key===(serviceMobile.matches?'ArrowLeft':'ArrowUp'))target=(i+serviceTabs.length-1)%serviceTabs.length;
    if(e.key===(serviceMobile.matches?'ArrowRight':'ArrowDown'))target=(i+1)%serviceTabs.length;
    if(target!==undefined){e.preventDefault();chooseService(target,true);}
  });
});
let swipeStart;
servicePanels.forEach(panel=>{
  const photo=panel.querySelector('.service-feature-photo');
  photo.addEventListener('pointerdown',e=>{if(e.pointerType==='touch')swipeStart={x:e.clientX,y:e.clientY,id:e.pointerId};},{passive:true});
  photo.addEventListener('pointercancel',()=>{swipeStart=null;});
  photo.addEventListener('pointerup',e=>{
    if(!swipeStart||swipeStart.id!==e.pointerId)return;
    const dx=e.clientX-swipeStart.x,dy=e.clientY-swipeStart.y;swipeStart=null;
    if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.4)chooseService(serviceActive+(dx<0?1:-1));
  },{passive:true});
});
if('IntersectionObserver' in window){
  const reveal=new IntersectionObserver(entries=>{
    for(const entry of entries){
      if(!entry.isIntersecting)continue;
      reveal.unobserve(entry.target);
      if(reduced.matches)continue;
      entry.target.animate([{opacity:.42,transform:'translateY(14px)'},{opacity:1,transform:'translateY(0)'}],{duration:460,easing:'ease-out'});

    }
  },{threshold:.18});
  document.querySelectorAll('[data-service-enter]').forEach(el=>reveal.observe(el));
}

const paymentBadge = document.querySelector('.pay-badge');
const paymentSummary = paymentBadge.querySelector('summary');
document.addEventListener('click',e=>{if(paymentBadge.open&&!paymentBadge.contains(e.target))paymentBadge.open=false;});
paymentBadge.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&paymentBadge.open){e.stopPropagation();paymentBadge.open=false;paymentSummary.focus();}
});
if('IntersectionObserver' in window){
  const enterRatio=.55, exitRatio=.1;
  let armed=true, impression;
  const stopStamp=()=>{impression?.cancel();impression=undefined;};
  const stampObserver=new IntersectionObserver(entries=>{
    for(const entry of entries){
      if(entry.intersectionRatio<=exitRatio){
        armed=true;
        stopStamp();
        continue;
      }
      if(!armed || entry.intersectionRatio<enterRatio)continue;
      armed=false;
      if(reduced.matches)continue;
      stopStamp();
      impression=paymentSummary.animate([
        {transform:'translateY(-25px) scale(1.55) rotate(-15deg)',opacity:0,filter:'blur(3px)',offset:0},
        {transform:'translateY(-18px) scale(1.37) rotate(-13deg)',opacity:.4,filter:'blur(2px)',offset:.21},
        {transform:'translateY(0) scale(1.06,.93) rotate(-8deg)',opacity:1,filter:'blur(0)',offset:.57},
        {transform:'translateY(-2px) scale(.98,1.02) rotate(-6deg)',opacity:1,filter:'blur(0)',offset:.76},
        {transform:'rotate(-7deg)',opacity:1,filter:'blur(0)',offset:1}
      ],{duration:520,easing:'ease-out'});
    }
  },{threshold:[exitRatio,enterRatio],rootMargin:'-110px 0px 0px'});
  // Observe the stable layout box so the animated transform cannot retrigger the stamp.
  stampObserver.observe(paymentBadge);
  reduced.addEventListener('change',()=>{if(reduced.matches)stopStamp();});
}
