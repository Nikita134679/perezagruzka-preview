(()=>{
'use strict';
const CDN='https://nikita134679.github.io/perezagruzka-preview';
const NEW_TEXT='+7 (980) 258-77-15',NEW_TEL='tel:+79802587715';
const modernPaths=new Set(['/akcii','/ceny','/contacts','/documents','/mistake','/nashi_raboty','/o_nas','/pay','/pico','/privacy','/rassilka','/soglasie','/sps','/uslugi','/uslugi/lazernoe_omolozhenie','/uslugi/udalenie_shramov','/uslugi/udalenie_tatuazha','/uslugi/udalenie_tatuirovok','/vrachi']);
function patchVisible(root=document){
 root.querySelectorAll('a[href^="tel:"]').forEach(a=>{a.href=NEW_TEL; const w=document.createTreeWalker(a,NodeFilter.SHOW_TEXT); let n; while(n=w.nextNode()) if(/(?:\+7|8)\s*\(?987\)?[\s-]*477[\s-]*67[\s-]*11/.test(n.nodeValue)) n.nodeValue=n.nodeValue.replace(/(?:\+7|8)\s*\(?987\)?[\s-]*477[\s-]*67[\s-]*11/g,NEW_TEXT)});
 root.querySelectorAll('img[alt*="Перезагрузка"],.brand img,.foot-brand img').forEach(img=>{
  img.src=CDN+'/assets/logo-perezagruzka-pro.svg?v=54';img.alt='Перезагрузка Про';
  if(img.closest('.brand')){img.style.setProperty('width','clamp(220px,20vw,300px)','important');img.style.setProperty('height','auto','important');img.style.setProperty('max-height','68px','important');img.style.setProperty('border-radius','0','important');img.style.setProperty('filter','brightness(0) saturate(100%)','important');img.style.setProperty('object-fit','contain','important')}
 });
}
function patchHome(){patchVisible(); const h=document.getElementById('works-title'); if(h){const section=h.closest('section'); const slot=section&&section.closest('.stack-slot'); (slot||section)?.remove()} document.querySelectorAll('a[href="#results"],a[href="/#results"]').forEach(a=>a.closest('li')?.remove());}
let path=location.pathname.replace(/\/$/,'')||'/';
if(path==='/'||path==='/new-home'){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',patchHome,{once:true});else patchHome();return}
if(!modernPaths.has(path)){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>patchVisible(),{once:true});else patchVisible();return}
let url=CDN+path+'/';
fetch(url,{mode:'cors',credentials:'omit'}).then(r=>{if(!r.ok)throw Error(r.status);return r.text()}).then(html=>{
 const d=new DOMParser().parseFromString(html,'text/html');
 const assetAttrs=['src','poster','data-src','data-original'];
 d.querySelectorAll('*').forEach(el=>assetAttrs.forEach(k=>{const v=el.getAttribute(k);if(v&&(/^\/(?:_|assets\/)/).test(v))el.setAttribute(k,CDN+v)}));
 d.querySelectorAll('link[href]').forEach(el=>{const v=el.getAttribute('href');if(v&&(/^\/(?:_|assets\/)/).test(v))el.setAttribute('href',CDN+v)});
 d.querySelectorAll('script[src]').forEach(el=>{const v=el.getAttribute('src');if(v&&v.startsWith('/'))el.setAttribute('src',CDN+v)});
 patchVisible(d);
 document.open();document.write('<!doctype html>'+d.documentElement.outerHTML);document.close();
}).catch(()=>{if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>patchVisible(),{once:true});else patchVisible()});
})();
