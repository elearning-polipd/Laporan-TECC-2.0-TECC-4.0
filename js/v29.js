/* v29 shared accessibility helpers. Never moves the page. */
(function(){
function fix(){
  document.querySelectorAll('.tablewrap').forEach(function(w){
    if(!w.hasAttribute('tabindex')){w.setAttribute('tabindex','0');w.setAttribute('role','region');
      var c=w.querySelector('caption'),h=w.closest('section')&&w.closest('section').querySelector('h2,h3');
      w.setAttribute('aria-label',(c&&c.textContent.trim())||(h&&h.textContent.trim())||'Table')}
  });
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fix);else fix();
setTimeout(fix,1500);setTimeout(fix,4000);
})();
