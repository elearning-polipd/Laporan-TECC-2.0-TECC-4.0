/* v5: concept-driven, animated & interactive layer. Reads window.TECC_DATA; wraps TECC_RENDER. */
(function(){
const D=window.TECC_DATA;if(!D)return;
document.documentElement.classList.add('js');
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let LG='ms';const L=o=>o==null?'':(typeof o==='string'?o:(o[LG]||o.bm||''));
const U={inQ:{bm:'MULA DI SINI',en:'START HERE'},cpK:{bm:'BANDINGKAN RUANG',en:'COMPARE THE ROOMS'},cpH:{bm:'Dua ruang, dua jenis pembelajaran',en:'Two rooms, two kinds of learning'},cpP:{bm:'Kedua-dua ruang dilaporkan mengikut empat komponen yang sama, tetapi cara ia digunakan berbeza.',en:'Both rooms are reported under the same four components, but they are used differently.'},cp2:{bm:'Ruang kolaboratif',en:'Collaborative room'},cp4:{bm:'Ruang imersif',en:'Immersive room'},rs_z:{bm:'zon pembelajaran',en:'learning zones'},rs_m:{bm:'modul PdP',en:'teaching modules'},rs_ap:{bm:'tempahan diluluskan',en:'approved bookings'},rs_d:{bm:'jabatan terlibat',en:'departments involved'},chK:{bm:'NAVIGASI LAPORAN',en:'REPORT NAVIGATION'},chH:{bm:'Lapan bab yang sama untuk kedua-dua ruang',en:'The same eight chapters for both rooms'},chP:{bm:'Pilih bab dan ruang. Setiap bab dibuka terus tanpa skrol panjang.',en:'Pick a chapter and a room. Each chapter opens directly with no long scrolling.'},dhrs:{bm:'jam diluluskan',en:'approved hours'},dcp:{bm:'dibatalkan / menunggu',en:'cancelled / pending'},dres:{bm:'Jam mengikut sumber',en:'Hours by resource'},ddep:{bm:'Tempahan mengikut jabatan',en:'Bookings by department'},dmon:{bm:'Mengikut bulan 2026',en:'By month 2026'},dxt:{bm:'jam tambahan direkod',en:'extra hours recorded'},dday:{bm:'Slot PdP mengikut hari (Jan 2026)',en:'Class slots by day (Jan 2026)'},dnote:{bm:'Jam PdP mengikut slot jadual aSc.',en:'Class hours by aSc timetable slot.'},dtot:{bm:'jam penggunaan 2026',en:'usage hours 2026'},dfa:{bm:'faktor penggunaan (sasaran 75–80%)',en:'utility factor (target 75–80%)'},dext:{bm:'Jam aktiviti tambahan mengikut bulan',en:'Extra activity hours by month'},anK:{bm:'Dapatan utama',en:'Key findings'},anS:{bm:'Status empat komponen wajib',en:'Status of the four mandatory components'},imK:{bm:'Item yang belum lengkap (diisi daripada rubrik)',en:'Incomplete items (from the rubric)'},imA:{bm:'Tindakan',en:'Action'},imE:{bm:'Elemen',en:'Element'},imP:{bm:'Keutamaan',en:'Priority'},imS:{bm:'Status',en:'Status'},pHi:{bm:'Tinggi',en:'High'},pMid:{bm:'Sederhana',en:'Medium'},pLo:{bm:'Rendah',en:'Low'},imC:{bm:'Cadangan penambahbaikan',en:'Suggested improvements'},imN:{bm:'Keutamaan dikira daripada pemberat rubrik dan status. Cadangan ialah draf untuk disemak penyelaras.',en:'Priority is derived from rubric weight and status. Suggestions are drafts for the coordinator to review.'},atD:{bm:'Dokumen',en:'Document'},atT:{bm:'Jenis',en:'Type'},atAll:{bm:'Lihat semua lampiran',en:'See all attachments'},
 cmapK:{bm:'01 — PETA KONSEP',en:'01 — CONCEPT MAP'},cmapH:{bm:'Enam teras laman TECC, empat komponen wajib',en:'Six pillars of the TECC site, four mandatory components'},
 cmapP:{bm:'Struktur ini mengikut Google Sites TECC anda. Pilih komponen wajib untuk melihat teras yang menyokongnya.',en:'This structure follows your TECC Google Site. Pick a mandatory component to see the pillars that support it.'},all:{bm:'Semua',en:'All'},
 tlK:{bm:'GARIS MASA 2026',en:'2026 TIMELINE'},tlH:{bm:'Aktiviti yang dikenal pasti, bulan demi bulan',en:'Identified activities, month by month'},
 tlP:{bm:'Aktiviti yang mempunyai bukti dalam Drive atau rekod tempahan.',en:'Activities with evidence in Drive or booking records.'},
 r2:{bm:'TECC 2.0',en:'TECC 2.0'},r4:{bm:'TECC 4.0',en:'TECC 4.0'},open:{bm:'Buka',en:'Open'},
 zK:{bm:'KAWASAN & CIRI PINTAR',en:'ZONES & SMART FEATURES'},zH:{bm:'Empat zon, satu aliran pembelajaran',en:'Four zones, one learning flow'},
 zP:{bm:'Klik zon untuk melihat fungsinya. Pelan lantai sebenar dipaparkan di bawah.',en:'Click a zone to see its role. The real floor plan is shown below.'},
 feat:{bm:'Ciri pintar',en:'Smart features'},dig:{bm:'Integrasi digital',en:'Digital integration'},
 vis:{bm:'Visi',en:'Vision'},mis:{bm:'Misi',en:'Mission'},obj:{bm:'Objektif TECC',en:'TECC objectives'},
 srcN:{bm:'Sumber kandungan: laporan Google Sites TECC 2025 anda (konsep, bukan statistik 2026).',en:'Content source: your TECC 2025 Google Sites report (concept, not 2026 statistics).'},
 ttK:{bm:'JADUAL WAKTU INTERAKTIF',en:'INTERACTIVE TIMETABLE'},ttH:{bm:'Bila TECC 2.0 digunakan untuk PdP',en:'When TECC 2.0 is used for classes'},
 ttP:{bm:'Klik atau tap blok untuk butiran. Jalur bergaris ialah ko-kurikulum Rabu (bertindih dengan PdP tidak dikira dua kali).',en:'Click or tap a block for details. The hatched band is Wednesday co-curricular (overlap with classes is not double counted).'},
 hrs:{bm:'jam',en:'h'},pick:{bm:'Pilih satu blok dalam jadual.',en:'Pick a block in the timetable.'},grp:{bm:'Kumpulan',en:'Group'},slot:{bm:'Slot',en:'Slots'},
 mdK:{bm:'MODUL PdP TECCgogy',en:'TECCgogy TEACHING MODULES'},mdH:{bm:'Lima modul pengajaran berasaskan TECC',en:'Five TECC-based teaching modules'},
 mdP:{bm:'Tajuk modul daripada laporan konsep anda. Dokumen modul penuh dan bukti pelaksanaan 2026 perlu dilampirkan.',en:'Module titles from your concept report. Full module documents and 2026 implementation evidence still need attaching.'},
 mdS:{bm:'Perlu dilampirkan',en:'To attach'},
 stat1:{bm:'komponen wajib',en:'mandatory components'},stat2:{bm:'ruang dilaporkan',en:'spaces reported'},stat3:{bm:'tempahan TECC 4.0',en:'TECC 4.0 bookings'},stat4:{bm:'aktiviti direkod',en:'activities recorded'},stat5:{bm:'item bukti & lampiran',en:'evidence & attachment items'},
 rbK:{bm:'RUBRIK PENARAFAN BINTANG',en:'STAR RATING RUBRIC'},rbH2:{bm:'Tiga elemen penarafan TECC 2.0',en:'The three TECC 2.0 rating elements'},rbH4:{bm:'Empat elemen penarafan TECC 4.0',en:'The four TECC 4.0 rating elements'},see:{bm:'Lihat bahagian',en:'See section'},rbR:{bm:'Kesediaan bukti (berpemberat)',en:'Evidence readiness (weighted)'},pol:{bm:'Dasar pusat TECC (BIPD)',en:'TECC central policy (BIPD)'},i2K:{bm:'IMMERSIVE INVESTIGATION (I2)',en:'IMMERSIVE INVESTIGATION (I2)'},i2H:{bm:'Empat jenis aktiviti imersif',en:'Four types of immersive activity'},i2P:{bm:'Jenis I2 dalam garis panduan TECC 4.0, sebagai rujukan untuk memadankan aktiviti 2026.',en:'I2 types in the TECC 4.0 guideline, as a reference for matching 2026 activities.'},zoom:{bm:'Tutup',en:'Close'},mon:['Jan','Feb','Mac','Apr','Mei','Jun','Jul','Ogos','Sep','Okt','Nov','Dis'],monE:['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']};
const u=k=>L(U[k]);const mon=m=>(LG==='en'?U.monE:U.mon)[m-1];
const head=(k,h,p)=>'<div class="wrap"><span class="kicker">'+esc(u(k))+'</span><h2>'+esc(u(h))+'</h2>'+(p?'<p class="lead">'+esc(u(p))+'</p>':'')+'</div>';
const state={el:0,comp:'all',room:'all',zone:0,sess:'dec26',ttSel:null,vm:'vis',obj:0,mod:null};
function heroStats(){const el=$('#heroStats');if(!el)return;
 const s=[[4,'stat1'],[2,'stat2'],[D.tecc4.summary?D.tecc4.summary.total||63:63,'stat3'],[D.activities.length,'stat4'],[D.register.length,'stat5']];
 el.innerHTML=s.map(x=>'<div class="hs rv"><b data-count="'+x[0]+'">'+x[0]+'</b><span>'+esc(u(x[1]))+'</span></div>').join('')}
function cmap(){const el=$('#cmap');if(!el)return;
 const comps=c=>c.id==='sm'?['c2','c3']:[c.comp];
 const chips='<div class="chips" role="group"><button class="chip'+(state.comp==='all'?' on':'')+'" data-comp="all">'+esc(u('all'))+'</button>'+['c1','c2','c3','c4'].map(k=>'<button class="chip'+(state.comp===k?' on':'')+'" data-comp="'+k+'">'+esc(L(D.ui[k]))+'</button>').join('')+'</div>';
 el.innerHTML=head('cmapK','cmapH','cmapP')+'<div class="wrap">'+chips+'<div class="cmap-grid">'+D.cmap.map((c,i)=>{const cs=comps(c),dim=state.comp!=='all'&&!cs.includes(state.comp);
  return '<article class="cmcard rv'+(dim?' dim':'')+'" style="--i:'+i+'"><span class="cmnum">0'+(i+1)+'</span><h3>'+esc(L(c.name))+'</h3><p>'+esc(L(c.desc))+'</p><div class="cmtags">'+cs.map(k=>'<span class="badge ready">'+esc(L(D.ui[k]))+'</span>').join('')+'</div><div class="cmlinks">'+c.links.map(l=>'<a href="'+l[0]+'">'+esc(L(l[1]))+' ↗</a>').join('')+'</div></article>'}).join('')+'</div></div>';
 $$('.chip',el).forEach(b=>b.onclick=()=>{state.comp=b.dataset.comp;cmap();reveal()})}
function origin(){const IM={p1:['assets/images/activity/p1-pemasangan-pelekat-1.webp','assets/images/activity/p1-pemasangan-pelekat-2.webp'],c21:['assets/images/activity/c21-kick-off.webp'],c9:['assets/images/activity/c9-simlab-kumpulan-19ogos.webp','assets/images/activity/c9-simlab-persediaan-vr.webp','assets/images/activity/c9-simlab-kumpulan-akhir.webp'],c22:['assets/images/activity/c22-bilik-sebelum.webp','assets/images/activity/c22-pemasang-rak.webp','assets/images/activity/c22-pasukan-pemasang.webp']};
 const o=D.activities.filter(a=>a.room==='tecc4'&&/^2025-/.test(a.sort||'')).sort((a,b)=>a.sort<b.sort?-1:1);if(!o.length)return '';
 const T={bm:['2025 · Permulaan','Permulaan perjalanan TECC 4.0: dari Kick Off hingga pemasangan peralatan dan latihan','Asas pembangunan 2025, bukan penggunaan 2026. Jam ikut rekod dalam EyeZ Activity Log.'],en:['2025 · The beginning','How TECC 4.0 began: from Kick Off to equipment installation and training','2025 foundation, not 2026 usage. Hours follow the EyeZ Activity Log.']}[LG==='en'?'en':'bm'];
 return '<div class="origin"><span class="kicker">'+esc(T[0])+'</span><h3>'+esc(T[1])+'</h3><ol class="tl tl-origin">'+o.map((a,i)=>'<li class="tli rv tecc4" style="--i:'+(i%6)+'"><span class="tlm">'+mon(+a.sort.slice(5,7))+' 25</span><div class="tlc"><small>'+esc(L(a.date))+(a.h?' · '+a.h+' '+(LG==='en'?'h':'j'):'')+'</small><b>'+esc(L(a.title))+'</b><p>'+esc(L(a.note))+'</p>'+(IM[a.id]?'<div class="orig-ph">'+IM[a.id].map(f=>'<img src="'+f+'" alt="'+esc(L(a.title))+'" decoding="async">').join('')+'</div>':'')+'</div></li>').join('')+'</ol><p class="small muted">'+esc(T[2])+'</p></div>'}
function timeline(){const el=$('#timeline')||$('#roomtl');if(!el)return;const fixed=el.dataset.room;const rm=fixed||state.room;
 const rooms=[['all',u('all')],['tecc2',u('r2')],['tecc4',u('r4')]];
 const items=D.activities.filter(a=>(rm==='all'||a.room===rm)&&/^2026-(0[1-9]|1[0-2])/.test(a.sort||'')).sort((a,b)=>a.sort<b.sort?-1:1);
 el.innerHTML=head('tlK','tlH','tlP')+'<div class="wrap">'+(fixed?'':'<div class="chips" role="group">'+rooms.map(r=>'<button class="chip'+(state.room===r[0]?' on':'')+'" data-room="'+r[0]+'">'+esc(r[1])+'</button>').join('')+'</div>')
 +(rm==='tecc4'?origin():'')+'<ol class="tl">'+items.map((a,i)=>{const m=+a.sort.slice(5,7);return '<li data-activity="'+esc(a.id)+'" class="tli rv '+a.room+'" style="--i:'+(i%6)+'"><span class="tlm">'+mon(m)+'</span><div class="tlc"><small>'+esc(L(a.date))+'</small><b>'+esc(L(a.title))+'</b><p>'+esc(L(a.note))+'</p></div></li>'}).join('')+'</ol></div>';
 $$('.chip[data-room]',el).forEach(b=>b.onclick=()=>{state.room=b.dataset.room;timeline();reveal()})}
function vmBlock(C){return '<div class="vm"><div class="chips" role="group"><button class="chip'+(state.vm==='vis'?' on':'')+'" data-vm="vis">'+esc(u('vis'))+'</button><button class="chip'+(state.vm==='mis'?' on':'')+'" data-vm="mis">'+esc(u('mis'))+'</button></div><p class="vmtext">'+esc(L(state.vm==='vis'?C.vision:C.mission))+'</p></div>'
 +'<h3 class="sub">'+esc(u('obj'))+'</h3><ol class="objs">'+C.objectives.map((o,i)=>'<li class="'+(state.obj===i?'on':'')+'"><button data-o="'+i+'" aria-expanded="'+(state.obj===i)+'"><b>'+(i+1)+'</b><span>'+esc(L(o))+'</span></button></li>').join('')+'</ol>'+'<p class="small muted">'+esc(u('srcN'))+'</p>'}
function zones(){const el=$('#zones');if(!el)return;const C=D.concept;const z=C.zones[state.zone];
 const pos=['zx','zc','zp','zt'];
 el.innerHTML=head('zK','zH','zP')+'<div class="wrap"><div class="zonewrap"><div class="plan" role="tablist">'+C.zones.map((q,i)=>'<button role="tab" aria-selected="'+(i===state.zone)+'" class="zone '+pos[i]+' '+q.c+(i===state.zone?' on':'')+'" data-z="'+i+'"><span>'+q.icon+'</span><b>'+esc(L(q.name))+'</b></button>').join('')+'<i class="screen">Smart TV</i></div>'
 +'<div class="zdetail" aria-live="polite"><span class="zbig '+z.c+'">'+z.icon+'</span><h3>'+esc(L(z.name))+'</h3><p>'+esc(L(z.desc))+'</p></div></div>'
 +'<h3 class="sub">'+esc(u('feat'))+'</h3><div class="featgrid">'+C.features.map(f=>'<div class="feat rv"><span>'+f.icon+'</span><b>'+esc(L(f.name))+'</b><p>'+esc(L(f.desc))+'</p></div>').join('')+'</div>'
 +'<h3 class="sub">'+esc(u('dig'))+'</h3><div class="chips static">'+C.digital.map(d=>'<span class="chip tool">'+esc(L(d))+'</span>').join('')+'</div>'

 +'</div>';
 const vmh=vmBlock(C);let host=$('#v23vm');
 if(!host&&document.body.classList.contains('report-2')&&$('#profile .wrap')){host=document.createElement('div');host.id='v23vm';host.className='wrap v23-vm';$('#profile .wrap').after(host)}
 if(host)host.innerHTML=vmh;else el.querySelector('.wrap').insertAdjacentHTML('beforeend',vmh);
 $$('[data-z]',el).forEach(b=>b.onclick=()=>{state.zone=+b.dataset.z;zones();reveal()});
 $$('[data-vm]',host||el).forEach(b=>b.onclick=()=>{state.vm=b.dataset.vm;zones();reveal()});
 $$('[data-o]',host||el).forEach(b=>b.onclick=()=>{state.obj=+b.dataset.o;zones();reveal()})}
const PROG={DKA:'#1b6b5a',DKM:'#6d3fc0',DEQ:'#b4440f',DEG:'#9a2f6b',DSB:'#1f5fae',DET:'#7a5c00',DAT:'#3a6b1f',DPR:'#a1301f',DSK:'#4b4b4b'};const progOf=c=>String(c).slice(0,3);
function timetable(){const el=$('#timetable');if(!el)return;const T=D.timetable,S=T.sessions[state.sess],blocks=S.blocks,sel=state.ttSel;
 const tr=(bm,en)=>LG==='en'?en:bm,hrs=b=>b[5]??Array.from({length:b[2]-b[1]+1},(_,i)=>b[1]+i).filter(i=>!['B','L'].includes(T.cols[i])).length;
 const endTime=b=>String(+T.times[b[2]].split(':')[0]+1).padStart(2,'0')+':'+T.times[b[2]].split(':')[1];
 const groups=new Set(blocks.flatMap(b=>b[3].split('/').map(x=>x.trim()))),hours=blocks.reduce((n,b)=>n+hrs(b),0);
 const perDay=T.days.map((_,d)=>blocks.filter(b=>b[0]===d).reduce((a,b)=>a+hrs(b),0)),mx=Math.max(...perDay,1);
 const hasCell=(d,c)=>blocks.findIndex(b=>b[0]===d&&c>=b[1]&&c<=b[2]);
 let grid='<div class="ttgrid" style="--cols:'+T.cols.length+'"><span class="tth"></span>'+T.cols.map((c,i)=>'<span class="tth'+(['B','L'].includes(c)?' brk':'')+'">'+(c==='B'?tr('Rehat','Break'):c==='L'?tr('Makan','Lunch'):c)+'<small>'+T.times[i]+'</small></span>').join('');
 T.days.forEach((dn,d)=>{grid+='<span class="ttd">'+esc(L(dn))+'</span>';T.cols.forEach((c,ci)=>{if(['B','L'].includes(c)){grid+='<span class="ttc brk"></span>';return}const bi=hasCell(d,ci),ko=state.sess==='jul26'&&d===T.ko.day&&ci>=T.ko.from&&ci<=T.ko.to;
 if(bi>=0){const b=blocks[bi];grid+='<button type="button" class="ttc busy'+(sel===bi?' sel':'')+'" style="--tc:'+(PROG[progOf(b[3])]||'#1b6b5a')+'" data-b="'+bi+'" aria-label="'+esc(L(dn)+' '+b[3])+'">'+(ci===b[1]?'<b>'+esc(b[3])+'</b>':'')+'</button>'}
 else if(state.sess==='dec26'&&d===2&&ci>=7&&ci<=9){grid+='<span class="ttc t43-koko" title="'+tr('Kokurikulum 14:15–17:15','Co-curricular 14:15–17:15')+'">'+(ci===8?tr('Koko','Co-curr.'):'')+'</span>'}
 else if(state.sess==='dec26'&&d===4&&ci>=7&&ci<=9){const f=ci===7?'25%':'0%',to=ci===9?'25%':'100%';grid+='<span class="ttc t43-maint" style="--from:'+f+';--to:'+to+'" title="'+tr('Penyelenggaraan 14:30–16:30','Maintenance 14:30–16:30')+'">'+(ci===8?tr('Senggara','Maint.'):'')+'</span>'}
 else grid+='<span class="ttc'+(ko?' ko':'')+'"></span>'})});grid+='</div>';
 let det='<p class="muted">'+esc(u('pick'))+'</p>';if(sel!=null&&blocks[sel]){const b=blocks[sel];det='<h4>'+esc(b[3])+'</h4><p>'+esc(L(T.days[b[0]]))+' · '+T.times[b[1]]+'–'+endTime(b)+'</p><p>'+esc((b[4]||'')+(b[6]?' *':''))+' · '+hrs(b)+' '+esc(u('hrs'))+'</p>'+(b[7]?'<p class="small">'+esc(b[7])+'</p>':'')}
 const keys=['dec26','jul26','jan26'].filter(k=>T.sessions[k]);
 const isLatest=state.sess==='dec26';
 el.innerHTML='<div class="wrap"><h2>'+tr('Jadual PdP 2026','2026 teaching timetables')+'</h2><div class="t42-stats">'+[['29',tr('Kod kelas unik sepanjang 2026','Distinct class codes in 2026')],['3',tr('Sesi akademik','Academic sessions')],[hours,tr('Jam seminggu · sesi dipilih','Hours/week · selected session')],[groups.size,tr('Kumpulan · sesi dipilih','Groups · selected session')]].map(r=>'<div><strong>'+r[0]+'</strong><span>'+r[1]+'</span></div>').join('')+'</div><div class="chips" role="group">'+keys.map(k=>'<button type="button" class="chip'+(state.sess===k?' on':'')+'" aria-pressed="'+(state.sess===k)+'" data-s="'+k+'">'+esc(L(T.sessions[k].label))+'</button>').join('')+'</div><p class="small muted">'+esc(L(S.source))+'</p><div class="ttscroll">'+grid+'</div>'+(isLatest?'<p class="small muted">'+tr('Blok hijau: Kokurikulum Rabu 14:15–17:15 (3 j). Blok amber: Penyelenggaraan Jumaat 14:30–16:30 (2 j). 20 jam diperuntukkan seminggu, termasuk 15 jam PdP.','Green block: Wednesday co-curricular 14:15–17:15 (3 h). Amber block: Friday maintenance 14:30–16:30 (2 h). 20 hours allocated weekly, including 15 teaching hours.')+'</p>':'')+'<div class="ttside"><div class="ttdet" aria-live="polite">'+det+'</div><div class="ttbars">'+T.days.map((dn,d)=>'<div class="tb"><span>'+esc(L(dn))+'</span><i style="--w:'+(100*perDay[d]/mx)+'%"></i><b>'+perDay[d]+' '+esc(u('hrs'))+'</b></div>').join('')+'</div></div><h3>'+tr('Senarai kelas berjadual','Scheduled class list')+'</h3><div class="tablewrap"><table><thead><tr>'+[tr('Hari','Day'),tr('Masa','Time'),tr('Kelas','Class'),tr('Kod kursus','Course code'),tr('Jam/minggu','Hours/week')].concat(isLatest?[tr('Pensyarah','Lecturer code')]:[]).map(x=>'<th>'+x+'</th>').join('')+'</tr></thead><tbody>'+blocks.map(b=>'<tr><td>'+esc(L(T.days[b[0]]))+'</td><td>'+T.times[b[1]]+'–'+endTime(b)+'</td><td><b>'+esc(b[3])+'</b></td><td>'+esc((b[4]||'—')+(b[6]?' *':''))+'</td><td>'+hrs(b)+'</td>'+(isLatest?'<td>'+esc(b[7])+'</td>':'')+'</tr>').join('')+'</tbody></table></div><p class="small muted">'+esc(L(T.note))+(state.sess==='jul26'?' '+esc(L(T.ko.label)):'')+'</p>'+(isLatest?'<p><a class="pillink" target="_blank" rel="noopener" href="assets/images/jadual-tecc-dec-2026.webp">'+tr('Lihat jadual terkini (23 Dis 2026)','View latest timetable (23 Dec 2026)')+' ↗</a></p>':'')+'</div>';
 $$('[data-s]',el).forEach(b=>b.onclick=()=>{state.sess=b.dataset.s;state.ttSel=null;timetable()});$$('[data-b]',el).forEach(b=>b.onclick=()=>{state.ttSel=+b.dataset.b;timetable()})}
function modules(){const el=$('#modules');if(!el)return;
 el.innerHTML=head('mdK','mdH','mdP')+'<div class="wrap"><div class="mods">'+D.concept.modules.map((m,i)=>'<button class="mod rv'+(state.mod===i?' on':'')+'" data-m="'+i+'" style="--i:'+i+'"><span class="mn">'+m.n+'</span><b>'+esc(L(m.name))+'</b><small class="badge pending">'+esc(u('mdS'))+'</small></button>').join('')+'</div></div>';
 $$('[data-m]',el).forEach(b=>b.onclick=()=>{state.mod=state.mod===+b.dataset.m?null:+b.dataset.m;modules();reveal()})}
function rubric(){const el=$('#rubric');if(!el)return;const room=el.dataset.room,R=D.rubric[room];if(!R)return;
 const ei=Math.min(state.el,R.els.length-1);const E=R.els[ei];
 const st={ready:'ready',partial:'partial',pending:'pending'};
 const tot=R.els.reduce((a,e)=>a+e.w,0);
 const share=k=>{let m=0;R.els.forEach(e=>{const tm=e.items.reduce((a,i)=>a+i.mk,0);e.items.forEach(i=>{if(i.st===k)m+=e.w*i.mk/tm})});return Math.round(m)};
 const rd=share('ready'),pt=share('partial');
 el.innerHTML='<div class="wrap"><span class="kicker">'+esc(u('rbK'))+'</span><h2>'+esc(u(room==='tecc4'?'rbH4':'rbH2'))+'</h2><p class="lead">'+esc(L(R.src))+'</p>'
 +'<div class="elbar" role="tablist">'+R.els.map((e,i)=>'<button role="tab" aria-selected="'+(i===ei)+'" class="elseg c'+i+(i===ei?' on':'')+'" style="flex:'+e.w+'" data-el="'+i+'"><b>'+e.w+'%</b><span>'+esc(L(e.n))+'</span></button>').join('')+'</div>'
 +'<div class="rbitems">'+E.items.map(i=>'<div class="rbi"><div><b>'+esc(L(i.n))+'</b>'+(i.link?'<a href="'+esc(room==='tecc4'&&location.pathname.endsWith('panduan.html')&&i.link.startsWith('#')?'tecc4.html'+i.link:i.link)+'">'+esc(u('see'))+' ↗</a>':'')+(i.evidence?'<small class="rubric-evidence">'+esc(L(i.evidence))+'</small>':'')+'</div><span class="mk">'+i.mk+'</span><span class="badge '+i.st+'">'+esc(L(D.ui[i.st]))+'</span></div>').join('')+'</div>'
 +'<div class="ready"><div class="rbar"><i class="r" style="--w:'+rd+'%"></i><i class="p" style="--w:'+pt+'%"></i></div><p>'+esc(u('rbR'))+': <b>'+rd+'%</b> '+esc(L(D.ui.ready))+' · <b>'+pt+'%</b> '+esc(L(D.ui.partial))+'</p></div>'
 +(room==='tecc2'?'<h3 class="sub">'+esc(u('pol'))+'</h3><ul class="pol">'+D.rubric.policy2.map(p=>'<li>'+esc(L(p))+'</li>').join('')+'</ul>':'')
 +'<p class="small muted">'+esc(room==='tecc4'? (LG==='en'?'Evidence availability; not an official star-rating result.':'Kesediaan dokumen bukti, bukan keputusan penarafan bintang rasmi.') : L(R.note||D.rubric.note))+'</p></div>';
 $$('[data-el]',el).forEach(b=>b.onclick=()=>{state.el=+b.dataset.el;rubric()})}
function i2(){const el=$('#i2');if(!el)return;
 el.innerHTML='<div class="wrap"><span class="kicker">'+esc(u('i2K'))+'</span><h2>'+esc(u('i2H'))+'</h2><p class="lead">'+esc(u('i2P'))+'</p><div class="featgrid">'+D.rubric.i2.map((x,i)=>'<div class="feat rv" style="--i:'+i+'"><span class="tech">'+esc(x.tech)+'</span><b>'+esc(L(x.t))+'</b><p>'+esc(L(x.d))+'</p></div>').join('')+'</div><p class="small muted">'+esc(L(D.rubric.srcg))+'</p></div>'}
function archi(){const el=$('#innovation');if(!el)return;const A=D.archi;
 el.innerHTML='<div class="wrap"><span class="kicker">'+esc(u('inK'))+'</span><h2>'+esc(A.name)+'</h2><p class="lead">'+esc(L(A.tag))+'</p><div class="archi"><div class="factgrid">'+A.facts.map(f=>'<div class="fact"><small>'+esc(L(f[0]))+'</small><strong>'+esc(L(f[1]))+'</strong></div>').join('')+'</div>'
 +'<div class="herostats astats">'+A.stats.map(s=>'<div class="hs"><b>'+esc(s[0])+'</b><span>'+esc(L(s[1]))+'</span></div>').join('')+'</div>'

 +'<div class="note">'+esc(L(A.design))+'</div><div class="chips static">'+A.elems.map(x=>'<span class="chip tool">'+esc(L(x))+'</span>').join('')+'</div>'
+(A.course?'<h3 class="subh">'+esc(L(A.course.title))+'</h3><div class="factgrid">'+A.course.rows.map(f=>'<div class="fact"><small>'+esc(L(f[0]))+'</small><strong>'+esc(L(f[1]))+'</strong></div>').join('')+'</div><div class="cmlinks">'+A.course.links.map(l=>'<a href="'+l[0]+'" target="_blank" rel="noopener">'+esc(L(l[1]))+' ↗</a>').join('')+'</div>':'')
 +(A.fb?'<h3 class="subh">'+esc(L(A.fb.title))+'</h3><div class="herostats astats">'+A.fb.stats.map(s=>'<div class="hs"><b>'+esc(s[0])+'</b><span>'+esc(L(s[1]))+'</span></div>').join('')+'</div><div class="fbdims">'+A.fb.dims.map(d=>'<div class="fbd"><span>'+esc(L(d[0]))+'</span><i style="--w:'+(d[1]/5*100).toFixed(0)+'%"></i><b>'+d[1].toFixed(2)+'</b></div>').join('')+'</div><div class="note">'+esc(L(A.fb.sug))+'</div><p class="small muted">'+esc(L(A.fb.note))+'</p>':'')
 +'<div class="cmlinks">'+A.links.map(l=>'<a href="'+l[0]+'" target="_blank" rel="noopener">'+esc(L(l[1]))+' ↗</a>').join('')+'<a href="lampiran.html#register">'+esc(u('see'))+' ↗</a></div><p class="small muted">'+esc(L(A.note))+'</p></div></div>'}
function intents(){const el=$('#intents');if(!el)return;
 el.innerHTML='<span class="kicker">'+esc(u('inQ'))+'</span><h2>'+esc(u('inH'))+'</h2><div class="intgrid">'+D.intents.map((x,i)=>'<article class="intent rv" style="--i:'+i+'"><span class="ico">'+x.i+'</span><h3>'+esc(L(x.t))+'</h3><p>'+esc(L(x.d))+'</p><div class="cmlinks">'+x.l.map(l=>'<a class="pillink" href="'+l[0]+'">'+esc(L(l[1]))+' →</a>').join('')+'</div></article>').join('')+'</div>'}
function compare(){const el=$('#compare');if(!el)return;
 el.innerHTML='<span class="kicker">'+esc(u('cpK'))+'</span><h2>'+esc(u('cpH'))+'</h2><p class="lead">'+esc(u('cpP'))+'</p><div class="cmp"><div class="cmph"><span></span><b class="a">TECC 2.0<small>'+esc(u('cp2'))+'</small></b><b class="c">TECC 4.0<small>'+esc(u('cp4'))+'</small></b></div>'+D.compare.map((r,i)=>'<div class="cmpr rv" style="--i:'+(i%4)+'"><span class="k">'+esc(L(r.k))+'</span><p class="a"><em>TECC 2.0</em>'+esc(L(r.a))+'</p><p class="c"><em>TECC 4.0</em>'+esc(L(r.c))+'</p></div>').join('')+'</div>'}
function roomStats(){const el=$('#roomStats');if(!el)return;const r=el.dataset.room;
 const acts=D.activities.filter(a=>a.room===r).length,ev=D.register.filter(x=>x.room===r||x.room==='both').length;
 const s=r==='tecc2'?[[D.concept.zones.length,'rs_z'],[D.concept.modules.length,'rs_m'],[acts,'stat4'],[ev,'stat5']]:[[63,'stat3'],[57,'rs_ap'],[7,'rs_d'],[acts,'stat4'],[ev,'stat5']];
 el.innerHTML=s.map(x=>'<div class="hs rv"><b data-count="'+x[0]+'">'+x[0]+'</b><span>'+esc(u(x[1]))+'</span></div>').join('')}
const mins=s=>{const m=String(s).match(/(\d+)j(?:\s*(\d+)m)?/);return m?(+m[1])*60+(+(m[2]||0)):0};
function chapters(){const el=$('#chapters');if(!el)return;
 el.innerHTML='<span class="kicker">'+esc(u('chK'))+'</span><h2>'+esc(u('chH'))+'</h2><p class="lead">'+esc(u('chP'))+'</p><div class="chmatrix">'+D.chapters.map((c,i)=>'<div class="chrow rv" style="--i:'+(i%4)+'"><span class="chn">'+c.n+'</span><div class="chd"><b>'+esc(L(c.t))+'</b><small>'+esc(L(c.d))+'</small></div><div class="chl"><a class="pillink t2" href="tecc2.html#ch-'+c.id+'">TECC 2.0</a><a class="pillink t4" href="tecc4.html#ch-'+c.id+'">TECC 4.0</a></div></div>').join('')+'</div>'}
function dash(){const el=$('#dash');if(!el)return;const r=el.dataset.room;let html='';
 if(r==='tecc4'){const t=D.tecc4,S=t.summary,mx=Math.max(...t.resources.map(x=>mins(x.hours)),1);
  html+='<div class="herostats">'+[[S.total,u('stat3')],[S.approved,u('rs_ap')],[S.hours,u('dhrs')],[t.deptAll.length,u('rs_d')],[S.cancelled+' / '+S.pending,u('dcp')]].map(x=>'<div class="hs"><b>'+esc(String(x[0]).replace(/(\d)j/,LG==='en'?'$1h':'$1j'))+'</b><span>'+esc(x[1])+'</span></div>').join('')+'</div>';
  html+='<div class="dgrid"><div class="dcard"><h3>'+esc(u('dres'))+'</h3>'+t.resources.map(x=>'<div class="barrow"><span>'+esc(x.name)+'</span><div class="bartrack"><div class="barfill" style="width:'+(100*mins(x.hours)/mx)+'%"></div></div><b>'+x.approved+' · '+esc(LG==='en'?x.hours.replace(/(\d)j/g,'$1h'):x.hours)+'</b></div>').join('')+'</div>'
  +'<div class="dcard"><h3>'+esc(u('ddep'))+'</h3>'+t.departments.map(x=>'<div class="barrow"><span>'+esc(x.name)+'</span><div class="bartrack"><div class="barfill v" style="width:'+(100*x.bookings/28)+'%"></div></div><b>'+x.bookings+'</b></div>').join('')+'<p class="small muted">'+esc(t.deptAll.join(', '))+'</p></div>'
  +'<div class="dcard wide"><h3>'+esc(u('dmon'))+'</h3><div class="months">'+t.monthly.map(x=>{let bar,txt;if(x.state==='known'){bar='<div class="bartrack"><div class="barfill" style="width:'+(100*x.bookings/Math.max(...t.monthly.map(m=>m.bookings||0),1))+'%"></div></div>';txt='<b>'+x.bookings+' · '+esc(LG==='en'?x.hours.replace(/(\d)j/g,'$1h'):x.hours)+'</b>'}else if(x.state==='pending'){bar='<div class="bartrack hatch"></div>';txt='<span class="muted">'+esc(L(D.ui.pend_split))+'</span>'}else{bar='<div class="bartrack empty"></div>';txt='<span class="muted">'+esc(L(D.ui[x.state==='outside'?'outside':'norec']))+'</span>'}return '<div class="monthrow"><span>'+mon(x.m)+'</span>'+bar+'<div class="mtxt">'+txt+'</div></div>'}).join('')+'</div></div></div>'}
 else{const S=D.timetable.sessions.jan26,perDay=D.timetable.days.map((_,d)=>S.blocks.filter(b=>b[0]===d).reduce((a,b)=>a+(b[5]??(b[2]-b[1]+1)),0)),mx=Math.max(...perDay);
  const ex=D.tecc2.monthly.map(x=>x.extra||0),exT=ex.reduce((a,b)=>a+b,0),acts=D.activities.filter(a=>a.room==='tecc2').length;
  html+='<div class="herostats">'+[[D.concept.zones.length,u('rs_z')],[D.concept.modules.length,u('rs_m')],[acts,u('stat4')],[D.tecc2.summary.total+' '+(LG==='en'?'h':'j'),u('dtot')],[D.tecc2.summary.factor+'%',u('dfa')],[D.register.filter(x=>x.room==='tecc2'||x.room==='both').length,u('stat5')]].map(x=>'<div class="hs"><b>'+esc(x[0])+'</b><span>'+esc(x[1])+'</span></div>').join('')+'</div>';
  html+='<div class="dgrid"><div class="dcard"><h3>'+esc(u('dday'))+'</h3>'+D.timetable.days.map((dn,d)=>'<div class="barrow"><span>'+esc(L(dn))+'</span><div class="bartrack"><div class="barfill" style="width:'+(100*perDay[d]/mx)+'%"></div></div><b>'+perDay[d]+' '+esc(u('hrs'))+'</b></div>').join('')+'<p class="small muted">'+esc(u('dnote'))+'</p></div>'
  +'<div class="dcard"><h3>'+esc(u('dext'))+'</h3>'+D.tecc2.monthly.map(x=>'<div class="barrow"><span>'+mon(x.m)+'</span><div class="bartrack">'+(x.extra?'<div class="barfill v" style="width:'+(100*x.extra/Math.max(...ex))+'%"></div>':'')+'</div><b>'+(x.extra?x.extra+' '+esc(u('hrs')):'—')+'</b></div>').join('')+'</div></div>'}
 el.innerHTML=html+(r==='tecc4'?'':'<p class="small muted">'+esc(L(D.rubric[r].note||D.rubric.note))+'</p>')}
function admin(){const el=$('#admin');if(!el||el.dataset.static==='true')return;const r=el.dataset.room,E=D.rubric[r].els[1];
 el.innerHTML='<h3 class="sub">'+esc(L(E.n))+' · '+E.w+'%</h3><div class="rbitems">'+E.items.map(i=>'<div class="rbi"><div><b>'+esc(L(i.n))+'</b>'+(i.link?'<a href="'+i.link+'">'+esc(u('see'))+' ↗</a>':'')+'</div><span class="mk">'+i.mk+'</span><span class="badge '+i.st+'">'+esc(L(D.ui[i.st]))+'</span></div>').join('')+'</div>'}
function analysis(){const el=$('#analysis');if(!el)return;const r=el.dataset.room;
 el.innerHTML='<h3 class="sub">'+esc(u('anK'))+'</h3><ul class="finds">'+D.analysis[r].map(x=>'<li class="rv">'+esc(L(x))+'</li>').join('')+'</ul>'+(r==='tecc4'?'':'<h3 class="sub">'+esc(u('anS'))+'</h3><div class="status-strip" data-status-strip="'+r+'"></div>')}
function improve(){const el=$('#improve');if(!el||el.dataset.static==='true')return;const r=el.dataset.room;
 const rows=[];D.rubric[r].els.forEach(e=>e.items.forEach(i=>{if(i.st==='ready')return;const hi=i.st==='pending'&&(e.w*i.mk>=800);rows.push({n:i.n,e:e.n,st:i.st,p:hi?0:i.st==='pending'?1:2,link:i.link})}));rows.sort((a,b)=>a.p-b.p);
 const pl=['hi','mid','lo'],pt=[u('pHi'),u('pMid'),u('pLo')];
 el.innerHTML='<h3 class="sub">'+esc(u('imK'))+'</h3><div class="tablewrap"><table><thead><tr><th>'+esc(u('imA'))+'</th><th>'+esc(u('imE'))+'</th><th>'+esc(u('imP'))+'</th><th>'+esc(u('imS'))+'</th></tr></thead><tbody>'+rows.map(x=>'<tr><td><b>'+esc(L(x.n))+'</b>'+(x.link?' <a class="inl" href="'+x.link+'">↗</a>':'')+'</td><td>'+esc(L(x.e))+'</td><td><span class="prio '+pl[x.p]+'">'+esc(pt[x.p])+'</span></td><td><span class="badge '+x.st+'">'+esc(L(D.ui[x.st]))+'</span></td></tr>').join('')+'</tbody></table></div>'
 +'<h3 class="sub">'+esc(u('imC'))+'</h3><ol class="objs">'+D.improve[r].map((x,i)=>'<li><button type="button" tabindex="-1"><b>'+(i+1)+'</b><span>'+esc(L(x))+'</span></button></li>').join('')+'</ol><p class="small muted">'+esc(u('imN'))+'</p>'}
const v60groups=[
 {id:'governance',b:'Panduan & tadbir urus',e:'Guidelines & governance',tone:'#c7b2f4',match:x=>['l_guide','l_gp2','l_g2','l_edu','l_carta_tecc2_2026','l_carta_tecc2_asal_signed','v59_jkm_kpi'].includes(x.id)},
 {id:'usage',b:'Jadual & rekod penggunaan',e:'Timetables & usage records',tone:'#80d9b9',match:x=>['l_jan','l_aug','l_ebook','l_stat','l_takwim_elearning_2026'].includes(x.id)||['sched','record'].includes(x.kind)},
 {id:'teaching',b:'PdP, RMS & platform digital',e:'Teaching, RMS & digital platforms',tone:'#b6ff40',match:x=>x.id.startsWith('rms58_')||['l_cidos','l_micro','v59_cidos','v59_refresher','v59_jkm_cidos'].includes(x.id)},
 {id:'activity',b:'Dokumentasi aktiviti & latihan',e:'Activity & training documentation',tone:'#ff8370',match:x=>['l_muet','l_ph1','l_ph2','l_vid','l_f2','l_brief','new_a9','v59_chatbot'].includes(x.id)},
 {id:'publicity',b:'Hebahan & kolaborasi',e:'Publicity & collaboration',tone:'#80d9b9',match:x=>x.id.startsWith('fb_')||['l_site','portal_polipd_shout_tvet','v59_sols','v59_hebah'].includes(x.id)},
 {id:'department',b:'Eviden jabatan & KPI',e:'Departmental evidence & KPI',tone:'#c7b2f4',match:x=>x.id.startsWith('v59_dept_')||x.id==='v59_jmsk_kpi'},
 {id:'other',b:'Rujukan lain',e:'Other references',tone:'#e8f5ef',match:()=>true}
];
const v60filter={query:'',status:'all',open:new Set(['governance'])};
function attach60(el,rows){
 const t=(bm,en)=>LG==='en'?en:bm;
 const assigned=new Map(v60groups.map(g=>[g.id,[]]));
 rows.forEach(x=>assigned.get(v60groups.find(g=>g.match(x)).id).push(x));
 const groupMarkup=v60groups.filter(g=>assigned.get(g.id).length).map(g=>{
  const items=assigned.get(g.id);
  return '<details class="v60-group" data-group="'+g.id+'" style="--tone:'+g.tone+'"'+(v60filter.open.has(g.id)?' open':'')+'><summary><span>'+esc(t(g.b,g.e))+'</span><small>'+items.length+'</small></summary>'+
  items.map(x=>{
   const type=L(D.kinds[x.kind])||x.kind;
   const search=[x.title?.bm,x.title?.en,D.kinds[x.kind]?.bm,D.kinds[x.kind]?.en,x.note?.bm,x.note?.en].filter(Boolean).join(' ').toLocaleLowerCase();
   return '<div class="v60-doc" data-status="'+esc(x.status)+'" data-search="'+esc(search)+'"><div class="v60-docinfo"><b>'+esc(L(x.title))+'</b><span class="v60-kind">'+esc(type)+'</span></div><span class="badge '+esc(x.status)+'">'+esc(L(D.ui[x.status])||x.status)+'</span>'+(x.url?'<a class="v60-action" href="'+esc(x.url)+'" target="_blank" rel="noopener">'+esc(t('Buka','Open'))+' ↗</a>':'')+'</div>';
  }).join('')+'</details>';
 }).join('');
 el.innerHTML='<div class="v60-registry"><div class="v60-reghead"><div><h2>'+esc(t('Daftar bukti TECC 2.0','TECC 2.0 evidence register'))+'</h2><p>'+rows.length+' '+esc(t('dokumen mengikut kategori','documents by category'))+'</p></div><span class="badge ready" data-v60-count aria-live="polite"></span></div><div class="v60-searchbar"><label>'+esc(t('Carian dokumen','Search documents'))+'<input type="search" data-v60-search placeholder="'+esc(t('Tajuk, RMS, kata kunci…','Title, RMS, keyword…'))+'"></label><label>'+esc(t('Status','Status'))+'<select data-v60-status><option value="all">'+esc(t('Semua status','All statuses'))+'</option><option value="ready">'+esc(t('Sedia','Ready'))+'</option><option value="internal">'+esc(t('Rujukan','Reference'))+'</option></select></label></div>'+groupMarkup+'<p class="v60-empty" hidden>'+esc(t('Tiada dokumen sepadan dengan carian.','No documents match your search.'))+'</p><p class="v60-regfooter"><a class="pillink" href="lampiran.html?lang='+LG+'#register">'+esc(t('Daftar bukti keseluruhan','Full evidence register'))+' →</a></p></div>';
 const input=$('[data-v60-search]',el),select=$('[data-v60-status]',el),groups=$$('.v60-group',el);
 input.value=v60filter.query;select.value=v60filter.status;
 let filtering=false, wasFiltered=false;
 function apply(){
  const q=v60filter.query.trim().toLocaleLowerCase(),st=v60filter.status;filtering=!!q||st!=='all';let total=0;
  for(const g of groups){
   let n=0;for(const item of $$('.v60-doc',g)){const show=(!q||item.dataset.search.includes(q))&&(st==='all'||item.dataset.status===st);item.hidden=!show;if(show)n++;}
   total+=n;g.hidden=n===0;$('summary small',g).textContent=n;
   if(filtering)g.open=n>0;
   else if(wasFiltered)g.open=v60filter.open.has(g.dataset.group);
  }
  $('[data-v60-count]',el).textContent=total+' / '+rows.length;
  $('.v60-empty',el).hidden=total!==0;wasFiltered=filtering;
 }
 groups.forEach(g=>g.addEventListener('toggle',()=>{if(!filtering){if(g.open)v60filter.open.add(g.dataset.group);else v60filter.open.delete(g.dataset.group)}}));
 input.addEventListener('input',()=>{v60filter.query=input.value;apply()});
 select.addEventListener('change',()=>{v60filter.status=select.value;apply()});apply();
}
function attach(){const el=$('#attach');if(!el)return;const r=el.dataset.room;
 const rows=D.register.filter(x=>x.room===r||x.room==='both');
 if(r==='tecc2'){attach60(el,rows);return;}
 el.innerHTML='<div class="tablewrap"><table><thead><tr><th>'+esc(u('atD'))+'</th><th>'+esc(u('atT'))+'</th><th>'+esc(u('imS'))+'</th><th></th></tr></thead><tbody>'+rows.map(x=>'<tr><td><b>'+esc(L(x.title))+'</b></td><td>'+esc(L(D.kinds[x.kind]))+'</td><td><span class="badge '+x.status+'">'+esc(L(D.ui[x.status]))+'</span></td><td>'+(x.url?'<a class="inl" href="'+esc(x.url)+'" target="_blank" rel="noopener">'+esc(L(D.ui.open))+'</a>':'—')+'</td></tr>').join('')+'</tbody></table></div><p><a class="pillink" href="lampiran.html#register">'+esc(u('atAll'))+' →</a></p>'}
let io;function reveal(){if(!('IntersectionObserver' in window)){$$('.rv').forEach(e=>e.classList.add('in'));return}
 io=io||new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);$$('[data-count]',e.target).forEach(count)}}),{threshold:.12});
 $$('.rv:not(.in)').forEach(e=>io.observe(e))}
