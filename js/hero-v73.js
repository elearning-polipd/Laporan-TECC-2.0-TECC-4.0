/* V73 · scoped hero gallery, no external dependencies or page-data changes. */
(() => {
 'use strict';
 const panels = () => [...document.querySelectorAll('#main .th73-panel')];
 const isEN = () => document.documentElement.lang === 'en';
 const cards = g => [...g.children].filter(el => el.matches('.th73-photo,a') && el.querySelector('img'));
 function translate(p) {
   p.querySelectorAll('[data-bm][data-en]').forEach(el => {
     const label = el.dataset[isEN() ? 'en' : 'bm'];
     if (el.textContent !== label) el.textContent = label;
   });
   p.querySelectorAll('[data-alt-bm][data-alt-en]').forEach(im => {
     const label = im.dataset[isEN() ? 'altEn' : 'altBm'];
     if (im.alt !== label) im.alt = label;
   });
 }
 function choose(g, target) {
   cards(g).forEach(c => {
     const on=c===target;
     c.classList.toggle('is-active',on);
     if(c.tagName==='BUTTON') c.setAttribute('aria-pressed',String(on));
   });
 }
 function prepare(g) {
   const cs=cards(g);
   if(!cs.length)return;
   cs.forEach((c,i)=>{
     const im=c.querySelector('img');
     if(c.tagName==='A'){
       // Existing evidence links retain their destination and existing lightbox.
       let no=c.querySelector('.th73-num'), cap=c.querySelector('.th73-caption');
       if(!no){no=document.createElement('span');no.className='th73-num';no.setAttribute('aria-hidden','true');c.append(no)}
       if(!cap){cap=document.createElement('span');cap.className='th73-caption';cap.setAttribute('aria-hidden','true');cap.append(document.createElement('strong'));c.append(cap)}
       const label=im.alt|| (isEN()?'Evidence photo':'Foto eviden');
       if(no.textContent!==String(i+1).padStart(2,'0'))no.textContent=String(i+1).padStart(2,'0');
       if(cap.firstChild.textContent!==label)cap.firstChild.textContent=label;
       c.setAttribute('aria-label',label);
     }
     if(c.tagName==='BUTTON')c.setAttribute('aria-label',im.alt);
   });
   choose(g,cs.find(c=>c.classList.contains('is-active'))||cs[0]);
   if(g.dataset.th73Bound)return;
   g.dataset.th73Bound='1';
   if(matchMedia('(hover:hover) and (pointer:fine)').matches)g.addEventListener('pointerover',e=>{
      const c=e.target.closest('.th73-photo,a');if(c&&cards(g).includes(c))choose(g,c);
   });
   g.addEventListener('focusin',e=>{const c=e.target.closest('.th73-photo,a');if(c&&cards(g).includes(c))choose(g,c)});
   g.addEventListener('click',e=>{const c=e.target.closest('.th73-photo');if(c&&cards(g).includes(c))choose(g,c)});
   g.addEventListener('keydown',e=>{
     const cs=cards(g),i=cs.indexOf(document.activeElement);
     if(i<0||!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
     e.preventDefault();const n=e.key==='Home'?0:e.key==='End'?cs.length-1:(i+(e.key==='ArrowRight'?1:-1)+cs.length)%cs.length;
     cs[n].focus();choose(g,cs[n]);
   });
 }
 function run() {
   panels().forEach(p=>{
      translate(p);
      p.querySelectorAll('.th73-gallery').forEach(prepare);
      if(!p.dataset.th73Ready){p.dataset.th73Ready='1';p.classList.add('th73-enter')}
   });
 }
 let queued=false;
 function schedule(){if(!queued){queued=true;requestAnimationFrame(()=>{queued=false;run()})}}
 function start(){
   run();new MutationObserver(schedule).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
   // Only monitor the two places where the existing renderers replace hero contents.
   ['ev34hero','v40-hero'].forEach(id=>{
      const el=document.getElementById(id);if(el)new MutationObserver(schedule).observe(el,{childList:true,subtree:true,attributes:true,attributeFilter:['alt','src']});
   });
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
