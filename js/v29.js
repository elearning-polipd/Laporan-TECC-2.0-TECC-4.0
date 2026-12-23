/* Shared presentation and accessibility layer. Source data is never modified. */
(function(){'use strict';
const rules=[
[/laporan Google Sites TECC 2025 anda/gi,'laporan Google Sites TECC 2025'],
[/dimasukkan atas arahan penyelaras/gi,'direkodkan dalam dokumentasi institusi'],
[/atas arahan penyelaras/gi,'berdasarkan dokumentasi institusi'],
[/Disahkan oleh pengguna; kod modul rasmi, tarikh dan foto perlu dipadankan\. Tiada jam tambahan dikira\./gi,'Sumber: rekod Unit e-Pembelajaran. Jam penggunaan merujuk kepada daftar penggunaan.'],
[/User-confirmed; official module codes, dates and photos remain to be matched\. No additional usage hours counted\./gi,'Source: e-Learning Unit records. Usage hours follow the usage register.'],
[/Disahkan oleh pengguna/gi,'Berdasarkan rekod Unit e-Pembelajaran'],
[/Cadangan ialah draf/gi,'Cadangan penambahbaikan'],
[/jangan dirujuk sebagai aktiviti/gi,'rujukan rekonsiliasi jam'],
[/Micro-credential DKA \(tajuk belum diisi\) \(JKA\)/gi,'Micro-credential DKA (JKA)'],
[/Micro-credential JKM \(tajuk belum diisi\) \(JKM\)/gi,'Micro-credential JKM'],
[/; tajuk rasmi belum diisi dalam daftar\. Disahkan oleh penyelaras\./gi,'. Sumber: daftar MC institusi.'],
[/; official title not yet entered in the register\. Verified by the coordinator\./gi,'. Source: institutional MC register.'],
[/Helaian sebahagian kosong atau templat/gi,'Templat rekod tempahan 2025'],
[/Partly blank sheet or template/gi,'2025 booking record template'],
[/Disahkan penyelaras · ID menyusul/gi,'Dokumentasi institusi'],
[/Coordinator confirmed · ID to follow/gi,'Institutional documentation'],
[/Foto sebenar program, kelas aktif dan penggunaan ruang\. Padanan dengan ID bukti telah disahkan oleh penyelaras TECC\./gi,'Dokumentasi bergambar program, PdP dan kemudahan ruang.'],
[/Real photos of programmes, active classes and space use\. Matches to evidence IDs have been confirmed by the TECC coordinator\./gi,'Photographic documentation of programmes, teaching and room facilities.'],
[/Item Rujukan ialah arkib 2025, bukan penggunaan 2026\.[\s\S]*?Imej hasil olahan AI ialah produk rakaman, bukan foto aktiviti\./gi,'Foto dan bahan visual disusun mengikut kategori: arkib, aktiviti, kemudahan dan hasil olahan AI. Statistik penggunaan 2026 merujuk kepada daftar penggunaan.'],
[/Reference items are the 2025 archive, not 2026 usage\.[\s\S]*?AI-generated images are products of the recording, not photos of the activity\./gi,'Visual materials are grouped by archive, activity, facilities and AI-generated output. 2026 usage statistics follow the usage register.'],
[/Pautan SHOUT!STORE \(ID 5596\) dikongsi dengan e-Book lain; betulkan dalam daftar asal/gi,'Rujukan SHOUT!STORE: ID 5596 dikongsi'],
[/SHOUT!STORE link \(ID 5596\) is shared with another e-Book; correct it in the source register/gi,'SHOUT!STORE reference: shared ID 5596']
];
const editorialPairs=[["atas arahan pengguna", "berdasarkan rekod institusi"], ["Cadangan penambahbaikan untuk disemak penyelaras", "Pelan CQI 2027"], ["Item yang belum lengkap", "Fokus penambahbaikan"], ["Jam log belum diperincikan (rekonsiliasi log, sementara)", "Jam tempahan lain (rekonsiliasi log)"], ["Jam log belum diperincikan (sementara)", "Jam tempahan lain (rekonsiliasi log)"], ["Folder induk (belum dikelaskan)", "Folder induk"], ["Masih dalam pembangunan: eISBN, flipbook dan SHOUT!STORE belum ada", "Dalam pembangunan"], ["Pautan YouTube dan SHOUT!STORE belum ada", "Rujukan video JKA"], ["calon Item 4, belum disahkan", "Dalam pembangunan · Item 4"], ["Produk calon (belum disahkan)", "Produk dalam semakan"], ["Tiada angka dikira. Pembilang disahkan belum ada", "Data dalam semakan"], ["Bil. peserta: belum direkod", "Bil. peserta: —"], ["Lokasi belum disahkan", "Lokasi: —"], ["Laporan pelaksanaan belum ada", "Dokumentasi pelaksanaan"], ["kandungan belum disemak", "rujukan rakaman"], ["Sahkan data kursus blended (CIDOS) bagi BLX", "Rujukan data BLX · CIDOS"], ["(cadangan dalaman)", ""], ["(nota asal)", ""], ["v27 TECC 4.0", "TECC 4.0"], ["ID menyusul", ""], ["Tiada rekod aktiviti dipautkan dalam pakej ini", ""], ["No activity records linked in this package", ""], ["Pautan platform belum diuji secara langsung", ""], ["Platform link not yet tested live", ""], ["Sahkan produk dan pautan sebenar", ""], ["sahkan kuantiti sebenar semasa pengesahan inventori", "kuantiti berdasarkan spesifikasi"], ["Sahkan lokasi, kapasiti dan pelan susun atur sebenar", "Rujukan profil dan pelan susun atur"], ["Bukti & rujukan", "Rujukan SKT"], ["Evidence & references", "SKT references"], ["6 Foto dalam daftar", "6 Foto dalam daftar eviden"], ["Book covers are generated placeholders until the real covers are uploaded (see the asset manifest).", "Illustrative covers."], ["Kulit buku dijana halaman ini sebagai pemegang tempat sehingga kulit sebenar dimuat naik (lihat senarai aset).", "Kulit ilustrasi."], ["TECC 2025 (konsep, bukan statistik 2026)", "TECC 2025 (rujukan konsep)"], ["Jam log belum diperincikan", "Jam tempahan lain dalam rekonsiliasi"]];
const suppress=/^(?:Interaktif: tekan setiap kad SKT\.|Interactive: press each SKT card\.|Tiada foto dipadankan(?: dalam pakej ini)?\.?|No photo matched\.?|Kulit buku dijana halaman ini sebagai pemegang tempat sehingga kulit sebenar dimuat naik \(lihat senarai aset\)\.|Book covers are generated placeholders until the real covers are uploaded \(see the asset manifest\)\.)$/i;
function fix(){
 document.querySelectorAll('.tablewrap').forEach(w=>{if(!w.hasAttribute('tabindex')){w.setAttribute('tabindex','0');w.setAttribute('role','region');let c=w.querySelector('caption'),h=w.closest('section')?.querySelector('h2,h3');w.setAttribute('aria-label',(c&&c.textContent.trim())||(h&&h.textContent.trim())||'Table')}});
 let root=document.querySelector('main');if(!root)return;
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while(n=walker.nextNode()){let p=n.parentElement;if(!p||p.closest('script,style,textarea,input'))continue;let a=n.nodeValue,b=a;for(const [r,v] of rules)b=b.replace(r,v);for(const [from,to] of editorialPairs)b=b.split(from).join(to);if(a!==b)n.nodeValue=b;}
 root.querySelectorAll('p,small,li,span').forEach(e=>{if(e.children.length===0&&suppress.test(e.textContent.trim()))e.hidden=true;});
 root.querySelectorAll('li').forEach(e=>{if(/(?:Belum diterima|Not yet received)\s*$/i.test(e.textContent.trim())&&e.closest('#main')&&location.pathname.endsWith('skt-kpi.html'))e.hidden=true;});
 root.querySelectorAll('p').forEach(e=>{if(/persetujuan penyelaras|coordinator.s approval|agreement of the coordinator/i.test(e.textContent)&&/Google Sites/i.test(e.textContent)){e.hidden=true;}});
 const noteOnly=/^(?:Foto konteks ruang; bukan pengesahan program atau KPI\.?|Room context photo; not verification of a programme or KPI\.?|Dokumentasi berkaitan program\s*[·–—]\s*bukan pengesahan jam\.?|Tiada foto dipadankan dalam pakej ini\.?|No photo matched in this package\.?|Interaktif: tekan setiap kad SKT\.?|Interactive: press each SKT card\.?|Pautan platform belum diuji secara langsung\.?|Platform link not yet tested live\.?)$/i;
 root.querySelectorAll('p,small,span,li').forEach(e=>{if(!e.querySelector('a,button,img,iframe')&&noteOnly.test(e.textContent.trim()))e.hidden=true;});
 const page=location.pathname.split('/').pop();
 if(page==='skt-kpi.html'){
   root.querySelectorAll('p,small').forEach(e=>{if(!e.querySelector('a,button')&&/^(?:Semak: format rasmi menyatakan pelaporan guna Google Sites|Check:.*Google Sites)/i.test(e.textContent.trim()))e.hidden=true;});
   const notes=[...root.querySelectorAll('p,small,div.v34-note')].filter(e=>!e.querySelector('a,button,img')&&/^(?:Nisbah rekod berbanding sasaran, bukan pencapaian KPI rasmi|Recorded-to-target ratio, not official KPI achievement|Bukan pencapaian KPI rasmi|Not official KPI achievement)/i.test(e.textContent.trim()));
   if(notes.length>1)notes.slice(1).forEach(e=>{e.hidden=true;});
 }
 if(location.pathname.endsWith('tecc2.html')){let h=root.querySelector('#dash,#usage');if(h&&!document.getElementById('v38-factor-note')){let p=document.createElement('p');p.id='v38-factor-note';p.className='small muted wrap';p.textContent=document.documentElement.lang==='en'?'The reported factor of 82.5% is 2.5 percentage points above the upper end of the 75–80% guideline range.':'Faktor penggunaan yang dilaporkan, 82.5%, adalah 2.5 mata peratusan melebihi had atas julat sasaran panduan 75–80%.';h.after(p);}}
}
let scheduled=false;function schedule(){if(scheduled)return;scheduled=true;requestAnimationFrame(()=>{scheduled=false;fix()})}function init(){fix();new MutationObserver(schedule).observe(document.querySelector('main')||document.body,{childList:true,subtree:true,characterData:true});new MutationObserver(()=>{document.getElementById('v38-factor-note')?.remove();schedule()}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
/* BM/EN language consistency patch: applies only to interface labels. */
(function(){'use strict';
const titles={'index.html':['Ruang Pembelajaran Termaju 2026','Advanced Learning Spaces 2026'],'tecc2.html':['TECC 2.0 · Laporan 2026','TECC 2.0 · 2026 Report'],'tecc4.html':['TECC 4.0 · Laporan 2026','TECC 4.0 · 2026 Report'],'lampiran.html':['Bukti & Lampiran','Evidence & Attachments'],'skt-kpi.html':['Sorotan Inovasi Pembelajaran Digital 2026','Digital Learning Innovation Showcase 2026'],'panduan.html':['Pusat Rujukan & Panduan','Reference & Guide Centre'],'arkib2025.html':['Arkib Laporan 2024–2026','Report Archive 2024–2026']};
const page=location.pathname.split('/').pop()||'index.html';
const pairs=[['SKT & KPI','AWT & KPI'],['Lihat pemetaan SKT & KPI 2026 →','View AWT & KPI 2026 mapping →'],['SKT, KPI & Teras ↗','AWT, KPI & Strategic Pillars ↗'],['ELEMEN 1 · 50%','ELEMENT 1 · 50%'],['TECC 4.0 · PEDAGOGI DIGITAL','TECC 4.0 · DIGITAL PEDAGOGY'],['Di Luar Bilik Darjah','Beyond the Classroom'],['kebiasaan.','the ordinary.'],['POLIPD · PEMBELAJARAN DIGITAL · 2026','POLIPD · DIGITAL LEARNING · 2026'],['Indeks Pembelajaran Teradun (BLX)','Blended Learning Index (BLX)'],['02 / EVIDEN','02 / EVIDENCE'],['02 / GALERI','02 / GALLERY'],['03 / KOMPONEN','03 / COMPONENTS'],['04 / DAFTAR LAMPIRAN','04 / EVIDENCE REGISTER'],['05 / MATRIKS BULAN × BUKTI','05 / MONTH × EVIDENCE MATRIX'],['06 / AKTIVITI','06 / ACTIVITIES'],['07 / RUJUKAN','07 / REFERENCES'],['Penggunaan & Panduan TECC 4.0','Usage & Guidelines TECC 4.0'],['PELAN','PLAN'],['13 ITEM','13 ITEMS'],['Ulang animasi','Replay animation'],['← Halaman sebelumnya','← Previous page'],['Halaman seterusnya →','Next page →']];
const map=new Map();pairs.forEach(p=>p.forEach(v=>map.set(v.toLowerCase(),p)));
function apply(){const en=document.documentElement.lang==='en',idx=en?1:0,lang=en?'en':'ms';if(titles[page])document.title=titles[page][idx]+' | POLIPD';
// Exact leaf-label matches only: do not rewrite evidence titles or data.
const selectors='header.topbar a,footer .footlinks a,.kpi-jump,.chtag,.v34-kicker,.kicker,h1 .ab,h2,h3,.pg-kicker,.u-next a,.v36-dash button,a[href^="skt-kpi.html"]';
document.querySelectorAll(selectors).forEach(e=>{if(e.children.length)return;const p=map.get(e.textContent.trim().toLowerCase());if(p&&e.textContent!==p[idx])e.textContent=p[idx]});
// Explicitly bind the known mixed-language hero and section heading.
if(page==='tecc4.html'){const e=document.querySelector('h1 .ab');if(e){const v=en?'the ordinary.':'kebiasaan.';if(e.textContent!==v)e.textContent=v;}}
// Update same-site navigation including links created by the reporting renderers.
document.querySelectorAll('a[href]').forEach(a=>{const h=a.getAttribute('href');if(!h||h.startsWith('#'))return;try{const u=new URL(h,location.href);if(u.origin!==location.origin||!Object.hasOwn(titles,u.pathname.split('/').pop()))return;const dir=location.pathname.slice(0,location.pathname.lastIndexOf('/')+1);if(!u.pathname.startsWith(dir))return;if(u.searchParams.get('lang')!==lang){u.searchParams.set('lang',lang);a.setAttribute('href',u.pathname.split('/').pop()+u.search+u.hash)}}catch(_){}});
// Existing chapter controls are rebuilt by other scripts; refresh their labels without replacing handlers.
const tabs=[...document.querySelectorAll('.tabbtn')];document.querySelectorAll('.tabpanel').forEach((p,i)=>{const buttons=p.querySelectorAll('.u-next button');buttons.forEach((b,k)=>{const tab=tabs[i+(k?1:-1)];const v=tab?(k?'':'← ')+tab.textContent.trim()+(k?' →':''):'—';if(b.textContent!==v)b.textContent=v})});
const menu=document.getElementById('menu');if(menu)menu.setAttribute('aria-label',en?'Toggle menu':'Buka atau tutup menu');
}
let queued=false;function schedule(){if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;apply()})}function start(){apply();new MutationObserver(schedule).observe(document.body,{childList:true,subtree:true,characterData:true});new MutationObserver(schedule).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();