function count(el){const t=+el.dataset.count;if(matchMedia('(prefers-reduced-motion: reduce)').matches||el.dataset.done)return;el.dataset.done=1;let n=0;const st=performance.now();(function f(now){const p=Math.min(1,(now-st)/900);el.textContent=Math.round(t*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)})(st)}
function lightbox(){if(window.__lb)return;window.__lb=1;
 document.addEventListener('click',e=>{const a=e.target.closest('a[href$=".webp"],.evgrid img,.preview');if(!a)return;e.preventDefault();
  const src=a.tagName==='IMG'?a.getAttribute('src'):a.getAttribute('href');const o=document.createElement('div');o.className='lb';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');
  o.innerHTML='<button class="lbx" aria-label="'+esc(u('zoom'))+'">×</button><img alt="" src="'+esc(src)+'"/>';document.body.append(o);const x=$('.lbx',o);x.focus();
  const close=()=>{o.remove();document.removeEventListener('keydown',k)};const k=ev=>{if(ev.key==='Escape')close()};document.addEventListener('keydown',k);o.onclick=ev=>{if(ev.target===o||ev.target===x)close()}})}
const orig=window.TECC_RENDER;
window.TECC_RENDER=function(l){if(orig)orig(l);LG=l==='en'?'en':'ms';$$('[data-bm]').forEach(e=>{e.textContent=LG==='en'?e.dataset.en:e.dataset.bm});chapters();compare();dash();admin();analysis();improve();attach();timeline();zones();timetable();modules();rubric();i2();archi();reveal();lightbox()};
document.addEventListener('DOMContentLoaded',()=>{reveal();$$('.hs').forEach(e=>{});
 if(!matchMedia('(pointer:coarse)').matches)$$('.room-card:not(.soon)').forEach(c=>{c.addEventListener('mousemove',ev=>{const r=c.getBoundingClientRect();c.style.setProperty('--rx',((ev.clientY-r.top)/r.height-.5)*-6+'deg');c.style.setProperty('--ry',((ev.clientX-r.left)/r.width-.5)*6+'deg')});c.addEventListener('mouseleave',()=>{c.style.setProperty('--rx','0deg');c.style.setProperty('--ry','0deg')})})});

