/* v62: teks alt gambar mengikut bahasa. Jika alt gambar sama dengan teks BM pada elemen [data-bm][data-en],
   alt ditukar kepada versi EN apabila bahasa EN dipilih, dan dipulihkan apabila BM dipilih. */
(function(){'use strict';
function lang(){var b=document.querySelector('.lang-option[aria-pressed="true"]');return b&&b.dataset.lang==='en'?'en':'ms'}
function map(){var m={};document.querySelectorAll('[data-bm][data-en]').forEach(function(e){var k=(e.getAttribute('data-bm')||'').trim();if(k&&!m[k])m[k]=e.getAttribute('data-en')});return m}
function run(){var L=lang(),m=null;
 document.querySelectorAll('img[alt]').forEach(function(im){
  if(!im.hasAttribute('data-alt-bm')){var a=(im.getAttribute('alt')||'').trim();if(!a)return;im.setAttribute('data-alt-bm',a)}
  var bm=im.getAttribute('data-alt-bm');
  if(L==='en'){if(!m)m=map();if(m[bm])im.setAttribute('alt',m[bm])}else im.setAttribute('alt',bm)})}
document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('.lang-option'))[300,1200,2500].forEach(function(ms){setTimeout(run,ms)})});
function boot(){[400,1500,3500].forEach(function(ms){setTimeout(run,ms)})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
