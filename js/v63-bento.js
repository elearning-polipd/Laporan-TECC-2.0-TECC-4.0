/* v63 · Academic Bento — lapisan interaktif. Tidak mengubah header, nav, butang, logo atau footer.
   1) Bento "Impak sebenar" di laman utama  2) Cincin kemajuan rubrik  3) Zum carta organisasi
   4) Nombor beranimasi  5) Bar kemajuan bacaan. Selamat dibuang: padam fail ini dan css/v63-bento.css. */
(function(){'use strict';
var D=window.TECC_DATA||{},RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function en(){return (document.documentElement.lang||'ms')==='en'}
function T(b,e){return en()?e:b}
function $(s,r){return (r||document).querySelector(s)}
function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function href(p){var h='',i=p.indexOf('#');if(i>=0){h=p.slice(i);p=p.slice(0,i)}return p+(p.indexOf('?')<0?'?':'&')+'lang='+(en()?'en':'ms')+h}
function num(s){var m=String(s||'').replace(/,/g,'').match(/-?\d+(\.\d+)?/);return m?parseFloat(m[0]):null}
function metric(key,fb){var el=$('[data-v7-metric="'+key+'"]');var v=el?num(el.textContent):null;return v==null?fb:v}
function fmt(v,dp){return v.toLocaleString(en()?'en-MY':'ms-MY',{minimumFractionDigits:dp,maximumFractionDigits:dp})}
function dps(s){var m=String(s).match(/\.(\d+)/);return m?m[1].length:0}

/* ---------- count-up ---------- */
function countUp(el,to,dp,suf){if(RM||!('IntersectionObserver' in window)){el.textContent=fmt(to,dp)+(suf||'');return}
 el.classList.add('ab-counting');
 var io=new IntersectionObserver(function(es){es.forEach(function(x){if(!x.isIntersecting)return;io.disconnect();el.textContent=fmt(0,dp)+(suf||'');var t0=null,d=1300;
  function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/d),e=1-Math.pow(1-p,3);el.textContent=fmt(to*e,dp)+(suf||'');if(p<1)requestAnimationFrame(f)}
  requestAnimationFrame(f)})},{threshold:.35});io.observe(el)}
function whenSeen(el,cb){if(RM||!('IntersectionObserver' in window)){cb();return}var io=new IntersectionObserver(function(es){if(es.some(function(x){return x.isIntersecting})){io.disconnect();cb()}},{threshold:.3});io.observe(el)}

/* ---------- ring svg ---------- */
function ring(pct,col,target){var r=52,c=2*Math.PI*r,a=target?(target/100)*360:0;
 return '<div class="ab-ring" role="img" aria-label="'+esc(fmt(pct,1)+'%'+(target?T(', sasaran ',', target ')+target+'%':''))+'"><svg viewBox="0 0 120 120" aria-hidden="true">'
 +'<circle class="trk" cx="60" cy="60" r="'+r+'"/>'
 +'<circle class="val" cx="60" cy="60" r="'+r+'" stroke="'+col+'" stroke-dasharray="'+c.toFixed(2)+'" stroke-dashoffset="'+c.toFixed(2)+'" data-to="'+(c*(1-pct/100)).toFixed(2)+'"/>'
 +(target?'<line class="tgt" x1="60" y1="2" x2="60" y2="16" transform="rotate('+a.toFixed(1)+' 60 60)"/>':'')+'</svg></div>'}
function animRings(root){$$('.ab-ring .val',root).forEach(function(c){whenSeen(c,function(){c.style.strokeDashoffset=c.getAttribute('data-to')})})}

/* ---------- rubric counts ---------- */
function rub(k){var R=D.rubric&&D.rubric[k],o={ready:0,partial:0,pending:0,all:0,mk:0,got:0};if(!R||!R.els)return o;
 R.els.forEach(function(e){(e.items||[]).forEach(function(i){o.all++;o[i.st]=(o[i.st]||0)+1;o.mk+=+i.mk||0;if(i.st==='ready')o.got+=+i.mk||0;else if(i.st==='partial')o.got+=(+i.mk||0)/2})});return o}

