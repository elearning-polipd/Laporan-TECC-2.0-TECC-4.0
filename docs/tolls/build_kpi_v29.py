#!/usr/bin/env python3
"""Rebuilds data/kpi-data.js (single source of the SKT/KPI/Teras mapping), data/skt-kpi.json and
docs/skt-kpi-teras-mapping-register.csv from docs/tools/kpi-data-v28-source.js.

Run from anywhere:  python3 docs/tools/build_kpi_v29.py

Official fields (Teras, wording, target, unit, counting method) stay null until the original SKT/KPI/Teras
documents are checked. Nothing here is an official achievement; 'contribution' is an internal proposal."""
import json, re, pathlib, collections, csv

root = pathlib.Path(__file__).resolve().parents[2]
src = (root / 'docs/tools/kpi-data-v28-source.js').read_text(encoding='utf8')
old = json.loads(re.match(r'\s*window\.TECC_KPI\s*=\s*(\{.*\})\s*;?\s*$', src, re.S).group(1))

PEND = 'pending_docs'
criteria = [
    dict(id='skt6', type='skt', num='6',
         label=dict(bm='SKT item 6 · Laporan Ruang Pembelajaran Termaju POLYCC', en='SKT item 6 · POLYCC Advanced Learning Space Report'),
         short=dict(bm='SKT 6', en='SKT 6')),
    dict(id='kpi14', type='kpi', num='14',
         label=dict(bm='KPI 14 · Bahan dan platform pembelajaran imersif dan AI', en='KPI 14 · Immersive and AI learning materials and platforms'),
         short=dict(bm='KPI 14', en='KPI 14')),
    dict(id='kpi19', type='kpi', num='19',
         label=dict(bm='KPI 19 · Kredensial Mikro', en='KPI 19 · Micro-credentials'),
         short=dict(bm='KPI 19', en='KPI 19')),
    dict(id='blx', type='index', num='BLX',
         label=dict(bm='Indeks Pembelajaran Teradun (BLX)', en='Blended Learning Index (BLX)'),
         short=dict(bm='BLX', en='BLX')),
]
CARRIED = {
    'skt6': dict(bm='Laporan ruang; sasaran rasmi perlu disemak', en='Space report; official target to be checked'),
    'kpi14': dict(bm='Sasaran dan kaedah pengiraan rasmi belum disahkan', en='Official target and counting method not yet verified'),
    'kpi19': dict(bm='Sasaran rasmi perlu disemak', en='Official target to be checked'),
    'blx': dict(bm='60% setiap semester; JPA 100% (rujukan v27, belum disahkan)', en='60% per semester; JPA 100% (v27 reference, unverified)'),
}
for c in criteria:
    c['labelBasis'] = dict(bm='Label daripada Panduan v27/v28; belum disemak dengan dokumen rasmi',
                           en='Label taken from Guide v27/v28; not yet checked against the official document')
    c['official'] = dict(teras=None, objective=None, wording=None, target=None, unit=None, method=None, jpaTarget=None)
    c['officialStatus'] = PEND
    c['carriedTarget'] = CARRIED[c['id']]

