#!/usr/bin/env python3
"""Builds docs/activity-photo-verification-v29.csv: one row per activity-photo pair with file check, near-duplicate group and
the number of places the file is referenced. Photos are programme documentation; they never confirm hours or attendance."""
import json, re, csv, pathlib
root = pathlib.Path(__file__).resolve().parents[2]
dup = json.loads((root/'docs/photo-audit-v29.json').read_text())['near_duplicate_groups']
grp = {f: i+1 for i, g in enumerate(dup) if 'icons' not in g[0] for f in g}
js = (root/'js/activity-v24.js').read_text(encoding='utf8')
photos = json.loads(re.match(r'window\.TECC_ACTIVITY_PHOTOS=(\{.*?\});', js, re.S).group(1))
data = (root/'data/site-data.js').read_text(encoding='utf8')
import subprocess, os
srcs = ''.join(p.read_text(encoding='utf8', errors='ignore') for p in list(root.glob('*.html')) + list(root.glob('js/*.js')) + list(root.glob('data/*.js')))
acts = json.loads(subprocess.check_output(['node', '-e', "global.window={};eval(require('fs').readFileSync('data/site-data.js','utf8'));console.log(JSON.stringify(window.TECC_DATA.activities.map(a=>({id:a.id,t:a.title.bm,d:a.date.bm,r:a.room,h:a.h,p:a.participants?a.participants.count:null}))))"], cwd=root))
byid = {a['id']: a for a in acts}
with open(root/'docs/activity-photo-verification-v29.csv', 'w', newline='', encoding='utf8') as f:
    w = csv.writer(f)
    w.writerow(['Activity ID', 'Title', 'Date', 'Room (record)', 'Hours (record)', 'Participants recorded', 'Photo', 'File exists', 'Near-duplicate group (0=none)', 'References in site', 'Association status'])
    for aid, lst in photos.items():
        a = byid.get(aid, {})
        for ph in lst:
            n = srcs.count(pathlib.Path(ph).name)
            g = grp.get(ph, 0)
            st = 'Associated by filename and record; coordinator to confirm' + ('; NEAR-DUPLICATE of another photo, review' if g else '')
            w.writerow([aid, a.get('t', ''), a.get('d', ''), a.get('r', ''), a.get('h', ''), a.get('p') if a.get('p') is not None else 'not recorded', ph, (root/ph).exists(), g, n, st])
    # activities with no photo at all
    for aid, a in byid.items():
        if aid not in photos:
            w.writerow([aid, a['t'], a['d'], a['r'], a.get('h',''), a.get('p') if a.get('p') is not None else 'not recorded', '', '', '', '', 'No photo matched in package'])
print('rows written; activities with photos:', len(photos), 'of', len(byid))
