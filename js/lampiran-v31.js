/* v31 Digital Evidence Explorer (Page 4). Reads window.TECC_DATA, TECC_ACTIVITY_PHOTOS, TECC_KPI. No figures are invented or changed.
   Keeps #register, #fRoom, #fComp, #registerRows, #evidenceRows so render.js still fills the original tables. */
(function(){'use strict';
var D=window.TECC_DATA;if(!D||!D.register||!D.activities)return;
var P=window.TECC_ACTIVITY_PHOTOS||{},K=window.TECC_KPI||{rows:[]};
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var en=function(){return document.documentElement.lang==='en'};
var L=function(o){if(o==null)return '';if(typeof o==='string')return o;return en()?(o.en||o.bm||''):(o.bm||o.en||'')};
var esc=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
var X={
 eyebrow:['POLIPD · EVIDEN DIGITAL 2026','POLIPD · DIGITAL EVIDENCE 2026'],
 h1:[['Lebih daripada','bilik darjah.'],['Beyond the','classroom.']],
 sub:['Setiap bukti ada ceritanya. Terokai pelaksanaan dan eviden pembelajaran digital di TECC 2.0 dan TECC 4.0.','Every piece of evidence tells a story. Explore how digital learning is carried out, and evidenced, in TECC 2.0 and TECC 4.0.'],
 cta1:['Terokai koleksi ↓','Explore collections ↓'],cta2:['Daftar eviden penuh','Full evidence register'],
 st:[['Eviden berdaftar','Registered evidence'],['Rekod aktiviti','Activity records'],['Ruang pembelajaran','Learning spaces'],['Komponen pelaporan','Reporting components']],
 cap:[['TECC 4.0 · Studio digital','TECC 4.0 · Digital studio'],['TECC 2.0 · Ruang kolaboratif','TECC 2.0 · Collaborative room'],['TECC 4.0 · Ruang imersif','TECC 4.0 · Immersive room']],
 nav:[['koleksi','Koleksi','Collections'],['pemapar','Pemapar','Viewer'],['program','Program utama','Key programmes'],['garis-masa','Garis masa','Timeline'],['perpustakaan','Perpustakaan','Library'],['register','Daftar penuh','Full register']],
 ext:[['tecc2.html','TECC 2.0 ↗','TECC 2.0 ↗'],['tecc4.html','TECC 4.0 ↗','TECC 4.0 ↗'],['skt-kpi.html','SKT & KPI ↗','SKT & KPI ↗']],
 kK:['Empat koleksi','Four collections'],kH:['Terokai eviden mengikut komponen','Explore evidence by component'],kL:['Pilih satu koleksi. Pemapar di bawah dikemas kini terus, tanpa membuka halaman lain.','Pick a collection. The viewer below updates in place, without opening another page.'],
 col:{c1:['Maklumat Asas','Basic information','Kenali ruang','Discover the space'],c2:['Penggunaan & Aktiviti','Usage & Activities','Alami pembelajaran','Experience the learning'],c3:['SOP & Penyelenggaraan','SOP & Maintenance','Di sebalik operasi','Behind the operations'],c4:['Penyebarluasan','Dissemination','Kongsi impak','Sharing our impact']},
 unit:['dokumen eviden','evidence documents'],actsN:[' rekod aktiviti',' activity records'],
 vT:['Pemapar eviden','Evidence viewer'],docs:['Dokumen','Documents'],acts:['Aktiviti','Activities'],items:[' item',' items'],more:['Muat lagi','Load more'],
 date:['Tarikh','Date'],hours:['Jam direkod','Hours recorded'],h:['j','h'],rel:['Dokumen & pautan berkaitan','Related documents & links'],relA:['Aktiviti berkaitan','Related activities'],
 open:['Buka ↗','Open ↗'],sheet:['Dalam Sheet induk','In master Sheet'],pdf:['Pratonton PDF','Preview PDF'],nophoto:['Tiada foto dalam daftar untuk eviden ini','No photo in the register for this evidence'],photos:[' foto',' photos'],
 map:['Pemetaan SKT/KPI','SKT/KPI mapping'],mapNote:['Pemetaan cadangan; belum disemak dengan dokumen rasmi SKT/KPI.','Proposed mapping; not yet checked against the official SKT/KPI documents.'],
 part:['Peserta direkod','Participants recorded'],phNote:['Foto dipadankan dengan aktiviti melalui nama fail dan rekod; belum disahkan penyelaras.','Photos are matched to the activity by file name and record; not yet confirmed by the coordinator.'],
 both:['Kedua-dua ruang','Both rooms'],close:['Tutup','Close'],big:['Besarkan','Enlarge'],
 pK:['Program utama','Key programmes'],pH:['Jalur program, daripada foto sebenar','Programme strip, from real photographs'],pL:['Pilih program untuk melihat foto, aktiviti dan dokumen berkaitan.','Pick a programme to see its photos, activities and related documents.'],
 tK:['Garis masa','Timeline'],tH:['Garis masa 2026','2026 timeline'],tL:['Pilih bulan untuk melihat aktiviti dan eviden yang direkodkan. Bulan tanpa rekod ditandakan.','Pick a month to see recorded activities and evidence. Months without records are marked.'],
 mon:[['Jan','Feb','Mac','Apr','Mei','Jun','Jul','Ogo','Sep','Okt','Nov','Dis'],['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']],
 monF:[['Januari','Februari','Mac','April','Mei','Jun','Julai','Ogos','September','Oktober','November','Disember'],['January','February','March','April','May','June','July','August','September','October','November','December']],
 y25:['2025 · Permulaan','2025 · Beginnings'],undated:['Tanpa tarikh','No date'],noRec:['Tiada aktiviti direkodkan bagi bulan ini dalam daftar.','No activity is recorded for this month in the register.'],
 recN:[' aktiviti',' activities'],view:['Lihat eviden','View evidence'],
 lK:['Perpustakaan eviden','Evidence library'],lH:['Cari, tapis dan pratonton','Search, filter and preview'],lQ:['Cari tajuk, program atau dokumen…','Search title, programme or document…'],lAll:['Semua','All'],lShow:[' daripada ',' of '],lRes:[' hasil',' results'],lPh:['Ada foto','Has photo'],lNone:['Tiada hasil sepadan. Cuba kata kunci lain.','No matching results. Try another keyword.'],reset:['Set semula','Reset'],
 rK:['Daftar penuh','Full register'],rH:['Daftar eviden lengkap','Complete evidence register'],rL:['Jadual rasmi untuk penilai. Buka bahagian yang diperlukan.','The formal tables for assessors. Open the part you need.'],
 r1:['Daftar bukti, surat dan lampiran','Register of evidence, letters and appendices'],r2:['Matriks bulan × bukti','Month × evidence matrix'],
 kinds:{doc:['Dokumen','Document'],act:['Aktiviti','Activity'],prog:['Program','Programme']}
};
var t=function(k){var v=X[k];return v[en()?1:0]};
var kindName=function(k){return X.kinds[k][en()?1:0]};
var room=function(r){return r==='both'?t('both'):r==='tecc2'?'TECC 2.0':'TECC 4.0'};
var ST=function(s,kind){var u=D.ui||{};return L(u[s])||s};
var PH='assets/images/';
var HERO=[PH+'gallery/idx-studio-lebar.webp',PH+'hero/tecc2.webp',PH+'hero/tecc4.webp'];

/* ---------- data model ---------- */
var reg={},act={};D.register.forEach(function(r){reg[r.id]=r});D.activities.forEach(function(a){act[a.id]=a});
var docActs={};
D.activities.forEach(function(a){(a.evidence||[]).forEach(function(id){(docActs[id]=docActs[id]||[]).push(a.id)})});
D.register.forEach(function(r){var m=/^new_(.+)$/.exec(r.id);if(m&&m[1]!=='c9'&&act[m[1]]){var l=docActs[r.id]=docActs[r.id]||[];if(l.indexOf(m[1])<0)l.push(m[1])}});
var actDocs={};Object.keys(docActs).forEach(function(d){docActs[d].forEach(function(a){(actDocs[a]=actDocs[a]||[]).push(d)})});
var isImg=function(u){return /\.(webp|png|jpe?g)$/i.test(u||'')};
var isPdf=function(u){return /\.pdf$/i.test(u||'')};
function uniq(a){var o=[];a.forEach(function(x){if(x&&o.indexOf(x)<0)o.push(x)});return o}
function actPhotos(id){return (P[id]||[]).slice()}
function docDate(r){var m=/^([^·]+?)\s·\s/.exec(L(r.title));return m&&/\d/.test(m[1])?m[1].trim():''}
function kpiRows(ids){var out=[];(K.rows||[]).forEach(function(r){if(r.kind==='Pelaporan')return;if((r.activity_ids||[]).some(function(a){return ids.indexOf(a)>=0}))out.push(r)});return out}
function critLabel(c){return String(c).replace('kpi','KPI ').replace('blx','SKT 5 · BLX').replace('skt6','SKT 6')}

var PROGS=[
 {id:'archi',bm:'ARCHI-SPACE & AKRI 2026',en:'ARCHI-SPACE & AKRI 2026',tag:['Teknologi imersif','Immersive technology'],acts:['c11','c8','c6']},
 {id:'dds',bm:'Digital Discovery Series',en:'Digital Discovery Series',tag:['Platform digital','Digital platforms'],acts:['c10','p0']},
 {id:'bipd',bm:'Lawatan BIPD',en:'BIPD visit',tag:['Penilaian ruang','Space review'],acts:['c3']},
 {id:'bb',bm:'Penilaian pelajar Kolej Komuniti Bukit Beruang',en:'Bukit Beruang Community College student assessment',tag:['Kolaborasi','Collaboration'],acts:['c24']},
 {id:'setup',bm:'Membina TECC 4.0 (2025)',en:'Building TECC 4.0 (2025)',tag:['Permulaan','Beginnings'],acts:['c21','c22','p1','c23']}
];

function entry(key){
 var p=key.split(':'),k=p[0],id=p.slice(1).join(':');
 if(k==='doc'){var r=reg[id];if(!r)return null;var as=docActs[id]||[],ph=[],ds=[id];as.forEach(function(a){ds=ds.concat(actDocs[a]||[])});ds=uniq(ds);
  if(isImg(r.url)&&r.kind==='photo')ph.push(r.url);as.forEach(function(a){ph=ph.concat(actPhotos(a))});ph=uniq(ph);
  var date=docDate(r);if(!date&&as[0]&&act[as[0]])date=L(act[as[0]].date);
  return{key:key,k:'doc',id:id,title:L(r.title),room:r.room,comp:r.comp,type:r.kind,status:r.status,note:L(r.note),date:date,photos:ph,docs:ds,acts:as,url:r.url,local:!!r.local}}
 if(k==='act'){var a=act[id];if(!a)return null;var ds=actDocs[id]||[],ph2=actPhotos(id);
  ds.forEach(function(d){var r=reg[d];if(r&&isImg(r.url)&&r.kind==='photo')ph2.push(r.url)});ph2=uniq(ph2);
  return{key:key,k:'act',id:id,part:a.participants,title:L(a.title),room:a.room,comp:'c2',status:a.status,note:L(a.note),date:L(a.date),sort:a.sort,h:a.h,photos:ph2,docs:ds,acts:[id]}}
 if(k==='prog'){var g=PROGS.filter(function(x){return x.id===id})[0];if(!g)return null;var ph3=[],ds2=[];
  g.acts.forEach(function(a){ph3=ph3.concat(actPhotos(a));ds2=ds2.concat(actDocs[a]||[])});
  var rs=uniq(g.acts.map(function(a){return act[a]&&act[a].room}));
  return{key:key,k:'prog',id:id,title:en()?g.en:g.bm,room:rs.length>1?'both':rs[0],status:'done',note:'',date:'',photos:uniq(ph3),docs:uniq(ds2),acts:g.acts.slice()}}
 return null}
function allActs(){return D.activities.slice().sort(function(a,b){return String(a.sort).localeCompare(String(b.sort))})}

/* ---------- state ---------- */
var S={col:'c2',mode:'doc',shown:6,sel:null,month:null,libQ:'',libRoom:'all',libType:'all',libPh:false,libShown:10,heroI:0,counted:false};

/* ---------- html builders ---------- */
var GP={guide:'<path d="M5 4h11a3 3 0 013 3v13H8a3 3 0 01-3-3V4zM5 17a3 3 0 013-3h11"/>',sched:'<rect x="4" y="6" width="16" height="14" rx="2"/><path d="M4 10h16M8 3v4M16 3v4"/>',record:'<path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3zM9 8h6M9 12h6"/>',photo:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="M4 18l5-5 4 4 3-3 4 4"/>',letter:'<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 8l9 6 9-6"/>',sop:'<path d="M5 6l2 2 3-3M5 14l2 2 3-3M13 7h7M13 15h7"/>',report:'<path d="M5 20V10M12 20V4M19 20v-7"/>',link:'<path d="M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1"/>',act:'<path d="M6 21V4M6 5h11l-2 4 2 4H6"/>',prog:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>'};
function glyph(k){return '<svg class="gl" viewBox="0 0 24 24" fill="none" stroke="#12302a" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(GP[k]||GP.guide)+'</svg>'}
function thumb(e){var s=e.photos&&e.photos[0];return '<span class="th r-'+esc(e.room||'both')+'">'+(s?'<img loading="lazy" decoding="async" alt="" src="'+esc(s)+'">':glyph(e.type||e.k))+'</span>'}
function li(e,i,cur){var sub=[e.date,room(e.room)].filter(Boolean).join(' · ');return '<button type="button" class="ex-li" style="--i:'+i+'" data-key="'+esc(e.key)+'"'+(cur?' aria-current="true"':'')+'>'+thumb(e)+'<span><b>'+esc(e.title)+'</b><small>'+esc(sub)+'</small></span></button>'}
function tags(e){var h='<div class="ex-tags"><span class="r-'+esc(e.room)+'">'+esc(room(e.room))+'</span>';
 if(e.k==='doc'){h+='<span>'+esc(L((D.ui||{})[e.comp]))+'</span><span>'+esc(L(D.kinds[e.type]))+'</span><span class="s-'+esc(e.status)+'">'+esc(ST(e.status))+'</span>'}
 else if(e.k==='act'){h+='<span>'+esc(L((D.ui||{}).c2))+'</span><span class="s-'+esc(e.status)+'">'+esc(ST(e.status))+'</span>'}
 else h+='<span>'+esc(kindName('prog'))+'</span>';
 return h+'</div>'}
function mapBox(e){var rows=kpiRows(e.acts);if(!rows.length)return '';
 return '<div class="ex-map"><b>'+esc(t('map'))+'</b><br>'+esc(t('mapNote'))+'<br>'+rows.slice(0,4).map(function(r){return '<a href="skt-kpi.html?id='+encodeURIComponent(r.id)+'">'+esc(r.criteria.map(critLabel).join(' / '))+' ↗</a>'}).join('')+'</div>'}
function detailHTML(e){
 var ph=e.photos||[],media='',pdfDoc=null;
 if(ph.length){media='<div><div class="ex-d-main" data-big="1"><img alt="'+esc(e.title)+'" src="'+esc(ph[0])+'" decoding="async"><span class="ex-d-badge">1 / '+ph.length+'</span></div>'+(ph.length>1?'<div class="ex-thumbs">'+ph.map(function(s,i){return '<button type="button" data-i="'+i+'" aria-pressed="'+(i===0)+'" aria-label="'+(i+1)+'"><img loading="lazy" alt="" src="'+esc(s)+'"></button>'}).join('')+'</div>':'')+'</div>'}
 else{media='<div class="ex-ph r-'+esc(e.room)+'"><b>'+esc(e.k==='doc'?L(D.kinds[e.type]):kindName(e.k))+'</b><span>'+esc(t('nophoto'))+'</span></div>'}
 var h='<article class="ex-d">'+media+'<div>'+tags(e)+'<h3>'+esc(e.title)+'</h3>';
 var meta=[];if(e.date)meta.push(esc(e.date));if(e.k==='act'&&typeof e.h==='number')meta.push(esc(t('hours'))+': '+e.h+' '+esc(t('h')));
 if(e.k==='act'&&e.part&&typeof e.part.count==='number')meta.push(esc(t('part'))+': '+e.part.count);
 if(ph.length)meta.push(ph.length+t('photos'));
 if(meta.length)h+='<p class="ex-d-date">'+meta.join(' · ')+'</p>';
 if(e.note)h+='<p class="ex-d-note">'+esc(e.note)+'</p>';
 if(e.k==='act'&&e.part&&e.part.note)h+='<p class="ex-d-note">'+esc(L(e.part.note))+'</p>';
 if(ph.length)h+='<p class="ex-fn">'+esc(t('phNote'))+'</p>';
 if(e.docs&&e.docs.length){h+='<h4>'+esc(t('rel'))+'</h4><ul class="ex-docs">'+e.docs.map(function(id){var r=reg[id];if(!r)return '';
   var act2=r.url?'<a href="'+esc(r.url)+'" target="_blank" rel="noopener">'+esc(t('open'))+'</a>':'<em>'+esc(t('sheet'))+'</em>';
   if(r.url&&isPdf(r.url)&&r.local){pdfDoc=r.url;act2+=' <button type="button" data-pdf="'+esc(r.url)+'">'+esc(t('pdf'))+'</button>'}
   return '<li><span>'+esc(L(r.title))+'</span>'+act2+'</li>'}).join('')+'</ul><div data-pdfbox></div>'}
  if(e.k==='prog'||(e.k==='doc'&&e.acts.length>0)){var acts=e.acts.filter(function(a){return act[a]});if(acts.length)h+='<h4>'+esc(t('relA'))+'</h4><ul class="ex-acts">'+acts.map(function(a){var x=act[a];return '<li><span>'+esc(L(x.title))+'</span><small>'+esc(L(x.date))+'</small></li>'}).join('')+'</ul>'}
 h+=mapBox(e)+'</div></article>';return h}
/* a doc entry shows itself in the doc list */
function docSelfFix(e){if(e&&e.k==='doc'&&e.docs.indexOf(e.id)<0)e.docs=[e.id].concat(e.docs);return e}

/* ---------- hero ---------- */
function drawHero(){var h=$('#exHero');if(!h)return;var i=en()?1:0,hh=X.h1[i];
 var w=0,lines=hh.map(function(l){return '<span class="ex-ln">'+l.split(' ').map(function(x){return '<span class="ex-w" style="--i:'+(w++)+'">'+esc(x)+'</span>'}).join(' ')+'</span>'}).join('');
 var stats=[D.register.length,D.activities.length,2,4];
 h.innerHTML='<div><p class="ex-eyebrow">'+esc(X.eyebrow[i])+'</p><h1 class="ex-h1" aria-label="'+esc(hh.join(' '))+'">'+lines+'</h1><p class="ex-sub">'+esc(X.sub[i])+'</p>'
  +'<div class="ex-cta"><a class="ex-pill p1" href="#koleksi" data-go="koleksi">'+esc(X.cta1[i])+'</a><a class="ex-pill p2" href="#register" data-go="register">'+esc(X.cta2[i])+'</a></div>'
  +'<div class="ex-stats">'+stats.map(function(n,k){return '<div class="ex-stat"><b data-to="'+n+'">'+(S.counted?n:0)+'</b><span>'+esc(X.st[k][i])+'</span></div>'}).join('')+'</div></div>'
  +'<div class="ex-stage" aria-label="'+esc(X.cap[0][i])+'">'+HERO.map(function(s,k){return '<figure'+(k===S.heroI?' class="on"':'')+'><img alt="'+esc(X.cap[k][i])+'" src="'+s+'"'+(k?' loading="lazy"':'')+' decoding="async"></figure>'}).join('')
  +'<div class="ex-cap l'+(S.heroI===1?'2':'4')+'"><i></i><span>'+esc(X.cap[S.heroI][i])+'</span></div>'
  +'<div class="ex-dots">'+HERO.map(function(s,k){return '<button type="button" data-hero="'+k+'" aria-label="'+(k+1)+'"'+(k===S.heroI?' aria-current="true"':'')+'></button>'}).join('')+'</div></div>'}
function setHero(k){S.heroI=k;var i=en()?1:0;$$('#exHero .ex-stage figure').forEach(function(f,n){f.classList.toggle('on',n===k)});
 var c=$('#exHero .ex-cap');if(c){c.className='ex-cap l'+(k===1?'2':'4');c.lastChild.textContent=X.cap[k][i]}
 $$('#exHero .ex-dots button').forEach(function(b,n){b.setAttribute('aria-current',n===k?'true':'false')})}
var heroTimer=null;function heroLoop(){if(reduce||heroTimer)return;heroTimer=setInterval(function(){if(!document.hidden)setHero((S.heroI+1)%HERO.length)},6500)}
function countUp(){if(S.counted)return;S.counted=true;$$('#exHero .ex-stat b').forEach(function(b){var to=+b.dataset.to;if(reduce){b.textContent=to;return}var t0=null;function f(ts){if(!t0)t0=ts;var p=Math.min(1,(ts-t0)/1300),e=1-Math.pow(1-p,3);b.textContent=Math.round(to*e);if(p<1)requestAnimationFrame(f)}requestAnimationFrame(f)})}

/* ---------- navigator ---------- */
function drawNav(){var n=$('#exNavIn');if(!n)return;var i=en()?1:0;
 n.innerHTML=X.nav.map(function(x){return '<a href="#'+x[0]+'" data-go="'+x[0]+'">'+esc(x[1+i])+'</a>'}).join('')+X.ext.map(function(x){return '<a class="ext" href="'+x[0]+'?lang='+(en()?'en':'ms')+'">'+esc(x[1+i])+'</a>'}).join('');spy()}
function spy(){var ids=X.nav.map(function(x){return x[0]}),cur=null,y=window.scrollY||0;
 ids.forEach(function(id){var el=document.getElementById(id);if(el&&el.getBoundingClientRect().top<=150)cur=id});
 if(cur==='pemapar')cur='koleksi';
 $$('#exNavIn a[data-go]').forEach(function(a){a.classList.toggle('on',a.dataset.go===cur)});}
function go(id){var el=document.getElementById(id);if(!el)return;if(el.tagName==='DETAILS')el.open=true;
 var y=el.getBoundingClientRect().top+window.scrollY-72;window.scrollTo({top:Math.max(0,y),behavior:reduce?'auto':'smooth'})}

/* ---------- collections + viewer ---------- */
var COLC={c1:'#C9B6F7',c2:'#7EE2BC',c3:'#FF7F6B',c4:'#B8FF3C'};
function docsOf(c){return D.register.filter(function(r){return r.comp===c})}
function drawHead(id,k,h,l){var el=$(id);if(el)el.innerHTML='<p class="ex-kick">'+esc(t(k))+'</p><h2 class="ex-h2">'+esc(t(h))+'</h2>'+(l?'<p class="ex-lead">'+esc(t(l))+'</p>':'')}
var ART={c3:'<svg class="ex-k-art" viewBox="0 0 60 60" fill="none" stroke="#12302a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M8 18l7 7 13-14M8 40l7 7 13-14M38 20h14M38 42h14"/></svg>',
 c4:'<svg class="ex-k-art" viewBox="0 0 90 90" fill="none" stroke="#12302a" stroke-width="3.5" stroke-linecap="round"><circle cx="20" cy="70" r="7"/><circle cx="62" cy="52" r="7"/><circle cx="48" cy="18" r="7"/><path d="M26 66l30-10M58 46l-8-22"/></svg>'};
function drawBento(){var b=$('#exBento');if(!b)return;var i=en()?1:0;
 b.innerHTML=['c1','c2','c3','c4'].map(function(c,n){var d=docsOf(c).length,txt=X.col[c];
  var mosaic=c==='c2'?'<span class="ex-mosaic" aria-hidden="true">'+['c3','a1','c10'].map(function(a){var s=(P[a]||[])[0];return s?'<img loading="lazy" alt="" src="'+esc(s)+'">':''}).join('')+'</span>':'';
  var mini=c==='c1'?'<ul class="ex-k-list">'+docsOf('c1').slice(0,3).map(function(r){return '<li>'+esc(L(r.title))+'</li>'}).join('')+'</ul>':'';
  return '<button type="button" class="ex-k" role="tab" aria-controls="pemapar" data-c="'+c+'" aria-selected="'+(S.col===c)+'" tabindex="'+(S.col===c?0:-1)+'">'+(ART[c]||'')+mosaic
   +'<span class="ex-k-top"><span><span class="ex-k-n">0'+(n+1)+'</span><h3>'+esc(txt[i])+'</h3><span class="ex-k-tag">'+esc(txt[2+i])+'</span>'+mini+'</span></span>'
   +'<span class="ex-k-cnt"><b>'+d+'</b><span>'+esc(t('unit'))+'</span></span>'
   +(c==='c2'?'<span class="ex-k-extra">+ '+D.activities.length+esc(t('actsN'))+'</span>':'')+'</button>'}).join('')}
function listFor(){if(S.col==='c2'&&S.mode==='act')return allActs().map(function(a){return entry('act:'+a.id)});
 var l=docsOf(S.col).map(function(r){return entry('doc:'+r.id)});return l.filter(function(e){return e.photos.length}).concat(l.filter(function(e){return !e.photos.length}))}
function drawViewer(keepFocus){var v=$('#pemapar');if(!v)return;var list=listFor(),i=en()?1:0,c=S.col;
 if(!S.sel||!list.some(function(e){return e.key===S.sel}))S.sel=(list.filter(function(e){return e.photos.length}).slice(0,6)[0]||list[0]||{}).key;
 var cur=entry(S.sel||'');if(cur&&cur.k==='doc')docSelfFix(cur);
 var shown=list.slice(0,Math.max(S.shown,list.findIndex(function(e){return e.key===S.sel})+1));
 var seg=c==='c2'?'<div class="ex-seg" role="group"><button type="button" data-mode="doc" aria-pressed="'+(S.mode==='doc')+'">'+esc(t('docs'))+' ('+docsOf('c2').length+')</button><button type="button" data-mode="act" aria-pressed="'+(S.mode==='act')+'">'+esc(t('acts'))+' ('+D.activities.length+')</button></div>':'';
 var ae=document.activeElement&&document.activeElement.dataset&&document.activeElement.dataset.key;
 v.innerHTML='<div class="ex-v-bar" style="background:'+COLC[c]+'"></div><div class="ex-v-head"><div><h3>'+esc(X.col[c][i])+'</h3><small>'+list.length+t('items')+' · '+esc(t('vT'))+'</small></div>'+seg+'</div>'
  +'<div class="ex-v-body"><div class="ex-detail" id="exDetail" aria-live="polite">'+(cur?detailHTML(cur):'')+'</div><div class="ex-list" id="exList">'+shown.map(function(e,n){return li(e,n<S.shown?n:0,e.key===S.sel)}).join('')
  +(shown.length<list.length?'<button type="button" class="ex-more" data-more="1">'+esc(t('more'))+' ('+(list.length-shown.length)+')</button>':'')+'</div></div>';
 if(keepFocus&&ae){var f=$('.ex-li[data-key="'+ae.replace(/"/g,'\\"')+'"]',v);if(f)f.focus()}}
function selectItem(key){S.sel=key;var e=entry(key);if(!e)return;var d=$('#exDetail');if(d)d.innerHTML=detailHTML(e);$$('#exList .ex-li').forEach(function(b){if(b.dataset.key===key)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current')})}
function selectCol(c){if(S.col===c)return;S.col=c;S.mode='doc';S.shown=6;S.sel=null;$$('#exBento .ex-k').forEach(function(b){var on=b.dataset.c===c;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1});drawViewer()}

/* ---------- programmes ---------- */
var progOn=0;
function drawProg(){var b=$('#exProg');if(!b)return;var i=en()?1:0;
 b.innerHTML=PROGS.map(function(g,n){var e=entry('prog:'+g.id),c=(e.photos[0]||'');
  return '<button type="button" class="ex-pn'+(n===progOn?' on':'')+'" data-prog="'+g.id+'" data-n="'+n+'">'+(c?'<img loading="lazy" decoding="async" alt="" src="'+esc(c)+'">':'')
   +'<span class="ex-pn-t"><small>'+esc(g.tag[i])+'</small><b>'+esc(i?g.en:g.bm)+'</b><span>'+e.photos.length+t('photos')+' · '+e.acts.length+t('recN')+'</span></span></button>'}).join('')}

/* ---------- timeline ---------- */
function monthKey(a){var m=/^(\d{4})-(\d{2})/.exec(a.sort||'');if(!m)return 'x';var mm=+m[2];if(mm<1||mm>12)return 'x';return m[1]+'-'+mm}
function tlGroups(){var g={};allActs().forEach(function(a){var k=monthKey(a);(g[k]=g[k]||[]).push(a)});return g}
function drawTL(){var box=$('#exTL');if(!box)return;var g=tlGroups(),i=en()?1:0,keys=[];
 if(Object.keys(g).some(function(k){return /^2025/.test(k)}))keys.push('2025');
 for(var m=1;m<=12;m++)keys.push('2026-'+m);if(g.x)keys.push('x');
 function items(k){return k==='2025'?Object.keys(g).filter(function(x){return /^2025/.test(x)}).reduce(function(s,x){return s.concat(g[x])},[]):(g[k]||[])}
 var max=Math.max.apply(null,keys.map(function(k){return items(k).length}));
 if(!S.month||keys.indexOf(S.month)<0)S.month='2026-1';
 var cur=items(S.month);
 var chips=keys.map(function(k){var n=items(k).length,lab=k==='2025'?t('y25'):k==='x'?t('undated'):X.mon[i][+k.split('-')[1]-1];
  return '<button type="button" class="ex-mo'+(n?'':' empty')+'" data-m="'+k+'" aria-pressed="'+(k===S.month)+'"><i style="--h:'+(max?Math.round(n/max*100):0)+'%"></i><span>'+esc(lab)+'</span><small>'+n+'</small></button>'}).join('');
 var title=S.month==='2025'?t('y25'):S.month==='x'?t('undated'):X.monF[i][+S.month.split('-')[1]-1]+' 2026';
 var rows=cur.map(function(a,n){var e=entry('act:'+a.id),day=/-(\d{2})$/.test(a.sort||'')&&!/99$/.test(a.sort)?(a.sort.slice(-2)):'';
  var th=e.photos[0]?'<img loading="lazy" decoding="async" alt="" src="'+esc(e.photos[0])+'">':esc(day||'·');
  var sub=[e.date,room(e.room),ST(e.status),e.photos.length?e.photos.length+t('photos'):''].filter(Boolean).join(' · ');
  return '<button type="button" class="ex-row" style="--i:'+n+'" data-key="'+esc(e.key)+'"><span class="th r-'+esc(e.room)+'">'+th+'</span><span><b>'+esc(e.title)+'</b><small>'+esc(sub)+'</small></span><span class="go">'+esc(t('view'))+'</span></button>'}).join('');
 box.innerHTML='<div class="ex-months" role="group">'+chips+'</div><div class="ex-tl"><div class="ex-tl-head"><h3>'+esc(title)+'</h3><span>'+cur.length+t('recN')+'</span></div>'+(rows||'<p class="ex-empty">'+esc(t('noRec'))+'</p>')+'</div>'}

/* ---------- library ---------- */
function libAll(){var o=[];D.register.forEach(function(r){o.push(entry('doc:'+r.id))});allActs().forEach(function(a){o.push(entry('act:'+a.id))});return o}
function libFilter(){var q=S.libQ.toLowerCase().split(/\s+/).filter(Boolean);return libAll().filter(function(e){
 if(S.libRoom!=='all'&&e.room!==S.libRoom&&e.room!=='both')return false;if(S.libType!=='all'&&e.k!==S.libType)return false;if(S.libPh&&!e.photos.length)return false;
 if(q.length){var h=(e.title+' '+e.note+' '+e.date+' '+(e.type?L(D.kinds[e.type]):'')+' '+e.id).toLowerCase();return q.every(function(w){return h.indexOf(w)>=0})}return true})}
function chip(k,v,lab,on){return '<button type="button" class="ex-chip" data-lk="'+k+'" data-lv="'+v+'" aria-pressed="'+on+'">'+esc(lab)+'</button>'}
function drawLib(){var box=$('#exLib');if(!box)return;var i=en()?1:0,res=libFilter();
 if(!$('#exQ',box)){box.innerHTML='<div class="ex-lib-bar"><input id="exQ" type="search" autocomplete="off"><button type="button" class="ex-chip" id="exReset"></button></div><div class="ex-chips" id="exChips"></div><p class="ex-count" id="exCount" aria-live="polite"></p><div class="ex-lib" id="exRes"></div><div id="exLibMore"></div>';
  $('#exQ').addEventListener('input',function(e){S.libQ=e.target.value.trim();S.libShown=10;drawLib()});
  $('#exReset').addEventListener('click',function(){S.libQ='';S.libRoom='all';S.libType='all';S.libPh=false;S.libShown=10;$('#exQ').value='';drawLib()})}
 $('#exQ').placeholder=t('lQ');$('#exReset').textContent=t('reset');
 $('#exChips').innerHTML=chip('room','all',t('lAll')+' · '+(en()?'rooms':'ruang'),S.libRoom==='all')+chip('room','tecc2','TECC 2.0',S.libRoom==='tecc2')+chip('room','tecc4','TECC 4.0',S.libRoom==='tecc4')
  +chip('type','all',t('lAll')+' · '+(en()?'types':'jenis'),S.libType==='all')+chip('type','doc',t('docs'),S.libType==='doc')+chip('type','act',t('acts'),S.libType==='act')+chip('ph','1',t('lPh'),S.libPh);
 $('#exCount').textContent=Math.min(S.libShown,res.length)+t('lShow')+res.length+t('lRes');
 var f=document.activeElement&&document.activeElement.id==='exQ';
 $('#exRes').innerHTML=res.length?res.slice(0,S.libShown).map(function(e,n){return li(e,n%10,false)}).join(''):'<p class="ex-empty">'+esc(t('lNone'))+'</p>';
 $('#exLibMore').innerHTML=res.length>S.libShown?'<button type="button" class="ex-more" data-libmore="1">'+esc(t('more'))+' ('+(res.length-S.libShown)+')</button>':''}

/* ---------- register (original tables, kept) ---------- */
function drawReg(){var a=$('#exRegHead');if(a)a.innerHTML='<p class="ex-kick">'+esc(t('rK'))+'</p><h2 class="ex-h2">'+esc(t('rH'))+'</h2><p class="ex-lead">'+esc(t('rL'))+'</p>';
 var s1=$('#register>summary'),s2=$('#matrix>summary');if(s1)s1.textContent=t('r1');if(s2)s2.textContent=t('r2')}

/* ---------- dialog ---------- */
var dlg=null,lastBtn=null;
function openDlg(key,from){var e=entry(key);if(!e)return;docSelfFix(e);lastBtn=from||document.activeElement;
 if(!dlg){dlg=document.createElement('dialog');dlg.className='ex ex-dlg';dlg.setAttribute('aria-label','Evidence');document.body.appendChild(dlg);
  dlg.addEventListener('click',function(ev){if(ev.target===dlg||ev.target.closest('.ex-x'))dlg.close();else detailClick(ev,dlg)});
  dlg.addEventListener('close',function(){document.documentElement.classList.remove('ex-lock');if(lastBtn&&lastBtn.focus)try{lastBtn.focus({preventScroll:true})}catch(x){}})}
 dlg.dataset.key=key;dlg.innerHTML='<button type="button" class="ex-x" aria-label="'+esc(t('close'))+'">✕</button><div class="ex-dlg-in">'+detailHTML(e)+'</div>';
 document.documentElement.classList.add('ex-lock');if(dlg.showModal)dlg.showModal();else dlg.setAttribute('open','')}
function detailClick(ev,root){var th=ev.target.closest('.ex-thumbs button');
 if(th){var d=th.closest('.ex-d'),m=$('.ex-d-main',d),key=root.dataset&&root.dataset.key||S.sel,e=entry(key||S.sel);if(!e)return;docSelfFix(e);var i=+th.dataset.i;
  m.querySelector('img').src=e.photos[i];m.querySelector('.ex-d-badge').textContent=(i+1)+' / '+e.photos.length;$$('.ex-thumbs button',d).forEach(function(b){b.setAttribute('aria-pressed',b===th)});return true}
 var pb=ev.target.closest('[data-pdf]');
 if(pb){var box=$('[data-pdfbox]',pb.closest('.ex-d'));if(box){box.innerHTML='<iframe class="ex-pdf" loading="lazy" title="PDF" src="'+esc(pb.dataset.pdf)+'#view=FitH"></iframe>'}return true}
 var bg=ev.target.closest('[data-big]');if(bg&&root.id==='exViewer'||bg&&root.id==='exDetail'){openDlg(S.sel,bg);return true}
 return false}

/* ---------- events ---------- */
function bind(){
 document.addEventListener('click',function(ev){
  var g=ev.target.closest('[data-go]');if(g&&g.closest('main,.ex-nav')){ev.preventDefault();ev.stopImmediatePropagation();go(g.dataset.go);return}
  var h=ev.target.closest('[data-hero]');if(h){setHero(+h.dataset.hero);return}
  var k=ev.target.closest('#exBento .ex-k');if(k){selectCol(k.dataset.c);return}
  var sg=ev.target.closest('.ex-seg button');if(sg){S.mode=sg.dataset.mode;S.shown=6;S.sel=null;drawViewer(false);return}
  var mo=ev.target.closest('#pemapar [data-more]');if(mo){S.shown+=8;drawViewer(false);return}
  var l=ev.target.closest('#exList .ex-li');if(l){selectItem(l.dataset.key);return}
  var d=ev.target.closest('#exDetail');if(d&&detailClick(ev,d))return;
  var pn=ev.target.closest('.ex-pn');if(pn){progOn=+pn.dataset.n;$$('#exProg .ex-pn').forEach(function(x,n){x.classList.toggle('on',n===progOn)});openDlg('prog:'+pn.dataset.prog,pn);return}
  var m=ev.target.closest('.ex-mo');if(m){S.month=m.dataset.m;drawTL();var nb=$('.ex-mo[data-m="'+S.month+'"]');if(nb)nb.focus({preventScroll:true});return}
  var r=ev.target.closest('.ex-row');if(r){openDlg(r.dataset.key,r);return}
  var lc=ev.target.closest('#exLib .ex-chip[data-lk]');if(lc){var kk=lc.dataset.lk,vv=lc.dataset.lv;if(kk==='room')S.libRoom=vv;else if(kk==='type')S.libType=vv;else S.libPh=!S.libPh;S.libShown=10;drawLib();return}
  var lm=ev.target.closest('[data-libmore]');if(lm){S.libShown+=10;drawLib();return}
  var ll=ev.target.closest('#exRes .ex-li');if(ll){openDlg(ll.dataset.key,ll);return}
 },true);
 var bento=$('#exBento');if(bento)bento.addEventListener('keydown',function(e){if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft')return;var ts=$$('.ex-k',bento),i=ts.indexOf(document.activeElement);if(i<0)return;e.preventDefault();var n=ts[(i+(e.key==='ArrowRight'?1:ts.length-1))%ts.length];selectCol(n.dataset.c);n.focus()});
 window.addEventListener('scroll',function(){if(bind.q)return;bind.q=1;requestAnimationFrame(function(){bind.q=0;spy()})},{passive:true});
 new MutationObserver(function(){renderAll()}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 window.addEventListener('hashchange',openHash)}
function openHash(){var h=(location.hash||'').slice(1);if(!h)return;var el=document.getElementById(h);if(!el)return;var d=el.closest('details');if(d)d.open=true;setTimeout(function(){go(h==='evidenceRows'?'matrix':h)},60)}

function renderAll(){drawHero();drawNav();drawHead('#exHeadK','kK','kH','kL');drawBento();drawViewer(false);drawHead('#exHeadP','pK','pH','pL');drawProg();drawHead('#exHeadT','tK','tH','tL');drawTL();drawHead('#exHeadL','lK','lH',null);drawLib();drawReg();
 if(dlg&&dlg.open&&dlg.dataset.key){var e=entry(dlg.dataset.key);if(e){docSelfFix(e);$('.ex-dlg-in',dlg).innerHTML=detailHTML(e);$('.ex-x',dlg).setAttribute('aria-label',t('close'))}}}

function reveal(){var els=$$('.ex-sec,.ex-nav+.ex-sec');if(reduce||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in')});return}
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.08});els.forEach(function(e){e.classList.add('ex-rv');io.observe(e)})}
function init(){
 try{if('scrollRestoration' in history)history.scrollRestoration='manual'}catch(e){}
 if(!location.hash)window.scrollTo(0,0);
 renderAll();bind();reveal();heroLoop();
 var hs=$('#exHero');if('IntersectionObserver' in window&&hs){var io=new IntersectionObserver(function(es){if(es[0].isIntersecting){countUp();io.disconnect()}},{threshold:.2});io.observe(hs)}else countUp();
 if(location.hash)setTimeout(openHash,300);
 document.documentElement.classList.add('ex-ready')}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
