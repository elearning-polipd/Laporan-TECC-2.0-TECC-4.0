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
    direct: { bm: 'Sumbangan langsung', en: 'Direct contribution', d: { bm: 'Aktiviti atau laporan yang menjadi sebahagian terus daripada kriteria, tertakluk kepada teks rasmi.', en: 'An activity or report that is itself part of the criterion, subject to the official wording.' } },
    supporting: { bm: 'Sumbangan sokongan', en: 'Supporting contribution', d: { bm: 'Menyokong pelaksanaan tetapi bukan unit yang dikira.', en: 'Supports delivery but is not the counted unit.' } },
    capacity: { bm: 'Pembangunan kapasiti', en: 'Capacity-building', d: { bm: 'Latihan, bengkel atau taklimat. Kehadiran bukan produk KPI yang siap.', en: 'Training, workshop or briefing. Attendance is not a completed KPI product.' } },
    candidate_product: { bm: 'Produk digital calon', en: 'Candidate digital product', d: { bm: 'Produk yang mungkin layak; belum disahkan dengan takrif rasmi.', en: 'A product that may qualify; not yet checked against the official definition.' } },
    verified_product: { bm: 'Produk digital disahkan', en: 'Verified digital product', d: { bm: 'Disahkan oleh penyelaras dan takrif rasmi. Belum ada.', en: 'Confirmed by the coordinator and the official definition. None yet.' } },
    implementation: { bm: 'Pelaksanaan PdP sebenar', en: 'Actual teaching implementation', d: { bm: 'Digunakan dalam kelas sebenar; perlu rekod sesi.', en: 'Used in a real class; a session record is needed.' } },
    evidence: { bm: 'Bukti sokongan', en: 'Supporting evidence', d: { bm: 'Dokumen, foto atau rekod yang menyokong dakwaan.', en: 'Document, photo or record that supports a claim.' } },
    pending: { bm: 'Menunggu pengesahan', en: 'Pending verification', d: { bm: 'Lokasi, pelaksanaan atau kelayakan belum disahkan.', en: 'Location, implementation or eligibility not yet confirmed.' } },
    na: { bm: 'Tidak terpakai', en: 'Not applicable', d: { bm: 'Tidak berkaitan dengan kriteria ini.', en: 'Not relevant to this criterion.' } }
  };
  var ROOMS = { tecc2: { bm: 'TECC 2.0', en: 'TECC 2.0' }, tecc4: { bm: 'TECC 4.0', en: 'TECC 4.0' }, external: { bm: 'Luar TECC', en: 'Outside TECC' }, pending: { bm: 'Lokasi belum disahkan', en: 'Location unconfirmed' } };
  var EVT = { photo: { bm: 'Foto', en: 'Photo' }, video: { bm: 'Video', en: 'Video' }, document: { bm: 'Dokumen', en: 'Document' }, platform: { bm: 'Platform web', en: 'Web platform' }, record: { bm: 'Rekod aktiviti', en: 'Activity record' } };
  var STATUS = { pending_official: { bm: 'Menunggu dokumen rasmi', en: 'Awaiting official documents' }, verified: { bm: 'Disahkan', en: 'Verified' } };
  var OUT = {
    official_indicator: { bm: 'Sahkan teks indikator rasmi', en: 'Confirm official indicator wording' },
    official_target: { bm: 'Sahkan sasaran, unit dan kaedah kira rasmi', en: 'Confirm official target, unit and counting method' },
    location_confirm: { bm: 'Sahkan lokasi pelaksanaan', en: 'Confirm implementation location' },
    product_evidence: { bm: 'Sahkan produk dan pautan sebenar', en: 'Verify the actual product and link' },
    counting_rule: { bm: 'Tentukan sama ada produk dikira (peraturan rasmi)', en: 'Decide whether the product counts (official rule)' },
    session_record: { bm: 'Lengkapkan rekod sesi PdP (tarikh, kursus, bilangan pelajar)', en: 'Complete the teaching session record (date, course, student count)' },
    photo_evidence: { bm: 'Tiada foto dipadankan', en: 'No photo matched' },
    platform_test: { bm: 'Pautan platform belum diuji secara langsung', en: 'Platform link not yet tested live' },
    not_tecc_room: { bm: 'Bukan penggunaan bilik TECC', en: 'Not TECC room usage' }
  };
  var REQ_FIELDS = ['teras', 'objective', 'wording', 'target', 'unit', 'method', 'jpaTarget'];
  var FLD = { teras: { bm: 'Teras', en: 'Teras' }, objective: { bm: 'Objektif strategik', en: 'Strategic objective' }, wording: { bm: 'Takrif rasmi', en: 'Official definition' }, target: { bm: 'Sasaran', en: 'Target' }, unit: { bm: 'Unit ukuran', en: 'Unit' }, method: { bm: 'Kaedah kira', en: 'Counting method' }, jpaTarget: { bm: 'Sasaran JPA', en: 'JPA target' } };
  var FORMAT = [
    { n: '1', bm: 'Maklumat asas', en: 'Basic information', where: 'tecc2.html#intro', whereTxt: { bm: 'Pengenalan dan Maklumat asas (kedua-dua bilik)', en: 'Introduction and Basic information (both rooms)' }, st: 'check', stTxt: { bm: 'Semak: kapasiti pelajar dan tahun mula beroperasi mesti jelas setiap bilik.', en: 'Check: student capacity and start year must be explicit for each room.' } },
    { n: '2', bm: 'Kaedah penggunaan dan rekod aktiviti', en: 'Usage method and activity record', where: 'tecc2.html#usage', whereTxt: { bm: 'Penggunaan dan rekod aktiviti (jadual waktu dan log aktiviti)', en: 'Usage and activity records (timetable and activity log)' }, st: 'gap', stTxt: { bm: 'Jurang: format rasmi meminta lajur "Bil peserta". Hanya 2 daripada 56 rekod mempunyainya.', en: 'Gap: the official format asks for a "number of participants" column. Only 2 of 56 records have it.' } },
    { n: '3', bm: 'Tatacara, SOP dan penyelenggaraan', en: 'Procedures, SOP and maintenance', where: 'tecc2.html#admin', whereTxt: { bm: 'Pentadbiran dan Tatacara penggunaan', en: 'Administration and Usage procedures' }, st: 'check', stTxt: { bm: 'Semak versi SOP, pegawai bertanggungjawab dan rujukan dokumen.', en: 'Check SOP version, responsible officer and document reference.' } },
    { n: '4', bm: 'Platform penyebarluasan aktiviti', en: 'Activity dissemination platforms', where: 'tecc2.html#sharing', whereTxt: { bm: 'Sorotan dan penyebarluasan', en: 'Highlights and dissemination' }, st: 'check', stTxt: { bm: 'Semak: format rasmi menyatakan pelaporan guna Google Sites. Sahkan kelulusan penyelaras untuk laman ini.', en: 'Check: the official format says reporting uses Google Sites. Confirm coordinator approval for this site.' } }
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

  function filtered() {
    var q = S.q.trim().toLowerCase();
    return D.rows.filter(function (r) {
      if (S.room !== 'all' && r.room !== S.room) return false;
      if (S.crit !== 'all' && r.criteria.indexOf(S.crit) < 0) return false;
      if (S.contrib !== 'all' && r.contribution.indexOf(S.contrib) < 0) return false;
      if (S.ev !== 'all' && r.evidenceTypes.indexOf(S.ev) < 0) return false;
      if (S.status !== 'all' && r.status !== S.status) return false;
      if (S.teras !== 'all' && !(r.criteria.some(function (c) { return critById[c].official.teras === S.teras; }))) return false;
      if (q && (r.name + ' ' + r.nameEn + ' ' + r.id).toLowerCase().indexOf(q) < 0) return false;
      return true;
    });
  }

  /* ---------- overview ---------- */
  function overview() {
    var rows = D.rows, photos = {};
    rows.forEach(function (r) { r.photos.forEach(function (p) { photos[p] = 1; }); r.activity_evidence.forEach(function (a) { if (r.kind !== 'Pelaporan') a.photos.forEach(function (p) { photos[p] = 1; }); }); });
    var filled = 0, total = D.criteria.length * REQ_FIELDS.length;
    D.criteria.forEach(function (c) { REQ_FIELDS.forEach(function (f) { if (c.official[f]) filled++; }); });
    var cand = rows.filter(function (r) { return r.contribution.indexOf('candidate_product') >= 0; }).length;
    var verified = rows.filter(function (r) { return r.contribution.indexOf('verified_product') >= 0; }).length;
    var tiles = [
      [rows.length, t('Program dipetakan', 'Programmes mapped'), 'big'],
      [filled + ' / ' + total, t('Medan rasmi diisi', 'Official fields filled'), 'warn'],
      [verified, t('Produk digital disahkan', 'Verified digital products'), 'warn'],
      [cand, t('Produk calon (belum disahkan)', 'Candidate products (unverified)'), ''],
      [Object.keys(photos).length, t('Foto eviden unik dipautkan', 'Unique evidence photos linked'), ''],
      ['0', t('Pencapaian KPI dikira', 'KPI achievements calculated'), 'warn']
    ];
    var h = '<div class="k-tiles">' + tiles.map(function (x) { return '<div class="k-tile ' + x[2] + '"><strong>' + esc(x[0]) + '</strong><span>' + esc(x[1]) + '</span></div>'; }).join('') + '</div>';
    var keys = ['direct', 'supporting', 'capacity', 'candidate_product', 'implementation', 'pending'];
    h += '<div class="k-heatwrap"><table class="k-heat"><caption>' + esc(t('Bilangan program mengikut kriteria dan jenis sumbangan (cadangan dalaman). Tekan nombor untuk menapis.', 'Programmes by criterion and contribution type (internal proposal). Press a number to filter.')) + '</caption><thead><tr><th scope="col">' + esc(t('Kriteria', 'Criterion')) + '</th>' + keys.map(function (k) { return '<th scope="col">' + esc(L(CONTRIB[k])) + '</th>'; }).join('') + '</tr></thead><tbody>';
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
      Object.keys(CONTRIB).map(function (k) { return '<dt>' + esc(L(CONTRIB[k])) + '</dt><dd>' + esc(L(CONTRIB[k].d)) + '</dd>'; }).join('') + '</dl></details>';
    $('#k-overview-body').innerHTML = h;
  }

  /* ---------- criteria ---------- */
  function criteria() {
    $('#k-criteria-body').innerHTML = D.criteria.map(function (c) {
      var n = D.rows.filter(function (r) { return r.criteria.indexOf(c.id) >= 0; }).length;
      var flds = REQ_FIELDS.map(function (f) {
        return '<div><dt>' + esc(L(FLD[f])) + '</dt><dd>' + (c.official[f] ? esc(c.official[f]) : '<em class="k-pend">' + esc(t('Menunggu dokumen rasmi', 'Awaiting official document')) + '</em>') + '</dd></div>';
      }).join('');
      return '<article class="k-crit" id="crit-' + c.id + '"><header><span class="k-kind">' + esc(c.type === 'skt' ? 'SKT' : c.type === 'kpi' ? 'KPI' : t('Indeks', 'Index')) + '</span><h3>' + esc(L(c.label)) + '</h3></header>' +
        '<p class="k-carried"><b>' + esc(t('Teks bawaan v28 (belum disahkan): ', 'Carried from v28 (unverified): ')) + '</b>' + esc(L(c.carriedTarget)) + '</p>' +
        '<details><summary>' + esc(t('Medan rasmi', 'Official fields')) + '</summary><dl class="k-dl">' + flds + '</dl><p class="k-basis">' + esc(L(c.labelBasis)) + '</p></details>' +
        '<button type="button" class="k-btn" data-crit="' + c.id + '">' + esc(t('Lihat ' + n + ' program', 'View ' + n + ' programmes')) + '</button></article>';
    }).join('');
  }

  /* ---------- filters ---------- */
  function opt(v, l, sel) { return '<option value="' + esc(v) + '"' + (sel ? ' selected' : '') + '>' + esc(l) + '</option>'; }
  function filters() {
    var terasOpts = opt('all', t('Semua', 'All'), S.teras === 'all');
    var tl = {}; D.criteria.forEach(function (c) { if (c.official.teras) tl[c.official.teras] = 1; });
    Object.keys(tl).forEach(function (k) { terasOpts += opt(k, k, S.teras === k); });
    var f = [
      ['f-teras', t('Teras', 'Teras'), terasOpts, Object.keys(tl).length ? '' : t('Aktif selepas dokumen rasmi dimasukkan', 'Active once official documents are entered')],
      ['f-crit', t('SKT / KPI', 'SKT / KPI'), opt('all', t('Semua', 'All'), S.crit === 'all') + D.criteria.map(function (c) { return opt(c.id, L(c.short), S.crit === c.id); }).join('')],
      ['f-room', t('Ruang', 'Room'), opt('all', t('Semua', 'All'), S.room === 'all') + Object.keys(ROOMS).map(function (k) { return opt(k, L(ROOMS[k]), S.room === k); }).join('')],
      ['f-contrib', t('Sumbangan', 'Contribution'), opt('all', t('Semua', 'All'), S.contrib === 'all') + Object.keys(CONTRIB).filter(function (k) { return k !== 'na' && k !== 'verified_product' && k !== 'evidence'; }).map(function (k) { return opt(k, L(CONTRIB[k]), S.contrib === k); }).join('')],
      ['f-ev', t('Jenis eviden', 'Evidence type'), opt('all', t('Semua', 'All'), S.ev === 'all') + Object.keys(EVT).map(function (k) { return opt(k, L(EVT[k]), S.ev === k); }).join('')],
      ['f-status', t('Status', 'Status'), opt('all', t('Semua', 'All'), S.status === 'all') + Object.keys(STATUS).map(function (k) { return opt(k, L(STATUS[k]), S.status === k); }).join('')]
    ];
    $('#k-filters').innerHTML = f.map(function (x) { return '<label for="' + x[0] + '"><span>' + esc(x[1]) + '</span><select id="' + x[0] + '">' + x[2] + '</select>' + (x[3] ? '<small>' + esc(x[3]) + '</small>' : '') + '</label>'; }).join('') +
      '<label for="f-q"><span>' + esc(t('Cari program', 'Search programme')) + '</span><input id="f-q" type="search" value="' + esc(S.q) + '" placeholder="ARCHI-SPACE, CIDOS…" autocomplete="off"></label>' +
      '<div class="k-views" role="group" aria-label="' + esc(t('Paparan', 'View')) + '"><button type="button" data-view="cards" aria-pressed="' + (S.view === 'cards') + '">' + esc(t('Kad', 'Cards')) + '</button><button type="button" data-view="matrix" aria-pressed="' + (S.view === 'matrix') + '">' + esc(t('Matriks', 'Matrix')) + '</button><button type="button" class="k-reset" data-reset="1">' + esc(t('Set semula', 'Reset')) + '</button></div>';
  }

  /* ---------- cards ---------- */
  function photosHtml(arr, alt) {
    if (!arr.length) return '';
    return '<div class="k-photos">' + arr.map(function (p, i) { return '<button type="button" class="k-ph" data-img="' + esc(p) + '" data-alt="' + esc(alt + ' ' + (i + 1)) + '"><img loading="lazy" decoding="async" src="' + esc(p) + '" alt="' + esc(alt + ' (' + t('semakan diperlukan', 'review needed') + ')') + '"></button>'; }).join('') + '</div>';
  }
  var EMBED = /^https:\/\/([^/]+\.github\.io|[^/]+\.chatgpt\.site|www\.youtube-nocookie\.com|www\.canva\.com)\//;
  function linksHtml(ls) {
    return ls.filter(function (l) { return l.url; }).map(function (l) {
      var ext = /^https?:/.test(l.url);
      return '<p class="k-link"><a href="' + esc(l.url) + '"' + (ext ? ' target="_blank" rel="noopener"' : '') + '>' + esc(l.label || l.title || l.url) + (ext ? ' ↗' : '') + '</a>' + (EMBED.test(l.url) ? ' <button type="button" class="k-mini" data-embed="' + esc(l.url) + '">' + esc(t('Lihat di sini', 'Preview here')) + '</button>' : '') + '</p>';
    }).join('');
  }
  function fieldsDl(r) {
    var cs = r.criteria.map(function (c) { return critById[c]; });
    var dash = '<em class="k-pend">' + esc(t('Menunggu dokumen rasmi', 'Awaiting official document')) + '</em>';
    var rows = [
      [t('1 · Teras rasmi', '1 · Official Teras'), dash],
      [t('2 · Objektif / inisiatif strategik', '2 · Strategic objective / initiative'), dash],
      [t('3 · SKT dan huraian', '3 · SKT and description'), cs.filter(function (c) { return c.type === 'skt'; }).map(function (c) { return esc(L(c.label)); }).join('<br>') || '—'],
      [t('4 · KPI dan takrif rasmi', '4 · KPI and official definition'), cs.filter(function (c) { return c.type !== 'skt'; }).map(function (c) { return esc(L(c.label)) + ' <small>(' + esc(t('takrif rasmi belum disahkan', 'official definition unverified')) + ')</small>'; }).join('<br>') || '—'],
      [t('5 · Sasaran dan unit', '5 · Target and unit'), dash],
      [t('6 · Program / modul', '6 · Programme / module'), esc(nameOf(r)) + ' · ' + esc(isEn() ? r.kindEn : r.kind)],
      [t('7 · Lokasi pelaksanaan sebenar', '7 · Actual implementation location'), esc(L(ROOMS[r.room])) + (r.room !== 'pending' ? ' <small>(' + esc(t('mengikut v27', 'per v27')) + ')</small>' : '')],
      [t('8 · Sumbangan dimaksudkan', '8 · Intended contribution'), r.contribution.map(function (k) { return esc(L(CONTRIB[k])); }).join(', ') + ' <small>(' + esc(t('cadangan dalaman', 'internal proposal')) + ')</small>'],
      [t('9 · Pencapaian direkod', '9 · Recorded achievement'), esc(t('Tiada angka dikira. Sasaran rasmi dan pembilang disahkan belum ada.', 'No figure calculated. No official target and verified numerator yet.'))],
      [t('10 · Eviden sokongan', '10 · Supporting evidence'), esc(r.evidenceCount.photos + ' ' + t('foto', 'photos') + ' · ' + r.evidenceCount.activities + ' ' + t('rekod aktiviti', 'activity records') + ' · ' + r.evidenceCount.links + ' ' + t('pautan', 'links'))],
      [t('11 · Status pengesahan', '11 · Verification status'), esc(L(STATUS[r.status]))],
      [t('12 · Keperluan tertunggak', '12 · Outstanding requirements'), '<ul>' + r.outstanding.map(function (o) { return '<li>' + esc(L(OUT[o])) + '</li>'; }).join('') + '</ul>']
    ];
    return '<dl class="k-dl k-dl12">' + rows.map(function (x) { return '<div><dt>' + x[0] + '</dt><dd>' + x[1] + '</dd></div>'; }).join('') + '</dl>';
  }
  function actsHtml(r) {
    if (!r.activity_evidence.length) return '<p class="k-none">' + esc(t('Tiada rekod aktiviti dipautkan dalam pakej ini.', 'No activity record linked in this package.')) + '</p>';
    var shown = r.activity_evidence.slice(0, 60);
    return '<ul class="k-acts">' + shown.map(function (a) {
      var inf = actInfo(a.id), part = inf && inf.participants ? inf.participants.count + ' (' + L(inf.participants.note) + ')' : t('belum direkod', 'not recorded');
      return '<li><a href="' + esc(a.room) + '.html?lang=' + (isEn() ? 'en' : 'ms') + '#usage">' + esc(a.title) + '</a> <span>' + esc(a.date) + '</span> <em>' + esc(t('Bil. peserta: ', 'Participants: ') + part) + '</em>' +
        (r.kind !== 'Pelaporan' ? photosHtml(a.photos, a.title) : '') + (a.register && a.register.length ? '<div class="k-reg">' + linksHtml(a.register) + '</div>' : '') + '</li>';
    }).join('') + '</ul>' + (r.activity_evidence.length > shown.length ? '<p class="k-none">+' + (r.activity_evidence.length - shown.length) + '</p>' : '');
  }
  function card(r) {
    var open = deepId === r.id ? ' open' : '';
    return '<article class="k-card" id="' + esc(r.id) + '" data-room="' + r.room + '">' +
      '<header><div class="k-top">' + chip('room-' + r.room, L(ROOMS[r.room])) + chip('kind', isEn() ? r.kindEn : r.kind) + chip('st', L(STATUS[r.status])) + '</div>' +
      '<h3>' + esc(nameOf(r)) + '</h3>' +
      '<div class="k-chips">' + r.criteria.map(function (c) { return '<button type="button" class="k-chip crit" data-crit="' + c + '">' + esc(critShort(c)) + '</button>'; }).join('') + r.contribution.map(function (k) { return '<button type="button" class="k-chip contrib c-' + k + '" data-contrib="' + k + '">' + esc(L(CONTRIB[k])) + '</button>'; }).join('') + '</div>' +
      (noteOf(r) ? '<p class="k-note">' + esc(noteOf(r)) + '</p>' : '') +
      '<p class="k-evs">' + r.evidenceTypes.map(function (e) { return '<span>' + esc(L(EVT[e])) + '</span>'; }).join('') + '</p></header>' +
      '<details' + open + '><summary>' + esc(t('Padanan 12 medan', '12-field mapping')) + '</summary>' + fieldsDl(r) + '</details>' +
      '<details' + open + '><summary>' + esc(t('Eviden dan rekod', 'Evidence and records')) + ' (' + (r.evidenceCount.photos + r.evidenceCount.activities + r.evidenceCount.links) + ')</summary>' + photosHtml(r.photos, nameOf(r)) + linksHtml(r.links) + actsHtml(r) + '</details></article>';
  }
  function matrix(rows) {
    return '<div class="k-tablewrap" role="region" tabindex="0" aria-label="' + esc(t('Matriks pematuhan, boleh digulung', 'Compliance matrix, scrollable')) + '"><table class="k-matrix"><caption>' + esc(t('Matriks pematuhan SKT, KPI dan Teras (kerja). Medan rasmi belum diisi.', 'SKT, KPI and Teras compliance matrix (working). Official fields not yet filled.')) + '</caption><thead><tr>' +
      [t('Program', 'Programme'), t('Ruang', 'Room'), t('SKT / KPI', 'SKT / KPI'), t('Sumbangan', 'Contribution'), t('Teras', 'Teras'), t('Sasaran rasmi', 'Official target'), t('Eviden', 'Evidence'), t('Status', 'Status'), t('Tertunggak', 'Outstanding')].map(function (h) { return '<th scope="col">' + esc(h) + '</th>'; }).join('') + '</tr></thead><tbody>' +
      rows.map(function (r) {
        return '<tr><th scope="row"><button type="button" class="k-linkbtn" data-open="' + esc(r.id) + '">' + esc(nameOf(r)) + '</button></th><td>' + esc(L(ROOMS[r.room])) + '</td><td>' + esc(r.criteria.map(critShort).join(', ')) + '</td><td>' + esc(r.contribution.map(function (k) { return L(CONTRIB[k]); }).join(', ')) + '</td><td>' + esc(t('Menunggu', 'Pending')) + '</td><td>' + esc(t('Menunggu', 'Pending')) + '</td><td>' + esc(r.evidenceCount.photos + ' / ' + r.evidenceCount.activities + ' / ' + r.evidenceCount.links) + '</td><td>' + esc(L(STATUS[r.status])) + '</td><td>' + r.outstanding.length + '</td></tr>';
      }).join('') + '</tbody></table><p class="k-foot">' + esc(t('Eviden = foto / rekod aktiviti / pautan.', 'Evidence = photos / activity records / links.')) + '</p></div>';
  }
  function list() {
    var rows = filtered();
    $('#k-result').textContent = rows.length + ' / ' + D.rows.length + ' ' + t('program · pemetaan kerja, bukan jumlah pencapaian KPI', 'programmes · working mapping, not a KPI achievement total');
    var body = $('#k-list');
    body.className = S.view === 'matrix' ? 'k-list is-matrix' : 'k-list';
    body.innerHTML = rows.length ? (S.view === 'matrix' ? matrix(rows) : rows.map(card).join('')) : '<p class="k-empty">' + esc(t('Tiada program sepadan dengan penapis ini.', 'No programme matches these filters.')) + '</p>';
  }

  /* ---------- docs + format ---------- */
  function docs() {
    $('#k-docs-body').innerHTML = '<div class="k-docgrid"><div><h3>' + esc(t('Dokumen rasmi diperlukan untuk melengkapkan medan', 'Official documents needed to complete the fields')) + '</h3><ul class="k-check">' +
      D.requiredDocs.map(function (d) { return '<li><span class="k-box" aria-hidden="true"></span><span><b>' + esc(L(d)) + '</b><small>' + esc(t('Menyediakan: ', 'Provides: ') + d.gives) + '</small></span></li>'; }).join('') + '</ul></div>' +
      '<div><h3>' + esc(t('Format Laporan Ruang POLYCC (1 halaman) dan laman ini', 'POLYCC Space Report Format (1 page) vs this site')) + '</h3><ol class="k-fmt">' +
      FORMAT.map(function (f) { return '<li class="' + f.st + '"><b>' + esc(f.n + '. ' + L(f)) + '</b><span>' + esc(L(f.whereTxt)) + ' · <a href="' + f.where.split('#')[0] + '?lang=' + (isEn() ? 'en' : 'ms') + '#' + f.where.split('#')[1] + '">' + esc(t('Buka', 'Open')) + '</a></span><em>' + esc(L(f.stTxt)) + '</em></li>'; }).join('') +
      '</ol><p><a href="assets/documents/panduan-pelaporan-ruang.pdf" target="_blank" rel="noopener">' + esc(t('Buka format rasmi (PDF) ↗', 'Open the official format (PDF) ↗')) + '</a> · <a href="docs/skt-kpi-teras-mapping-register.csv" download>' + esc(t('Muat turun daftar pemetaan (CSV)', 'Download mapping register (CSV)')) + '</a></p></div></div>';
  }

  function static_() {
    $('#k-note').innerHTML = '<b>' + esc(t('Status: ', 'Status: ')) + '</b>' + esc(L(D.note));
  }

  /* ---------- events ---------- */
  var dlg;
  function lightbox(src, alt) {
    if (!dlg) { dlg = document.createElement('dialog'); dlg.className = 'k-dialog'; dlg.innerHTML = '<button type="button" class="k-x" aria-label="Close / Tutup">×</button><img alt=""><p></p>'; document.body.appendChild(dlg); $('.k-x', dlg).onclick = function () { dlg.close(); }; dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); }); }
    var im = $('img', dlg); im.src = src; im.alt = alt; $('p', dlg).textContent = alt + ' · ' + t('Dokumentasi berkaitan program; bukan pengesahan jam atau pencapaian.', 'Programme documentation; not confirmation of hours or achievement.');
    dlg.showModal();
  }
  function sync() {
    var p = new URLSearchParams();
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
  function scrollToEl(el) { var y = el.getBoundingClientRect().top + window.scrollY - 72; window.scrollTo({ top: y, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }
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
  function renderAll() { static_(); overview(); criteria(); filters(); list(); docs(); $$('#k-pills [data-bm]').forEach(function (a) { a.textContent = isEn() ? a.dataset.en : a.dataset.bm; }); }
  function init() {
    renderAll(); bind();
    new MutationObserver(function () { renderAll(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    if (deepId) { var c = document.getElementById(deepId); if (c) { var go = function () { window.scrollTo({ top: c.getBoundingClientRect().top + window.scrollY - 72, behavior: 'instant' }); }; setTimeout(go, 150); setTimeout(go, 700); } deepId = null; }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
