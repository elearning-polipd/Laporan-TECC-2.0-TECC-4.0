#!/usr/bin/env python3
"""Photo audit: near-duplicate groups (dHash), files not referenced anywhere, and where each activity photo is used.
Run from package root: python3 docs/tools/photo_audit_v29.py -> docs/photo-audit-v29.json"""
import pathlib, json, re, collections
from PIL import Image
root = pathlib.Path('.')
imgs = sorted(p for p in (root/'assets/images').rglob('*.webp'))
def dhash(p):
    im = Image.open(p).convert('L').resize((9, 8), Image.LANCZOS); px = list(im.getdata()); b = 0
    for r in range(8):
        for c in range(8): b = (b << 1) | (px[r*9+c] > px[r*9+c+1])
    return b
hs = {str(p): dhash(p) for p in imgs}
src_text = ''
for p in list(root.glob('*.html')) + list(root.glob('js/*.js')) + list(root.glob('data/*.js')) + list(root.glob('css/*.css')):
    src_text += p.read_text(encoding='utf8', errors='ignore') + '\n'
used = {str(p): src_text.count(p.name) for p in imgs}
orph = [k for k, v in used.items() if v == 0]
keys = list(hs); parent = {k: k for k in keys}
def find(x):
    while parent[x] != x: parent[x] = parent[parent[x]]; x = parent[x]
    return x
pairs = []
for i in range(len(keys)):
    for j in range(i+1, len(keys)):
        d = bin(hs[keys[i]] ^ hs[keys[j]]).count('1')
        if d <= 6: pairs.append((keys[i], keys[j], d)); parent[find(keys[i])] = find(keys[j])
groups = collections.defaultdict(list)
for k in keys: groups[find(k)].append(k)
dup = [sorted(v) for v in groups.values() if len(v) > 1]
res = dict(images=len(imgs), total_mb=round(sum(p.stat().st_size for p in imgs)/1e6, 2), unreferenced=orph, near_duplicate_groups=dup,
           largest=[(str(p), round(p.stat().st_size/1e3)) for p in sorted(imgs, key=lambda p: -p.stat().st_size)[:8]])
pathlib.Path('docs/photo-audit-v29.json').write_text(json.dumps(res, indent=1))
print(res['images'], res['total_mb'], 'MB; unreferenced', len(orph), '; dup groups', len(dup))
for g in dup: print(' DUP', g)
for o in orph[:20]: print(' ORPHAN', o)
print(res['largest'])
