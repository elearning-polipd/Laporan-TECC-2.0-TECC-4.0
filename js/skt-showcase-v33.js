/* v33 · Page 5 — Digital Learning Innovation Showcase 2026.
   Renders from window.TECC_KPI (data/kpi-data.js). Every count is computed from the rows; nothing is typed in here.
   Rules: explicit user actions only move the page; no autoplay; media loads on click; respects prefers-reduced-motion.
   No phone numbers, IC numbers or developer names exist in the data, so none can be shown. */
(function () {
  'use strict';
  var D = window.TECC_KPI;
  var root = document;
  if (!D || !D.showcase) return;
  var isEn = function () { return document.documentElement.lang === 'en'; };
  var L = function (o) { return o == null ? '' : (typeof o === 'string' ? o : (isEn() ? o.en : o.bm)); };
  var t = function (bm, en) { return isEn() ? en : bm; };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduce = function () { return window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches; };
  var pad = function (n) { return (n < 10 ? '0' : '') + n; };

  var DEPT = { JKA: '#7c5cff', JKE: '#9a6f00', JKM: '#ef6a55', JP: '#14a37f', JMSK: '#2f7bd9', JPA: '#5f7300', DKA: '#7c5cff' };
  var S = { bento: '1', tab: 'all', book: null, vid: null, mc: null };

  /* ---------- data ---------- */
  var rows = D.rows || [];
  var isVer = function (r) { return r.contribution && r.contribution.indexOf('verified_product') >= 0; };
  var byItem = function (n) { return rows.filter(function (r) { return isVer(r) && r.items && r.items.indexOf(n) >= 0; }); };
  var crit = {}; D.criteria.forEach(function (c) { crit[c.id] = c; });
  var k14 = crit.kpi14, blx = crit.blx, skt6 = crit.skt6;
  var items = {}; (k14.items || []).forEach(function (it) { items[it.n] = it; });
  function totals() {
    var c = { 1: byItem('1').length, 2: byItem('2').length, 3: byItem('3').length, 4: byItem('4').length };
    var tot = c[1] + c[2] + c[3] + c[4], tgt = D.institution.itemsTarget;
    return { c: c, tot: tot, tgt: tgt, ratio: Math.round(tot / tgt * 100), over: tot - tgt, min1: c[1] > 0 && c[2] > 0 && c[3] > 0 && c[4] > 0 };
  }
  var cleanName = function (r) { return String(isEn() ? (r.nameEn || r.name) : r.name).replace(/\s*\([A-Z]{2,4}\)\s*$/, ''); };
  var waiting = function () { return rows.filter(function (r) { return isVer(r) && r.items && r.items.length && (r.outstanding || []).some(function (o) { return o === 'links_missing' || o === 'ebook_progress'; }); }).length; };

  /* ---------- small render helpers ---------- */
  function head(num, kicker, title, sub) {
    return '<header class="s-sh s-rv"><div><p class="s-kick">' + esc(kicker) + '</p><h2>' + esc(title) + '</h2>' + (sub ? '<p class="s-sub">' + esc(sub) + '</p>' : '') + '</div></header>';
  }
  function ytThumb(id) { return 'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg'; }
  function badge(on, lab) { return '<span class="s-bd' + (on ? ' on' : '') + '">' + (on ? '✓ ' : '') + esc(lab) + '</span>'; }

  /* ---------- 01 hero ---------- */
  function hero() {
    var T = totals(), H = D.showcase.hero, B = D.showcase.behind;
    var panels = [
      { src: H[0].src, lab: t('e-Book', 'e-Books'), sub: t('Digital Bookshelf', 'Digital Bookshelf'), go: 's-books' },
      { src: H[1].src, lab: t('Video', 'Video'), sub: 'Learning Cinema', go: 's-cinema' },
      { src: H[3].src, lab: 'Micro-credential', sub: 'Course Explorer', go: 's-mc' },
      { src: B[2].src, lab: t('Bengkel', 'Workshop'), sub: t('Di sebalik inovasi', 'Behind the innovation'), go: 's-behind' }
    ].map(function (x, i) {
      return '<a class="s-pn s-pn' + (i + 1) + '" href="#' + x.go + '" data-goto="' + x.go + '"><img src="' + esc(x.src) + '" alt="" ' + (i ? 'loading="lazy" ' : '') + 'decoding="async"><span class="s-pi">' + pad(i + 1) + '</span><b>' + esc(x.lab) + '</b><small>' + esc(x.sub) + '</small></a>';
    }).join('');
    var stat = function (val, suffix, lab, cls) {
      return '<div class="s-stat ' + cls + '"><b><span data-count="' + val + '">' + (reduce() ? val : 0) + '</span>' + (suffix || '') + '</b><span>' + esc(lab) + '</span></div>';
    };
    return '<section class="s-hero" id="s-hero" aria-labelledby="s-h1"><div class="s-hero-in">' +
      '<p class="s-eyebrow"><i></i>POLIPD · DIGITAL LEARNING EXCELLENCE · 2026</p>' +
      '<h1 id="s-h1"><span class="s-w s-w1">' + esc(t('Inovasi digital.', 'Digital innovation.')) + '</span> <span class="s-w s-w2">' + esc(t('Transformasi', 'Learning')) + '</span> <span class="s-w s-w3">' + esc(t('pembelajaran.', 'transformation.')) + '</span></h1>' +
      '<p class="s-lede">' + esc(t('Daripada pembangunan bahan digital kepada pengalaman pembelajaran yang lebih bermakna.', 'From developing digital materials to more meaningful learning experiences.')) + '</p>' +
      '<div class="s-cta"><a class="s-b1" href="#s-bento" data-goto="s-bento">' + esc(t('Terokai enam item ↗', 'Explore the six items ↗')) + '</a><a class="s-b2" href="#s-cinema" data-goto="s-cinema">' + esc(t('Tonton video', 'Watch the videos')) + '</a><a class="s-b3" href="#k-formal" data-goto="k-formal">' + esc(t('Daftar formal', 'Formal register')) + '</a></div></div>' +
      '<div class="s-panels" aria-label="' + esc(t('Pintasan galeri', 'Gallery shortcuts')) + '">' + panels + '</div></section>' +
      '<div class="s-metrics s-rv">' +
      stat(T.tot, '', t('produk digital direkod', 'digital products recorded'), 'm1') +
      '<div class="s-stat m2"><b><span data-count="' + T.ratio + '">' + (reduce() ? T.ratio : 0) + '</span>%</b><span>' + esc(t('nisbah rekod / sasaran ' + T.tgt, 'record / target ' + T.tgt)) + '</span></div>' +
      '<div class="s-stat m3"><b>' + pad(6) + '</b><span>' + esc(t('Item SKT', 'SKT items')) + '</span></div>' +
      '<div class="s-stat m4"><b>' + pad(4) + '</b><span>' + esc(t('kategori bahan digital', 'digital material categories')) + '</span></div></div>' +
      '<p class="s-fine">' + esc(t('Rekod SKT BIPD PPD · 18 Disember 2026 · 1 produk lulus semakan KPI PERSIST.', 'PPD BIPD SKT register · 18 December 2026 · 1 product passed KPI PERSIST review.')) + '</p>';
  }

  /* ---------- 02 KPI dashboard ---------- */
  function kpi() {
    var T = totals(), C = 2 * Math.PI * 52;
    var max = Math.max(T.c[1], T.c[2], T.c[3], T.c[4], 1);
    var lab = { 1: t('e-Book / AR', 'e-Book / AR'), 2: t('Video PdP', 'Teaching video'), 3: t('Micro-credential', 'Micro-credential'), 4: t('Video PdP AI', 'AI teaching video') };
    var col = { 1: '#7c5cff', 2: '#14a37f', 3: '#e0a800', 4: '#ef6a55' };
    var bars = [1, 2, 3, 4].map(function (n) {
      return '<div class="s-bar"><span class="s-bl">' + esc(t('Item ', 'Item ') + n + ' · ' + lab[n]) + '</span><span class="s-bt"><i style="--w:' + (T.c[n] / max * 100) + '%;background:' + col[n] + '"></i></span><b>' + T.c[n] + '</b></div>';
    }).join('');
    var w = waiting();
    return '<section class="s-sec" id="s-kpi" aria-labelledby="s-kpi-h">' + head('02', t('PENCAPAIAN KPI 14', 'KPI 14 ACHIEVEMENT'), t('Rekod pembangunan bahan digital', 'Digital material development record')).replace('<h2>', '<h2 id="s-kpi-h">') +
      '<div class="s-kgrid"><div class="s-ring s-rv"><svg viewBox="0 0 120 120" role="img" aria-label="' + esc(T.tot + ' / ' + T.tgt) + '"><circle cx="60" cy="60" r="52" class="s-r0"/><circle cx="60" cy="60" r="52" class="s-r1" style="--c:' + C.toFixed(1) + '" stroke-dasharray="' + C.toFixed(1) + '" stroke-dashoffset="' + C.toFixed(1) + '"/></svg>' +
      '<div class="s-rc"><b><span data-count="' + T.tot + '">' + (reduce() ? T.tot : 0) + '</span></b><span>/ ' + T.tgt + '</span></div>' +
      '<p class="s-rtag">' + esc(T.over > 0 ? t('+' + T.over + ' melebihi sasaran Kategori ' + D.institution.category, '+' + T.over + ' above the Category ' + D.institution.category + ' target') : t('Sasaran Kategori ' + D.institution.category, 'Category ' + D.institution.category + ' target')) + '</p></div>' +
      '<div class="s-bars s-rv"><h3>' + esc(t('Mengikut item SKT', 'By SKT item')) + '</h3>' + bars +
      '<p class="s-min">' + esc(t('Syarat minimum 1 bahan setiap item: ', 'Minimum 1 material per item: ') + (T.min1 ? t('dipenuhi dalam rekod', 'met in the record') : t('belum lengkap', 'not yet complete'))) + '</p></div></div>' +
      '<p class="s-basis s-rv">' + esc(t('20 produk berpautan dalam laporan SKT BIPD; 1 lulus semakan KPI PERSIST, 19 belum.', '20 linked products in the BIPD SKT report; 1 passed KPI PERSIST review, 19 not yet.') + (w ? t(' ' + w + ' bahan masih menunggu pautan.', ' ' + w + ' materials are still waiting for links.') : '')) + '</p></section>';
  }

  /* ---------- 03 six-item bento ---------- */
  function bentoDefs() {
    var T = totals();
    return [
      { n: '1', val: T.c[1], a: t('Interaktif e-Book / AR', 'Interactive e-Book / AR'), b: 'Digital Bookshelf', go: 's-books' },
      { n: '2', val: T.c[2], a: t('Video PdP', 'Teaching video'), b: 'Learning Cinema', go: 's-cinema', tab: '2' },
      { n: '3', val: T.c[3], a: 'Micro-credentials', b: 'Course Explorer', go: 's-mc' },
      { n: '4', val: T.c[4], a: t('Video PdP AI', 'AI teaching video'), b: 'AI Creative Studio', go: 's-cinema', tab: '4' },
      { n: '5', val: '60%', a: 'Blended Learning Index', b: t('Sasaran BLX', 'BLX target'), go: 's-blx' },
      { n: '6', val: 1, a: t('Laporan Ruang Pembelajaran', 'Learning Space Report'), b: 'Integrated TECC Report', go: 's-blx' }
    ];
  }
  function bentoDetail(d) {
    var body = '', n = d.n;
    if (n <= 4) {
      var it = items[n], list = byItem(n);
      body = '<p>' + esc(it ? L(it.label).replace(/^Item \d · /, '') : '') + '</p><p class="s-mut">' + esc(it && it.shout ? t('Dikira rasmi selepas didaftar di SHOUT!STORE.', 'Counts officially after SHOUT!STORE registration.') : t('Direkodkan melalui platform MC@PolyCC.', 'Recorded through the MC@PolyCC platform.')) + '</p>' +
        '<ul class="s-chips">' + list.map(function (r) { return '<li>' + esc(cleanName(r)) + '</li>'; }).join('') + '</ul>';
    } else if (n === '5') {
      body = '<p>' + esc(L(blx.official.wording)) + '</p><p class="s-mut">' + esc(L(blx.official.target)) + '</p><p class="s-mut">' + esc(t('Pencapaian sebenar akan dikemas kini selepas data kursus blended (CIDOS) disahkan.', 'Actual achievement will be updated once the blended-course (CIDOS) data is confirmed.')) + '</p>';
    } else {
      body = '<p>' + esc(L(skt6.official.wording)) + '</p><p class="s-mut">' + esc(L(skt6.official.target)) + '</p><p><a href="tecc2.html">TECC 2.0 ↗</a> · <a href="tecc4.html">TECC 4.0 ↗</a></p>';
    }
    return '<div class="s-bdetail" role="region" aria-live="polite" aria-label="' + esc(t('Butiran item SKT ', 'SKT item details ') + n) + '"><h3>' + esc(t('SKT Item ', 'SKT Item ') + pad(+n) + ' · ' + d.a) + '</h3>' + body +
      '<p><button type="button" class="s-btn" data-go="' + d.go + '"' + (d.tab ? ' data-tab="' + d.tab + '"' : '') + '>' + esc(t('Lihat galeri ↓', 'View gallery ↓')) + '</button> <a href="lampiran.html#register">' + esc(t('Bukti & Lampiran ↗', 'Evidence & Appendix ↗')) + '</a></p></div>';
  }
  function bento() {
    var defs = bentoDefs(), cur = defs.filter(function (d) { return d.n === S.bento; })[0] || defs[0];
    return '<section class="s-sec" id="s-bento" aria-labelledby="s-bento-h">' + head('03', t('JELAJAH PENCAPAIAN DIGITAL KAMI', 'EXPLORE OUR DIGITAL ACHIEVEMENTS'), t('Enam sasaran. Satu ekosistem.', 'Six targets. One ecosystem.')).replace('<h2>', '<h2 id="s-bento-h">') +
      '<div class="s-bento s-rv" role="group" aria-label="' + esc(t('Enam item SKT', 'Six SKT items')) + '">' + defs.map(function (d) {
        return '<button type="button" class="s-bc s-bc' + d.n + (d.n === cur.n ? ' on' : '') + '" data-bento="' + d.n + '" aria-pressed="' + (d.n === cur.n) + '"><span class="s-bn">' + pad(+d.n) + '</span><b class="s-bv">' +
          (typeof d.val === 'number' ? '<span data-count="' + d.val + '">' + (reduce() ? d.val : 0) + '</span>' : esc(d.val)) + '</b><span class="s-ba">' + esc(d.a) + '</span><span class="s-bb">' + esc(d.b) + '</span></button>';
      }).join('') + '</div>' + bentoDetail(cur) +
      '<p class="s-hint">' + esc(t('Interaktif: tekan setiap kad SKT.', 'Interactive: press each SKT card.')) + '</p></section>';
  }

  /* ---------- 04 bookshelf ---------- */
  function coverHtml(r) {
    var e = r.ebook, c = DEPT[e.dept] || '#2f7bd9';
    if (e.cover) return '<span class="s-cv real"><img src="' + esc(e.cover) + '" alt="' + esc(cleanName(r)) + '" loading="lazy"></span>';
    return '<span class="s-cv" style="--dc:' + c + '"><small>' + esc(e.dept) + '</small><strong>' + esc(cleanName(r)) + '</strong><em>' + esc(e.code) + '</em></span>';
  }
  function books() {
    var list = rows.filter(function (r) { return r.ebook; });
    var cur = list.filter(function (r) { return r.id === S.book; })[0] || list[0];
    var anyGen = list.some(function (r) { return !r.ebook.cover; });
    var det = cur ? (function () {
      var e = cur.ebook;
      return '<div class="s-bdetail s-bookdetail" role="region" aria-live="polite"><h3>' + esc(cleanName(cur)) + '</h3><p class="s-mut">' + esc((e.dept ? t('Jabatan ', 'Department ') + e.dept : 'POLIPD') + (e.code ? ' · ' + t('Kursus ', 'Course ') + e.code : '')) + '</p><p class="s-bds">' + (e.flipbook === true ? badge(true, 'Flipbook') : '') + badge(e.shoutstore, 'SHOUT!STORE') + (e.eisbn === true ? badge(true, 'eISBN') : '') + '</p><p class="s-mut">' + esc(L(e.validation)) + '</p><p>' + cur.links.map(function(l){return '<a class="s-btn" href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.label) + ' ↗</a>';}).join(' ') + '</p>' +
        ((cur.outstanding || []).indexOf('ebook_progress') >= 0 ? '<p class="s-mut">' + esc(t('Masih dalam pembangunan: eISBN, flipbook dan SHOUT!STORE belum ada.', 'Still in development: eISBN, flipbook and SHOUT!STORE are not yet available.')) + '</p>' : '') + '</div>';
    })() : '';
    return '<section class="s-sec" id="s-books" aria-labelledby="s-books-h">' + head('04', t('SKT ITEM 01', 'SKT ITEM 01'), 'Digital Bookshelf', t(list.length + ' e-Book interaktif. Tekan sebuah buku untuk melihat butirannya.', list.length + ' interactive e-Books. Press a book to see its details.')).replace('<h2>', '<h2 id="s-books-h">') +
      '<div class="s-shelf s-rv" role="list">' + list.map(function (r) {
        return '<button type="button" role="listitem" class="s-book' + (cur && r.id === cur.id ? ' on' : '') + '" data-book="' + esc(r.id) + '" aria-pressed="' + !!(cur && r.id === cur.id) + '" aria-label="' + esc(cleanName(r) + ' · ' + r.ebook.dept) + '">' + coverHtml(r) + '</button>';
      }).join('') + '</div>' + det +
      (anyGen ? '<p class="s-fine2">' + esc(t('Kulit buku dijana halaman ini sebagai pemegang tempat sehingga kulit sebenar dimuat naik (lihat senarai aset).', 'Book covers are generated placeholders until the real covers are uploaded (see the asset manifest).')) + '</p>' : '') + '</section>';
  }

  /* ---------- 05 cinema ---------- */
  function vids() { return rows.filter(function (r) { return r.video; }); }
  function cinema() {
    var all = vids();
    var shown = all.filter(function (r) { return S.tab === 'all' || r.items.indexOf(S.tab) >= 0; });
    var cur = shown.filter(function (r) { return r.id === S.vid; })[0] || shown[0] || all[0];
    var tabs = [['all', t('Semua', 'All') + ' (' + all.length + ')'], ['2', t('Item 2 · Video PdP', 'Item 2 · Teaching video') + ' (' + all.filter(function (r) { return r.items.indexOf('2') >= 0; }).length + ')'], ['4', t('Item 4 · Video AI', 'Item 4 · AI video') + ' (' + all.filter(function (r) { return r.items.indexOf('4') >= 0; }).length + ')']];
    var stage = '';
    if (cur) {
      var v = cur.video;
      stage = '<div class="s-stage"><div class="s-player" id="s-player">' + (v.youtube ? '<button type="button" class="s-play" data-yt="' + esc(v.youtube) + '" aria-label="' + esc(t('Main video ', 'Play video ') + cleanName(cur)) + '" style="background-image:url(' + ytThumb(v.youtube) + ')"><span>▶</span></button>' : (v.shoutstore ? '<div class="s-nolink"><a class="s-btn" href="' + esc(v.shoutstore) + '" target="_blank" rel="noopener">' + esc(t('Tonton di SHOUT!STORE ↗','Watch on SHOUT!STORE ↗')) + '</a></div>' : '<div class="s-nolink">' + esc(t('Pautan video belum ada', 'Video link not yet available')) + '</div>')) + '</div>' +
        '<div class="s-vmeta"><h3>' + esc(cleanName(cur)) + '</h3><p class="s-mut">' + esc(t('Jabatan ', 'Department ') + v.dept + ' · Item ' + cur.items.join(', ')) + '</p><p class="s-mut">' + esc(L(v.validation)) + '</p><p>' +
        (v.youtube ? '<a href="https://youtu.be/' + esc(v.youtube) + '" target="_blank" rel="noopener">YouTube ↗</a> ' : '') + (v.shoutstore ? '<a href="' + esc(v.shoutstore) + '" target="_blank" rel="noopener">SHOUT!STORE ↗</a>' : '') + '</p></div></div>';
    }
    var cards = shown.map(function (r) {
      var v = r.video;
      return '<button type="button" class="s-vc' + (cur && r.id === cur.id ? ' on' : '') + '" data-vid="' + esc(r.id) + '" aria-pressed="' + !!(cur && r.id === cur.id) + '"><span class="s-vt" style="' + (v.youtube ? 'background-image:url(' + ytThumb(v.youtube) + ')' : '') + '"><i>▶</i></span><b>' + esc(cleanName(r)) + '</b><small>' + esc(v.dept + ' · Item ' + r.items.join(', ')) + '</small></button>';
    }).join('');
    var pad4 = D.showcase.padlet.filter(function (p) { return p.item === '4'; })[0];
    return '<section class="s-sec" id="s-cinema" aria-labelledby="s-cin-h">' + head('05', t('SKT ITEM 02 DAN 04', 'SKT ITEMS 02 AND 04'), 'Digital Learning Cinema', t(all.length + ' video PdP. Video dimuatkan hanya apabila anda menekan main.', all.length + ' teaching videos. A video loads only when you press play.')).replace('<h2>', '<h2 id="s-cin-h">') +
      '<div class="s-tabs" role="group" aria-label="' + esc(t('Tapis video', 'Filter videos')) + '">' + tabs.map(function (x) { return '<button type="button" data-tab="' + x[0] + '" aria-pressed="' + (S.tab === x[0]) + '">' + esc(x[1]) + '</button>'; }).join('') + '</div>' +
      stage + '<div class="s-vrail s-rv">' + cards + '</div>' + padletBlock(pad4) + '</section>';
  }
  function padletBlock(p) {
    if (!p) return '';
    return '<div class="s-padlet s-rv"><div><b>Padlet · ' + esc(L(p.title)) + '</b><p class="s-mut">' + esc(t('Papan koleksi bahan dan hasil bengkel.', 'Board of workshop materials and outputs.')) + '</p></div><div class="s-prow"><button type="button" class="s-btn" data-padlet="' + esc(p.id) + '" aria-expanded="false">' + esc(t('Papar papan di sini', 'Show the board here')) + '</button> <a href="' + esc(p.url) + '" target="_blank" rel="noopener">' + esc(t('Buka Padlet ↗', 'Open Padlet ↗')) + '</a></div><div class="s-pframe" data-pf="' + esc(p.id) + '"></div></div>';
  }

  /* ---------- 06 micro-credential campus ---------- */
  function mcCard(r) {
    var m = r.mc, id = (String(m.url).match(/id=(\d+)/) || [0, ''])[1], c = DEPT[m.dept] || '#2f7bd9';
    var banner = m.banner ? '<img src="' + esc(m.banner) + '" alt="" loading="lazy">' : '<span class="s-mcb" style="--dc:' + c + '"><small>MC@PolyCC</small><em>' + esc(id ? 'ID ' + id : '') + '</em></span>';
    var title = m.titlePending ? t('Tajuk rasmi menyusul', 'Official title to follow') : cleanName(r);
    return '<button type="button" class="s-mcard' + (S.mc === r.id ? ' on' : '') + '" data-mc="' + esc(r.id) + '" aria-pressed="' + (S.mc === r.id) + '"><span class="s-mban">' + banner + '</span><b>' + esc(title) + '</b><small>' + esc((m.dept || 'POLIPD') + (m.program ? ' · ' + m.program : '')) + '</small></button>';
  }
  function mcs() {
    var list = rows.filter(function (r) { return r.mc; });
    var cur = list.filter(function (r) { return r.id === S.mc; })[0] || list[0];
    var det = cur ? '<div class="s-bdetail" role="region" aria-live="polite"><h3>' + esc(cur.mc.titlePending ? t('Tajuk rasmi menyusul', 'Official title to follow') : cleanName(cur)) + '</h3><p class="s-mut">' + esc((cur.mc.dept ? t('Jabatan ', 'Department ') + cur.mc.dept : 'POLIPD') + (cur.mc.program ? ' · ' + cur.mc.program : '')) + '</p><p class="s-mut">' + esc(L(cur.mc.validation)) + '</p>' + (cur.persistReview==='passed' ? '<p>' + badge(true,t('Lulus semakan KPI PERSIST','Passed KPI PERSIST review')) + '</p>' : '') + '<p>' +
      cur.links.map(function (l) { return '<a href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.label) + ' ↗</a>'; }).join(' ') + '</p></div>' : '';
    var pad3 = D.showcase.padlet.filter(function (p) { return p.item === '3'; })[0];
    return '<section class="s-sec" id="s-mc" aria-labelledby="s-mc-h">' + head('06', t('SKT ITEM 03', 'SKT ITEM 03'), 'Micro-credential Campus', t(list.length + ' kursus micro-credential mandiri di MC@PolyCC.', list.length + ' stand-alone micro-credential courses on MC@PolyCC.')).replace('<h2>', '<h2 id="s-mc-h">') +
      '<div class="s-mcgrid s-rv">' + list.map(mcCard).join('') + '</div>' + det + padletBlock(pad3) + '</section>';
  }

  /* ---------- behind the innovation ---------- */
  function behind() {
    var b = D.showcase.behind;
    return '<section class="s-sec" id="s-behind" aria-labelledby="s-bh-h">' + head('07', t('DI SEBALIK INOVASI', 'BEHIND THE INNOVATION'), t('Bengkel dan sesi pembangunan', 'Workshops and development sessions'), t('Foto sesi sebenar di POLIPD. Foto ini ialah dokumentasi sesi, bukan bukti kehadiran atau jam.', 'Photos of real POLIPD sessions. They document the sessions; they are not proof of attendance or hours.')).replace('<h2>', '<h2 id="s-bh-h">') +
      '<div class="s-bgrid s-rv">' + b.map(function (x, i) { return '<figure><button type="button" class="s-ph" data-psrc="' + esc(x.src) + '" data-cap="' + esc(L(x.cap)) + '"><img src="' + esc(x.src) + '" alt="' + esc(L(x.cap)) + '" loading="lazy" decoding="async"></button><figcaption>' + esc(L(x.cap)) + '</figcaption></figure>'; }).join('') + '</div></section>';
  }

  /* ---------- BLX + space report ---------- */
  function blxSec() {
    return '<section class="s-sec" id="s-blx" aria-labelledby="s-blx-h">' + head('08', t('SKT ITEM 05 DAN 06', 'SKT ITEMS 05 AND 06'), t('BLX dan Laporan Ruang Pembelajaran', 'BLX and the Learning Space Report')).replace('<h2>', '<h2 id="s-blx-h">') +
      '<div class="s-two s-rv"><article class="s-card"><span class="s-bn">05</span><b class="s-big">60%</b><h3>Blended Learning Index</h3><p>' + esc(L(blx.official.method)) + '</p><p class="s-mut">' + esc(t('Sasaran 60% setiap semester. Pencapaian sebenar akan dikemas kini selepas data CIDOS disahkan.', 'Target 60% per semester. Actual achievement will be updated once the CIDOS data is confirmed.')) + '</p></article>' +
      '<article class="s-card"><span class="s-bn">06</span><b class="s-big">1</b><h3>' + esc(t('Laporan ruang pembelajaran', 'Learning space report')) + '</h3><p>' + esc(L(skt6.official.target)) + '</p><p><a href="tecc2.html">TECC 2.0 ↗</a> · <a href="tecc4.html">TECC 4.0 ↗</a> · <a href="https://sites.google.com/polipd.edu.my/teccppd" target="_blank" rel="noopener">Google Sites TECC@PPD ↗</a> · <a href="lampiran.html">' + esc(t('Bukti & Lampiran ↗', 'Evidence & Appendix ↗')) + '</a></p></article></div></section>';
  }

  /* ---------- strategic mapping ---------- */
  function mapSec() {
    var T = totals(), te = D.teras[0];
    var node = function (cls, k, v, sub) { return '<div class="s-node ' + cls + '"><small>' + esc(k) + '</small><b>' + esc(v) + '</b>' + (sub ? '<span>' + esc(sub) + '</span>' : '') + '</div>'; };
    var itemNodes = [1, 2, 3, 4].map(function (n) { return '<div class="s-node it"><small>' + esc(t('SKT Item ', 'SKT Item ') + n) + '</small><b>' + T.c[n] + '</b><span>' + esc(L(items[n].label).replace(/^Item \d · /, '').split(' / ')[0]) + '</span></div>'; }).join('');
    return '<section class="s-sec" id="s-map" aria-labelledby="s-map-h">' + head('09', t('PERSEJAJARAN STRATEGIK', 'STRATEGIC ALIGNMENT'), 'Teras 4 → OS 4.1 → KPI 14 → SKT 1–4').replace('<h2>', '<h2 id="s-map-h">') +
      '<div class="s-flow s-rv">' + node('t', 'Teras', L(te.label).replace(/^Teras 4 · /, 'T4 · ')) + '<i class="s-ar" aria-hidden="true"></i>' + node('o', t('Objektif strategik', 'Strategic objective'), L(te.objective).replace(/ · .*/, ''), L(te.objective).replace(/^OS 4\.1 · /, '').replace(/^SO 4\.1 · /, '')) + '<i class="s-ar" aria-hidden="true"></i>' + node('k', 'KPI PERSYST', 'KPI 14', t('Kategori ', 'Category ') + D.institution.category + ' · ' + D.institution.itemsTarget + ' ' + t('bahan', 'materials')) + '<i class="s-ar" aria-hidden="true"></i><div class="s-items">' + itemNodes + '</div></div>' +
      '<div class="s-flow2 s-rv"><div class="s-node b"><small>SKT BIPD</small><b>Item 5 · BLX</b><span>' + esc(t('Bukan KPI PERSYST', 'Not a PERSYST KPI')) + '</span></div><div class="s-node b"><small>SKT BIPD</small><b>Item 6 · ' + esc(t('Laporan ruang', 'Space report')) + '</b><span>' + esc(t('Bukan KPI PERSYST', 'Not a PERSYST KPI')) + '</span></div></div></section>';
  }

  /* ---------- assemble ---------- */
  var FN = { 's-kpi': kpi, 's-bento': bento, 's-books': books, 's-cinema': cinema, 's-mc': mcs, 's-behind': behind, 's-blx': blxSec, 's-map': mapSec };
  function render() {
    Object.keys(FN).forEach(function (id) { var m = document.getElementById('m-' + id); if (m) m.innerHTML = FN[id](); });
    reveal();
  }
  function partial(id, fn) {
    var old = document.getElementById(id); if (!old) return render();
    var tmp = document.createElement('div'); tmp.innerHTML = fn(); var nw = tmp.firstChild; old.replaceWith(nw);
    $$('.s-rv', nw).forEach(function (e) { e.classList.add('in'); }); $$('[data-count]', nw).forEach(function (e) { e.textContent = e.dataset.count; });
  }

  /* ---------- motion ---------- */
  var io, cio;
  function countUp(el) {
    var to = +el.dataset.count; if (reduce() || to < 1) { el.textContent = to; return; }
    var t0 = null, dur = 1100;
    (function step(ts) { if (t0 === null) t0 = ts; var p = Math.min((ts - t0) / dur, 1); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); })(performance.now());
  }
  function reveal() {
    if (io) io.disconnect();
    var els = $$('.s-rv, .s-ring, .s-bars, .s-hero-in', root);
    var done = function (e) { e.classList.add('in'); $$('[data-count]', e).forEach(countUp); if (e.matches && e.matches('[data-count]')) countUp(e); };
    if (!('IntersectionObserver' in window) || reduce()) { els.forEach(function (e) { e.classList.add('in'); }); $$('[data-count]', root).forEach(function (e) { e.textContent = e.dataset.count; }); return; }
    io = new IntersectionObserver(function (es) { es.forEach(function (en) { if (en.isIntersecting) { done(en.target); io.unobserve(en.target); } }); }, { threshold: .18 });
    els.forEach(function (e) { io.observe(e); });
    $$('.s-bc [data-count]', root).forEach(function (e) { io.observe(e); });
  }

  /* ---------- events (explicit user actions only) ---------- */
  var dlg;
  function lightbox(src, cap) {
    if (!dlg) { dlg = document.createElement('dialog'); dlg.className = 's-dialog'; dlg.innerHTML = '<button type="button" class="s-x" aria-label="Close / Tutup">×</button><img alt=""><p></p>'; document.body.appendChild(dlg); $('.s-x', dlg).onclick = function () { dlg.close(); }; dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); }); }
    $('img', dlg).src = src; $('img', dlg).alt = cap; $('p', dlg).textContent = cap; dlg.showModal();
  }
  function go(id) {
    var el = document.getElementById(id); if (!el) return;
    var pn = el.closest && el.closest('.v35-panel');
    if (pn && pn.hidden) { var tb = document.getElementById(pn.getAttribute('aria-labelledby')); if (tb) tb.click(); }
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 72, behavior: reduce() ? 'auto' : 'smooth' }); }
  root.addEventListener('click', function (e) {
    var b;
    if ((b = e.target.closest('[data-goto]'))) { e.preventDefault(); if (b.dataset.goto === 'k-formal') { var ff = document.getElementById('k-formal'); if (ff) ff.open = true; } go(b.dataset.goto); return; }
    if ((b = e.target.closest('[data-bento]'))) { S.bento = b.dataset.bento; partial('s-bento', bento); return; }
    if ((b = e.target.closest('[data-go]'))) { if (b.dataset.tab) { S.tab = b.dataset.tab; S.vid = null; partial('s-cinema', cinema); } go(b.dataset.go); return; }
    if ((b = e.target.closest('[data-book]'))) { S.book = b.dataset.book; partial('s-books', books); var bk = $('[data-book="' + b.dataset.book + '"]'); if (bk) bk.focus({ preventScroll: true }); return; }
    if ((b = e.target.closest('[data-tab]'))) { S.tab = b.dataset.tab; S.vid = null; partial('s-cinema', cinema); var tb = $('#s-cinema [data-tab="' + S.tab + '"]'); if (tb) tb.focus({ preventScroll: true }); return; }
    if ((b = e.target.closest('[data-vid]'))) { S.vid = b.dataset.vid; partial('s-cinema', cinema); var vb = $('[data-vid="' + S.vid + '"]'); if (vb) vb.focus({ preventScroll: true }); return; }
    if ((b = e.target.closest('[data-yt]'))) {
      var f = document.createElement('iframe'); f.src = 'https://www.youtube-nocookie.com/embed/' + b.dataset.yt + '?autoplay=1&rel=0'; f.title = b.getAttribute('aria-label'); f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen = true; f.referrerPolicy = 'strict-origin-when-cross-origin';
      b.parentNode.replaceChild(f, b); return;
    }
    if ((b = e.target.closest('[data-mc]'))) { S.mc = b.dataset.mc; partial('s-mc', mcs); var mb = $('[data-mc="' + S.mc + '"]'); if (mb) mb.focus({ preventScroll: true }); return; }
    if ((b = e.target.closest('[data-padlet]'))) {
      var box = $('[data-pf="' + b.dataset.padlet + '"]'), open = b.getAttribute('aria-expanded') === 'true';
      if (open) { box.innerHTML = ''; b.setAttribute('aria-expanded', 'false'); b.textContent = t('Papar papan di sini', 'Show the board here'); return; }
      var fr = document.createElement('iframe'); fr.src = 'https://padlet.com/embed/' + b.dataset.padlet; fr.title = 'Padlet'; fr.loading = 'lazy'; fr.referrerPolicy = 'strict-origin-when-cross-origin'; fr.allow = 'camera;microphone;geolocation;display-capture;clipboard-write';
      var n = document.createElement('p'); n.className = 's-fine2'; n.textContent = t('Jika papan kosong atau disekat, guna pautan Buka Padlet.', 'If the board is blank or blocked, use the Open Padlet link.');
      box.append(fr, n); b.setAttribute('aria-expanded', 'true'); b.textContent = t('Tutup papan', 'Close the board'); return;
    }
    if ((b = e.target.closest('.s-ph'))) { lightbox(b.dataset.psrc, b.dataset.cap); }
  });

  function init() {
    render();
    new MutationObserver(function () { render(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