/* ---------- 1) home bento ---------- */
function bento(){if(!document.body.classList.contains('v7-index'))return;var old=$('#ab-bento');if(old)old.remove();
 var hero=$('.v7-hero')||$('.hero');if(!hero)return;
 var h2=metric('tecc2.summary.total',835.25),f2=metric('tecc2.summary.factor',83.6),
     h4=(D.tecc4&&D.tecc4.dashboardHours)||metric('tecc4.dashboardHours',705.07),f4=(D.tecc4&&D.tecc4.dashboardFactor)||metric('tecc4.dashboardFactor',70.6),
     wk=(D.tecc4&&D.tecc4.weeks)||27,cap=37*wk,all=+(((h2+h4)/(2*cap))*100).toFixed(1);
 var reg=D.register||[],regN=reg.length,regOk=reg.filter(function(x){return x.status==='ready'}).length;
 var r2=rub('tecc2'),r4=rub('tecc4'),rr=r2.ready+r4.ready,ra=r2.all+r4.all;
 var s=document.createElement('section');s.id='ab-bento';s.className='wrap ab-bento';s.setAttribute('aria-labelledby','ab-h');
 s.innerHTML='<span class="ab-kick">'+T('POLITEKNIK PORT DICKSON · LAPORAN 2026','POLITEKNIK PORT DICKSON · 2026 REPORT')+'</span>'
 +'<h2 id="ab-h">'+T('Ruang pembelajaran. Impak sebenar.','Learning spaces. Real impact.')+'</h2>'
 +'<p class="ab-sub">'+T('Laporan prestasi TECC 2.0 dan TECC 4.0 bagi tahun 2026, berdasarkan kapasiti 37 jam seminggu untuk '+wk+' minggu.','TECC 2.0 and TECC 4.0 performance report for 2026, based on a capacity of 37 hours a week over '+wk+' weeks.')+'</p>'
 +'<div class="ab-grid">'
 +'<a class="ab-card ab-stat t2" href="'+href('tecc2.html#dash')+'"><div class="ab-meta"><small>TECC 2.0 · '+T('PEMBELAJARAN KOLABORATIF','COLLABORATIVE LEARNING')+'</small><span class="ab-big" data-ab-to="'+f2+'" data-ab-dp="1" data-ab-suf="%">'+fmt(f2,1)+'%</span><b><span data-ab-to="'+h2+'" data-ab-dp="'+dps(h2)+'">'+fmt(h2,dps(h2))+'</span> '+T('jam penggunaan','usage hours')+'</b><span class="ab-chip">'+T('Melepasi sasaran 75–80%','Above the 75–80% target')+'</span><span class="ab-go">'+T('Terokai TECC 2.0','Explore TECC 2.0')+' →</span></div>'+ring(f2,'#80D9B9',80)+'</a>'
 +'<a class="ab-card ab-stat t4" href="'+href('tecc4.html#dash')+'"><div class="ab-meta"><small>TECC 4.0 · '+T('PEMBELAJARAN IMERSIF','IMMERSIVE LEARNING')+'</small><span class="ab-big" data-ab-to="'+f4+'" data-ab-dp="1" data-ab-suf="%">'+fmt(f4,1)+'%</span><b><span data-ab-to="'+h4+'" data-ab-dp="'+dps(h4)+'">'+fmt(h4,dps(h4))+'</span> '+T('jam penggunaan','usage hours')+'</b><span class="ab-chip soft">'+T('Aktiviti, studio dan tempahan','Activities, studio and bookings')+'</span><span class="ab-go">'+T('Terokai TECC 4.0','Explore TECC 4.0')+' →</span></div>'+ring(f4,'#C7B2F4')+'</a>'
 +'<a class="ab-card ab-tile doc" href="'+href('lampiran.html')+'"><small>'+T('EVIDEN & LAMPIRAN','EVIDENCE & ATTACHMENTS')+'</small><span class="ab-num" data-ab-to="'+regN+'" data-ab-dp="0">'+regN+'</span><p>'+T('Dokumentasi dan rekod sokongan, boleh dicari mengikut kategori.','Supporting documents and records, searchable by category.')+'</p><span class="ab-go">'+T('Buka lampiran','Open attachments')+' →</span></a>'
 +'<a class="ab-card ab-tile kpi" href="'+href('skt-kpi.html')+'"><small>SKT & KPI</small><h3>'+T('Prestasi Unit e-Pembelajaran','e-Learning Unit performance')+'</h3><p>'+T('Produk digital dan penjajaran strategik.','Digital products and strategic alignment.')+'</p><span class="ab-go">'+T('Lihat prestasi','View performance')+' →</span></a>'
 +'<div class="ab-card ab-tile mix"><small>'+T('GABUNGAN DUA RUANG','BOTH SPACES COMBINED')+'</small><span class="ab-num"><span data-ab-to="'+all+'" data-ab-dp="1" data-ab-suf="%">'+fmt(all,1)+'%</span></span><div class="ab-bar" role="img" aria-label="'+esc('TECC 2.0 '+fmt(h2,dps(h2))+' j, TECC 4.0 '+fmt(h4,dps(h4))+' j')+'"><i style="width:0;background:#80D9B9" data-w="'+(h2/(h2+h4)*100).toFixed(1)+'"></i><i style="width:0;background:#C7B2F4" data-w="'+(h4/(h2+h4)*100).toFixed(1)+'"></i></div><p>'+fmt(h2+h4,2)+' '+T('jam daripada','hours of')+' '+fmt(cap*2,0)+' '+T('jam kapasiti','capacity hours')+'</p></div>'
 +(ra?'<a class="ab-card ab-tile" style="border-top:5px solid #80D9B9" href="'+href('tecc4.html#t4board')+'"><small>'+T('RUBRIK PENILAIAN','ASSESSMENT RUBRIC')+'</small><span class="ab-num"><span data-ab-to="'+rr+'" data-ab-dp="0">'+rr+'</span><span style="font-size:1rem;color:#4f655d"> / '+ra+'</span></span><div class="ab-bar" role="img" aria-label="'+esc(rr+' / '+ra)+'"><i style="width:0;background:#B6FF40" data-w="'+(rr/ra*100).toFixed(1)+'"></i><i style="width:0;background:#FFD7CF" data-w="'+((ra-rr)/ra*100).toFixed(1)+'"></i></div><p>'+T('item rubrik bersedia dengan eviden (TECC 2.0 dan TECC 4.0).','rubric items ready with evidence (TECC 2.0 and TECC 4.0).')+'</p></a>':'')
 +'</div>';
 hero.parentNode.insertBefore(s,hero.nextSibling);
 $$('[data-ab-to]',s).forEach(function(el){countUp(el,parseFloat(el.getAttribute('data-ab-to')),+el.getAttribute('data-ab-dp')||0,el.getAttribute('data-ab-suf')||'')});
 animRings(s);$$('.ab-bar i[data-w]',s).forEach(function(i){whenSeen(i,function(){i.style.width=i.getAttribute('data-w')+'%'})})}

