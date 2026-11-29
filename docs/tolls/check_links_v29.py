#!/usr/bin/env python3
"""Static checks: every local asset/page reference in HTML, CSS, JS and data exists; lists external URLs by host.
Run from package root: python3 docs/tools/check_links_v29.py  -> writes docs/link-asset-check-v29.json"""
import re, json, pathlib, collections, urllib.parse
root = pathlib.Path('.')
files = [p for p in root.rglob('*') if p.suffix in ('.html', '.css', '.js') and 'docs/tools' not in str(p)]
local_re = re.compile(r'''(?:assets|css|js|data|docs)/[A-Za-z0-9_\-./%]+\.(?:webp|png|jpg|jpeg|svg|pdf|csv|json|js|css|md|mp4)''')
missing = collections.defaultdict(set); checked = set()
ext = collections.defaultdict(set)
for p in files:
    t = p.read_text(encoding='utf8', errors='ignore')
    for m in local_re.finditer(t):
        ref = urllib.parse.unquote(m.group(0))
        checked.add(ref)
        if not (root / ref).exists(): missing[ref].add(str(p))
    for m in re.finditer(r'https?://[^\s"\'<>)\\]+', t):
        u = m.group(0).rstrip('.,;')
        ext[urllib.parse.urlparse(u).netloc].add(u)
# page links + anchors
ids = {}
for p in root.glob('*.html'):
    ids[p.name] = set(re.findall(r'\bid="([^"]+)"', p.read_text(encoding='utf8')))
badanch = []
for p in root.glob('*.html'):
    t = p.read_text(encoding='utf8')
    for m in re.finditer(r'href="([a-z0-9\-]+\.html)(?:\?[^"#]*)?#([^"]+)"', t):
        pg, an = m.group(1), m.group(2)
        if pg in ids and an not in ids[pg]: badanch.append((p.name, pg, an))
res = dict(files_scanned=len(files), local_refs_checked=len(checked),
           missing={k: sorted(v) for k, v in missing.items()},
           anchors_not_in_static_html=sorted(set(badanch)),
           external_hosts={h: sorted(u)[:50] for h, u in sorted(ext.items())})
pathlib.Path('docs/link-asset-check-v29.json').write_text(json.dumps(res, indent=1, ensure_ascii=False))
print('scanned', len(files), 'refs', len(checked), 'missing', len(missing), 'anchor-notes', len(set(badanch)), 'ext hosts', len(ext))
for k, v in list(missing.items())[:15]: print(' MISSING', k, sorted(v)[:3])
