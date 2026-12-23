/* v64 · Navigasi mudah: bar seksyen melekit, lompat ke awal seksyen, pautan dalam seksyen,
   butang sebelumnya/seterusnya dan kembali ke atas. Selamat dibuang. */
(function(){'use strict';
var RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function en(){return (document.documentElement.lang||'ms').slice(0,2)==='en'}
function T(b,e){return en()?e:b}
function $(s,r){return (r||document).querySelector(s)}
function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}
function label(tab){var b=tab.querySelector('b')||tab.querySelector('span')||tab;return (b.textContent||'').replace(/\s+/g,' ').trim()}
function goTo(y){window.scrollTo({top:Math.max(0,y),behavior:RM?'auto':'smooth'})}

function groups(){var out=[];
 $$('.tabbar [role=tablist], .v35-tabs[role=tablist], .pg-nav[role=tablist], .ar-years[role=tablist]').forEach(function(list){
  var bar=list.closest('.tabbar')||list;var tabs=$$('[role=tab]',list).filter(function(t){return t.offsetParent!==null||true});
  if(tabs.length<2)return;
  out.push({bar:bar,list:list,tabs:tabs,panel:function(t){var id=t.getAttribute('aria-controls');if(id&&document.getElementById(id))return document.getElementById(id);var k=t.getAttribute('data-tab');return k?($('.tabpanel[data-panel="'+k+'"]')||$('#pg-panel-'+k)):null}})});
 return out}

function barH(g){return g.bar.getBoundingClientRect().height||56}
function anchorTop(g){var s=g.bar.previousElementSibling&&g.bar.previousElementSibling.classList.contains('v64-anchor')?g.bar.previousElementSibling:null;
 if(!s){s=document.createElement('div');s.className='v64-anchor';s.setAttribute('aria-hidden','true');g.bar.parentNode.insertBefore(s,g.bar)}
 return s.getBoundingClientRect().top+window.scrollY}

function afterSwitch(g,tab){setTimeout(function(){
  try{tab.scrollIntoView({block:'nearest',inline:'center',behavior:RM?'auto':'smooth'})}catch(e){}
  var y=anchorTop(g);if(window.scrollY>y+4)goTo(y)},90)}

function inpage(g){g.tabs.forEach(function(t){var p=g.panel(t);if(!p||!p.classList.contains('tabpanel')||$('.v64-inpage',p))return;
  var hs=$$('h3',p).filter(function(h){var x=(h.textContent||'').trim();return x.length>1&&x.length<56&&!h.closest('.v64-pn,details:not([open]) details,.t2b-el,[hidden]')});
  var seen={};hs=hs.filter(function(h){var k=h.textContent.trim().toLowerCase();if(seen[k])return false;seen[k]=1;return true});
  if(hs.length<3||hs.length>9)return;
  var box=document.createElement('nav');box.className='v64-inpage';box.setAttribute('aria-label',T('Dalam bahagian ini','In this section'));
  box.innerHTML='<b>'+T('DALAM BAHAGIAN INI','IN THIS SECTION')+'</b>';
  hs.forEach(function(h,i){if(!h.id)h.id='v64-'+(t.getAttribute('data-tab')||t.id||'s')+'-'+i;var a=document.createElement('a');a.href='#'+h.id;a.textContent=h.textContent.replace(/\s+/g,' ').trim();
   a.addEventListener('click',function(e){e.preventDefault();goTo(h.getBoundingClientRect().top+window.scrollY-barH(g)-14)});box.appendChild(a)});
  var head=p.querySelector('h2');var at=head?(head.closest('header')||head.parentNode):null;
  if(at&&at.parentNode===p)p.insertBefore(box,at.nextSibling);else if(at&&p.contains(at))at.parentNode.insertBefore(box,at.nextSibling);else p.insertBefore(box,p.firstChild)})}

function prevNext(g){g.tabs.forEach(function(t,i){var p=g.panel(t);if(!p)return;var old=$('.v64-pn',p);if(old&&old.parentNode===p)old.remove();
  var pv=g.tabs[i-1],nx=g.tabs[i+1];if(!pv&&!nx)return;
  var d=document.createElement('nav');d.className='v64-pn';d.setAttribute('aria-label',T('Bahagian lain','Other sections'));
  if(pv){var b=document.createElement('button');b.type='button';b.innerHTML='<small>← '+T('SEBELUMNYA','PREVIOUS')+'</small><b></b>';b.querySelector('b').textContent=label(pv);b.addEventListener('click',function(){pv.click();afterSwitch(g,pv)});d.appendChild(b)}
  if(nx){var c=document.createElement('button');c.type='button';c.className='nx';c.innerHTML='<small>'+T('SETERUSNYA','NEXT')+' →</small><b></b>';c.querySelector('b').textContent=label(nx);c.addEventListener('click',function(){nx.click();afterSwitch(g,nx)});d.appendChild(c)}
  p.appendChild(d);
  /* v69: one pager per section, hide the older chapter footer pager */
  Array.prototype.forEach.call(p.querySelectorAll('.chfoot'),function(f){f.hidden=true;f.style.display='none'})})}

function wire(g){if(g.list.dataset.v64)return;g.list.dataset.v64='1';
 g.tabs.forEach(function(t){t.addEventListener('click',function(e){if(e.isTrusted)afterSwitch(g,t)})})}

function topBtn(){if($('.v64-top'))return;var b=document.createElement('button');b.type='button';b.className='v64-top';b.textContent='↑';
 b.setAttribute('aria-label',T('Kembali ke atas','Back to top'));b.addEventListener('click',function(){goTo(0);var s=$('.skip')||$('a.brand');setTimeout(function(){if(s)s.focus({preventScroll:true})},400)});document.body.appendChild(b);var tk=false;
 addEventListener('scroll',function(){if(tk)return;tk=true;requestAnimationFrame(function(){tk=false;b.classList.toggle('on',window.scrollY>600)})},{passive:true})}

function tabFor(panel){var t=null;groups().some(function(g){return g.tabs.some(function(x){if(g.panel(x)===panel){t={g:g,tab:x};return true}})});return t}
document.addEventListener('click',function(e){var a=e.target.closest('a[href^="#"]');if(!a)return;var id=decodeURIComponent(a.getAttribute('href').slice(1));if(!id)return;var el=document.getElementById(id);if(!el)return;
 var p=el.closest('.tabpanel,.v35-panel,.pg-panel,.ar-panel');if(!p)return;var hid=p.hidden||getComputedStyle(p).display==='none';if(!hid)return;var f=tabFor(p);if(!f)return;
 e.preventDefault();e.stopPropagation();f.tab.click();setTimeout(function(){var y=el.getBoundingClientRect().top+window.scrollY-barH(f.g)-14;goTo(y);try{history.replaceState(null,'','#'+id)}catch(_){}},120)},true);

/* v65: timeline galleries open on request */
function galleries(){$$('.tl .u-photos, .tlc .u-photos').forEach(function(g){var bs=$$('button',g).filter(function(b){return !b.classList.contains('v65-more')});
 if(bs.length<2){return}
 var more=g.querySelector('.v65-more');
 if(!more){more=document.createElement('button');more.type='button';more.className='v65-more';g.appendChild(more);g.classList.add('v65-collapsed');
  more.addEventListener('click',function(){var open=g.classList.toggle('v65-collapsed')===false;more.setAttribute('aria-expanded',String(open));label()})}
 function label(){var open=!g.classList.contains('v65-collapsed');more.textContent=open?T('Tutup galeri','Close gallery'):('+'+(bs.length-1)+' '+T('foto lagi','more photos'));more.setAttribute('aria-expanded',String(open))}
 label()})}
/* v65: one outline icon set on every section bar */
var ICO={lampiran:['sorotan','dashboard','lampiran','penggunaan','semak','dokumen'],
 skt:['pengenalan','analisis','green-screen','kelas','inovasi','pautan','dokumen'],
 panduan:{library:'dokumen',what:'jabatan',reporting:'pentadbiran',guide:'semak',kpi:'analisis',org:'tecc2-kolaboratif'}};
function icons(){var b=document.body.classList,set=null;
 if(b.contains('v7-lampiran'))set=ICO.lampiran;else if(b.contains('kpi-v40')||b.contains('kpi-v39'))set=ICO.skt;
 if(set)$$('.v35-tabs [role=tab]').forEach(function(t,i){if(t.querySelector('img')||!set[i])return;var im=document.createElement('img');im.className='v65-ico';im.alt='';im.setAttribute('aria-hidden','true');im.width=22;im.height=22;im.src='assets/images/icons/'+set[i]+'.webp';t.insertBefore(im,t.firstChild)});
 $$('.pg-nav [role=tab]').forEach(function(t){var k=ICO.panduan[t.getAttribute('data-tab')];if(!k||t.querySelector('img'))return;var im=document.createElement('img');im.className='v65-ico';im.alt='';im.setAttribute('aria-hidden','true');im.width=22;im.height=22;im.src='assets/images/icons/'+k+'.webp';t.insertBefore(im,t.firstChild)})}
function run(){try{galleries();icons()}catch(e){}groups().forEach(function(g){try{wire(g);anchorTop(g);inpage(g);prevNext(g)}catch(e){}});try{topBtn();var b=$('.v64-top');if(b)b.setAttribute('aria-label',T('Kembali ke atas','Back to top'))}catch(e){}}
function start(){run();setTimeout(run,900);setTimeout(run,2200)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
document.addEventListener('click',function(e){if(e.target.closest('.lang-option,.ar-language [data-lang]'))setTimeout(function(){$$('.v64-inpage').forEach(function(n){n.remove()});run()},700)});
var v66t=null;try{new MutationObserver(function(){clearTimeout(v66t);v66t=setTimeout(function(){$$('.v64-inpage').forEach(function(n){n.remove()});run()},300)}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})}catch(e){}
})();
