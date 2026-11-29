/* v23: orders index sections logically, strips numbering, adds pill sub-navigator with scroll-spy. */
(function(){
if(!document.body.classList.contains('v7-index'))return;
document.body.classList.add('v23');
function en(){var a=document.querySelector('.lang-option[aria-pressed="true"]');return a&&a.dataset.lang==='en'}
var ITEMS=[['choose','Ruang','Spaces'],['d18','Angka','Numbers'],['cmp17','Banding','Compare'],['journey','Perjalanan','Journey'],['impact','Impak','Impact'],['bukti','Bukti','Evidence'],['pf22','Platform','Platforms']];
function run(){
 var hero=document.querySelector('main .v7-hero');if(!hero)return;
 var prev=hero,nav=document.getElementById('v23nav');
 if(!nav){nav=document.createElement('nav');nav.id='v23nav';nav.className='v23-nav';nav.setAttribute('aria-label','Bahagian laman');hero.after(nav)}
 prev=nav;
 ITEMS.forEach(function(it){var e=document.getElementById(it[0]);if(e){if(e.previousElementSibling!==prev)prev.after(e);prev=e;
  if(it[0]==='impact'){var k=document.getElementById('kolaj');if(k){if(k.previousElementSibling!==e||k.parentNode!==e.parentNode)e.after(k);prev=k}}}});
 document.querySelectorAll('main .kicker').forEach(function(k){var re=/^\s*\d\d\s*[—-]\s*/;k.textContent=k.textContent.replace(re,'');['bm','en'].forEach(function(a){var v=k.dataset[a];if(v)k.dataset[a]=v.replace(re,'')})});
 var h='<div class="v23-nav-in">';
 ITEMS.forEach(function(it){if(document.getElementById(it[0]))h+='<a href="#'+it[0]+'" data-sec="'+it[0]+'" data-bm="'+it[1]+'" data-en="'+it[2]+'">'+(en()?it[2]:it[1])+'</a>'});
 h+='<a class="ext" href="tecc2.html" data-bm="TECC 2.0 ↗" data-en="TECC 2.0 ↗">TECC 2.0 ↗</a><a class="ext" href="tecc4.html">TECC 4.0 ↗</a><a class="ext" href="lampiran.html" data-bm="Lampiran ↗" data-en="Appendices ↗">'+(en()?'Appendices ↗':'Lampiran ↗')+'</a><a class="ext" href="skt-kpi.html" data-bm="SKT &amp; KPI ↗" data-en="SKT &amp; KPI ↗">SKT &amp; KPI ↗</a></div>';
 if(nav.dataset.built!==(en()?'en':'ms')){nav.innerHTML=h;nav.dataset.built=en()?'en':'ms'}
 spy()}
function spy(){var links=[].slice.call(document.querySelectorAll('#v23nav a[data-sec]'));if(!links.length)return;
 var y=window.scrollY+120,cur=null;links.forEach(function(a){var e=document.getElementById(a.dataset.sec);if(!e)return;var t=e.getBoundingClientRect().top+window.scrollY;
  if(a.dataset.sec==='impact'){var k=document.getElementById('kolaj');if(k&&k.getBoundingClientRect().top+window.scrollY<=y)cur=a}
  if(t<=y)cur=a});
 links.forEach(function(a){a.classList.toggle('on',a===cur)});
 if(cur){var box=cur.parentNode;var l=cur.offsetLeft-box.clientWidth/2+cur.clientWidth/2;if(Math.abs(box.scrollLeft-l)>40)box.scrollTo({left:l,behavior:'smooth'})}}
var t;window.addEventListener('scroll',function(){clearTimeout(t);t=setTimeout(spy,40)},{passive:true});
function go(id){var e=document.getElementById(id);if(!e)return;var off=function(){return e.getBoundingClientRect().top+window.scrollY-72};
 window.scrollTo({top:off(),behavior:'smooth'})}
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('#v23nav a[data-sec]');if(a){e.preventDefault();e.stopImmediatePropagation();go(a.dataset.sec)}},true);
function boot(){run()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
[800,1800,3500].forEach(function(ms){setTimeout(run,ms)});
document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('.lang-option'))[100,600,1500].forEach(function(ms){setTimeout(function(){var n=document.getElementById('v23nav');if(n)n.dataset.built='';run()},ms)})});
})();