/* ---------- 2) rubric progress rings ---------- */
var ELC=['#80D9B9','#B6FF40','#C7B2F4','#FF8370'];
function rings(){[['#t2board','tecc2'],['#t4board','tecc4']].forEach(function(p){var b=$(p[0]);if(!b)return;var R=D.rubric&&D.rubric[p[1]];if(!R||!R.els)return;
 $$('.t2b-el',b).forEach(function(el,x){var e=R.els[x];if(!e)return;var h=$('summary header',el);if(!h||$('.ab-mini',h))return;
  var n=e.items.length,ok=e.items.filter(function(i){return i.st==='ready'}).length,pa=e.items.filter(function(i){return i.st==='partial'}).length,pct=Math.round((ok+pa/2)/n*100);
  var m=document.createElement('span');m.className='ab-mini';m.style.setProperty('--c',ELC[x%4]);m.style.setProperty('--p',RM?pct:0);m.setAttribute('role','img');m.setAttribute('aria-label',pct+'% '+T('bersedia','ready'));m.innerHTML='<b aria-hidden="true">'+pct+'%</b>';h.appendChild(m);
  if(!RM)whenSeen(m,function(){var t0=null;(function f(t){if(!t0)t0=t;var q=Math.min(1,(t-t0)/1100);m.style.setProperty('--p',(pct*(1-Math.pow(1-q,3))).toFixed(1));if(q<1)requestAnimationFrame(f)})(performance.now())})});
 if(!$('.ab-overall',b)){var c=rub(p[1]);var sum=$('.t2b-sum',b);if(sum&&c.all){var o=document.createElement('div');o.className='ab-overall';var pc=Math.round((c.ready+c.partial/2)/c.all*100);
  o.innerHTML='<div class="ab-bar" role="img" aria-label="'+pc+'%"><i style="width:'+(RM?pc:0)+'%;background:linear-gradient(90deg,#80D9B9,#B6FF40)" data-w="'+pc+'"></i></div><span>'+T('Kesediaan eviden keseluruhan: ','Overall evidence readiness: ')+'<b>'+pc+'%</b></span>';sum.parentNode.insertBefore(o,sum.nextSibling);
  var i=$('i',o);if(!RM)whenSeen(i,function(){i.style.width=pc+'%'})}}})}

