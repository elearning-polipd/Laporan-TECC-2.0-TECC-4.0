/* V74 · hero gallery: hover / click / keyboard accordion, gentle autoplay, BM/EN labels. Scoped to .h74, no dependencies. */
(()=>{'use strict';
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const isEN=()=>document.documentElement.lang==='en';
 const heroes=()=>[...document.querySelectorAll('#main .h74')];
 function translate(h){
  h.querySelectorAll('[data-bm][data-en]').forEach(el=>{const t=el.dataset[isEN()?'en':'bm'];if(el.textContent!==t)el.textContent=t});
  h.querySelectorAll('img[data-alt-bm]').forEach(im=>{const t=isEN()?im.dataset.altEn:im.dataset.altBm;if(im.alt!==t)im.alt=t});
 }
 function choose(g,c){[...g.querySelectorAll('.h74-photo')].forEach(x=>{const on=x===c;x.classList.toggle('is-active',on);x.setAttribute('aria-pressed',String(on))})}
 function bind(g){
  if(g.dataset.h74)return;g.dataset.h74='1';
  const cs=()=>[...g.querySelectorAll('.h74-photo')];
  let hold=false,vis=true;
  if(matchMedia('(hover:hover) and (pointer:fine)').matches)g.addEventListener('pointerover',e=>{const c=e.target.closest('.h74-photo');if(c)choose(g,c)});
  g.addEventListener('click',e=>{const c=e.target.closest('.h74-photo');if(c)choose(g,c)});
  g.addEventListener('focusin',e=>{const c=e.target.closest('.h74-photo');if(c)choose(g,c)});
  g.addEventListener('keydown',e=>{const a=cs(),i=a.indexOf(document.activeElement);if(i<0||!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
   e.preventDefault();const n=e.key==='Home'?0:e.key==='End'?a.length-1:(i+(e.key==='ArrowRight'?1:-1)+a.length)%a.length;a[n].focus();choose(g,a[n])});
  if(reduce)return;
  ['pointerenter','focusin','touchstart'].forEach(ev=>g.addEventListener(ev,()=>hold=true,{passive:true}));
  ['pointerleave','focusout'].forEach(ev=>g.addEventListener(ev,()=>hold=false));
  g.addEventListener('touchend',()=>setTimeout(()=>hold=false,6000),{passive:true});
  if('IntersectionObserver' in window)new IntersectionObserver(es=>vis=es[0].isIntersecting).observe(g);
  setInterval(()=>{if(hold||!vis||document.hidden)return;const a=cs(),i=a.findIndex(x=>x.classList.contains('is-active'));choose(g,a[(i+1)%a.length])},3800);
 }
 function run(){heroes().forEach(h=>{translate(h);h.querySelectorAll('.h74-gallery').forEach(bind)})}
 function start(){run();new MutationObserver(()=>requestAnimationFrame(run)).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
