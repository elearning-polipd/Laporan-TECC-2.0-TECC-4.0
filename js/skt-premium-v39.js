/* V39 catalogue: source record rows, without copying or guessing links. */
(()=>{'use strict';
const root=document.getElementById('v39-catalogue'),D=window.TECC_KPI;if(!root||!D)return;
const en=()=>document.documentElement.lang==='en',t=(a,b)=>en()?b:a;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rows=D.rows.filter(r=>r.sourceRecord&&r.items?.some(n=>['1','2','3','4'].includes(n)));
const cats=()=>['e-Book / AR',t('Video PdP','Teaching video'),'Micro-credential',t('Video AI','AI video')];
let q='',category='all';
function results(){
 const list=rows.filter(r=>(category==='all'||r.items.includes(category))&&[r.name,r.nameEn,r.kind,r.kindEn,r.ebook?.dept,r.mc?.dept,r.video?.dept,...r.links.map(l=>l.label)].join(' ').toLowerCase().includes(q.trim().toLowerCase()));
 root.querySelector('.v39-count').textContent=list.length+' / '+rows.length+' '+t('produk','products');
 root.querySelector('.v39-productlist').innerHTML=list.map(r=>'<article class="v39-product"><div class="v39-producttype">'+esc(cats()[Number(r.items[0])-1])+'</div><div><h4>'+esc(en()?r.nameEn||r.name:r.name)+'</h4>'+(r.persistReview==='passed'?'<span class="v39-passed">'+esc(t('✓ Lulus semakan PERSIST','✓ Passed PERSIST review'))+'</span>':'')+'</div><div class="v39-productlinks">'+r.links.filter(l=>/^https:\/\//.test(l.url)).map(l=>'<a href="'+esc(l.url)+'" target="_blank" rel="noopener noreferrer">'+esc(l.label)+' ↗</a>').join('')+'</div></article>').join('')||'<p>'+esc(t('Tiada produk sepadan.','No matching products.'))+'</p>';
}
function render(){
 root.innerHTML='<header class="v39-cathead"><div><h3>'+esc(t('Direktori produk digital','Digital product directory'))+'</h3><p>'+esc(t('Cari tajuk dan buka bahan di platform asal.','Find titles and open materials on their original platforms.'))+'</p></div><a href="docs/digital-products-ppd-2026.csv" download>'+esc(t('Muat turun daftar CSV','Download CSV register'))+' ↓</a></header><div class="v39-catcontrols"><label>'+esc(t('Cari produk','Search products'))+'<input type="search" placeholder="'+esc(t('Tajuk atau kata kunci','Title or keyword'))+'" value="'+esc(q)+'"></label><label>'+esc(t('Kategori','Category'))+'<select><option value="all">'+esc(t('Semua kategori','All categories'))+'</option>'+cats().map((c,i)=>'<option value="'+(i+1)+'"'+(category===String(i+1)?' selected':'')+'>'+esc(c)+'</option>').join('')+'</select></label></div><p class="v39-count" aria-live="polite"></p><div class="v39-productlist"></div>';
 root.querySelector('input').addEventListener('input',e=>{q=e.target.value;results()});root.querySelector('select').addEventListener('change',e=>{category=e.target.value;results()}); results();
}
render();new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();
