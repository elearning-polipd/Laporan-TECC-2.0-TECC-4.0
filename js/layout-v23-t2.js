/* v23 TECC 2.0: moves Visi/Misi/Objektif up, swaps room photo, adds in-chapter pill sub-navigator. Removable with layout-v23.css. */
(function(){
if(!document.querySelector('.rl'))return;
document.body.classList.add('v23','v23t2');
function en(){var a=document.querySelector('.lang-option[aria-pressed="true"]');return a&&a.dataset.lang==='en'}
var MAP={intro:[['profile','Maklumat asas','Basic info'],['v23vm','Visi & objektif','Vision & objectives'],['zv16','Ruang & zon','Space & zones']],
admin:[['admin','Pengurusan ruang','Space management'],['sop','SOP','SOP']],
dash:[['dash','Risikan penggunaan','Usage insight']],
usage:[['utility','Ringkasan','Summary'],['timetable','Jadual','Timetable'],['roomtl','Garis masa','Timeline']],
analysis:[['analysis','Dapatan utama','Key findings'],['rubric','Rubrik bintang','Star rubric']],
ele1:[['t2e1','Item rubrik','Rubric items'],['modules','Modul PdP','Teaching modules'],['pf22','Platform','Platforms']],
highlights:[['sharing','Penyebarluasan','Dissemination'],['gal2','Galeri','Gallery']]};
function fix(){
 var z=document.getElementById('zones'),p=document.getElementById('profile');
 if(z&&p&&!document.getElementById('v23vm')){var vm=z.querySelector('.vm');
  if(vm){var w=document.createElement('div');w.id='v23vm';w.className='wrap v23-vm';var n=vm,items=[];
   while(n){items.push(n);n=n.nextElementSibling;if(n&&!(n.matches('h3.sub')||n.matches('ol.objs')||n.matches('p.small')))break}
   var firstWrap=p.querySelector('.wrap');items.forEach(function(e){w.appendChild(e)});firstWrap.after(w)}}
 var g=document.querySelector('.v7-roomgallery .v7-photo img');
 if(g&&g.getAttribute('src').indexOf('tecc2-zon-komputer')<0){g.setAttribute('src','assets/images/gallery/tecc2-zon-komputer.webp');g.alt='Ruang TECC 2.0: zon komputer dan susun atur kolaboratif'}
 Object.keys(MAP).forEach(function(k){var panel=document.querySelector('.tabpanel[data-panel="'+k+'"]');if(!panel)return;
  var head=panel.querySelector('.chhead');if(!head)return;var old=panel.querySelector('.v23-pills');
  var key=(en()?'en':'ms')+MAP[k].filter(function(m){return document.getElementById(m[0])}).length;if(old&&old.dataset.k===key)return;if(old)old.remove();
  var row=document.createElement('div');row.className='v23-pills';row.dataset.k=key;var h='';
  MAP[k].forEach(function(m){if(document.getElementById(m[0]))h+='<a href="#'+m[0]+'" data-go="'+m[0]+'">'+(en()?m[2]:m[1])+'</a>'});
  h+='<a class="ext" href="lampiran.html">'+(en()?'Evidence & appendices ↗':'Bukti & lampiran ↗')+'</a><a class="ext" href="tecc4.html">TECC 4.0 ↗</a>';
  row.innerHTML=h;head.after(row)})}
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('.v23-pills a[data-go]');if(!a)return;e.preventDefault();e.stopImmediatePropagation();
 var t=document.getElementById(a.dataset.go);if(!t)return;var off=function(){return t.getBoundingClientRect().top+window.scrollY-70};
 window.scrollTo({top:off(),behavior:'smooth'})},true);
document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('.lang-option'))[200,900].forEach(function(ms){setTimeout(fix,ms)})});
function boot(){fix();[700,1600,3200].forEach(function(ms){setTimeout(fix,ms)})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