# Proposed classification only (internal), subject to coordinator review and official wording.
CONTRIB = {
    'tecc2-report': ['direct'], 'tecc4-report': ['direct'],
    'archi': ['candidate_product', 'implementation'], 'enquiry': ['candidate_product', 'implementation'],
    'safety': ['candidate_product', 'implementation'],
    'web': ['capacity'], 'canvas': ['capacity'], 'flow': ['capacity'], 'ev': ['capacity'], 'video': ['capacity'],
    'tiktok': ['capacity'], 'micro': ['capacity'], 'cidos': ['capacity'], 'sols': ['capacity'],
    'kk': ['supporting'], 'podium': ['candidate_product', 'capacity'],
    'camp': ['candidate_product', 'pending'], 'dt': ['candidate_product', 'pending'],
    'notebook': ['candidate_product', 'pending'], 'sendayan': ['pending'],
}
EN = {
    'Laporan penggunaan TECC 2.0': 'TECC 2.0 usage report', 'Laporan penggunaan TECC 4.0': 'TECC 4.0 usage report',
    'Pembangunan Video AI': 'AI video development',
    'Pelaporan': 'Reporting', 'Produk / PdP': 'Product / teaching', 'Latihan / bahan': 'Training / materials',
    'Latihan VR': 'VR training', 'Kolaborasi': 'Collaboration', 'Produk calon / latihan': 'Candidate product / training',
    'Latihan / platform': 'Training / platform', 'Latihan': 'Training', 'Taklimat': 'Briefing',
    'Calon pemetaan': 'Mapping candidate',
}
NOTE_EN = {
    'Rekod penggunaan asal; jam bukan bilangan produk KPI.': 'Original usage record; hours are not a count of KPI products.',
    'Kelayakan produk dan BLX perlu disahkan; tangkap skrin bukan foto kehadiran.': 'Product eligibility and BLX must be verified; screenshots are not attendance photos.',
    'Sesi dalam talian; rekod v27 TECC 4.0, bukan bukti produk peserta.': 'Online session; recorded under TECC 4.0 in v27; not evidence of participant products.',
    'p0 ialah sesi rakaman; jangan samakan dengan sesi bengkel 12 Nov.': 'p0 is the recording session; do not confuse it with the 12 Nov workshop session.',
    'Makmal komputer, bukan penggunaan bilik TECC.': 'Computer laboratory; not TECC room usage.',
    'Tangkap skrin platform; semak rekod sesi dan kelayakan AI/BLX.': 'Platform screenshot; check session record and AI/BLX eligibility.',
    'Program berasingan daripada lawatan KK Bukit Beruang; bukan bukti produk VR siap.': 'A separate programme from the KK Bukit Beruang visit; not evidence of a finished VR product.',
    'Rekod persediaan GENACITY; bukti produk Podium khusus belum dipadankan.': 'GENACITY preparation record; evidence of a specific Podium product is not yet matched.',
    'Pembangunan kursus tidak membuktikan pensijilan.': 'Course development does not prove certification.',
    'BLX perlu data kursus sebenar; latihan bukan pencapaian BLX.': 'BLX needs real course data; training is not a BLX achievement.',
    'Taklimat sahaja; bukan produk KPI.': 'Briefing only; not a KPI product.',
    'Lokasi dan pelaksanaan PdP perlu disahkan; tidak dikira sebagai penggunaan bilik.': 'Location and teaching implementation must be confirmed; not counted as room usage.',
    'Rekod dan lokasi perlu dipadankan.': 'Record and location must be matched.',
}

DROP_PHOTOS = {'assets/images/gallery/tecc2-sesi-1.webp', 'assets/images/activity/e73-akri-pitching-skrin-led-2.webp'}  # near-duplicates of another photo in the same event (v29)
rows = []
for r in old['rows']:
    r = dict(r, photos=[x for x in r.get('photos', []) if x not in DROP_PHOTOS],
             activity_evidence=[dict(a, photos=[x for x in a.get('photos', []) if x not in DROP_PHOTOS]) for a in r.get('activity_evidence', [])])
    ph = set(r.get('photos', []))
    for a in r.get('activity_evidence', []):
        if r['kind'] != 'Pelaporan':
            ph.update(a.get('photos', []))
    nreg = sum(len(a.get('register', [])) for a in r.get('activity_evidence', []))
    links = r.get('links', [])
    ev = set()
    if ph: ev.add('photo')
    for l in links:
        u = l.get('url') or ''
        if re.search(r'youtu', u): ev.add('video')
        elif re.search(r'\.pdf($|\?)|assets/documents', u): ev.add('document')
        elif u.startswith('http'): ev.add('platform')
        elif '.html' in u: ev.add('record')
    if nreg: ev.add('document')
    if r['kind'] == 'Pelaporan' or r.get('activity_evidence'): ev.add('record')
    contrib = CONTRIB[r['id']]
    out = ['official_indicator', 'official_target']
    if r['room'] == 'pending': out.append('location_confirm')
    if 'candidate_product' in contrib: out.append('product_evidence')
    if r['id'] in ('archi', 'enquiry', 'safety'): out.append('counting_rule')
    if 'implementation' in contrib: out.append('session_record')
    if not ph and r['kind'] != 'Pelaporan': out.append('photo_evidence')
    if any((l.get('url') or '').startswith('http') for l in links): out.append('platform_test')
    if r['room'] == 'external': out.append('not_tecc_room')
    rows.append(dict(
        id=r['id'], name=r['name'], nameEn=EN.get(r['name'], r['name']), room=r['room'], criteria=r['criteria'],
        kind=r['kind'], kindEn=EN.get(r['kind'], r['kind']), contribution=contrib, contributionBasis='internal_proposal',
        activity_ids=r['activity_ids'], links=links, photos=r['photos'],
        note=r['note'], noteEn=NOTE_EN.get(r['note'], r['note']),
        status='pending_official', locationBasis='v27' if r['room'] != 'pending' else 'unconfirmed',
        evidenceTypes=sorted(ev), outstanding=out, achievement=None, counted=False,
        evidenceCount=dict(photos=len(ph), activities=len(r.get('activity_evidence', [])), registers=nreg,
                           links=len([l for l in links if l.get('url')])),
        activity_evidence=r.get('activity_evidence', [])))

