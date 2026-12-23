/* v37: curated hero photos (real TECC photographs). Edit the lists below to change them. */
(function(){
var SETS={
 k34hero:[['assets/images/hero/tecc4.webp','Studio TECC 4.0','TECC 4.0 studio'],
          ['assets/images/gallery/idx-vr-studio.webp','Sesi VR di studio TECC 4.0','VR session in the TECC 4.0 studio'],
          ['assets/images/gallery/tecc2-ruang.webp','Ruang TECC 2.0','TECC 2.0 learning space']],
 ev34hero:[['assets/images/gallery/tecc2-ruang.webp','Ruang TECC 2.0','TECC 2.0 learning space'],
          ['assets/images/gallery/tecc4-kemudahan-studio-skrin-hijau.webp','Studio skrin hijau TECC 4.0','TECC 4.0 green-screen studio'],
          ['assets/images/gallery/idx-vr-studio.webp','Sesi VR di studio TECC 4.0','VR session in the TECC 4.0 studio']]
};
function apply(){
  var en=document.documentElement.lang==='en';
  Object.keys(SETS).forEach(function(id){
    var box=document.getElementById(id); if(!box) return;
    var imgs=box.querySelectorAll('img');
    SETS[id].forEach(function(p,i){var im=imgs[i]; if(!im) return;
      if(im.getAttribute('src')!==p[0]){im.removeAttribute('srcset');im.src=p[0];}
      im.alt=en?p[2]:p[1]; im.style.objectFit='cover'; var a=im.closest('a'); if(a&&a.getAttribute('href')!==p[0]){a.setAttribute('href',p[0]);a.setAttribute('aria-label',en?p[2]:p[1]);}});
  });
}
function run(){apply();[300,900,2000].forEach(function(t){setTimeout(apply,t)});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
new MutationObserver(apply).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();