/* ---------- 3) zoomable organisation chart ---------- */
var Z;
function zoomUI(){if(Z)return Z;var d=document.createElement('div');d.className='ab-zoom';d.hidden=true;d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');
 d.innerHTML='<div class="ab-zbar"><b></b><button type="button" data-z="out" aria-label="Zoom out">−</button><button type="button" data-z="fit">100%</button><button type="button" data-z="in" aria-label="Zoom in">+</button><a data-z="open" target="_blank" rel="noopener"></a><button type="button" data-z="close" aria-label="Close">✕</button></div><div class="ab-zstage"><img alt=""/></div><div class="ab-zhint"></div>';
 document.body.appendChild(d);var st=$('.ab-zstage',d),im=$('img',d),s=1,fit=1,x=0,y=0,pts={},last=null,back=null;
 function ap(){im.style.transform='translate('+x+'px,'+y+'px) scale('+s+')';$('[data-z="fit"]',d).textContent=Math.round(s/fit*100)+'%'}
 function center(){var w=st.clientWidth,h=st.clientHeight,iw=im.naturalWidth||1448,ih=im.naturalHeight||1086;fit=Math.min(w/iw,h/ih)*.96;s=fit;x=-iw*s/2;y=-ih*s/2;ap()}
 function zoomAt(k,cx,cy){var r=st.getBoundingClientRect();cx=(cx==null?r.width/2:cx-r.left)-r.width/2;cy=(cy==null?r.height/2:cy-r.top)-r.height/2;var ns=Math.max(fit*.6,Math.min(fit*6,s*k));x=cx-(cx-x)*ns/s;y=cy-(cy-y)*ns/s;s=ns;ap()}
 d.addEventListener('click',function(e){var b=e.target.closest('[data-z]');if(!b)return;var z=b.getAttribute('data-z');if(z==='in')zoomAt(1.4);else if(z==='out')zoomAt(1/1.4);else if(z==='fit')center();else if(z==='close')close()});
 st.addEventListener('wheel',function(e){e.preventDefault();zoomAt(e.deltaY<0?1.15:1/1.15,e.clientX,e.clientY)},{passive:false});
 st.addEventListener('dblclick',function(e){zoomAt(2,e.clientX,e.clientY)});
 st.addEventListener('pointerdown',function(e){st.setPointerCapture(e.pointerId);pts[e.pointerId]=[e.clientX,e.clientY];st.classList.add('drag')});
 st.addEventListener('pointermove',function(e){if(!pts[e.pointerId])return;var p=pts[e.pointerId],ids=Object.keys(pts);
  if(ids.length===2){var o=pts[ids[0]===String(e.pointerId)?ids[1]:ids[0]],d0=Math.hypot(p[0]-o[0],p[1]-o[1]),d1=Math.hypot(e.clientX-o[0],e.clientY-o[1]);if(d0>0)zoomAt(d1/d0,(e.clientX+o[0])/2,(e.clientY+o[1])/2)}
  else{x+=e.clientX-p[0];y+=e.clientY-p[1];ap()}pts[e.pointerId]=[e.clientX,e.clientY]});
 function up(e){delete pts[e.pointerId];if(!Object.keys(pts).length)st.classList.remove('drag')}
 st.addEventListener('pointerup',up);st.addEventListener('pointercancel',up);
 d.addEventListener('keydown',function(e){if(e.key==='Escape')close();else if(e.key==='+'||e.key==='=')zoomAt(1.4);else if(e.key==='-')zoomAt(1/1.4);else if(e.key==='0')center()});
 function close(){d.hidden=true;document.documentElement.style.overflow='';if(back&&back.focus)back.focus()}
 Z={open:function(src,alt,from){back=from;im.alt=alt||'';$('b',d).textContent=alt||T('Carta organisasi','Organisation chart');var a=$('[data-z="open"]',d);a.href=src;a.textContent=T('Buka fail','Open file');
  $('.ab-zhint',d).textContent=T('Seret untuk menggerakkan. Cubit, roda tetikus atau butang + dan − untuk zum. Esc untuk tutup.','Drag to move. Pinch, mouse wheel or the + and − buttons to zoom. Esc to close.');
  $('[data-z="close"]',d).setAttribute('aria-label',T('Tutup','Close'));d.setAttribute('aria-label',T('Paparan zum carta organisasi','Organisation chart zoom view'));
  d.hidden=false;document.documentElement.style.overflow='hidden';if(im.getAttribute('src')!==src){im.onload=center;im.src=src}else center();setTimeout(function(){$('[data-z="close"]',d).focus()},30)}};return Z}
