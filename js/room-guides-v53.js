(function(){
  const btn=document.getElementById('rg-preview'), reader=document.getElementById('rg-reader');
  if(!btn||!reader)return;
  const frame=reader.querySelector('iframe');
  btn.addEventListener('click',()=>{
    reader.hidden=!reader.hidden;
    btn.setAttribute('aria-expanded',String(!reader.hidden));
    if(reader.hidden)frame.removeAttribute('src');
    else {frame.src=frame.dataset.src;reader.scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});}
  });
})();
