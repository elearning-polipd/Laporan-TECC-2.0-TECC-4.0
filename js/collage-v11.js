/* V11 verified photo collage. Items only from WebP already in repo; status mirrors sheet "Peta Sumber Laman". */
(function(){
var P=function(f,id,d,bm,en,tag,t){return{f:f,id:id,d:d,bm:bm,en:en,tag:tag,t:t}};
var A={
r1:P('assets/images/gallery/tecc2-sudut-pintu.webp','','','Ruang TECC 2.0: sudut pintu keluar dan meja heksagon','TECC 2.0: exit-door corner and hexagonal tables','fac','2'),
r2:P('assets/images/gallery/tecc2-zon-komputer.webp','','','Ruang TECC 2.0: zon komputer dan susun atur kolaboratif','TECC 2.0: computer zone and collaborative layout','fac','2'),
s1:P('assets/images/gallery/tecc2-sesi-1.webp','E10','21 Jan 2026','Taklimat TECC 2.0, pandangan lebar bilik','TECC 2.0 briefing, wide view of the room','ok','2'),
tk:P('assets/images/lampiran/taklimat-tecc20-21jan2026-a.webp','E10','21 Jan 2026','Taklimat TECC 2.0, paparan slaid dari dekat','TECC 2.0 briefing, close view of the slides','ok','2'),
rg:P('assets/images/gallery/tecc2-ruang.webp','E59','','Susun atur meja kolaboratif TECC 2.0','TECC 2.0 collaborative table layout','ok','2'),
pj:P('assets/images/gallery/tecc2-perjumpaan-staf-jun2026.webp','E31','Jun 2026','Perjumpaan staf dalam TECC 2.0','Staff gathering in TECC 2.0','ok','2'),
mj:P('assets/images/gallery/tecc2-mesyuarat-jpa-jun2026.webp','E35','23 Jun 2026','Mesyuarat jabatan (aktiviti bukan PdP)','Department meeting (non-teaching)','ok','2'),
mu:P('assets/images/lampiran/susun-atur-ujian-muet-apr2026.webp','E54','Apr 2026','Susun atur ujian lisan MUET','MUET speaking test layout','ok','2'),
kv:P('assets/images/lampiran/kursus-tecc-smart-teaching-21jan2026-video.webp','E18','21 Jan 2026','Kursus TECC Smart Teaching, Hari 1','TECC Smart Teaching course, Day 1','ok','2'),
ms:P('assets/images/archi/vr-session-multi-station.webp','E15','','Beberapa headset VR digunakan serentak','Several VR headsets in use at once','ok','4'),
gu:P('assets/images/archi/vr-session-lecturer-guidance.webp','E15','','Pensyarah membimbing penggunaan VR','Lecturer guiding VR use','ok','4'),
gs:P('assets/images/gallery/tecc4-bengkel-green-screen-rakaman.webp','E19','2 Jul 2026','Bengkel Green Screen dan VR: stesen rakaman','Green Screen and VR workshop: recording station','ok','4'),
rp:P('assets/images/gallery/tecc4-bengkel-rmi-future-penyampaian.webp','E19','2 Jul 2026','Bengkel RMI Future: sesi penghargaan','RMI Future workshop: appreciation session','ok','4'),
sj:P('assets/images/gallery/tecc4-bengkel-rmi-future-sijil.webp','E19','2 Jul 2026','Sijil penghargaan Program Pendidikan Khas Integrasi (PPKI) (bukti E19)','Integrated Special Education Programme (PPKI) appreciation certificate (E19 evidence)','ok','4'),
rj:P('assets/images/activity/c12-raya-jpa.webp','E37','16 Mac 2026','Shooting Raya JPA di skrin hijau','Raya JPA shoot on the green screen','ok','4'),
ak:P('assets/images/activity/c6-bengkel-prep-akri.webp','E38','Ogos 2026','Persediaan AKRI dan GENACITY','AKRI and GENACITY preparation','ok','4'),
kn:P('assets/images/activity/c17-konvo.webp','','Sep 2026','Fotografi konvokesyen Zon Selatan','Southern Zone convocation photography','pend','4'),
go:P('assets/images/archi/archi-vr-orientasi-stesen.webp','E15','','Pelajar berkumpul di stesen VR','Students gathering at VR stations','ok','4'),
oh:P('assets/images/archi/archi-vr-demonstrasi-terbuka.webp','E15','','Kumpulan lebih besar memerhati percubaan VR langsung','A larger group watching a live VR try-on','ok','4'),
ov:P('assets/images/archi/archi-space-lab-overview.webp','E15','','Bilik TECC 4.0: skrin, stesen VR dan tempat duduk fleksibel','TECC 4.0: screens, VR stations and flexible seating','ok','4'),
st:P('assets/images/archi/archi-space-lab-stations.webp','E15','','Stesen kolaboratif TECC 4.0 dari sudut lain','TECC 4.0 collaborative stations from another angle','ok','4'),
ko:P('assets/images/activity/c21-kick-off.webp','E56','Jul 2025','Kick Off TECC 4.0 (rujukan 2025)','TECC 4.0 Kick Off (2025 reference)','ref','4'),
pm:P('assets/images/activity/c22-pemasangan-led.webp','E48','Ogos 2025','Pemasangan peralatan (rujukan 2025)','Equipment installation (2025 reference)','ref','4'),
a5:{f:'assets/images/arkib/arkib2025-google-sites.webp',id:'E17',d:'2025',bm:'Laporan TECC 2025',en:'2025 TECC report',tag:'ref',t:'2'},
a4:{f:'assets/images/arkib/arkib2024-canva-web.webp',id:'E61',d:'2024',bm:'Laman TECC 2.0 (2024)',en:'TECC 2.0 site (2024)',tag:'ref',t:'2'},
rl:P('assets/images/gallery/tecc4-raya-jpa-sudut-lampu.webp','E37','16 Mac 2026','Raya JPA: sudut lampu dan latar skrin hijau','Raya JPA: lighting rig and green-screen set','ok','4'),
jo:P('assets/images/gallery/tecc4-jan2026-paparan-obs.webp','E18','21 Jan 2026','Kursus TECC JPA: paparan OBS pada skrin LED di Bilik TECC 4.0','TECC JPA course: OBS output on the LED wall in the TECC 4.0 room','ok','4'),
jd:P('assets/images/gallery/tecc4-jan2026-demo-vr.webp','E18','21 Jan 2026','Kursus TECC JPA: demonstrasi headset VR di Bilik TECC 4.0','TECC JPA course: VR headset demonstration in the TECC 4.0 room','ok','4'),
jg:P('assets/images/gallery/tecc4-jan2026-skrin-hijau.webp','E18','21 Jan 2026','Kursus TECC JPA: sudut skrin hijau di Bilik TECC 4.0','TECC JPA course: green-screen corner in the TECC 4.0 room','ok','4'),
ra:P('assets/images/gallery/tecc4-raya-jpa-hasil-ai.webp','E37','16 Mac 2026','Raya JPA: hasil olahan AI daripada rakaman skrin hijau (bukan foto sebenar)','Raya JPA: AI-processed result from the green-screen recording (not a real photo)','ai','4'),
kl:P('assets/images/gallery/tecc2-kelas-kumpulan.webp','E58','18 Sep 2026','Kelas DUE50132 di TECC 2.0: pelajar bekerja di meja kumpulan','DUE50132 class in TECC 2.0: students working at group tables','ok','2'),
rk:P('assets/images/gallery/tecc4-raya-jpa-kumpulan-skrin-hijau.webp','E37','16 Mac 2026','Raya JPA: kumpulan merakam di skrin hijau','Raya JPA: group recording on the green screen','ok','4'),
p2:{f:'assets/images/activity/c22-rangka-led.webp',id:'E48',d:'Ogos 2025',bm:'Pemasangan skrin LED: rangka dan kabel',en:'LED wall installation: frame and cabling',tag:'ref',t:'4'},
p3:{f:'assets/images/activity/c22-peralatan-dipasang.webp',id:'E48',d:'Ogos 2025',bm:'Bilik TECC 4.0 semasa peralatan dipasang',en:'TECC 4.0 room while equipment was installed',tag:'ref',t:'4'},
t1:{f:'assets/images/activity/p1-pintu-digital-eyez.webp',id:'E44',d:'1 Nov 2025',bm:'Pintu masuk TECC 4.0 dengan pelekat pintu',en:'TECC 4.0 entrance with its door stickers',tag:'ok',t:'4'},
t2:{f:'assets/images/activity/p1-pintu-kaca-berfros.webp',id:'E44',d:'1 Nov 2025',bm:'Pintu kaca dengan filem tinted berfros dari dalam bilik',en:'Glass door with frosted tint film seen from inside the room',tag:'ok',t:'4'},
ro:P('assets/images/gallery/tecc4-raya-jpa-obs-16mac2026.webp','E37','16 Mac 2026','Raya JPA: skrin OBS, adegan JPA, jam sistem 16/3/2026','Raya JPA: OBS screen, JPA scene, system clock 16/3/2026','ok','4'),
f1:P('assets/images/gallery/tecc4-kemudahan-pandangan-bilik.webp','E60','','Pandangan bilik: skrin LED, studio skrin hijau dan stesen kerja','Room view: LED wall, green-screen studio and workstation','fac','4'),
f2:P('assets/images/gallery/tecc4-kemudahan-studio-skrin-hijau.webp','E60','','Studio skrin hijau: lampu, kamera dan mikrofon','Green-screen studio: lights, camera and microphones','fac','4'),
f3:P('assets/images/gallery/tecc4-kemudahan-kamera-mikrofon.webp','E60','','Kamera 4K dan mikrofon dalam studio','4K camera and microphones in the studio','fac','4'),
f4:P('assets/images/gallery/tecc4-kemudahan-stesen-vr.webp','E60','','Tiga stesen VR dengan paparan dan tempat duduk','Three VR stations with displays and seating','fac','4'),
k1:P('assets/images/activity/e70-akri-persediaan-kumpulan-1.webp','E70','','Pensyarah membuat persediaan finalis AKRI di zon skrin hijau TECC 4.0','Lecturers preparing for the AKRI finals in the TECC 4.0 green-screen zone','ok','4'),
k2:P('assets/images/activity/e70-akri-persediaan-kumpulan-2.webp','E70','','Kerja berkumpulan persediaan AKRI dengan skrin hijau di belakang','AKRI preparation group work with the green screen behind','ok','4'),
k3:P('assets/images/activity/e74-akri-perbincangan-1.webp','E74','13 Nov 2026','Perbincangan persediaan pitching AKRI di ruang permaidani TECC 4.0','Discussing the AKRI pitch on the carpeted area of TECC 4.0','ok','4'),
k4:P('assets/images/activity/e74-akri-perbincangan-2.webp','E74','13 Nov 2026','Perbincangan dan rujukan bahan pitching AKRI dengan studio skrin hijau','Discussion and reference to AKRI pitch material with the green-screen studio','ok','4'),
k5:P('assets/images/activity/e73-akri-pitching-skrin-led.webp','E73','13 Nov 2026','Taklimat coaching BIPD untuk finalis AKRI dipaparkan pada skrin LED besar TECC 4.0 (Google Meet, 13 Nov 11.00 pagi\u201312.00 tengah hari)','BIPD coaching briefing for AKRI finalists on the large TECC 4.0 LED wall (Google Meet, 13 Nov 11.00 am\u201312.00 noon)','ok','4'),
k6:P('assets/images/activity/e73-akri-pitching-skrin-led-2.webp','E73','13 Nov 2026','Pasukan POLIPD menyertai sesi coaching BIPD dari TECC 4.0','The POLIPD team joining the BIPD coaching session from TECC 4.0','ok','4'),
v1:P('assets/images/activity/p4-pengarah-cuba-vr-1.webp','E77','Okt 2025','Pengarah mencuba set VR TECC 4.0 dibantu pegawai','The Director trying a TECC 4.0 VR set with staff assisting','ok','4'),
v2:P('assets/images/activity/p4-podcast-skrin-hijau.webp','E77','Okt 2025','Rakaman podcast Pengarah dan Pengarah Kanan Kompetensi JPPKK di studio skrin hijau','Podcast recording with the Director and the JPPKK Senior Director (Competency) in the green-screen studio','ok','4'),
v3:P('assets/images/activity/p4-pengarah-demonstrasi-vr.webp','E77','Okt 2025','Demonstrasi VR kepada Pengarah, dengan skrin paparan rakaman di belakang','VR demonstration for the Director with the display screen behind','ok','4'),
v4:P('assets/images/activity/p4-pengarah-vr-simulasi.webp','E77','Okt 2025','Pengarah mencuba simulasi VR; paparan pada skrin menunjukkan persekitaran latihan','The Director trying a VR simulation, mirrored on the screen','ok','4'),
v5:P('assets/images/activity/p4-pengarah-vr-senyum.webp','E77','Okt 2025','Pengarah dengan set VR dan alat kawalan di zon rumput TECC 4.0','The Director with a VR headset and controllers on the TECC 4.0 turf zone','ok','4'),
t3:P('assets/images/activity/p1-pemasangan-pelekat-3.webp','E44','1 Nov 2025','Pemasang melekatkan pelekat pintu pada pintu kaca','Installers fitting the door sticker on the glass door','ok','4'),
t4:P('assets/images/activity/p1-pemasangan-pelekat-4.webp','E44','1 Nov 2025','Pemasangan filem dan pelekat pintu dari dalam bilik','Door film and sticker installation from inside the room','ok','4'),
i1:P('assets/images/activity/p4-pandu-vr-1.webp','E77','Okt 2025','Pegawai membimbing Pengarah menggunakan alat kawalan VR','Staff guiding the Director with the VR controllers','ok','4'),
i2:P('assets/images/activity/p4-pandu-vr-2.webp','E77','Okt 2025','Percubaan VR oleh Pengarah, paparan OBS di skrin belakang','The Director trying VR with the OBS display on the screen behind','ok','4'),
i3:P('assets/images/gallery/idx-penonton-skrin.webp','','','Peserta mengikuti sesi di zon pembelajaran TECC 4.0','Participants following a session in the TECC 4.0 learning zone','pend','4'),
i5:P('assets/images/gallery/idx-pensyarah-sesi.webp','','','Swafoto pensyarah dalam sesi (program belum dikenal pasti)','Lecturer selfie during a session (programme not yet identified)','pend',''),
i6:P('assets/images/gallery/idx-sesi-ramah.webp','','','Peserta program selepas sesi (program belum dikenal pasti)','Participants after a session (programme not yet identified)','pend',''),
i7:P('assets/images/gallery/idx-cenderamata-1.webp','','','Penyampaian cenderamata kepada penceramah (program belum dikenal pasti)','Presentation of a token to a speaker (programme not yet identified)','pend',''),
i8:P('assets/images/gallery/idx-cenderamata-2.webp','','','Penyampaian cenderamata kepada penceramah (program belum dikenal pasti)','Presentation of a token to a speaker (programme not yet identified)','pend',''),
i4:P('assets/images/gallery/idx-lawatan-studio.webp','','','Lawatan dan perbincangan di studio TECC 4.0','A visit and discussion in the TECC 4.0 studio','pend','4'),
b1:P('assets/images/activity/c24-grup-tecc40-banner.webp','','15–16 Okt 2026','Pelajar Kolej Komuniti Bukit Beruang bersama pensyarah di bawah banner sambutan TECC 4.0','Kolej Komuniti Bukit Beruang students with lecturers beside the TECC 4.0 welcome banner','pend','4'),
b2:P('assets/images/activity/c24-grup-ceria.webp','','15–16 Okt 2026','Lawatan penilaian Kursus Penyelenggaraan Kenderaan Hybrid dan Elektrik di Bilik TECC 4.0','Assessment visit for the Hybrid and Electric Vehicle Maintenance course in the TECC 4.0 room','pend','4'),
b3:P('assets/images/activity/c24-pelajar-vr-pensyarah.webp','','15–16 Okt 2026','Pelajar mencuba headset VR di stesen TECC 4.0 sambil diperhatikan pensyarah','A student trying a VR headset at the TECC 4.0 stations while a lecturer watches','pend','4'),
b4:P('assets/images/activity/c24-pelajar-skrin-xr.webp','','15–16 Okt 2026','Pelajar melihat paparan XR pada skrin stesen TECC 4.0','Students watching the XR display on a TECC 4.0 station screen','pend','4'),
b5:P('assets/images/activity/c24-ketibaan-kumpulan.webp','','15–16 Okt 2026','Rombongan pelajar dan pensyarah di pintu masuk bengkel sebelum lawatan ke TECC 4.0','Students and lecturers at the workshop entrance before the TECC 4.0 visit','pend','4'),
d1:P('assets/images/activity/c3-bipd-skrin-elearning.webp','','29 Apr 2026','Lawatan BIPD: penerangan tentang platform eLearning POLIPD pada paparan interaktif','BIPD visit: briefing on the POLIPD eLearning platform on the interactive display','pend',''),
d2:P('assets/images/activity/c3-bipd-taklimat-dewan.webp','','29 Apr 2026','Lawatan BIPD: taklimat kepada delegasi di dewan kuliah','BIPD visit: briefing to the delegation in the lecture hall','pend',''),
d3:P('assets/images/activity/c3-bipd-makmal.webp','','29 Apr 2026','Lawatan BIPD: delegasi melawat makmal dan pameran pencapaian','BIPD visit: the delegation touring the lab and achievements display','pend',''),
d4:P('assets/images/activity/c3-bipd-pemerhatian-kelas.webp','','29 Apr 2026','Lawatan BIPD: delegasi memerhati sesi pengajaran','BIPD visit: the delegation observing a teaching session','pend',''),
d5:P('assets/images/activity/c3-bipd-kamera-360.webp','','29 Apr 2026','Lawatan BIPD: demonstrasi kamera 360 darjah','BIPD visit: demonstration of a 360-degree camera','pend',''),
d6:P('assets/images/activity/c3-bipd-lawatan-makmal-2.webp','','29 Apr 2026','Lawatan BIPD: delegasi di makmal dan ruang pameran pencapaian','BIPD visit: the delegation in the lab and achievements display area','pend',''),
d7:P('assets/images/activity/c3-bipd-skrin-dewan.webp','','29 Apr 2026','Lawatan BIPD: paparan eLearning POLIPD pada skrin interaktif di dewan','BIPD visit: the POLIPD eLearning platform on the interactive screen in the hall','pend','')};
var M={t2:[A.s1,A.tk,A.kv,A.mu,A.mj,A.r1,A.r2,A.rg],
t4:[A.b1,A.b3,A.b4,A.jg,A.b2,A.b5,A.d1,A.d2,A.d3,A.d4,A.d5,A.d6,A.d7,A.jd,A.jo,A.rl,A.ro,A.rk,A.ra,A.k5,A.k3,A.k1,A.k4,A.k2,A.f1,A.f2,A.f4,A.f3],
home:[A.s1,A.mu,A.mj,A.gs,A.rj,A.k5,A.b1],
arc:[A.pm,A.p2,A.p3,A.t1,A.t2,A.t3,A.t4,A.v1,A.v2,A.v3,A.v4,A.v5,A.a5,A.a4],
lamp:[]};
var page=(location.pathname.split('/').pop()||'index.html').replace('.html','');
var set=page==='tecc2'?M.t2:page==='tecc4'?M.t4:page==='lampiran'?M.lamp:page==='panduan'?[]:page==='arkib2025'?M.arc:M.home;
var seen={};set=set.filter(function(p){if(seen[p.f])return false;seen[p.f]=1;return true});
var T={
 h:{bm:'Aktiviti dan bukti dalam gambar',en:'Activities and evidence in pictures'},
 l:{bm:'Foto sebenar program, kelas aktif dan penggunaan ruang. Padanan dengan ID bukti telah disahkan oleh penyelaras TECC.',en:'Real photos of programmes, active classes and space use. Matches to evidence IDs have been confirmed by the TECC coordinator.'},
 ok:{bm:'Disahkan penyelaras',en:'Coordinator confirmed'},pend:{bm:'Disahkan penyelaras · ID menyusul',en:'Coordinator confirmed · ID to follow'},ref:{bm:'Rujukan',en:'Reference'},fac:{bm:'Kemudahan bilik',en:'Room facilities'},ai:{bm:'Imej hasil olahan AI',en:'AI-generated image'},
 n:{bm:'Item Rujukan ialah arkib 2025, bukan penggunaan 2026. Item bertanda ID menyusul telah disahkan penyelaras tetapi belum dikaitkan dengan ID dalam Daftar Bukti. Kemudahan bilik menunjukkan peralatan, bukan bukti penggunaan. Imej hasil olahan AI ialah produk rakaman, bukan foto aktiviti.',en:'Reference items are the 2025 archive, not 2026 usage. Items marked ID to follow are confirmed by the coordinator but not yet linked to an ID in the Evidence Register. Room facilities show equipment, not proof of use. AI-generated images are products of the recording, not photos of the activity.'}};
function lang(){return document.documentElement.lang==='en'?'en':'bm'}
function build(){
 var l=lang(),s=document.createElement('section');s.className='wrap cg';s.id='kolaj';
 var h='<span class="kicker">'+(l==='en'?'Photo collage':'Kolaj foto')+'</span><h2>'+T.h[l]+'</h2><p class="cg-lead">'+T.l[l]+'</p><div class="cg-grid">';
 set.forEach(function(p){h+='<figure class="cg-i"><img src="'+p.f+'" alt="'+p[l]+'" loading="lazy" decoding="async">'+(p.t==='2'||p.t==='4'?'<span class="cg-room r'+p.t+'">TECC '+(p.t==='2'?'2.0':'4.0')+'</span>':'')+'<span class="cg-tag '+p.tag+'">'+T[p.tag][l]+(p.id?' · '+p.id:'')+'</span><figcaption><b>'+p[l]+'</b>'+(p.d||'')+'</figcaption></figure>'});
 var r=(set.length-4)%3;s.dataset.r=set.length>4?r:0;s.innerHTML=h+'</div><p class="cg-note">'+T.n[l]+'</p>';return s}
function mount(){if(!set.length)return;var old=document.getElementById('kolaj');var n=build();if(old)old.replaceWith(n);else{var panel=document.querySelector('.tabpanel[data-panel="highlights"]');var f=document.querySelector('footer');if(panel)panel.appendChild(n);else if(document.querySelector('main'))document.querySelector('main').appendChild(n);else f.parentNode.insertBefore(n,f)}}
mount();
new MutationObserver(mount).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();