function zoomCharts(){$$('img.v59-org, img.pg-org, .t44-chartlink img, img[src*="carta-organisasi"]').forEach(function(img){if(img.dataset.abZoom)return;img.dataset.abZoom='1';img.classList.add('ab-zoomable');
 var a=img.closest('a'),tgt=a||img;if(!a){img.tabIndex=0;img.setAttribute('role','button')}
 tgt.setAttribute('aria-haspopup','dialog');if(!tgt.nextElementSibling||!tgt.nextElementSibling.classList.contains('ab-zhintchip')){var hc=document.createElement('button');hc.type='button';hc.className='ab-zhintchip';hc.textContent=T('Tekan carta untuk zum','Tap the chart to zoom');hc.addEventListener('click',function(){zoomUI().open(img.currentSrc||img.src,img.alt,hc)});tgt.parentNode.insertBefore(hc,tgt.nextSibling)}
 tgt.addEventListener('click',function(e){if(e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();zoomUI().open(img.currentSrc||img.src,img.alt,tgt)});
 if(!a)img.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();zoomUI().open(img.currentSrc||img.src,img.alt,img)}})})}

/* ---------- 4) reading progress ---------- */
function progress(){if($('.ab-progress'))return;var p=document.createElement('div');p.className='ab-progress';p.setAttribute('aria-hidden','true');document.body.appendChild(p);var tk=false;
 function u(){tk=false;var h=document.documentElement,m=h.scrollHeight-h.clientHeight;p.style.transform='scaleX('+(m>0?Math.min(1,h.scrollTop/m):0)+')'}
 addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(u)}},{passive:true});u()}

function run(){try{bento()}catch(e){}try{rings()}catch(e){}try{zoomCharts()}catch(e){}try{progress()}catch(e){}}
function start(){run();setTimeout(run,700);setTimeout(run,1800)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
document.addEventListener('click',function(e){if(e.target.closest('.lang-option'))setTimeout(function(){bento();$$('.ab-mini,.ab-overall').forEach(function(n){n.remove()});rings()},650)});
})();
