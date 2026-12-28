/* v29 · Pemetaan SKT, KPI & Teras. Vanilla JS, bilingual BM/EN.
   Data: window.TECC_KPI (data/kpi-data.js, built by docs/tools/build_kpi_v29.py) + window.TECC_DATA (activities).
   Rules: no official wording, target, Teras number or achievement is invented; official fields render as "awaiting documents".
   Scrolling: only explicit user actions (pill buttons, ?id= deep link) move the page. Filters and scroll-spy never do. */
(function () {
  'use strict';
  var D = window.TECC_KPI, T = window.TECC_DATA || { activities: [] };
  if (!D) return;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var isEn = function () { return document.documentElement.lang === 'en'; };
  var L = function (o) { return o == null ? '' : (typeof o === 'string' ? o : (isEn() ? o.en : o.bm)); };
  var t = function (bm, en) { return isEn() ? en : bm; };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };

  var CONTRIB = {
    direct: { bm: 'Sumbangan langsung', en: 'Direct contribution', d: { bm: 'Aktiviti atau laporan yang menjadi sebahagian terus daripada kriteria.', en: 'An activity or report that is itself part of the criterion.' } },
    supporting: { bm: 'Sumbangan sokongan', en: 'Supporting contribution', d: { bm: 'Menyokong pelaksanaan program.', en: 'Supports programme delivery.' } },
    capacity: { bm: 'Pembangunan kapasiti', en: 'Capacity-building', d: { bm: 'Latihan, bengkel atau taklimat.', en: 'Training, workshop or briefing.' } },
    verified_product: { bm: 'Produk digital disahkan', en: 'Verified digital product', d: { bm: 'Disahkan oleh penyelaras unit.', en: 'Confirmed by the unit coordinator.' } },
    initiative: { bm: 'Inisiatif Unit e-Pembelajaran', en: 'e-Learning Unit initiative', d: { bm: 'Tambahan dan inisiatif Unit e-Pembelajaran dalam memperkasakan PdP digital di POLIPD.', en: 'Additional e-Learning Unit initiatives to strengthen digital teaching and learning at POLIPD.' } },
    implementation: { bm: 'Pelaksanaan PdP sebenar', en: 'Actual teaching implementation', d: { bm: 'Digunakan dalam kelas sebenar.', en: 'Used in a real class.' } },
    evidence: { bm: 'Bukti sokongan', en: 'Supporting evidence', d: { bm: 'Dokumen, foto atau rekod yang menyokong dakwaan.', en: 'Document, photo or record that supports a claim.' } },
    na: { bm: 'Tidak terpakai', en: 'Not applicable', d: { bm: 'Tidak berkaitan dengan kriteria ini.', en: 'Not relevant to this criterion.' } }
  };
  var ROOMS = { tecc2: { bm: 'TECC 2.0', en: 'TECC 2.0' }, tecc4: { bm: 'TECC 4.0', en: 'TECC 4.0' }, both: { bm: 'TECC 2.0 dan TECC 4.0', en: 'TECC 2.0 and TECC 4.0' }, external: { bm: 'Luar TECC', en: 'Outside TECC' } };
  var EVT = { photo: { bm: 'Foto', en: 'Photo' }, video: { bm: 'Video', en: 'Video' }, document: { bm: 'Dokumen', en: 'Document' }, platform: { bm: 'Platform web', en: 'Web platform' }, record: { bm: 'Rekod aktiviti', en: 'Activity record' } };
  var STATUS = { verified: { bm: 'Disahkan', en: 'Verified' } };
  function ov(x) { return x && typeof x === 'object' ? L(x) : x; }
  var REQ_FIELDS = ['teras', 'objective', 'wording', 'target', 'unit', 'method'];
  var FLD = { teras: { bm: 'Teras', en: 'Teras' }, objective: { bm: 'Objektif strategik', en: 'Strategic objective' }, wording: { bm: 'Takrif rasmi', en: 'Official definition' }, target: { bm: 'Sasaran', en: 'Target' }, unit: { bm: 'Unit ukuran', en: 'Unit' }, method: { bm: 'Kaedah kira', en: 'Counting method' } };
  var FORMAT = [
    { n: '1', bm: 'Maklumat asas', en: 'Basic information', where: 'tecc2.html#intro', whereTxt: { bm: 'Pengenalan dan Maklumat asas (kedua-dua bilik)', en: 'Introduction and Basic information (both rooms)' } },
    { n: '2', bm: 'Kaedah penggunaan dan rekod aktiviti', en: 'Usage method and activity record', where: 'tecc2.html#usage', whereTxt: { bm: 'Penggunaan dan rekod aktiviti (jadual waktu dan log aktiviti)', en: 'Usage and activity records (timetable and activity log)' } },
    { n: '3', bm: 'Tatacara, SOP dan penyelenggaraan', en: 'Procedures, SOP and maintenance', where: 'tecc2.html#admin', whereTxt: { bm: 'Pentadbiran dan Tatacara penggunaan', en: 'Administration and Usage procedures' } },
    { n: '4', bm: 'Platform penyebarluasan aktiviti', en: 'Activity dissemination platforms', where: 'tecc2.html#sharing', whereTxt: { bm: 'Sorotan dan penyebarluasan', en: 'Highlights and dissemination' } }
  ];

  var S = { crit: 'all', room: 'all', contrib: 'all', ev: 'all', status: 'all', teras: 'all', q: '', view: 'cards' };
  var qs = new URLSearchParams(location.search);
  if (ROOMS[qs.get('room')]) S.room = qs.get('room');
  if (D.criteria.some(function (c) { return c.id === qs.get('criterion'); })) S.crit = qs.get('criterion');
  var deepId = qs.get('id');

  var critById = {}; D.criteria.forEach(function (c) { critById[c.id] = c; });
  function critShort(id) { return critById[id] ? L(critById[id].short) : id; }
  function actInfo(id) { return (T.activities || []).filter(function (a) { return a.id === id; })[0]; }
  function chip(cls, txt, attrs) { return '<span class="k-chip ' + cls + '"' + (attrs || '') + '>' + esc(txt) + '</span>'; }
  function nameOf(r) { return isEn() ? r.nameEn : r.name; }
  function noteOf(r) { return isEn() ? r.noteEn : r.note; }

  function terasKey(c) { var x = c.official.teras; return x && typeof x === 'object' ? x.bm : (x || ''); }
  function used(k, v) { return D.rows.some(function (r) { return Array.isArray(r[k]) ? r[k].indexOf(v) >= 0 : r[k] === v; }); }
  function filtered() {
    var q = S.q.trim().toLowerCase();
    return D.rows.filter(function (r) {
      if (S.room !== 'all' && r.room !== S.room && !(r.room === 'both' && (S.room === 'tecc2' || S.room === 'tecc4'))) return false;
      if (S.crit !== 'all' && r.criteria.indexOf(S.crit) < 0) return false;
      if (S.contrib !== 'all' && r.contribution.indexOf(S.contrib) < 0) return false;
      if (S.ev !== 'all' && r.evidenceTypes.indexOf(S.ev) < 0) return false;
      if (S.status !== 'all' && r.status !== S.status) return false;
      if (S.teras !== 'all' && !(r.criteria.some(function (c) { return terasKey(critById[c]) === S.teras; }))) return false;
      if (q && (r.name + ' ' + r.nameEn + ' ' + r.id).toLowerCase().indexOf(q) < 0) return false;
      return true;
    });
  }

  /* ---------- overview ---------- */
  function overview() {
    var rows = D.rows, photos = {};
    rows.forEach(function (r) { r.photos.forEach(function (p) { photos[p] = 1; }); r.activity_evidence.forEach(function (a) { if (r.kind !== 'Pelaporan') a.photos.forEach(function (p) { photos[p] = 1; }); }); });
    var verified = rows.filter(function (r) { return r.contribution.indexOf('verified_product') >= 0; }).length;
    var tiles = [
      [rows.length, t('Program dipetakan', 'Programmes mapped'), 'big'],
      [verified, t('Produk digital disahkan', 'Verified digital products'), 'warn'],
      [Object.keys(photos).length, t('Foto eviden unik dipautkan', 'Unique evidence photos linked'), ''],
      [D.progress.productReview.passed + ' / ' + D.institution.itemsTarget, t('Bahan KPI 14 diterima PERSIST / sasaran (pencapaian rasmi 125%)', 'KPI 14 materials accepted by PERSIST / target (official achievement 125%)').replace('125', D.progress.productReview.achievement), 'big']
    ];
    var h = '<div class="k-tiles">' + tiles.map(function (x) { return '<div class="k-tile ' + x[2] + '"><strong>' + esc(x[0]) + '</strong><span>' + esc(x[1]) + '</span></div>'; }).join('') + '</div>';
    var keys = ['direct', 'supporting', 'capacity', 'verified_product'];
    h += '<div class="k-heatwrap"><table class="k-heat"><caption>' + esc(t('Bilangan program mengikut kriteria dan jenis sumbangan. Tekan nombor untuk menapis.', 'Programmes by criterion and contribution type. Press a number to filter.')) + '</caption><thead><tr><th scope="col">' + esc(t('Kriteria', 'Criterion')) + '</th>' + keys.map(function (k) { return '<th scope="col">' + esc(L(CONTRIB[k])) + '</th>'; }).join('') + '</tr></thead><tbody>';
    D.criteria.forEach(function (c) {
      h += '<tr><th scope="row">' + esc(L(c.short)) + '</th>';
      keys.forEach(function (k) {
        var n = rows.filter(function (r) { return r.criteria.indexOf(c.id) >= 0 && r.contribution.indexOf(k) >= 0; }).length;
        h += '<td>' + (n ? '<button type="button" class="k-cell" data-crit="' + c.id + '" data-contrib="' + k + '" style="--n:' + Math.min(n, 8) + '" aria-label="' + esc(L(c.short) + ', ' + L(CONTRIB[k]) + ': ' + n) + '">' + n + '</button>' : '<span class="k-zero" aria-label="0">·</span>') + '</td>';
      });
      h += '</tr>';
    });
    h += '</tbody></table></div>';
    h += '<details class="k-legend"><summary>' + esc(t('Maksud jenis sumbangan', 'What the contribution types mean')) + '</summary><dl>' +
      keys.map(function (k) { return '<dt>' + esc(L(CONTRIB[k])) + '</dt><dd>' + esc(L(CONTRIB[k].d)) + '</dd>'; }).join('') + '</dl></details>';
    $('#k-overview-body').innerHTML = h;
  }

  /* ---------- criteria ---------- */
  function criteria() {
    $('#k-criteria-body').innerHTML = D.criteria.map(function (c) {
      var n = D.rows.filter(function (r) { return r.criteria.indexOf(c.id) >= 0; }).length;
      var flds = REQ_FIELDS.filter(function (f) { return c.official[f]; }).map(function (f) {
        return '<div><dt>' + esc(L(FLD[f])) + '</dt><dd>' + (c.official[f] ? esc(ov(c.official[f])) : '<em class="k-pend">' + esc(t('Menunggu dokumen rasmi', 'Awaiting official document')) + '</em>') + '</dd></div>';
      }).join('');
      var label = c.id === 'kpi14' ? t('Bahan digital · SKT 1–4','Digital materials · SKT 1–4') : c.id === 'blx' ? 'Blended Learning Index (BLX)' : t('Laporan ruang pembelajaran','Learning space report');
      var target = c.id === 'kpi14' ? D.institution.itemsTarget + ' ' + t('bahan','materials') : c.id === 'blx' ? '60% / ' + t('semester','semester') : '1 ' + t('laporan','report');
      return '<article class="k-crit" id="crit-' + c.id + '"><header><div><span class="k-kind">' + esc(L(c.short)) + '</span><h3>' + esc(label) + '</h3></div><div class="v39-target"><strong>' + esc(target) + '</strong><small>' + esc(t('Sasaran rasmi','Official target')) + '</small></div></header><details><summary>' + esc(t('Kriteria dan medan rasmi','Criteria and official fields')) + '</summary><h4>' + esc(L(c.label)) + '</h4>' +
        '<p class="k-carried"><b>' + esc(c.officialStatus === 'from_official' ? t('Sumber rasmi: ', 'Official source: ') : t('Teks bawaan v28 (belum disahkan): ', 'Carried from v28 (unverified): ')) + '</b>' + esc(c.officialStatus === 'from_official' ? L(c.source) : L(c.carriedTarget)) + '</p>' +
        (c.items ? '<ol class="k-items">' + c.items.map(function (it) { return '<li>' + esc(L(it.label)) + (it.shout ? ' <small>· SHOUT!STORE</small>' : '') + '</li>'; }).join('') + '</ol>' : '') +
        (c.officialStatus === 'from_official' && c.carriedTarget ? '<p class="k-basis">' + esc(L(c.carriedTarget)) + '</p>' : '') +
        '<dl class="k-dl">' + flds + '</dl><p class="k-basis">' + esc(L(c.labelBasis)) + '</p></details>' +
        '<button type="button" class="k-btn" data-crit="' + c.id + '">' + esc(t('Lihat ' + n + ' program', 'View ' + n + ' programmes')) + '</button></article>';
    }).join('');
  }

  /* ---------- filters ---------- */
  function opt(v, l, sel) { return '<option value="' + esc(v) + '"' + (sel ? ' selected' : '') + '>' + esc(l) + '</option>'; }
  function filters() {
    var terasOpts = opt('all', t('Semua', 'All'), S.teras === 'all');
    var tl = {}; D.criteria.forEach(function (c) { if (c.official.teras) tl[terasKey(c)] = ov(c.official.teras); });
    Object.keys(tl).forEach(function (k) { terasOpts += opt(k, tl[k], S.teras === k); });
    var f = [
      ['f-teras', t('Teras', 'Teras'), terasOpts, Object.keys(tl).length ? '' : t('Aktif selepas dokumen rasmi dimasukkan', 'Active once official documents are entered')],
      ['f-crit', t('SKT / KPI', 'SKT / KPI'), opt('all', t('Semua', 'All'), S.crit === 'all') + D.criteria.map(function (c) { return opt(c.id, L(c.short), S.crit === c.id); }).join('')],
      ['f-room', t('Ruang', 'Room'), opt('all', t('Semua', 'All'), S.room === 'all') + Object.keys(ROOMS).filter(function (k) { return k !== 'both' && used('room', k); }).map(function (k) { return opt(k, L(ROOMS[k]), S.room === k); }).join('')],
      ['f-contrib', t('Sumbangan', 'Contribution'), opt('all', t('Semua', 'All'), S.contrib === 'all') + Object.keys(CONTRIB).filter(function (k) { return used('contribution', k); }).map(function (k) { return opt(k, L(CONTRIB[k]), S.contrib === k); }).join('')],
      ['f-ev', t('Jenis eviden', 'Evidence type'), opt('all', t('Semua', 'All'), S.ev === 'all') + Object.keys(EVT).map(function (k) { return opt(k, L(EVT[k]), S.ev === k); }).join('')]
    ];
    $('#k-filters').innerHTML = f.map(function (x) { return '<label for="' + x[0] + '"><span>' + esc(x[1]) + '</span><select id="' + x[0] + '">' + x[2] + '</select>' + (x[3] ? '<small>' + esc(x[3]) + '</small>' : '') + '</label>'; }).join('') +
      '<label for="f-q"><span>' + esc(t('Cari program', 'Search programme')) + '</span><input id="f-q" type="search" value="' + esc(S.q) + '" placeholder="ARCHI-SPACE, MUET…" autocomplete="off"></label>' +
      '<div class="k-views" role="group" aria-label="' + esc(t('Paparan', 'View')) + '"><button type="button" data-view="cards" aria-pressed="' + (S.view === 'cards') + '">' + esc(t('Kad', 'Cards')) + '</button><button type="button" data-view="matrix" aria-pressed="' + (S.view === 'matrix') + '">' + esc(t('Matriks', 'Matrix')) + '</button><button type="button" class="k-reset" data-reset="1">' + esc(t('Set semula', 'Reset')) + '</button></div>';
  }

  /* ---------- cards ---------- */
  function photosHtml(arr, alt) {
    if (!arr.length) return '';
    return '<div class="k-photos">' + arr.map(function (p, i) { return '<button type="button" class="k-ph" data-img="' + esc(p) + '" data-alt="' + esc(alt + ' ' + (i + 1)) + '"><img loading="lazy" decoding="async" src="' + esc(p) + '" alt="' + esc(alt) + '"></button>'; }).join('') + '</div>';
  }
  var EMBED = /^https:\/\/([^/]+\.github\.io|[^/]+\.chatgpt\.site|www\.youtube-nocookie\.com|www\.canva\.com)\//;
  function linksHtml(ls) {
    return ls.filter(function (l) { return l.url; }).map(function (l) {
      var ext = /^https?:/.test(l.url);
      return '<p class="k-link"><a href="' + esc(l.url) + '"' + (ext ? ' target="_blank" rel="noopener"' : '') + '>' + esc(l.label || l.title || l.url) + (ext ? ' ↗' : '') + '</a>' + (EMBED.test(l.url) ? ' <button type="button" class="k-mini" data-embed="' + esc(l.url) + '">' + esc(t('Lihat di sini', 'Preview here')) + '</button>' : '') + '</p>';
    }).join('');
  }
  function uniq(a) { return a.filter(Boolean).join('<br>'); }
  function fieldsDl(r) {
    var cs = r.criteria.map(function (c) { return critById[c]; });
    var dash = '';
    var rows = [
      [t('Teras rasmi', 'Official Teras'), uniq(cs.map(function (c) { return c.official.teras ? esc(ov(c.official.teras)) : ''; })) || dash],
      [t('Objektif / inisiatif strategik', 'Strategic objective / initiative'), uniq(cs.map(function (c) { return c.official.objective ? esc(ov(c.official.objective)) : ''; })) || dash],
      [t('SKT dan huraian', 'SKT and description'), cs.filter(function (c) { return c.type === 'skt'; }).map(function (c) { return esc(L(c.label)); }).concat(r.items && r.items.length ? critById.kpi14.items.filter(function (it) { return r.items.indexOf(it.n) >= 0; }).map(function (it) { return esc(L(it.label)); }) : []).join('<br>')],
      [t('KPI dan takrif rasmi', 'KPI and official definition'), cs.filter(function (c) { return c.type !== 'skt'; }).map(function (c) { return esc(L(c.label)) + (r.items && r.items.length && c.id === 'kpi14' ? ' <small>(' + esc('Item ' + r.items.join(', ')) + ')</small>' : ''); }).join('<br>')],
      [t('Sasaran dan unit', 'Target and unit'), uniq(cs.map(function (c) { return c.official.target ? esc(ov(c.official.target)) + (c.official.unit ? ' <small>(' + esc(ov(c.official.unit)) + ')</small>' : '') : ''; })) || dash],
      [t('Program / modul', 'Programme / module'), esc(nameOf(r)) + ' · ' + esc(isEn() ? r.kindEn : r.kind)],
      [t('Lokasi pelaksanaan', 'Implementation location'), esc(L(ROOMS[r.room]))],
      [t('Sumbangan', 'Contribution'), r.contribution.map(function (k) { return esc(L(CONTRIB[k])); }).join(', ')],
      [t('Eviden sokongan', 'Supporting evidence'), esc(r.evidenceCount.photos + ' ' + t('foto', 'photos') + ' · ' + r.evidenceCount.activities + ' ' + t('rekod aktiviti', 'activity records') + ' · ' + r.evidenceCount.links + ' ' + t('pautan', 'links'))],
      r.status === 'verified' ? [t('Status', 'Status'), esc(L(STATUS.verified))] : null
    ].filter(function (x) { return x && x[1]; });
    return '<dl class="k-dl k-dl12">' + rows.map(function (x) { return '<div><dt>' + x[0] + '</dt><dd>' + x[1] + '</dd></div>'; }).join('') + '</dl>';
  }
  function actsHtml(r) {
    if (!r.activity_evidence.length) return '<p class="k-none">' + esc(t('Tiada rekod aktiviti dipautkan dalam pakej ini.', 'No activity record linked in this package.')) + '</p>';
    var shown = r.activity_evidence.slice(0, 60);
    return '<ul class="k-acts">' + shown.map(function (a) {
      var inf = actInfo(a.id), part = inf && inf.participants ? inf.participants.count + ' (' + L(inf.participants.note) + ')' : '';
      return '<li><a href="' + esc(a.room) + '.html?lang=' + (isEn() ? 'en' : 'ms') + '#usage">' + esc(a.title) + '</a> <span>' + esc(a.date) + '</span>' + (part ? ' <em>' + esc(t('Bil. peserta: ', 'Participants: ') + part) + '</em>' : '') +
        (r.kind !== 'Pelaporan' ? photosHtml(a.photos, a.title) : '') + (a.register && a.register.length ? '<div class="k-reg">' + linksHtml(a.register) + '</div>' : '') + '</li>';
    }).join('') + '</ul>' + (r.activity_evidence.length > shown.length ? '<p class="k-none">+' + (r.activity_evidence.length - shown.length) + '</p>' : '');
  }
  function card(r) {
    var open = deepId === r.id ? ' open' : '';
    return '<article class="k-card" id="' + esc(r.id) + '" data-room="' + r.room + '">' +
      '<header><div class="k-top">' + chip('room-' + r.room, L(ROOMS[r.room])) + chip('kind', isEn() ? r.kindEn : r.kind) + (r.status === 'verified' ? chip('st', L(STATUS.verified)) : '') + '</div>' +
      '<h3>' + esc(nameOf(r)) + '</h3>' +
      '<div class="k-chips">' + r.criteria.map(function (c) { return '<button type="button" class="k-chip crit" data-crit="' + c + '">' + esc(critShort(c)) + '</button>'; }).join('') + (r.items && r.items.length ? '<span class="k-chip item">' + esc(t('Item ', 'Item ') + r.items.join(', ')) + '</span>' : '') + r.contribution.map(function (k) { return '<button type="button" class="k-chip contrib c-' + k + '" data-contrib="' + k + '">' + esc(L(CONTRIB[k])) + '</button>'; }).join('') + '</div>' +
      (noteOf(r) ? '<p class="k-note">' + esc(noteOf(r)) + '</p>' : '') +
      '<p class="k-evs">' + r.evidenceTypes.map(function (e) { return '<span>' + esc(L(EVT[e])) + '</span>'; }).join('') + '</p></header>' +
      '<details' + open + '><summary>' + esc(t('Maklumat program', 'Programme details')) + '</summary>' + fieldsDl(r) + '</details>' +
      '<details' + open + '><summary>' + esc(t('Eviden dan rekod', 'Evidence and records')) + ' (' + (r.evidenceCount.photos + r.evidenceCount.activities + r.evidenceCount.links) + ')</summary>' + photosHtml(r.photos, nameOf(r)) + linksHtml(r.links) + actsHtml(r) + '</details></article>';
  }
  function matrixTeras(r) { var c = r.criteria.map(function (x) { return critById[x]; }).filter(function (x) { return x.id === 'kpi14'; })[0]; return c ? 'Teras 4 · OS 4.1' : !r.criteria.length ? '—' : t('Tiada (SKT BIPD)', 'None (BIPD SKT)'); }
  function matrixTarget(r) { var ids = r.criteria; if (!ids.length) return '—'; if (ids.indexOf('kpi14') >= 0) return t('12 bahan (Kat. 2)', '12 materials (Cat. 2)'); if (ids.indexOf('blx') >= 0) return 'BLX 60%'; return t('1 laporan ruang', '1 space report'); }
  function matrix(rows) {
    return '<div class="k-tablewrap" role="region" tabindex="0" aria-label="' + esc(t('Matriks pematuhan, boleh digulung', 'Compliance matrix, scrollable')) + '"><table class="k-matrix"><caption>' + esc(t('Matriks pematuhan SKT, KPI dan Teras. Medan rasmi daripada SKT dan Kamus KPI 2026.', 'SKT, KPI and Teras compliance matrix. Official fields from the SKT and KPI Dictionary 2026.')) + '</caption><thead><tr>' +
      [t('Program', 'Programme'), t('Ruang', 'Room'), t('SKT / KPI', 'SKT / KPI'), t('Sumbangan', 'Contribution'), t('Teras', 'Teras'), t('Sasaran rasmi', 'Official target'), t('Eviden', 'Evidence')].map(function (h) { return '<th scope="col">' + esc(h) + '</th>'; }).join('') + '</tr></thead><tbody>' +
      rows.map(function (r) {
        return '<tr><th scope="row"><button type="button" class="k-linkbtn" data-open="' + esc(r.id) + '">' + esc(nameOf(r)) + '</button></th><td>' + esc(L(ROOMS[r.room])) + '</td><td>' + esc(r.criteria.map(critShort).join(', ') || '—') + '</td><td>' + esc(r.contribution.map(function (k) { return L(CONTRIB[k]); }).join(', ')) + '</td><td>' + esc(matrixTeras(r)) + '</td><td>' + esc(matrixTarget(r)) + '</td><td>' + esc(r.evidenceCount.photos + ' / ' + r.evidenceCount.activities + ' / ' + r.evidenceCount.links) + '</td></tr>';
      }).join('') + '</tbody></table><p class="k-foot">' + esc(t('Eviden = foto / rekod aktiviti / pautan.', 'Evidence = photos / activity records / links.')) + '</p></div>';
  }
  function grouped(rows) {
    var ini = rows.filter(function (r) { return r.contribution.indexOf('initiative') >= 0; }), rest = rows.filter(function (r) { return ini.indexOf(r) < 0; });
    if (!ini.length) return rows.map(card).join('');
    return '<div class="k-group"><h3>' + esc(t('Tambahan dan inisiatif Unit e-Pembelajaran', 'Additional e-Learning Unit initiatives')) + '</h3><p>' + esc(t('Memperkasakan PdP digital di POLIPD.', 'Strengthening digital teaching and learning at POLIPD.')) + '</p></div>' + ini.map(card).join('') +
      (rest.length ? '<div class="k-group"><h3>' + esc(t('Program dan produk SKT & KPI', 'SKT & KPI programmes and products')) + '</h3></div>' + rest.map(card).join('') : '');
  }
  function list() {
    var rows = filtered();
    $('#k-result').textContent = rows.length + ' / ' + D.rows.length + ' ' + t('rekod program dan produk', 'programme and product records');
    var body = $('#k-list');
    body.className = S.view === 'matrix' ? 'k-list is-matrix' : 'k-list';
    body.innerHTML = rows.length ? (S.view === 'matrix' ? matrix(rows) : grouped(rows)) : '<p class="k-empty">' + esc(t('Tiada program sepadan dengan penapis ini.', 'No programme matches these filters.')) + '</p>';
  }

  /* ---------- docs + format ---------- */
  function docs() {
    $('#k-docs-body').innerHTML = '<div class="k-docgrid">' +
      '<div><h3>' + esc(t('Format Laporan Ruang POLYCC (1 halaman) dan laman ini', 'POLYCC Space Report Format (1 page) vs this site')) + '</h3><ol class="k-fmt">' +
      FORMAT.map(function (f) { return '<li><b>' + esc(f.n + '. ' + L(f)) + '</b><span>' + esc(L(f.whereTxt)) + ' · <a href="' + f.where.split('#')[0] + '?lang=' + (isEn() ? 'en' : 'ms') + '#' + f.where.split('#')[1] + '">' + esc(t('Buka', 'Open')) + '</a></span></li>'; }).join('') +
      '</ol><p><a href="assets/documents/panduan-pelaporan-ruang.pdf" target="_blank" rel="noopener">' + esc(t('Buka format rasmi (PDF) ↗', 'Open the official format (PDF) ↗')) + '</a></p></div></div>';
  }

  function timeline() {
    var el = $('#k-timeline'); if (!el || !D.timeline) return;
    el.innerHTML = '<h3>' + esc(t('Garis masa pengisian KPI POLYCC 2026 (PERSYST 2.0)', 'POLYCC KPI 2026 reporting timeline (PERSYST 2.0)')) + '</h3><div class="k-qgrid">' + D.timeline.quarters.map(function (q) {
      return '<div class="k-q' + (q.q === 4 ? ' is-now' : '') + '"><b>' + esc(t('Suku ', 'Quarter ') + q.q) + '</b><span>' + esc(t('Pengisian: ', 'Entry: ') + L(q.fill)) + '</span><span>' + esc(t('Validasi: ', 'Validation: ') + L(q.validate)) + '</span><span>' + esc(t('Pelaporan: ', 'Reporting: ') + L(q.report)) + '</span></div>';
    }).join('') + '</div><p class="k-basis">' + esc(L(D.timeline.sktCutoff)) + ' · ' + esc(L(D.timeline.source)) + '</p>';
  }
  function videos() {
    var el = $('#k-videos'); if (!el) return;
    var vs = D.rows.filter(function (r) { return r.video; });
    if (!vs.length) { el.innerHTML = ''; return; }
    var grp = function (item, title) {
      var list = vs.filter(function (r) { return r.items.indexOf(item) >= 0; });
      return '<h4>' + esc(title) + ' <small>(' + list.length + ' ' + esc(t('video', 'videos')) + ')</small></h4><div class="k-vgrid">' + list.map(function (r) {
        var v = r.video, h = '<article class="k-vid"><div class="k-vthumb">';
        h += v.youtube ? '<button type="button" class="k-vplay" data-yt="' + esc(v.youtube) + '" aria-label="' + esc(t('Main video ', 'Play video ') + r.name) + '" style="background-image:url(https://i.ytimg.com/vi/' + esc(v.youtube) + '/hqdefault.jpg)"><span>▶</span></button>' : (v.shoutstore ? '<div class="k-vnone"><a href="' + esc(v.shoutstore) + '" target="_blank" rel="noopener">SHOUT!STORE ↗</a></div>' : '<div class="k-vnone">' + esc(t('Belum ada pautan', 'No link yet')) + '</div>');
        h += '</div><b>' + esc(r.name) + '</b><span>' + esc(t('Jabatan ', 'Department ') + v.dept) + '</span><em>' + esc(L(v.validation)) + '</em><p>';
        h += v.youtube ? '<a href="https://youtu.be/' + esc(v.youtube) + '" target="_blank" rel="noopener">YouTube ↗</a> ' : '';
        h += v.shoutstore ? '<a href="' + esc(v.shoutstore) + '" target="_blank" rel="noopener">SHOUT!STORE ↗</a>' : '';
        return h + '</p></article>';
      }).join('') + '</div>';
    };
    el.innerHTML = '<h3>' + esc(t('Video pembangun 2026 (SKT item 2 dan 4)', '2026 video developers (SKT items 2 and 4)')) + '</h3><p class="k-basis">' + esc(t('Sumber: Laporan SKT BIPD PPD 18 Disember 2026. Tujuh video tersedia melalui SHOUT!STORE.', 'Source: PPD BIPD SKT report, 18 December 2026. Seven videos are available through SHOUT!STORE.')) + '</p>' +
      grp('2', t('Item 2 · Video PdP', 'Item 2 · Teaching video')) + grp('4', t('Item 4 · Video AI', 'Item 4 · AI video'));
    if (!el.dataset.bound) { el.dataset.bound = '1'; el.addEventListener('click', function (e) {
      var b = e.target.closest('[data-yt]'); if (!b) return;
      var f = document.createElement('iframe'); f.src = 'https://www.youtube-nocookie.com/embed/' + b.dataset.yt + '?autoplay=1'; f.title = b.getAttribute('aria-label'); f.allow = 'autoplay; encrypted-media; picture-in-picture'; f.allowFullscreen = true; f.loading = 'lazy';
      b.parentNode.replaceChild(f, b);
    }); }
  }
  function progress() {
    var el = $('#k-progress'); if (!el || !D.progress) return;
    var cnt = function (n) { return D.rows.filter(function (r) { return r.items && r.items.indexOf(n) >= 0 && r.contribution.indexOf('verified_product') >= 0; }).length; };
    var tgt = D.institution.itemsTarget, c1 = cnt('1'), c2 = cnt('2'), c3 = cnt('3'), c4 = cnt('4'), tot = c1 + c2 + c3 + c4;
    var cell = function (lab, n, note) { return '<div class="k-pi"><span>' + esc(lab) + '</span><b>' + (n === null ? '—' : n) + '</b><small>' + esc(note) + '</small></div>'; };
    var wait = L(D.progress.itemNote['1']);
    el.innerHTML = '<h3>' + esc(t('Rekod pembangunan bahan digital 2026 (KPI 14)', '2026 digital material development record (KPI 14)')) + '</h3><div class="k-ptot"><b>' + tot + ' / ' + tgt + '</b><span>' + esc(t('bahan dibangunkan dan disahkan penyelaras; sasaran Kategori 2 ialah 12', 'materials developed and verified by the coordinator; Category 2 target is 12')) + '</span></div><div class="k-pgrid">' +
      cell(t('Item 1 · e-Book / AR', 'Item 1 · e-Book / AR'), c1 || null, c1 ? '' : wait) + cell(t('Item 2 · Video PdP', 'Item 2 · Teaching video'), c2, '') + cell(t('Item 3 · Micro-credential', 'Item 3 · Micro-credential'), c3, '') + cell(t('Item 4 · Video AI', 'Item 4 · AI video'), c4, '') +
      cell(t('Item 5 · BLX 60%', 'Item 5 · BLX 60%'), null, L(D.progress.itemNote['5'])) + cell(t('Item 6 · Laporan ruang', 'Item 6 · Space report'), null, L(D.progress.itemNote['6'])) + '</div>' +
      '<p class="k-basis">' + esc(t('Ini rekod pembangunan. Status rasmi PERSIST setakat 28 Disember 2026: 20 dihantar, 15 diterima, pencapaian 125%, skor 6.00. Kamus KPI 14 memerlukan sekurang-kurangnya 1 bahan bagi setiap item (' + (c1 && c2 && c3 && c4 ? 'dipenuhi dalam rekod' : 'belum lengkap') + '). Item 1, 2 dan 4 dikira rasmi selepas didaftar di SHOUT!STORE. ', 'This is a development record. Official PERSIST status as at 28 December 2026: 20 submitted, 15 accepted, 125% achievement, score 6.00. The KPI 14 dictionary requires at least 1 material per item (' + (c1 && c2 && c3 && c4 ? 'met in the record' : 'incomplete') + '). Items 1, 2 and 4 count officially after SHOUT!STORE registration. ') + L(D.progress.source)) + '</p>';
  }
  function mcs() {
    var el = $('#k-mcs'); if (!el) return;
    var list = D.rows.filter(function (r) { return r.mc; }); if (!list.length) { el.innerHTML = ''; return; }
    el.innerHTML = '<h3>' + esc(t('Micro-credential 2026 (SKT item 3)', '2026 Micro-credentials (SKT item 3)')) + '</h3><p class="k-basis">' + esc(t('Sumber: Laporan SKT BIPD PPD 18 Disember 2026 dan platform MC@PolyCC.', 'Source: PPD BIPD SKT report, 18 December 2026 and MC@PolyCC.')) + '</p><div class="k-vgrid">' + list.map(function (r) {
      return '<article class="k-vid"><b>' + esc(r.name) + '</b><span>' + esc((r.mc.dept ? t('Jabatan ', 'Department ') + r.mc.dept : 'POLIPD') + (r.mc.program ? ' · ' + r.mc.program : '')) + '</span><em>' + esc(L(r.mc.validation)) + (r.mc.titlePending ? ' ' + esc(t('Tajuk rasmi belum diisi.', 'Official title not yet entered.')) : '') + '</em><p>' + r.links.map(function (l) { return '<a href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.label) + ' ↗</a>'; }).join(' ') + '</p></article>';
    }).join('') + '</div>';
  }
  function ebooks() {
    var el = $('#k-ebooks'); if (!el) return;
    var list = D.rows.filter(function (r) { return r.ebook; }); if (!list.length) { el.innerHTML = ''; return; }
    var bd = function (on, lab) { return '<span class="k-bd' + (on ? ' on' : '') + '">' + esc(lab) + '</span>'; };
    el.innerHTML = '<h3>' + esc(t('Perpustakaan e-Book digital 2026 (SKT item 1)', '2026 digital e-Book library (SKT item 1)')) + '</h3><p class="k-basis">' + esc(t('Sumber: Laporan SKT BIPD PPD 18 Disember 2026.', 'Source: PPD BIPD SKT report, 18 December 2026.')) + '</p><div class="k-vgrid">' + list.map(function (r) {
      var e = r.ebook;
      return '<article class="k-vid"><b>' + esc(r.name.replace(/ \([A-Z]+\)$/, '')) + '</b><span>' + esc((e.dept ? t('Jabatan ', 'Department ') + e.dept : 'POLIPD') + (e.code ? ' · ' + e.code : '')) + '</span><p>' + (e.eisbn===true ? bd(true, 'eISBN') : '') + (e.flipbook===true ? bd(true, 'Flipbook') : '') + bd(e.shoutstore, 'SHOUT!STORE') + '</p><em>' + esc(L(e.validation)) + '</em><p>' + r.links.map(function(l){return '<a href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.label) + ' ↗</a>';}).join(' ') + '</p></article>';
    }).join('') + '</div>';
  }
  function static_() {
    $('#k-note').textContent = t('Pencapaian rasmi KPI 14 berdasarkan bahan yang diterima PERSIST.', 'Official KPI 14 achievement is based on materials accepted by PERSIST.');
  }

  /* ---------- events ---------- */
  var dlg;
  function lightbox(src, alt) {
    if (!dlg) { dlg = document.createElement('dialog'); dlg.className = 'k-dialog'; dlg.innerHTML = '<button type="button" class="k-x" aria-label="Close / Tutup">×</button><img alt=""><p></p>'; document.body.appendChild(dlg); $('.k-x', dlg).onclick = function () { dlg.close(); }; dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); }); }
    var im = $('img', dlg); im.src = src; im.alt = alt; $('p', dlg).textContent = alt + ' · ' + t('Dokumentasi program', 'Programme documentation');
    dlg.showModal();
  }
  function sync() {
    var p = new URLSearchParams(location.search); p.delete('room'); p.delete('criterion');
    if (S.room !== 'all') p.set('room', S.room);
    if (S.crit !== 'all') p.set('criterion', S.crit);
    history.replaceState(null, '', location.pathname + (p.toString() ? '?' + p : '') + location.hash);
  }
  function syncControls() {
    var map = { 'f-teras': 'teras', 'f-crit': 'crit', 'f-room': 'room', 'f-contrib': 'contrib', 'f-ev': 'ev', 'f-status': 'status' };
    Object.keys(map).forEach(function (id) { var el = document.getElementById(id); if (el && el.value !== S[map[id]]) el.value = S[map[id]]; });
    var q = document.getElementById('f-q'); if (q && q.value !== S.q) q.value = S.q;
    $$('[data-view]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.view === S.view)); });
  }
  function refresh() { sync(); syncControls(); list(); }
  function setFilter(k, v) { S[k] = v; refresh(); }
  function scrollToEl(el) { if(window.TECC39Reveal && el) window.TECC39Reveal(el.id); if(!el)return; var y = el.getBoundingClientRect().top + window.scrollY - 72; window.scrollTo({ top: y, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }
  function bind() {
    document.addEventListener('click', function (e) {
      var b;
      if ((b = e.target.closest('[data-k]'))) { e.preventDefault(); e.stopImmediatePropagation(); var el = document.getElementById(b.dataset.k); if (el) scrollToEl(el); return; }
      if ((b = e.target.closest('.k-cell'))) { S.crit = b.dataset.crit; S.contrib = b.dataset.contrib; refresh(); scrollToEl($('#k-explorer')); return; }
      if ((b = e.target.closest('.k-btn[data-crit]'))) { setFilter('crit', b.dataset.crit); scrollToEl($('#k-explorer')); return; }
      if ((b = e.target.closest('.k-chip.crit'))) { setFilter('crit', b.dataset.crit); return; }
      if ((b = e.target.closest('.k-chip.contrib'))) { setFilter('contrib', b.dataset.contrib); return; }
      if ((b = e.target.closest('[data-view]'))) { S.view = b.dataset.view; refresh(); return; }
      if (e.target.closest('[data-reset]')) { S = { crit: 'all', room: 'all', contrib: 'all', ev: 'all', status: 'all', teras: 'all', q: '', view: S.view }; refresh(); return; }
      if ((b = e.target.closest('[data-img]'))) { lightbox(b.dataset.img, b.dataset.alt); return; }
      if ((b = e.target.closest('[data-open]'))) { S.view = 'cards'; S.crit = 'all'; S.room = 'all'; S.contrib = 'all'; S.ev = 'all'; S.status = 'all'; S.q = ''; deepId = b.dataset.open; refresh(); var c = document.getElementById(deepId); if (c) scrollToEl(c); return; }
      if ((b = e.target.closest('[data-embed]'))) {
        var p = b.parentElement, nxt = p.nextElementSibling;
        if (nxt && nxt.classList.contains('k-frame')) { nxt.remove(); return; }
        var box = document.createElement('div'); box.className = 'k-frame';
        var f = document.createElement('iframe'); f.src = b.dataset.embed; f.title = b.previousElementSibling ? b.previousElementSibling.textContent : 'Preview'; f.loading = 'lazy'; f.referrerPolicy = 'strict-origin-when-cross-origin'; f.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-popups allow-forms');
        var n = document.createElement('p'); n.textContent = t('Jika paparan kosong atau disekat, guna pautan asal di atas.', 'If the preview is blank or blocked, use the original link above.');
        box.append(f, n); p.after(box);
      }
    });
    document.addEventListener('change', function (e) {
      var m = { 'f-teras': 'teras', 'f-crit': 'crit', 'f-room': 'room', 'f-contrib': 'contrib', 'f-ev': 'ev', 'f-status': 'status' }[e.target.id];
      if (m) setFilter(m, e.target.value);
    });
    var tm; document.addEventListener('input', function (e) { if (e.target.id === 'f-q') { S.q = e.target.value; clearTimeout(tm); tm = setTimeout(list, 120); } });
    /* scroll-spy: toggles a class only; never moves the page */
    var links = $$('#k-pills [data-k]');
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) { es.forEach(function (en) { if (en.isIntersecting) links.forEach(function (a) { var on = a.dataset.k === en.target.id; a.classList.toggle('on', on); if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); }); }); }, { rootMargin: '-30% 0px -60% 0px' });
      links.forEach(function (a) { var s = document.getElementById(a.dataset.k); if (s) io.observe(s); });
    }
  }
  function renderAll() { static_(); overview(); criteria(); progress(); timeline(); videos(); mcs(); ebooks(); filters(); list(); docs(); $$('#k-pills [data-bm]').forEach(function (a) { a.textContent = isEn() ? a.dataset.en : a.dataset.bm; }); }
  function init() {
    renderAll(); bind();
    new MutationObserver(function () { renderAll(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    if (deepId) { var c = document.getElementById(deepId); if (c) { var go = function () { window.scrollTo({ top: c.getBoundingClientRect().top + window.scrollY - 72, behavior: 'instant' }); }; setTimeout(go, 150); setTimeout(go, 700); } deepId = null; }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

