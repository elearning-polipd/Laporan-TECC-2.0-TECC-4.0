/* v66 · Galeri foto bento untuk setiap halaman: gambar sebenar POLIPD, tapisan, paparan penuh (lightbox).
   BM/EN mengikut bahasa laman. Tidak mengubah header, nav utama, logo atau footer. Selamat dibuang. */
(function(){
  'use strict';
  var I='assets/images/';
  var T={
    all:['Semua','All'], see:['Lihat semua','See all'], photos:['foto','photos'],
    close:['Tutup','Close'], prev:['Sebelumnya','Previous'], next:['Seterusnya','Next'],
    open:['Buka foto','Open photo'], kick:['GALERI FOTO','PHOTO GALLERY'], hint:['Tekan foto untuk paparan penuh.','Tap a photo to view it full size.']
  };
  /* [laluan, BM, EN, kumpulan] */
  var SETS={
    index:{at:'#ab-bento',pos:'after',title:['Detik di ruang TECC','Moments in the TECC spaces'],sub:['Sesi, lawatan dan kerja studio sebenar di TECC 2.0 dan TECC 4.0.','Real sessions, visits and studio work in TECC 2.0 and TECC 4.0.'],
      groups:{a:['TECC 2.0','TECC 2.0'],b:['TECC 4.0','TECC 4.0']},
      items:[
      ['gallery/idx-studio-lebar.webp','Pandangan luas TECC 4.0: zon VR, skrin LED dan studio skrin hijau','Wide view of TECC 4.0: VR zone, LED wall and green-screen studio','b'],
      ['gallery/tecc2-bilik-kolaboratif.webp','Bilik kolaboratif TECC 2.0 dengan mural Think Digital','TECC 2.0 collaborative room with the Think Digital mural','a'],
      ['activity/c24-pelajar-vr-pensyarah.webp','Pelajar Kolej Komuniti Bukit Beruang mencuba VR bersama pensyarah','Kolej Komuniti Bukit Beruang students trying VR with a lecturer','b'],
      ['gallery/tecc2-sesi-2.webp','Sesi di hadapan skrin TECC 2.0','Session at the TECC 2.0 front screen','a'],
      ['gallery/tecc4-raya-jpa-kumpulan-skrin-hijau.webp','Raya JPA: kumpulan merakam di skrin hijau','Raya JPA: group recording on the green screen','b'],
      ['gallery/idx-penonton-skrin.webp','Peserta mengikuti paparan skrin LED di TECC 4.0','Participants following the LED wall in TECC 4.0','b'],
      ['lampiran/taklimat-tecc20-21jan2026-b.webp','Kursus TECC Smart Teaching di TECC 2.0, 21 Jan 2026','TECC Smart Teaching course in TECC 2.0, 21 Jan 2026','a'],
      ['activity/c3-bipd-pemerhatian-kelas.webp','Lawatan BIPD ke TECC POLIPD, 29 Apr 2026','BIPD visit to TECC POLIPD, 29 Apr 2026','b'],
      ['gallery/tecc2-zon-komputer.webp','Zon komputer dan susun atur kolaboratif TECC 2.0','TECC 2.0 computer zone and collaborative layout','a'],
      ['activity/e73-akri-pitching-skrin-led-2.webp','Taklimat coaching BIPD untuk finalis AKRI pada skrin LED','BIPD coaching briefing for AKRI finalists on the LED wall','b'],
      ['gallery/idx-sesi-bersama.webp','Peserta sesi di TECC 4.0','Session participants in TECC 4.0','b'],
      ['gallery/tecc4-bengkel-rmi-future-penyampaian.webp','Bengkel RMI Future: skrin hijau dan VR','RMI Future workshop: green screen and VR','b']
    ]},
    tecc2:{at:'section.inside-hero',pos:'after',title:['TECC 2.0 dalam gambar','TECC 2.0 in pictures'],sub:['Ruang kolaboratif, sesi PdP dan program yang dijalankan di bilik ini.','The collaborative space, teaching sessions and programmes held in this room.'],
      groups:{a:['Ruang','Space'],b:['PdP & sesi','Teaching & sessions'],c:['Mesyuarat & taklimat','Meetings & briefings']},
      items:[
      ['gallery/tecc2-bilik-kolaboratif.webp','Bilik kolaboratif TECC 2.0 dengan mural Think Digital','TECC 2.0 collaborative room with the Think Digital mural','a'],
      ['gallery/tecc2-kelas-kumpulan.webp','Kelas besar di ruang TECC 2.0','A large class in TECC 2.0','b'],
      ['gallery/tecc2-zon-heksagon.webp','Meja heksagon untuk pembelajaran kolaboratif','Hexagonal tables for collaborative learning','a'],
      ['lampiran/taklimat-tecc20-21jan2026-a.webp','Kursus TECC Smart Teaching, Hari 1, 21 Jan 2026','TECC Smart Teaching course, Day 1, 21 Jan 2026','c'],
      ['tecc2-explorer/group-learning.webp','Aktiviti pembelajaran berkumpulan','Group learning activity','b'],
      ['gallery/tecc2-zon-komputer.webp','Zon komputer dan susun atur kolaboratif','Computer zone and collaborative layout','a'],
      ['gallery/tecc2-sesi-2.webp','Sesi di hadapan skrin','Session at the front screen','b'],
      ['tecc2-explorer/laptop-learning.webp','Pembelajaran menggunakan komputer riba','Laptop-based learning','b'],
      ['lampiran/susun-atur-ujian-muet-apr2026.webp','Susun atur bilik untuk ujian lisan MUET, April 2026','Room layout for the MUET speaking test, April 2026','b'],
      ['gallery/tecc2-sudut-pintu.webp','Sudut pintu keluar dan meja heksagon','Exit-door corner and hexagonal tables','a'],
      ['gallery/tecc2-sesi-1.webp','Taklimat TECC 2.0, pandangan lebar bilik','TECC 2.0 briefing, wide view of the room','c'],
      ['gallery/tecc2-mesyuarat-jpa-jun2026.webp','Mesyuarat jabatan, Jun 2026','Department meeting, June 2026','c'],
      ['gallery/tecc2-perjumpaan-staf-jun2026.webp','Perjumpaan staf, Jun 2026','Staff gathering, June 2026','c'],
      ['tecc2-explorer/think-digital.webp','Sudut Think Digital','Think Digital corner','a']
    ]},
    tecc4:{at:'section.t4p-hero',pos:'after',title:['TECC 4.0 dalam gambar','TECC 4.0 in pictures'],sub:['Studio, stesen VR dan aktiviti imersif yang dijalankan dalam ruang ini.','The studio, VR stations and immersive activities held in this space.'],
      groups:{a:['Ruang & peralatan','Space & equipment'],b:['PdP & bengkel','Teaching & workshops'],c:['Lawatan','Visits']},
      items:[
      ['gallery/idx-studio-lebar.webp','Pandangan luas: zon VR, skrin LED dan studio skrin hijau','Wide view: VR zone, LED wall and green-screen studio','a'],
      ['gallery/tecc4-evxplore-2026-cuba-vr.webp','Kursus EV-Xplore: peserta mencuba headset VR','EV-Xplore course: participants trying VR headsets','b'],
      ['gallery/tecc4-evxplore-2026-kumpulan.webp','Peserta Kursus EV-Xplore 2026 di TECC 4.0','EV-Xplore 2026 course participants in TECC 4.0','b'],
      ['activity/c24-pelajar-skrin-xr.webp','Pelajar Kolej Komuniti Bukit Beruang di hadapan skrin XR','Kolej Komuniti Bukit Beruang students at the XR screen','c'],
      ['gallery/tecc4-raya-jpa-kumpulan-skrin-hijau.webp','Raya JPA: kumpulan merakam di skrin hijau, Mac 2026','Raya JPA: group recording on the green screen, March 2026','b'],
      ['gallery/tecc4-kemudahan-stesen-vr.webp','Stesen VR dan skrin','VR stations and screens','a'],
      ['gallery/tecc4-evxplore-2026-demo-headset.webp','Kursus EV-Xplore: demonstrasi headset VR','EV-Xplore course: VR headset demonstration','b'],
      ['gallery/tecc4-jan2026-demo-vr.webp','Kursus TECC JPA: demonstrasi headset VR, Jan 2026','TECC JPA course: VR headset demonstration, Jan 2026','b'],
      ['gallery/idx-penonton-skrin.webp','Peserta mengikuti paparan skrin LED','Participants following the LED wall','b'],
      ['gallery/tecc4-kemudahan-kamera-mikrofon.webp','Kamera 4K dan mikrofon dalam studio','4K camera and microphones in the studio','a'],
      ['tecc4-explorer/studio-obs-stage.webp','Studio rakaman dengan paparan OBS','Recording studio with the OBS display','a'],
      ['gallery/tecc4-bengkel-rmi-future-penyampaian.webp','Bengkel RMI Future: skrin hijau dan VR, Julai 2026','RMI Future workshop: green screen and VR, July 2026','b'],
      ['activity/c24-pelajar-vr-pensyarah.webp','Pelajar mencuba VR bersama pensyarah','Students trying VR with a lecturer','c'],
      ['activity/e73-akri-pitching-skrin-led-2.webp','Taklimat coaching BIPD untuk finalis AKRI pada skrin LED','BIPD coaching briefing for AKRI finalists on the LED wall','b'],
      ['activity/c3-bipd-kamera-360.webp','Lawatan BIPD: kamera 360 dalam studio','BIPD visit: 360 camera in the studio','c'],
      ['gallery/idx-sesi-bersama.webp','Peserta sesi dalam ruang','Session participants in the room','b'],
      ['tecc4-explorer/studio-lighting.webp','Lampu studio','Studio lighting','a'],
      ['activity/p4-pandu-vr-1.webp','Bimbingan penggunaan set VR, Okt 2025','Guided VR headset use, Oct 2025','c'],
      ['gallery/idx-lawatan-studio.webp','Lawatan ke studio TECC 4.0','Visit to the TECC 4.0 studio','c'],
      ['activity/kkbb-2026-skrin-tecc40.webp','Lawatan KK Bukit Beruang, 15–16 Okt 2026: pelajar di hadapan skrin sambutan TECC 4.0','KK Bukit Beruang visit, 15–16 Oct 2026: students at the TECC 4.0 welcome screen','c'],
      ['activity/kkbb-2026-cuba-vr.webp','Pelajar KK Bukit Beruang mencuba headset VR di stesen TECC 4.0','A KK Bukit Beruang student trying a VR headset at a TECC 4.0 station','c'],
      ['activity/kkbb-2026-bersama-pensyarah.webp','Pelajar KK Bukit Beruang bersama pensyarah di TECC 4.0','KK Bukit Beruang students with lecturers in TECC 4.0','c'],
      ['activity/kkbb-2026-stesen-skrin.webp','Pelajar KK Bukit Beruang di stesen skrin TECC 4.0','KK Bukit Beruang students at a TECC 4.0 screen station','c'],
      ['activity/kkbb-2026-paparan-skrin.webp','Pelajar KK Bukit Beruang dipaparkan pada skrin stesen TECC 4.0','KK Bukit Beruang students shown on a TECC 4.0 station screen','c'],
      ['activity/kkbb-2026-kumpulan-skrin-sambutan.webp','Foto kumpulan lawatan KK Bukit Beruang di TECC 4.0','Group photo of the KK Bukit Beruang visit in TECC 4.0','c'],
      ['activity/kkbb-2026-rombongan-luar.webp','Rombongan KK Bukit Beruang bersama pensyarah di luar bangunan','The KK Bukit Beruang group with lecturers outside the building','c'],
      ['activity/smkbbss-2026-skrin-sambutan.webp','Skrin sambutan untuk lawatan SMK Bandar Baru Sri Sendayan, 2 Jul 2026','Welcome screen for the SMK Bandar Baru Sri Sendayan visit, 2 Jul 2026','c'],
      ['gallery/tecc4-openbrush-2026.webp','Lukisan 3D dalam VR menggunakan Open Brush, Okt 2026','3D drawing in VR with Open Brush, Oct 2026','b']
    ]},
    'skt-kpi':{at:'#k-note',pos:'after',title:['Produk & program dalam gambar','Products and programmes in pictures'],sub:['Bahan digital, platform dan bengkel yang menyokong SKT dan KPI 14.','Digital materials, platforms and workshops behind the SKT and KPI 14.'],
      groups:{a:['Produk digital','Digital products'],b:['Program & bengkel','Programmes & workshops']},
      items:[
      ['platform/archi-web-hero.webp','Laman ARCHI-SPACE','ARCHI-SPACE website','a'],
      ['skt/muet-preparatory-class-cover.webp','MUET Preparatory Class di MC@PolyCC','MUET Preparatory Class on MC@PolyCC','a'],
      ['platform/flow-sesi-makmal.webp','Powerful Video with Flow, Siri Digital Discovery 2026','Powerful Video with Flow, Digital Discovery Series 2026','b'],
      ['platform/archi-ebook.webp','E-buku interaktif ARCHI SPACE','ARCHI SPACE interactive e-book','a'],
      ['skt/mc-polycc-catalogue-1.webp','Katalog micro-credential POLYCC','POLYCC micro-credential catalogue','a'],
      ['platform/dd-series-poster.webp','Poster Siri Digital Discovery 2026','Digital Discovery Series 2026 poster','b'],
      ['platform/te-enquiry-lab.webp','Web app Enquiry Logic Lab, DEQ1A','Enquiry Logic Lab web app, DEQ1A','a'],
      ['platform/webwizard-sesi-1.webp','Web Wizard: From Idea to Live, sesi dalam talian','Web Wizard: From Idea to Live, online session','b'],
      ['platform/smart-muet-guide-cover.webp','Smart MUET Guide edisi 2027','Smart MUET Guide 2027 edition','a'],
      ['platform/archi-youtube.webp','Video penerangan ARCHI SPACE','ARCHI SPACE explainer video','a'],
      ['platform/canvas-magic-sesi.webp','Canvas Magic: Interactive Hack, sesi dalam talian','Canvas Magic: Interactive Hack, online session','b'],
      ['platform/te-safety-talk-lab.webp','Web app Safety Talk Lab, DUE10062','Safety Talk Lab web app, DUE10062','a'],
      ['gallery/tecc4-raya-jpa-hasil-ai.webp','Raya JPA: hasil video AI daripada rakaman skrin hijau','Raya JPA: AI video from the green-screen recording','a'],
      ['skt/mc-polycc-catalogue-2.webp','Katalog micro-credential POLYCC, paparan 2','POLYCC micro-credential catalogue, view 2','a'],
      ['platform/flow-poster.webp','Poster bengkel Powerful Video with Flow','Powerful Video with Flow workshop poster','b']
    ]},
    lampiran:{at:'#ev34metrics',pos:'after',title:['Eviden bergambar mengikut aktiviti','Photo evidence by activity'],sub:['Foto aktiviti 2026 daripada rekod TECC 2.0 dan TECC 4.0. Pilih aktiviti untuk menapis.','2026 activity photos from the TECC 2.0 and TECC 4.0 records. Choose an activity to filter.'],
      groups:{a:['Lawatan BIPD','BIPD visit'],b:['Kursus & bengkel','Courses & workshops'],c:['AKRI 2026','AKRI 2026'],d:['Lawatan pelajar','Student visit'],e:['Konvokesyen','Convocation']},
      items:[
      ['activity/c3-bipd-taklimat-dewan.webp','Lawatan BIPD, 29 Apr 2026: taklimat di dewan','BIPD visit, 29 Apr 2026: briefing in the hall','a'],
      ['lampiran/taklimat-tecc20-21jan2026-b.webp','Kursus TECC Smart Teaching di TECC 2.0, 21 Jan 2026','TECC Smart Teaching course in TECC 2.0, 21 Jan 2026','b'],
      ['activity/e70-akri-persediaan-kumpulan-1.webp','Persediaan finalis AKRI 2026','AKRI 2026 finalist preparation','c'],
      ['activity/c24-ketibaan-kumpulan.webp','Lawatan pelajar Kolej Komuniti Bukit Beruang','Kolej Komuniti Bukit Beruang student visit','d'],
      ['activity/c3-bipd-makmal.webp','Lawatan BIPD ke makmal','BIPD visit to the lab','a'],
      ['gallery/tecc4-jan2026-skrin-hijau.webp','Kursus TECC JPA: sudut skrin hijau, Jan 2026','TECC JPA course: green-screen corner, Jan 2026','b'],
      ['activity/e74-akri-perbincangan-1.webp','AKRI 2026: perbincangan kumpulan','AKRI 2026: group discussion','c'],
      ['activity/c17-konvo.webp','JK Fotografi Konvokesyen Zon Selatan: bilik gerakan','Southern Zone Convocation Photography Committee: operations room','e'],
      ['activity/c3-bipd-pemerhatian-kelas.webp','Lawatan BIPD: pemerhatian kelas','BIPD visit: class observation','a'],
      ['gallery/tecc4-bengkel-rmi-future-sijil.webp','Bengkel RMI Future: penyampaian sijil','RMI Future workshop: certificates','b'],
      ['activity/e70-akri-persediaan-kumpulan-3.webp','Persediaan finalis AKRI 2026','AKRI 2026 finalist preparation','c'],
      ['activity/c24-grup-ceria.webp','Lawatan pelajar Kolej Komuniti Bukit Beruang','Kolej Komuniti Bukit Beruang student visit','d'],
      ['activity/c3-bipd-skrin-elearning.webp','Lawatan BIPD: paparan e-Pembelajaran','BIPD visit: e-learning display','a'],
      ['activity/p2-ulpl-1.webp','Bengkel Video AI, Fasa 2 (penceramah industri)','AI video workshop, Phase 2 (industry speakers)','b'],
      ['activity/c6-bengkel-prep-akri.webp','Bengkel persediaan AKRI','AKRI preparation workshop','c'],
      ['activity/c24-pelajar-skrin-xr.webp','Pelajar di hadapan skrin XR','Students at the XR screen','d'],
      ['activity/c3-bipd-lawatan-makmal-2.webp','Lawatan BIPD ke makmal','BIPD visit to the lab','a'],
      ['gallery/tecc4-raya-jpa-obs-16mac2026.webp','Raya JPA: paparan OBS, 16 Mac 2026','Raya JPA: OBS display, 16 March 2026','b'],
      ['activity/e73-akri-pitching-skrin-led-2.webp','Taklimat coaching BIPD untuk finalis AKRI','BIPD coaching briefing for AKRI finalists','c'],
      ['activity/c17-jubah-vvip.webp','JK Fotografi Konvokesyen Zon Selatan: bilik gerakan','Southern Zone Convocation Photography Committee: operations room','e'],
      ['activity/p2-ulpl-5.webp','Bengkel Video AI: paparan hasil bengkel','AI video workshop: workshop output on screen','b'],
      ['activity/e70-akri-persediaan-kumpulan-4.webp','Persediaan finalis AKRI 2026','AKRI 2026 finalist preparation','c'],
      ['activity/c17-cetakan-foto.webp','JK Fotografi Konvokesyen Zon Selatan: cetakan foto','Southern Zone Convocation Photography Committee: photo prints','e']
    ]},
    panduan:{at:'.pg-stats',pos:'after',title:['Ruang dalam gambar','The spaces in pictures'],sub:['Pelan, peralatan dan sudut ruang yang dirujuk dalam panduan dan SOP.','Plans, equipment and room corners referred to in the guides and SOPs.'],
      groups:{a:['TECC 2.0','TECC 2.0'],b:['TECC 4.0','TECC 4.0']},
      items:[
      ['layout/tecc2-pelan-bilik.webp','Pelan susun atur bilik TECC 2.0 (empat zon)','TECC 2.0 room layout plan (four zones)','a'],
      ['tecc4-explorer/studio-recording-floor.webp','Studio TECC 4.0: lantai rakaman','TECC 4.0 studio: recording floor','b'],
      ['tecc2-sop/quick-guide-cover.webp','TECC Quick Guide, Jabatan Pengajian Am','TECC Quick Guide, General Studies Department','a'],
      ['tecc4-explorer/studio-mic-setup.webp','Studio TECC 4.0: susunan mikrofon','TECC 4.0 studio: microphone set-up','b'],
      ['tecc2-sop/smart-tv.webp','Smart TV di TECC 2.0','Smart TV in TECC 2.0','a'],
      ['tecc4-explorer/studio-lighting.webp','Studio TECC 4.0: lampu studio','TECC 4.0 studio: studio lighting','b'],
      ['tecc2-explorer/room-wide.webp','Susun atur TECC 2.0','TECC 2.0 layout','a'],
      ['tecc4-explorer/i2-led-chairs.webp','Zon I2: skrin LED dan tempat duduk','I2 zone: LED wall and seating','b'],
      ['tecc2-sop/lcd-projector.webp','Projektor LCD di TECC 2.0','LCD projector in TECC 2.0','a'],
      ['tecc4-explorer/studio-obs-squadcast.webp','Studio TECC 4.0: OBS dan rakaman dalam talian','TECC 4.0 studio: OBS and online recording','b'],
      ['tecc2-sop/selepas-penggunaan.webp','Keadaan bilik selepas penggunaan','The room after use','a'],
      ['tecc4-explorer/room-wide-view.webp','Pandangan luas TECC 4.0','Wide view of TECC 4.0','b']
    ]}
  };
  /* v69 · galeri tambahan dalam bahagian halaman (cth. rekod kerja penyelenggaraan) */
  var EXTRA={
    tecc4:[{at:'#penyelenggaraan .t4p-maint',pos:'after',id:'v69-penyelenggaraan',inline:true,
      title:['Pemeriksaan vendor mengikut kontrak, 11–12 Jun 2026','Vendor inspection under the contract, 11–12 June 2026'],
      sub:['Vendor memeriksa lampu studio, bekalan elektrik, dinding LED dan ruang TECC 4.0 mengikut kontrak dan perjanjian.','The vendor checked the studio lights, power supply, LED wall and the TECC 4.0 space under the contract and agreement.'],
      groups:{a:['Lampu studio','Studio lights'],b:['Dinding LED','LED wall'],c:['Elektrik & ruang','Power & room']},
      items:[
      ['maintenance/tecc4-jun2026-lampu-studio-perancah.webp','Juruteknik vendor memeriksa lampu studio dari perancah di atas skrin hijau','Vendor technician checking the studio lights from scaffolding above the green screen','a'],
      ['maintenance/tecc4-jun2026-penalaan-dinding-led.webp','Semakan paparan dinding LED','Checking the LED wall display','b'],
      ['maintenance/tecc4-jun2026-papan-suis.webp','Pemeriksaan papan suis elektrik','Inspecting the electrical switchboard','c'],
      ['maintenance/tecc4-jun2026-ujian-dinding-led.webp','Ujian paparan dinding LED','LED wall display test','b'],
      ['maintenance/tecc4-jun2026-lampu-studio-pemasangan.webp','Pemeriksaan rig lampu studio','Inspecting the studio lighting rig','a'],
      ['maintenance/tecc4-jun2026-pengawal-led.webp','Pengawal LED: input HDMI 1080p 60Hz','LED controller: HDMI input at 1080p 60Hz','b'],
      ['maintenance/tecc4-jun2026-semakan-paparan-led.webp','Semakan paparan desktop pada dinding LED','Checking the desktop display on the LED wall','b'],
      ['maintenance/tecc4-jun2026-perancah-skrin-hijau.webp','Perancah di studio skrin hijau','Scaffolding in the green screen studio','a'],
      ['maintenance/tecc4-jun2026-rig-lampu-studio.webp','Rig lampu studio di atas skrin hijau','Studio lighting rig above the green screen','a'],
      ['maintenance/tecc4-jun2026-modul-led.webp','Pemeriksaan permukaan modul LED','Inspecting the LED module surface','b'],
      ['maintenance/tecc4-jun2026-lampu-siling.webp','Pemeriksaan lampu siling','Inspecting the ceiling lights','c'],
      ['maintenance/tecc4-jun2026-stesen-vr.webp','Stesen VR dan skrin','VR stations and screens','c']
    ]}]
  };
  function page(){var p=(location.pathname.split('/').pop()||'index.html').replace('.html','');return p||'index'}
  function en(){return (document.documentElement.lang||'').slice(0,2)==='en'}
  function t(a){return a[en()?1:0]}
  [].concat(SETS[page()]||[],EXTRA[page()]||[]).forEach(function(c){G(c)});
  function G(cfg){
  var root, filter='all', box, cur=0, list=[], lastFocus=null;
  function shown(){return filter==='all'?cfg.items:cfg.items.filter(function(x){return x[3]===filter})}
  function el(tag,cls,txt){var e=document.createElement(tag); if(cls) e.className=cls; if(txt!=null) e.textContent=txt; return e}
  function build(){
    var anchor=document.querySelector(cfg.at); if(!anchor) return;
    root=el('section',cfg.inline?'v66-reel v66-inline':'v66-reel wrap'); root.id=cfg.id||'v66-galeri';
    anchor.parentNode.insertBefore(root, cfg.pos==='after'?anchor.nextSibling:anchor);
    render();
  }
  function render(){
    if(!root) return;
    root.innerHTML='';
    root.setAttribute('aria-label',t(cfg.title));
    var head=el('div','v66-head');
    var tx=el('div','v66-tx');
    tx.appendChild(el('span','v66-kick',t(T.kick)+' · '+cfg.items.length+' '+t(T.photos)));
    tx.appendChild(el('h2','v66-title',t(cfg.title)));
    tx.appendChild(el('p','v66-sub',t(cfg.sub)));
    head.appendChild(tx);
    var chips=el('div','v66-chips'); chips.setAttribute('role','group'); chips.setAttribute('aria-label',t(cfg.title));
    var keys=['all'].concat(Object.keys(cfg.groups));
    keys.forEach(function(k){
      var n=k==='all'?cfg.items.length:cfg.items.filter(function(x){return x[3]===k}).length; if(!n) return;
      var b=el('button','v66-chip',(k==='all'?t(T.all):t(cfg.groups[k]))+' '); b.type='button';
      b.appendChild(el('small','',String(n)));
      b.setAttribute('aria-pressed',String(filter===k));
      b.addEventListener('click',function(){filter=k;render();var f=root.querySelector('.v66-chip[aria-pressed="true"]'); if(f) f.focus()});
      chips.appendChild(b);
    });
    head.appendChild(chips);
    root.appendChild(head);
    var items=shown(), grid=el('div','v66-grid'), max=Math.min(items.length,5);
    for(var i=0;i<max;i++){(function(i){
      var it=items[i], b=el('button','v66-tile'+(i===0?' big':'')); b.type='button';
      b.setAttribute('aria-label',t(T.open)+': '+(en()?it[2]:it[1]));
      var img=el('img'); img.src=I+it[0]; img.alt=''; img.loading=i<2?'eager':'lazy'; img.decoding='async';
      b.appendChild(img);
      var cap=el('span','v66-cap',en()?it[2]:it[1]); b.appendChild(cap);
      if(i===max-1 && items.length>max){ var more=el('span','v66-more','+'+(items.length-max)); b.appendChild(more); b.classList.add('has-more'); }
      b.addEventListener('click',function(){openBox(items,i)});
      grid.appendChild(b);
    })(i)}
    root.appendChild(grid);
    var foot=el('div','v66-foot');
    foot.appendChild(el('span','v66-hint',t(T.hint)));
    var all=el('button','v66-all',t(T.see)+' '+items.length+' '+t(T.photos)+' →'); all.type='button';
    all.addEventListener('click',function(){openBox(items,0)});
    foot.appendChild(all);
    root.appendChild(foot);
  }
  function ensureBox(){
    if(box) return box;
    box=el('div','v66-box'); box.hidden=true; box.setAttribute('role','dialog'); box.setAttribute('aria-modal','true');
    box.innerHTML='<div class="v66-bx-bg"></div><figure class="v66-bx-fig"><img alt=""><figcaption><span class="v66-bx-cap"></span><span class="v66-bx-n"></span></figcaption></figure>'+
      '<button type="button" class="v66-bx-x">×</button><button type="button" class="v66-bx-p">‹</button><button type="button" class="v66-bx-nx">›</button><div class="v66-bx-th"></div>';
    document.body.appendChild(box);
    box.querySelector('.v66-bx-bg').addEventListener('click',closeBox);
    box.querySelector('.v66-bx-x').addEventListener('click',closeBox);
    box.querySelector('.v66-bx-p').addEventListener('click',function(){go(-1)});
    box.querySelector('.v66-bx-nx').addEventListener('click',function(){go(1)});
    box.addEventListener('keydown',function(e){
      if(e.key==='Escape'){e.preventDefault();closeBox()}
      else if(e.key==='ArrowLeft'){e.preventDefault();go(-1)}
      else if(e.key==='ArrowRight'){e.preventDefault();go(1)}
      else if(e.key==='Tab'){var f=[].slice.call(box.querySelectorAll('button')); var a=f.indexOf(document.activeElement);
        if(e.shiftKey&&a<=0){e.preventDefault();f[f.length-1].focus()} else if(!e.shiftKey&&a===f.length-1){e.preventDefault();f[0].focus()}}
    });
    var sx=null;
    box.addEventListener('pointerdown',function(e){sx=e.clientX});
    box.addEventListener('pointerup',function(e){if(sx==null)return; var d=e.clientX-sx; sx=null; if(Math.abs(d)>50) go(d<0?1:-1)});
    return box;
  }
  function paint(){
    var it=list[cur], b=box;
    var img=b.querySelector('img'); img.src=I+it[0]; img.alt=en()?it[2]:it[1];
    b.querySelector('.v66-bx-cap').textContent=en()?it[2]:it[1];
    b.querySelector('.v66-bx-n').textContent=(cur+1)+' / '+list.length;
    b.setAttribute('aria-label',t(cfg.title));
    b.querySelector('.v66-bx-x').setAttribute('aria-label',t(T.close));
    b.querySelector('.v66-bx-p').setAttribute('aria-label',t(T.prev));
    b.querySelector('.v66-bx-nx').setAttribute('aria-label',t(T.next));
    var th=b.querySelector('.v66-bx-th'); th.innerHTML='';
    list.forEach(function(x,i){var tb=el('button','v66-bx-tb'+(i===cur?' on':'')); tb.type='button'; tb.setAttribute('aria-label',(i+1)+' / '+list.length);
      var im=el('img'); im.src=I+x[0]; im.alt=''; im.loading='lazy'; tb.appendChild(im);
      tb.addEventListener('click',function(){cur=i;paint()}); th.appendChild(tb)});
    var on=th.querySelector('.on'); if(on&&on.scrollIntoView) try{on.scrollIntoView({block:'nearest',inline:'center'})}catch(e){}
  }
  function openBox(items,i){ensureBox(); list=items; cur=i; lastFocus=document.activeElement; box.hidden=false; document.documentElement.classList.add('v66-lock'); paint(); box.querySelector('.v66-bx-x').focus()}
  function closeBox(){if(!box)return; box.hidden=true; document.documentElement.classList.remove('v66-lock'); if(lastFocus&&lastFocus.focus) lastFocus.focus()}
  function go(d){cur=(cur+d+list.length)%list.length; paint()}
  function init(){ build(); new MutationObserver(function(){render(); if(box&&!box.hidden) paint()}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']}) }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init); else init();
  }
})();
