# UPDATE v33 · Page 5 Digital Learning Innovation Showcase (6 Dis 2026)

## What changed
- `skt-kpi.html` rebuilt as a showcase: cinematic hero, animated KPI ring and bars, six-item SKT bento explorer, Digital Bookshelf (6), Digital Learning Cinema (7 videos, click-to-play), Micro-credential Campus (5), Padlet boards (click-to-load), Behind the Innovation (3 photos), BLX and Space Report, animated Teras 4 → OS 4.1 → KPI 14 → SKT 1–4 map.
- The formal register (criteria, PERSYST timeline, programme matrix, documents) is kept in an expandable section at the bottom.
- New: `js/skt-showcase-v33.js`, `css/skt-showcase-v33.css`. Every figure is computed from `data/kpi-data.js` (v33).
- Reduced motion: animations, counters and reveals switch off. Mobile: video and MC rails scroll sideways.
- Media loads only on click (YouTube nocookie, Padlet). No autoplay.

## Data clean-up
- KPI 19 and all JPA target fields removed from: data/skt-kpi.json (regenerated), data/module-mapping.json, data/kpi-data.js, panduan.html, docs CSVs and checklist, `jpaTarget` removed from js.
- "JPA" in e-Booking text and in product rows means Jabatan Pengajian Am (department), not a target. Kept.
- Rollback copies still contain the old data and were left alone on purpose: docs/tolls/kpi-data-v28-source.js, kpi-data-v29-source.js, build_kpi_v29.py, docs/UPDATE-v29.md, docs/UPDATE-v32.md (history).

## Decisions for the coordinator
1. **150%.** Shown as "Nisbah rekod pembangunan kepada sasaran", with a line saying it is not the official PERSYST/SHOUT!STORE status. To hide it, delete the `stat(T.ratio ...)` line in `hero()`.
2. **Photo reuse.** Hero uses website screenshots; Behind the Innovation reuses 3 workshop photos that also sit in the TECC 4.0 activity records. Remove them from `showcase.behind` if one-photo-one-place must be strict.
3. **Covers and banners** are generated placeholders until real files are added (see ASSET-MANIFEST-v33.md).

## Not tested here
Sandbox has no internet: YouTube thumbnails, YouTube/Padlet embeds and live links were not loaded. Checked: no page errors at 390/820/1280, no horizontal overflow, all interactions, EN toggle, reduced motion, other pages. Safari/Firefox/real devices untested.

## Rollback
Copy back skt-kpi.html from the v32 package and delete the two v33 files.

## v34 (same day): restyled to match pages 1–3
Ivory hero card with tight bold headline and coral/violet accent word, four tall photo panels (e-Book, Video, MC, Workshop) that expand on hover and link to their gallery, pastel stat cards (lime, mint, lavender, peach), pastel bento, kicker numbering "02 — ...". Same files as v33: css/skt-showcase-v33.css (appended block) and js/skt-showcase-v33.js (hero, head).
Note: the live site at the time of review was an older/other version ("Enam komponen, satu ekosistem", old JPA text). Replace all files in the package, including data/kpi-data.js, so the old JPA/KPI 19 text disappears.