function tabsInit(){const bar=$('.tabbar');if(!bar)return;const panels=$$('.tabpanel');const btns=$$('[data-tab]',bar);
 const show=(name,scroll)=>{panels.forEach(p=>{p.hidden=p.dataset.panel!==name;if(p.dataset.panel===name){p.classList.remove('enter');void p.offsetWidth;p.classList.add('enter')}});btns.forEach(b=>{const on=b.dataset.tab===name;b.classList.toggle('on',on);b.setAttribute('aria-selected',on)});if(scroll){window.scrollTo({top:0,behavior:'instant'});}reveal()};
 const go=(id,smooth)=>{const t=id&&document.getElementById(id);if(!t)return false;let dd=t.closest('details');while(dd){dd.open=true;dd=dd.parentElement&&dd.parentElement.closest('details')}const p=t.closest('.tabpanel');if(p){show(p.dataset.panel,false);setTimeout(()=>t.scrollIntoView({behavior:smooth?'smooth':'auto',block:'start'}),60)}return true};
 document.addEventListener('click',e=>{const g=e.target.closest('[data-go]');if(g){show(g.dataset.go,true);const b=btns.find(x=>x.dataset.tab===g.dataset.go);history.replaceState(null,'','#'+b.dataset.first)}});
 btns.forEach(b=>b.onclick=()=>{show(b.dataset.tab,true);history.replaceState(null,'','#'+b.dataset.first)});
 document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a||a.getAttribute('href')==='#main')return;const id=a.getAttribute('href').slice(1);if(document.getElementById(id)&&document.getElementById(id).closest('.tabpanel')){e.preventDefault();history.replaceState(null,'','#'+id);go(id,true)}});
 addEventListener('hashchange',()=>go(location.hash.slice(1),true));
 show(btns[0].dataset.tab,false);if(location.hash)go(location.hash.slice(1),false)}
document.addEventListener('DOMContentLoaded',tabsInit);
})();



