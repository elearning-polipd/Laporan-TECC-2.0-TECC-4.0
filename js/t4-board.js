/* v62 TECC 4.0: papan semak rubrik empat elemen (Garis Panduan TECC 4.0, Bab 6, Jadual 6.1).
   Membaca TECC_DATA.rubric.tecc4. Gaya dikongsi dengan papan TECC 2.0 (.t2board dalam css/v29.css). */
(function(){'use strict';
var D=window.TECC_DATA;if(!D||!D.rubric||!D.rubric.tecc4)return;
var R=D.rubric.tecc4,ELS=R.els.slice(0,4);
var PANEL=['intro','admin','highlights','highlights'];
function en(){var b=document.querySelector('.lang-option[aria-pressed="true"]');return !!(b&&b.dataset.lang==='en')}
function T(a,b){return en()?b:a}
function L(o){if(o==null)return'';if(typeof o==='string')return o;return (en()?o.en:o.bm)||o.bm||o.en||''}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function stText(k){return D.ui&&D.ui[k]?L(D.ui[k]):k}
function link(i){var l=i.link;if(!l)return null;l=String(l);if(l.indexOf('tecc4.html#')===0)l=l.slice(10);
 if(l.charAt(0)==='#')return document.getElementById(l.slice(1))?{h:l,ext:false}:null;
 return {h:l,ext:true}}
function count(items){var c={ready:0,partial:0,pending:0};items.forEach(function(i){c[i.st]=(c[i.st]||0)+1});return c}
function bar(c,n){return '<span class="t2b-bar" role="img" aria-label="'+esc(c.ready+' '+stText('ready')+', '+c.partial+' '+stText('partial')+', '+c.pending+' '+stText('pending'))+'"><i class="ready" style="flex:'+c.ready+'"></i><i class="partial" style="flex:'+c.partial+'"></i><i class="pending" style="flex:'+c.pending+'"></i></span>'}
function item(i){var k=link(i),nm=esc(L(i.n));
 var name=k?'<a href="'+esc(k.h)+'"'+(k.ext?' target="_blank" rel="noopener"':'')+'>'+nm+(k.ext?' ↗':'')+'</a>':'<span>'+nm+'</span>';
 return '<li class="'+i.st+'"><b class="dot" aria-hidden="true"></b><span class="t2b-itemcopy">'+name+(i.evidence?'<span class="t2b-evidence">'+esc(L(i.evidence))+'</span>':'')+'</span><em>'+esc(stText(i.st))+'</em><small>'+i.mk+'</small></li>'}
function board(){
 var all=[];ELS.forEach(function(e){all=all.concat(e.items)});var c=count(all);
 var h='<div class="t2b-head"><span class="kicker">'+T('PAPAN SEMAK RUBRIK · GARIS PANDUAN TECC 4.0, BAB 6 (JADUAL 6.1)','RUBRIC CHECKLIST · TECC 4.0 GUIDELINE, CHAPTER 6 (TABLE 6.1)')+'</span>'
 +'<h2 id="t4b-h">'+T(all.length+' item penilaian, empat elemen','4 elements, '+all.length+' assessment items')+'</h2>'
 +'<p class="lead">'+esc(L(R.note||D.rubric.note))+'</p></div>'
 +'<div class="t2b-sum" aria-label="'+T('Ringkasan status','Status summary')+'"><span class="ready"><b>'+c.ready+'</b> '+esc(stText('ready'))+'</span><span class="partial"><b>'+c.partial+'</b> '+esc(stText('partial'))+'</span><span class="pending"><b>'+c.pending+'</b> '+esc(stText('pending'))+'</span><span class="tot">'+T('daripada','of')+' '+all.length+' '+T('item','items')+'</span></div>'
 +'<div class="t4w" role="group" aria-label="'+T('Pemberat elemen','Element weighting')+'">'+ELS.map(function(e,x){return '<button type="button" class="w'+x+'" style="flex:'+e.w+'" data-el="'+x+'" title="'+esc(L(e.n))+'"><b>'+e.w+'%</b><span>'+T('Elemen','Element')+' '+(x+1)+' · '+esc(L(e.n))+'</span></button>'}).join('')+'</div>'+'<div class="t2b-grid">'+ELS.map(function(e,x){var ec=count(e.items);
  return '<details class="t2b-el e'+x+'"'+(window.innerWidth>=900?' open':'')+'><summary><header><b class="w">'+e.w+'%</b><span class="nm">'+T('Elemen','Element')+' '+(x+1)+' · '+esc(L(e.n))+'</span>'+bar(ec)+'</header></summary><ul>'+e.items.map(item).join('')+'</ul>'
   +'<button type="button" class="t2b-go" data-go="'+PANEL[x]+'">'+T('Buka bab elemen ini','Open this element')+' →</button></details>'}).join('')+'</div>'
 +'<p class="t2b-note">'+T('Nombor di hujung baris: markah maksimum item dalam rubrik TECC 4.0 (BIPD 2024), Jadual 6.1.','Number at the end of each row: maximum item marks in the TECC 4.0 rubric (BIPD 2024), Table 6.1.')+'</p>';
 return h}
function run(){
 var key=en()?'en':'ms';
 var hero=document.querySelector('.inside-hero,.t4-hero,main > section'),rl=document.querySelector('.rl');
 if(rl){var b=document.getElementById('t4board');
  if(!b){b=document.createElement('section');b.id='t4board';b.className='t2board t4board wrap';b.setAttribute('aria-labelledby','t4b-h');rl.parentNode.insertBefore(b,rl)}
  if(b.dataset.l!==key){b.innerHTML=board();b.dataset.l=key}}}
document.addEventListener('click',function(e){var w=e.target.closest&&e.target.closest('.t4w button');if(!w)return;var el=document.querySelector('#t4board .t2b-el.e'+w.dataset.el);if(!el)return;el.open=true;el.classList.remove('flash');void el.offsetWidth;el.classList.add('flash');el.scrollIntoView({behavior:'smooth',block:'nearest'})});
document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('.lang-option'))[200,700,1400].forEach(function(ms){setTimeout(run,ms)})});
function boot(){run();[500,1500,3000].forEach(function(ms){setTimeout(run,ms)})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();

