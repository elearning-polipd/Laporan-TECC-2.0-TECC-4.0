/* v22: pautan platform dan foto bukti (ARCHI-SPACE, Digital Discovery, MUET, dll). Widget boleh dibuang. Tiada <h2> (motion-v8 memecahkannya). */
(function(){'use strict';
var $=function(s,r){return(r||document).querySelector(s)};
function en(){var b=$('.lang-option[aria-pressed="true"]');return b&&b.dataset.lang==='en'}
function t(b,e){return en()?e:b}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var P='assets/images/platform/';
var css='.pf{margin:2.4rem auto;max-width:1180px;padding:0 1rem}.pf .pfk{display:inline-block;font:700 .72rem/1 Manrope,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#12302a;background:#B8FF3C;border-radius:99px;padding:.45rem .8rem}.pf .pft{font:800 clamp(1.5rem,3.4vw,2.3rem)/1.15 Manrope,sans-serif;color:#12302a;margin:.7rem 0 .4rem}.pf .pfl{max-width:62ch;color:#12302a;opacity:.85;margin:0 0 1.4rem;font:400 1rem/1.55 "DM Sans",sans-serif}'
+'.pfg{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:16px}.pfc{background:#fff;border:1px solid #d9efe6;border-radius:22px;overflow:hidden;display:flex;flex-direction:column;box-shadow:0 6px 22px rgba(18,48,42,.06)}'
+'.pfc button.pfi{all:unset;cursor:zoom-in;display:block;position:relative;background:#E6F7F0}.pfc button.pfi img{display:block;width:100%;height:210px;object-fit:cover}.pfc button.pfi:focus-visible{outline:3px solid #12302a;outline-offset:-3px}.pfc.tall button.pfi img{height:300px;object-position:top}'
+'.pfb{padding:1rem 1.1rem 1.2rem;display:flex;flex-direction:column;gap:.45rem;flex:1}.pfb b{font:800 1.05rem/1.25 Manrope,sans-serif;color:#12302a}.pfb p{margin:0;font:400 .92rem/1.5 "DM Sans",sans-serif;color:#12302a;opacity:.85}.pfb small{font:600 .74rem/1.3 "DM Sans",sans-serif;color:#12302a;background:#E6F7F0;border-radius:8px;padding:.3rem .5rem;align-self:flex-start}'
+'.pfa{display:flex;flex-wrap:wrap;gap:.5rem;margin-top:auto;padding-top:.5rem}.pfa a{font:700 .82rem/1 Manrope,sans-serif;text-decoration:none;color:#12302a;background:#C9B6F7;border-radius:99px;padding:.6rem .9rem}.pfa a:hover,.pfa a:focus-visible{background:#B8FF3C}'
+'.pfc.sm{flex-direction:row;align-items:stretch}.pfc.sm .pfb{padding:.9rem 1rem}.pfh{margin:1.8rem 0 .8rem;font:800 1.15rem/1.2 Manrope,sans-serif;color:#12302a}.pfn{margin-top:1rem;font:400 .82rem/1.45 "DM Sans",sans-serif;color:#12302a;opacity:.75}'
+'.pfs{background:#E6F7F0;border:1px solid #7EE2BC;border-radius:22px;padding:1rem;margin-bottom:1.2rem}.pfs button.pfi{all:unset;cursor:zoom-in;display:block;border-radius:14px;overflow:hidden}.pfs img{display:block;width:100%;height:auto}'
+'.pfov{position:fixed;inset:0;z-index:9999;background:rgba(255,255,255,.96);display:flex;align-items:center;justify-content:center;padding:1rem;cursor:zoom-out}.pfov img{max-width:100%;max-height:100%;border-radius:12px;box-shadow:0 10px 40px rgba(18,48,42,.25)}'
+'.pfe{position:relative;width:100%;height:0;padding-top:56.25%;border-radius:18px;overflow:hidden;box-shadow:0 2px 8px rgba(63,69,81,.16);background:#E6F7F0;margin:.4rem 0 .6rem}.pfe iframe{position:absolute;inset:0;width:100%;height:100%;border:0}'
+'.pfst{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:10px;margin-top:.4rem}.pfst button.pfi{all:unset;cursor:zoom-in;display:block;border-radius:12px;overflow:hidden;border:1px solid #d9efe6;background:#E6F7F0}.pfst img{display:block;width:100%;height:92px;object-fit:cover}'
+'@media(max-width:640px){.pfc button.pfi img{height:180px}.pfc.tall button.pfi img{height:240px}}';

function img(src,alt,cls){return '<button class="pfi" type="button" data-src="'+src+'" aria-label="'+esc(t('Besarkan foto: ','Enlarge photo: ')+alt)+'"><img src="'+src+'" alt="'+esc(alt)+'" loading="lazy"/></button>'}
function card(o){return '<article class="pfc'+(o.tall?' tall':'')+'">'+(o.img?img(o.img,o.alt||o.t,''):'')+'<div class="pfb"><b>'+esc(o.t)+'</b>'+(o.d?'<p>'+esc(o.d)+'</p>':'')+(o.s?'<small>'+esc(o.s)+'</small>':'')+'<div class="pfa">'+o.a.map(function(a){return '<a href="'+a[0]+'" target="_blank" rel="noopener">'+esc(a[1])+' ↗</a>'}).join('')+'</div></div></article>'}
function wrap(k,h,l,body,note){return '<div class="pf"><span class="pfk">'+esc(k)+'</span><div class="pft">'+esc(h)+'</div><p class="pfl">'+esc(l)+'</p>'+body+(note?'<p class="pfn">'+esc(note)+'</p>':'')+'</div>'}

var S='https://juliemarlina-collab.github.io/';
function archi(){
 var site=S+'ARCHI-SPACE-by-PPD/';
 var body='<div class="pfg">'
 +card({img:P+'archi-web-hero.webp',alt:t('Halaman utama laman ARCHI-SPACE','ARCHI-SPACE website home page'),t:t('Laman web ARCHI-SPACE','ARCHI-SPACE website'),d:t('Halaman utama dengan lapan bahagian: sebab pembangunan, ARCHI-KIT, evolusi, pelaksanaan dan impak.','Home page with eight sections: why it was built, ARCHI-KIT, evolution, implementation and impact.'),s:t('Tangkap skrin laman','Website screenshot'),a:[[site,t('Buka laman','Open website')]]})
 +card({img:P+'archi-youtube.webp',alt:t('Video penerangan ARCHI SPACE AKRI 2026 dalam laman','ARCHI SPACE AKRI 2026 explainer video embedded in the website'),t:t('Video penerangan 2 minit','2-minute explainer video'),d:t('Video ARCHI SPACE || AKRI 2026 di saluran YouTube POLITEKNIK PORT DICKSON Shout!TVET.','ARCHI SPACE || AKRI 2026 video on the POLITEKNIK PORT DICKSON Shout!TVET YouTube channel.'),s:t('Tangkap skrin video dalam laman','Screenshot of the video embedded in the website'),a:[['https://youtu.be/S5u1iQeVmVY',t('Tonton di YouTube','Watch on YouTube')]]})
 +card({img:P+'archi-ebook.webp',alt:t('E-buku interaktif ARCHI SPACE AKRI 2026, halaman 1 daripada 65','ARCHI SPACE AKRI 2026 interactive e-book, page 1 of 65'),t:t('E-buku pembuktian interaktif (65 halaman)','Interactive evidence e-book (65 pages)'),d:t('Setiap pautan biru pada halaman membuka bukti dalam Google Drive atau YouTube.','Each blue link on a page opens the evidence in Google Drive or YouTube.'),s:t('Kulit e-buku ialah ilustrasi, bukan foto aktiviti','The e-book cover is an illustration, not an activity photo'),a:[[site,t('Buka e-buku di laman','Open e-book on site')],['https://docs.google.com/presentation/d/1tX4sB6KkA_AaTnA82kNK0M6D67-hghL6xZKFNyp-HcM/edit',t('Versi Google Slides','Google Slides version')]]})
 +'</div>'
 +'<div class="pfh">'+t('Digital Discovery Series 2026 di TECC 4.0','Digital Discovery Series 2026 at TECC 4.0')+'</div><div class="pfg">'
 +card({img:P+'webwizard-sesi-1.webp',alt:t('Sesi Web Wizard di TECC 4.0','Web Wizard session at TECC 4.0'),t:'Web Wizard: From Idea to Live',d:t('Rabu 11 Nov 2026, Google Meet. Bina dan terbit laman web.','Wed 11 Nov 2026, Google Meet. Build and publish a website.'),s:t('Foto sesi, TECC 4.0','Session photo, TECC 4.0'),a:[['https://elearning-polipd.github.io/WebWizard-PoliPD/?v=3',t('Buka Web Wizard','Open Web Wizard')],[P+'webwizard-sesi-2.webp',t('Foto sesi 2','Session photo 2')]]})
 +card({img:P+'canvas-magic-sesi.webp',alt:t('Sesi Canvas Magic di TECC 4.0','Canvas Magic session at TECC 4.0'),t:'Canvas Magic: Interactive Hack',d:t('Khamis 12 Nov 2026, Google Meet. Cipta kuiz interaktif.','Thu 12 Nov 2026, Google Meet. Create interactive quizzes.'),s:t('Foto sesi, TECC 4.0','Session photo, TECC 4.0'),a:[['https://cheazlinapoli-tech.github.io/canvas-magic/',t('Buka Canvas Magic','Open Canvas Magic')]]})
 +'</div>'
 +'<div class="pfh">'+t('Technical English Semester 1: perbincangan kumpulan di TECC 4.0','Technical English Semester 1: group discussion at TECC 4.0')+'</div><div class="pfg">'
 +card({img:P+'te-diskusi-kumpulan.webp',alt:t('Pelajar berbincang dalam kumpulan dengan stimulus pada tablet di TECC 4.0','Students discussing in a group with a stimulus on a tablet at TECC 4.0'),t:t('Perbincangan kumpulan DUE10062','DUE10062 group discussion'),d:t('Pelajar Diploma Kecekapan Tenaga menganalisis stimulus keselamatan: kenal pasti bahaya, terangkan risiko, beri amaran dan cadangkan tindakan.','Energy Efficiency diploma students analyse safety stimuli: identify hazards, explain risks, give warnings and suggest actions.'),s:t('Foto sesi, TECC 4.0','Session photo, TECC 4.0'),a:[]})
 +card({t:t('Pembentangan poster produk DEQ1A','DEQ1A product poster presentation'),d:t('Pembentangan lisan poster produk oleh 7 kumpulan jenama: Toshiba, Schneider, Samsung, EcoFlow, Xiaomi, Tesla dan Philips. Setiap kumpulan memperkenalkan jenama, ciri, fungsi dan faedah produk.','Oral poster presentations by 7 brand groups: Toshiba, Schneider, Samsung, EcoFlow, Xiaomi, Tesla and Philips. Each group introduces the brand and the product features, functions and benefits.'),s:t('7 Ogos 2026, 8.00–11.00 pagi, Bilik TECC 4.0 (tempahan JPA diluluskan)','7 Aug 2026, 8.00–11.00 am, TECC 4.0 room (approved JPA booking)'),a:[]})
 +card({img:P+'te-enquiry-lab.webp',alt:t('Web app Enquiry Logic Lab, DEQ1A Minggu 9','Enquiry Logic Lab web app, DEQ1A Week 9'),t:'Enquiry Logic Lab (DEQ1A, Week 9)',d:t('Kelas aktif 120 minit: struktur enquiry enam bahagian, sokongan kemahiran bahasa rendah.','120-minute active class: six-part enquiry structure, low-proficiency support.'),s:t('Tangkap skrin web app','Web app screenshot'),a:[['https://deq1a-week9-enquiry-lab.jules2511.chatgpt.site/',t('Buka web app','Open web app')]]})
 +card({img:P+'te-safety-talk-lab.webp',alt:t('Web app Safety Talk Lab, DUE10062 Minggu 11','Safety Talk Lab web app, DUE10062 Week 11'),t:'Safety Talk Lab (Week 11)',d:t('Sesi 60 minit: bahaya, amaran, imperatif dan pasif, dan perbincangan keselamatan.','60-minute session: hazards, warnings, imperatives and passive voice, and safety discussion.'),s:t('Tangkap skrin web app','Web app screenshot'),a:[[S+'DUE10062_LESSON-WEEK-11/',t('Buka web app','Open web app')]]})
 +'</div>'
 +'<div class="pfh">'+t('Tujuh stimulus perbincangan','Seven discussion stimuli')+'</div><div class="pfst">'+[1,2,3,4,5,6,7].map(function(n){return '<button class="pfi" type="button" data-src="'+P+'te-stimulus-'+n+'.webp" aria-label="'+esc(t('Besarkan stimulus ','Enlarge stimulus ')+n)+'"><img src="'+P+'te-stimulus-'+n+'.webp" alt="'+esc(t('Stimulus ','Stimulus ')+n)+'" loading="lazy"/></button>'}).join('')+'</div><p class="pfn">'+t('Ilustrasi dijana AI, bukan foto sebenar. Bukan bukti kehadiran atau penggunaan.','AI-generated illustrations, not real photos. Not proof of attendance or use.')+'</p>'
 +'<div class="pfh">'+t('Platform lain di TECC 4.0','Other TECC 4.0 platform')+'</div><div class="pfg">'
 +card({t:t('Pembangunan Video AI','AI video development'),d:t('Laman bahan bengkel Video AI.','Workshop materials site for the AI video workshops.'),s:t('Pautan platform','Platform link'),a:[[S+'video_AI_creation/',t('Buka laman','Open site')]]})
 +card({t:t('Padlet: Bengkel Pembangunan Video Kreatif AI','Padlet: Creative AI Video Development Workshop'),d:t('Papan Padlet bengkel Video AI, dikongsi oleh Unit e-Pembelajaran POLIPD.','Padlet board for the AI video workshop, shared by the POLIPD e-Learning Unit.'),s:t('Pautan platform','Platform link'),a:[['https://padlet.com/elearningpolipd/bengkel-pembangunan-video-kreatif-ai-ptd1qrtp0fqdkyqa',t('Buka Padlet','Open Padlet')]]})
 +'</div>';
 return wrap(t('PEMBUKTIAN DALAM TALIAN','ONLINE EVIDENCE'),t('ARCHI-SPACE: laman web, video dan e-buku','ARCHI-SPACE: website, video and e-book'),t('Tiga bukti yang boleh dibuka terus oleh juri dan penilai. Pautan membawa ke sumber asal.','Three pieces of evidence that jurors and assessors can open directly. Links go to the original source.'),body,t('Foto ialah tangkap skrin laman. Bukan bukti kehadiran atau jam bilik.','Photos are website screenshots. They are not proof of attendance or room hours.'));
}
function muet(){
 var body='<div class="pfg">'+card({tall:true,img:P+'smart-muet-guide-cover.webp',alt:t('Kulit Smart MUET Guide edisi 2027','Smart MUET Guide 2027 edition cover'),t:t('Smart MUET Guide (Edisi 2027)','Smart MUET Guide (2027 edition)'),d:t('Panduan Listening, Speaking, Reading dan Writing, Unit Bahasa Inggeris, Jabatan Pengajian Am.','Guide to Listening, Speaking, Reading and Writing, English Language Unit, General Studies Department.'),s:t('Kulit panduan, bukan foto aktiviti','Guide cover, not an activity photo'),a:[[S+'Smart-MUET-v2/muet-hub.html',t('Buka hab MUET','Open MUET hub')]]})+'</div>';
 return wrap(t('PLATFORM MUET','MUET PLATFORM'),t('Smart MUET Guide','Smart MUET Guide'),t('Bahan persediaan MUET yang digunakan bersama kelas persediaan MUET.','MUET preparation material used with the MUET preparatory class.'),body,'');
}
function home(){
 var qg='https://www.canva.com/design/DAGcEP6BQEs/-STfccumEB_Maplh5pp_Wg/view';
 var guide='<div class="pfh">'+t('Panduan pantas: tatacara penggunaan fasiliti TECC','Quick guide: how to use TECC facilities')+'</div><div class="pfe"><iframe loading="lazy" src="'+qg+'?embed" title="'+esc(t('Tatacara penggunaan fasiliti TECC','TECC facilities usage guide'))+'" allowfullscreen="allowfullscreen" allow="fullscreen"></iframe></div><p class="pfn" style="margin:0 0 1.4rem">'+t('Reka bentuk Canva oleh Julie Marlina binti Hasan (POLIPD). Jika tidak muncul, ','Canva design by Julie Marlina binti Hasan (POLIPD). If it does not appear, ')+'<a href="'+qg+'" target="_blank" rel="noopener">'+t('buka di Canva','open in Canva')+' ↗</a></p>'
 ;
 var body='<div class="pfs"><button class="pfi" type="button" data-src="'+P+'dd-series-poster.webp" aria-label="'+esc(t('Besarkan poster','Enlarge poster'))+'"><img src="'+P+'dd-series-poster.webp" alt="'+esc(t('Poster Digital Discovery Series 2026: tiga bengkel AI','Digital Discovery Series 2026 poster: three AI workshops'))+'" loading="lazy"/></button></div>'
 +'<div class="pfg">'
 +card({t:'Web Wizard: From Idea to Live',d:t('Rabu 11 Nov 2026, Google Meet. Bina dan terbit laman web.','Wed 11 Nov 2026, Google Meet. Build and publish a website.'),s:t('Foto dokumentasi sesi dalam talian','Online session documentation'),a:[['https://elearning-polipd.github.io/WebWizard-PoliPD/?v=3',t('Buka Web Wizard','Open Web Wizard')]]})
 +card({t:'Canvas Magic: Interactive Hack',d:t('Khamis 12 Nov 2026, Google Meet. Cipta kuiz interaktif.','Thu 12 Nov 2026, Google Meet. Create interactive quizzes.'),s:t('Foto dokumentasi sesi dalam talian','Online session documentation'),a:[['https://cheazlinapoli-tech.github.io/canvas-magic/',t('Buka Canvas Magic','Open Canvas Magic')]]})
 +card({img:P+'flow-sesi-makmal.webp',alt:t('Peserta dan penyampai Powerful Video with Flow di makmal komputer','Participants and presenter at Powerful Video with Flow in the computer lab'),t:'Powerful Video with Flow',d:t('Isnin 16 Nov 2026, bersemuka. Hasilkan video pendek AI.','Mon 16 Nov 2026, face to face. Create short AI videos.'),s:t('Foto sesi di makmal komputer','Session photo in the computer lab'),a:[['https://powerful-flow-webinar-nhmy.afisza229801.chatgpt.site/',t('Buka bahan sesi','Open session materials')],[P+'flow-poster.webp',t('Poster sesi','Session poster')]]})
 +'</div>'
 +'<div class="pfh">'+t('Pautan platform dan bahan modul','Platform links and module materials')+'</div><div class="pfg">'
 +card({t:t('Siri Digital Discovery 2026','Digital Discovery Series 2026'),d:t('Laman rasmi siri tiga bengkel AI oleh Unit e-Learning POLIPD.','Official page of the three AI workshops by the POLIPD e-Learning Unit.'),a:[['https://elearning-polipd.github.io/PoliPD-Digital-Discovery-2026/',t('Buka laman siri','Open series page')]]})
 +card({t:t('Gemini Notebook untuk PdP','Gemini Notebook for T&L'),d:t('Bahan penggunaan NotebookLM dan Gemini dalam pengajaran.','NotebookLM and Gemini materials for teaching and learning.'),a:[[S+'Gemini-Notebook-for-T-L/',t('Buka laman','Open site')]]})
 +card({t:t('Hab digital CAMP21 PMKL 2026','CAMP21 PMKL 2026 digital hub'),a:[[S+'camp21-digital-hub-2026-PMKL/',t('Buka laman','Open site')]]})
 +card({t:t('Papan pemuka SMART DT bersama JKE','SMART DT dashboard with JKE'),a:[[S+'pilot-smart-dt-JKE/dashboard.html',t('Buka papan pemuka','Open dashboard')]]})
 +card({t:t('Pembentangan GENACITY 4.0 (Canva)','GENACITY 4.0 presentation (Canva)'),d:t('Bahan pembentangan 3 April 2026.','Presentation material, 3 April 2026.'),a:[['https://www.canva.com/design/DAHFwccbJfE/NLPmZKbTu_hYov24Kmk7Kg/view',t('Buka di Canva','Open in Canva')]]})
 +card({t:'Teach Nova Synergy (Canva)',a:[['https://www.canva.com/design/DAHAh5zSXZw/XOFHIbfM70dh1S7DLLZYdg/view',t('Buka di Canva','Open in Canva')]]})
 +card({t:t('CPCM 2026: Outcomes','CPCM 2026: Outcomes'),a:[[S+'CPCM-2026-Outcomes/',t('Buka laman','Open site')]]})
 +'</div>';
 return '<div class="pf">'+guide+'</div>'+wrap(t('PLATFORM DAN BAHAN MODUL','PLATFORMS AND MODULE MATERIALS'),t('Platform digital 2026','Digital platforms 2026'),t('Bengkel Digital Discovery dan platform pembelajaran yang dibangunkan atau digunakan semasa 2026.','Digital Discovery workshops and learning platforms built or used during 2026.'),body,t('Pautan dan foto ialah bahan program. Web Wizard dan Canvas Magic dikira dalam TECC 4.0 ikut rekod aktiviti; Powerful Video with Flow di makmal komputer, bukan bilik TECC.','Links and photos are programme materials. Web Wizard and Canvas Magic count under TECC 4.0 per the activity records; Powerful Video with Flow was in the computer lab, not a TECC room.'));
}
function place(){
 var html,anchor,mode;
 if($('#innovation')){html=archi();anchor=$('#innovation');mode='after'}
 else if($('#sharing')&&$('#modules')){html=muet();anchor=$('#sharing');mode='before'}
 else if($('#bukti')){html=home();anchor=$('#bukti');mode='after'}
 else return;
 var old=$('#pf22');var d=document.createElement('section');d.id='pf22';d.className='pf22 report-section';d.innerHTML=html;
 if(old)old.remove();
 anchor.parentNode.insertBefore(d,mode==='after'?anchor.nextSibling:anchor);
 d.dataset.l=en()?'en':'ms';
}
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
document.addEventListener('click',function(e){
 var b=e.target.closest&&e.target.closest('#pf22 button.pfi');
 if(b){var o=document.createElement('div');o.className='pfov';o.innerHTML='<img src="'+b.dataset.src+'" alt=""/>';o.addEventListener('click',function(){o.remove()});document.addEventListener('keydown',function k(ev){if(ev.key==='Escape'){o.remove();document.removeEventListener('keydown',k)}});document.body.appendChild(o);return}
 if(e.target.closest&&e.target.closest('.lang-option'))setTimeout(place,300);
});
function run(){try{var x=$('#pf22');if(!x||x.dataset.l!==(en()?'en':'ms'))place()}catch(e){}}
var inn=$('#innovation');if(inn&&'MutationObserver' in window)new MutationObserver(function(){setTimeout(run,60)}).observe(inn,{childList:true});
run();addEventListener('load',run);setTimeout(run,1200);
})();
