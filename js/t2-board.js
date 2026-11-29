/* v29.1 TECC 2.0: papan semak rubrik 17 item, jalur item pada bab Elemen, faktor penggunaan setiap semester.
   Membaca TECC_DATA.rubric.tecc2 dan TECC_DATA.tecc2.semesters. Status ialah anggaran kesediaan bukti, bukan markah. Boleh dibuang. */
(function(){'use strict';
var D=window.TECC_DATA;if(!D||!D.rubric||!D.rubric.tecc2)return;
var R=D.rubric.tecc2,ELS=R.els.slice(0,3);
var PANEL=['ele1','admin','highlights'];
function en(){var b=document.querySelector('.lang-option[aria-pressed="true"]');return !!(b&&b.dataset.lang==='en')}
function T(a,b){return en()?b:a}
function L(o){if(o==null)return'';if(typeof o==='string')return o;return (en()?o.en:o.bm)||o.bm||o.en||''}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function stText(k){return D.ui&&D.ui[k]?L(D.ui[k]):k}
function link(i){var l=i.link;if(!l)return null;l=String(l);if(l.indexOf('tecc2.html#')===0)l=l.slice(10);
 if(l.charAt(0)==='#')return document.getElementById(l.slice(1))?{h:l,ext:false}:null;
 return {h:l,ext:true}}
function count(items){var c={ready:0,partial:0,pending:0};items.forEach(function(i){c[i.st]=(c[i.st]||0)+1});return c}
function bar(c,n){return '<span class="t2b-bar" role="img" aria-label="'+esc(c.ready+' '+stText('ready')+', '+c.partial+' '+stText('partial')+', '+c.pending+' '+stText('pending'))+'"><i class="ready" style="flex:'+c.ready+'"></i><i class="partial" style="flex:'+c.partial+'"></i><i class="pending" style="flex:'+c.pending+'"></i></span>'}
function item(i){var k=link(i),nm=esc(L(i.n));
 var name=k?'<a href="'+esc(k.h)+'"'+(k.ext?' target="_blank" rel="noopener"':'')+'>'+nm+(k.ext?' ↗':'')+'</a>':'<span>'+nm+'</span>';
 return '<li class="'+i.st+'"><b class="dot" aria-hidden="true"></b>'+name+'<em>'+esc(stText(i.st))+'</em><small>'+i.mk+'</small></li>'}
function board(){
 var all=[];ELS.forEach(function(e){all=all.concat(e.items)});var c=count(all);
 var h='<div class="t2b-head"><span class="kicker">'+T('PAPAN SEMAK RUBRIK · GARIS PANDUAN TECC 2.0, BAB 7.3','RUBRIC CHECKLIST · TECC 2.0 GUIDELINE, CHAPTER 7.3')+'</span>'
 +'<h2 id="t2b-h">'+T('17 item penilaian, satu pandangan','17 assessment items at a glance')+'</h2>'
 +'<p class="lead">'+esc(L(D.rubric.note))+'</p></div>'
 +'<div class="t2b-sum" aria-label="'+T('Ringkasan status','Status summary')+'"><span class="ready"><b>'+c.ready+'</b> '+esc(stText('ready'))+'</span><span class="partial"><b>'+c.partial+'</b> '+esc(stText('partial'))+'</span><span class="pending"><b>'+c.pending+'</b> '+esc(stText('pending'))+'</span><span class="tot">'+T('daripada','of')+' '+all.length+' '+T('item','items')+'</span></div>'
 +'<div class="t2b-grid">'+ELS.map(function(e,x){var ec=count(e.items);
  return '<details class="t2b-el e'+x+'"'+(window.innerWidth>=900?' open':'')+'><summary><header><b class="w">'+e.w+'%</b><span class="nm">'+T('Elemen','Element')+' '+(x+1)+' · '+esc(L(e.n))+'</span>'+bar(ec)+'</header></summary><ul>'+e.items.map(item).join('')+'</ul>'
   +'<button type="button" class="t2b-go" data-go="'+PANEL[x]+'">'+T('Buka bab elemen ini','Open this element')+' →</button></details>'}).join('')+'</div>'
 +'<p class="t2b-note">'+T('Nombor kecil di hujung baris ialah markah item dalam elemen. Bintang: 71–100% = 5, 61–70% = 4, 41–60% = 3, 21–40% = 2, 0–20% = 1. Penilaian dibuat pada hujung tahun selepas Sesi II; laporan lengkap disahkan Pengarah atau Timbalan Pengarah (Akademik).','The small number at the end of each row is the item mark within its element. Stars: 71–100% = 5, 61–70% = 4, 41–60% = 3, 21–40% = 2, 0–20% = 1. Evaluation is held at year end after Session II; the full report is verified by the Director or Deputy Director (Academic).')+'</p>';
 return h}
function strip(x){var e=ELS[x];return '<div class="wrap t2b-strip-in"><b>'+T('Item rubrik','Rubric items')+' · '+T('Elemen','Element')+' '+(x+1)+' ('+e.w+'%)</b><ul>'+e.items.map(item).join('')+'</ul></div>'}
function sem(){var S=(D.tecc2&&D.tecc2.semesters)||[];if(!S.length)return '';
 return '<div class="wrap"><div class="section-num">'+T('ITEM 11 · FAKTOR PENGGUNAAN','ITEM 11 · UTILITY FACTOR')+'</div><h2>'+T('Faktor penggunaan setiap semester','Utility factor per semester')+'</h2>'
 +'<p class="lead">'+T('Garis Panduan TECC 2.0 menetapkan faktor penggunaan sekurang-kurangnya 75–80% setiap semester.','The TECC 2.0 Guideline sets a utility factor of at least 75–80% per semester.')+'</p>'
 +'<div class="t2s-rows">'+S.map(function(s){var f=s.f,ok=f>=75;
  return '<div class="t2s-row"><div class="t2s-k"><b>'+esc(L(s.k))+'</b><span>'+s.used+' / '+s.cap+' '+T('jam','h')+'</span></div>'
  +'<div class="t2s-track" role="img" aria-label="'+f+'%"><i class="band" style="left:75%;width:5%"></i><i class="fill'+(ok?' ok':'')+'" style="width:'+Math.min(f,100)+'%"></i></div>'
  +'<div class="t2s-v"><strong>'+f+'%</strong><span class="'+(ok?'ok':'lo')+'">'+(ok?T('Mencapai sasaran','Meets target'):T('Di bawah sasaran','Below target'))+'</span></div></div>'}).join('')
  +'<div class="t2s-row t2s-scalerow" aria-hidden="true"><span></span><div class="t2s-scale"><span class="m0">0%</span><span class="m75">75%</span><span class="m80">80%</span><span class="m100">100%</span></div><span></span></div></div>'
 +'<p class="small muted">'+esc(L(D.ui.total16))+' '+T('Penanda kelabu menunjukkan julat sasaran 75–80%.','The grey marker shows the 75–80% target range.')+'</p></div>'}
function run(){
 var key=en()?'en':'ms';
 var hero=document.querySelector('.inside-hero'),rl=document.querySelector('.rl');
 if(hero&&rl){var b=document.getElementById('t2board');
  if(!b){b=document.createElement('section');b.id='t2board';b.className='t2board wrap';b.setAttribute('aria-labelledby','t2b-h');rl.parentNode.insertBefore(b,rl)}
  if(b.dataset.l!==key){b.innerHTML=board();b.dataset.l=key}}
 PANEL.forEach(function(n,x){var panel=document.querySelector('.tabpanel[data-panel="'+n+'"]');if(!panel)return;
  var head=panel.querySelector('.chhead');if(!head)return;var id=n==='ele1'?'t2e1':'t2e'+(x+1);var st=document.getElementById(id);
  if(!st){st=document.createElement('div');st.id=id;st.className='t2b-strip';head.after(st)}
  if(st.dataset.l!==key){st.innerHTML=strip(x);st.dataset.l=key}});
 var u=document.getElementById('utility');if(u){var s=document.getElementById('t2sem');
  if(!s){s=document.createElement('section');s.id='t2sem';s.className='report-section t2sem';u.parentNode.insertBefore(s,u)}
  if(s.dataset.l!==key){s.innerHTML=sem();s.dataset.l=key}}}
document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('.lang-option'))[200,700,1400].forEach(function(ms){setTimeout(run,ms)})});
function boot(){run();[500,1500,3000].forEach(function(ms){setTimeout(run,ms)})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