data = dict(
    version='v29', generated='2026-11-29', officialVerified=False,
    note=dict(bm='Pemetaan kerja. Dokumen rasmi SKT/KPI/Teras belum dilampirkan atau disemak; semua medan rasmi kekal kosong. Tiada pencapaian KPI, peratusan, bintang atau tahap DigitalEyez dikira.',
              en='Working mapping. The official SKT/KPI/Teras documents have not been attached or checked; all official fields stay empty. No KPI achievement, percentage, star rating or DigitalEyez level is calculated.'),
    teras=[], criteria=criteria, rows=rows,
    requiredDocs=[
        dict(id='d1', bm='2026 JK ePembelajaran SKT & KPI (rujukan SKT dan KPI institusi)', en='2026 JK ePembelajaran SKT & KPI (institutional SKT and KPI reference)', gives='teras, objective, wording, target, unit, method'),
        dict(id='d2', bm='SKT & KPI eLearning JPA (sasaran jabatan)', en='SKT & KPI eLearning JPA (departmental targets)', gives='jpaTarget'),
        dict(id='d3', bm='Garis Panduan TECC 2.0', en='TECC 2.0 guideline', gives='reporting requirements, 50/30/20 rubric'),
        dict(id='d4', bm='Garis Panduan TECC 4.0 / DigitalEyez', en='TECC 4.0 / DigitalEyez guideline', gives='50/20/20/10 rubric, maturity framework'),
        dict(id='d5', bm='Dokumen Teras Unit e-Pembelajaran', en='e-Learning Unit Teras document', gives='teras, strategic objectives'),
        dict(id='d6', bm='Rekod tempahan dan penggunaan terkini', en='Latest booking and usage records', gives='hours verification')])

(root / 'data/kpi-data.js').write_text('window.TECC_KPI=' + json.dumps(data, ensure_ascii=False, separators=(',', ':')) + ';\n', encoding='utf8')
(root / 'data/skt-kpi.json').write_text(json.dumps(dict(
    version='v29', officialVerified=False, generated_from='data/kpi-data.js (docs/tools/build_kpi_v29.py)',
    criteria=criteria, requiredDocs=data['requiredDocs']), ensure_ascii=False, indent=1), encoding='utf8')
with open(root / 'docs/skt-kpi-teras-mapping-register.csv', 'w', newline='', encoding='utf8') as f:
    w = csv.writer(f)
    w.writerow(['ID', 'Programme', 'Room (v27 basis)', 'Criteria (v28 labels, unverified)', 'Kind', 'Proposed contribution (internal)',
                'Teras (official)', 'SKT/KPI wording (official)', 'Target (official)', 'Achievement', 'Photos', 'Activity records',
                'Register items', 'Evidence types', 'Status', 'Outstanding'])
    for r in rows:
        w.writerow([r['id'], r['name'], r['room'], '; '.join(r['criteria']), r['kind'], '; '.join(r['contribution']),
                    'PENDING DOCS', 'PENDING DOCS', 'PENDING DOCS', 'not calculated', r['evidenceCount']['photos'],
                    r['evidenceCount']['activities'], r['evidenceCount']['registers'], '; '.join(r['evidenceTypes']),
                    r['status'], '; '.join(r['outstanding'])])
print(len(rows), 'rows;', dict(collections.Counter(c for r in rows for c in r['contribution'])))
