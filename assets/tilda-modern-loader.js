(()=>{
'use strict';
const CDN='https://nikita134679.github.io/perezagruzka-preview';
const VERSION='56';
const NEW_TEXT='+7 (980) 258-77-15',NEW_TEL='tel:+79802587715';
const modernPaths=new Set(['/akcii','/ceny','/contacts','/documents','/mistake','/nashi_raboty','/o_nas','/pay','/pico','/privacy','/rassilka','/soglasie','/sps','/uslugi','/uslugi/lazernoe_omolozhenie','/uslugi/udalenie_shramov','/uslugi/udalenie_tatuazha','/uslugi/udalenie_tatuirovok','/vrachi']);
let path=location.pathname.replace(/\/$/,'')||'/';
if(path==='/otzyvy'){location.replace('/#reviews');return}
if(path==='/page87301806.html'){location.replace('/');return}
const shouldSwap=modernPaths.has(path);
const shouldChrome=path!=='/'&&path!=='/new-home'&&!shouldSwap;
let prehide;
function hideUntilReady(){
 prehide=document.createElement('style');prehide.id='pzu-prehide';prehide.textContent='html{visibility:hidden!important}';(document.head||document.documentElement).appendChild(prehide);
 setTimeout(reveal,9000);
}
function reveal(){prehide?.remove();document.documentElement.style.removeProperty('visibility')}
if(shouldSwap||shouldChrome)hideUntilReady();
function brandText(value){return value.replace(/Перезагрузка(?!\s+Про)/g,'Перезагрузка Про').replace(/ПЕРЕЗАГРУЗКА(?!\s+ПРО)/g,'ПЕРЕЗАГРУЗКА ПРО')}
function patchBrand(root=document){
 const base=root.nodeType===9?root.documentElement:root;
 const walker=(root.ownerDocument||root).createTreeWalker(base,NodeFilter.SHOW_TEXT);let n;
 while(n=walker.nextNode()){
  const tag=n.parentElement?.tagName;
  if(tag==='STYLE'||(tag==='SCRIPT'&&n.parentElement?.type!=='application/ld+json'))continue;
  if(n.parentElement?.closest('.legal')||/ООО\s+Медицинский центр/i.test(n.nodeValue))continue;
  const next=brandText(n.nodeValue);if(next!==n.nodeValue)n.nodeValue=next;
 }
 base.querySelectorAll?.('[alt],[title],[aria-label],[content]').forEach(el=>['alt','title','aria-label','content'].forEach(a=>{const v=el.getAttribute(a);if(v){const next=brandText(v);if(next!==v)el.setAttribute(a,next)}}));
 if(root.nodeType===9&&root.title)root.title=brandText(root.title);
}
function patchVisible(root=document){
 patchBrand(root);
 root.querySelectorAll('a[href^="tel:"]').forEach(a=>{a.href=NEW_TEL;const w=(root.ownerDocument||root).createTreeWalker(a,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode())if(/(?:\+7|8)\s*\(?987\)?[\s-]*477[\s-]*67[\s-]*11/.test(n.nodeValue))n.nodeValue=n.nodeValue.replace(/(?:\+7|8)\s*\(?987\)?[\s-]*477[\s-]*67[\s-]*11/g,NEW_TEXT)});
 root.querySelectorAll('img[alt*="Перезагрузка"],.brand img,.foot-brand img').forEach(img=>{
  img.src=CDN+'/assets/logo-perezagruzka-pro.svg?v='+VERSION;img.alt='Перезагрузка Про';
  if(img.closest('.brand')){img.style.setProperty('width','clamp(245px,22vw,340px)','important');img.style.setProperty('height','auto','important');img.style.setProperty('max-height','80px','important');img.style.setProperty('border-radius','0','important');img.style.setProperty('filter','none','important');img.style.setProperty('object-fit','contain','important')}
 });
}
function assetize(d){
 const attrs=['src','poster','data-src','data-original'];
 d.querySelectorAll('*').forEach(el=>attrs.forEach(k=>{const v=el.getAttribute(k);if(v&&(/^\/(?:_|assets\/)/).test(v))el.setAttribute(k,CDN+v)}));
 d.querySelectorAll('link[href]').forEach(el=>{const v=el.getAttribute('href');if(v&&(/^\/(?:_|assets\/)/).test(v))el.setAttribute('href',CDN+v)});
 d.querySelectorAll('script[src]').forEach(el=>{const v=el.getAttribute('src');if(v&&v.startsWith('/'))el.setAttribute('src',CDN+v)});
}
function patchHome(){patchVisible();const h=document.getElementById('works-title');if(h){const section=h.closest('section');const slot=section&&section.closest('.stack-slot');(slot||section)?.remove()}document.querySelectorAll('a[href="#results"],a[href="/#results"]').forEach(a=>a.closest('li')?.remove())}
function injectAsset(tag,attrs){const key=(attrs.href||attrs.src||tag).replace(/\W/g,'');if(document.querySelector(`${tag}[data-pzu-key="${key}"]`))return;const el=document.createElement(tag);el.dataset.pzuKey=key;Object.entries(attrs).forEach(([k,v])=>el[k]=v);document.head.appendChild(el)}
function modernizeLegacy(){
 fetch(CDN+'/uslugi/?shell='+VERSION,{mode:'cors',credentials:'omit',cache:'no-store'}).then(r=>{if(!r.ok)throw Error(r.status);return r.text()}).then(html=>{
  const d=new DOMParser().parseFromString(html,'text/html');assetize(d);patchVisible(d);
  document.querySelectorAll('.t-header,.t-footer,header.top,footer.site-footer,#booking-dialog').forEach(el=>el.remove());
  const header=d.querySelector('header.top'),footer=d.querySelector('footer.site-footer'),dialog=d.querySelector('#booking-dialog');
  if(header)document.body.insertBefore(document.importNode(header,true),document.body.firstChild);
  if(footer)document.body.appendChild(document.importNode(footer,true));
  if(dialog)document.body.appendChild(document.importNode(dialog,true));
  injectAsset('link',{rel:'stylesheet',href:CDN+'/_redesign-v11/fonts/nunito.css?v='+VERSION});
  injectAsset('link',{rel:'stylesheet',href:CDN+'/_design/site.css?v='+VERSION});
  injectAsset('link',{rel:'stylesheet',href:CDN+'/_design/chrome.css?v='+VERSION});
  patchVisible();
  injectAsset('script',{src:CDN+'/_design/site.js?v='+VERSION,defer:true});
  injectAsset('script',{src:CDN+'/_design/chrome.js?v='+VERSION,defer:true});
  document.body.classList.add('pzu-legacy-modern');reveal();
 }).catch(()=>{patchVisible();reveal()});
}
if(path==='/'||path==='/new-home'){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',patchHome,{once:true});else patchHome();return}
if(shouldChrome){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',modernizeLegacy,{once:true});else modernizeLegacy();return}
fetch(CDN+path+'/?v='+VERSION,{mode:'cors',credentials:'omit',cache:'no-store'}).then(r=>{if(!r.ok)throw Error(r.status);return r.text()}).then(html=>{
 const d=new DOMParser().parseFromString(html,'text/html');assetize(d);patchVisible(d);
 document.open();document.write('<!doctype html>'+d.documentElement.outerHTML);document.close();
}).catch(()=>{if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>{patchVisible();reveal()},{once:true});else{patchVisible();reveal()}});
})();
