# UPDATE v37 · SKT & KPI merged with v36 shell (6 Dis 2026)

- Base: v36 tab shell (hero, 3 stat cards, tabs 01–07) for both skt-kpi.html and lampiran.html.
- SKT tab content now uses the showcase from v33/v34: bento (tab 01), KPI ring and bars (02), Digital Bookshelf, Learning Cinema, Micro-credential Campus with Padlet (03), Behind the Innovation (04), Teras 4 → OS 4.1 → KPI 14 → SKT map (06). Old product galleries (k-videos/k-ebooks/k-mcs) and k-progress removed.
- Menu order changed on all pages: ... TECC 4.0 → **SKT & KPI → Bukti & Lampiran** → Panduan → Arkib (also the Next/Previous buttons in js/unified-v24.js).
- Cross-links: SKT item detail → lampiran.html#register; Lampiran hero → SKT & KPI.
- css/tecc-v37.css: hero card, palette and note box matched to pages 1–3 (ivory #f5f3ea, ink #12302a, mint, lime, lavender, coral, peach).
- Correction to my v36 review: the "broken images" on the v36 SKT bento were YouTube thumbnails blocked in my sandbox, not a bug.
- Files kept from v36 unchanged: css/tecc-v34/35/36.css, js/tecc-v34/35/36.js.
- Data: data/kpi-data.js v33 (no KPI 19, no JPA target). Version strings bumped to ?v=34/37 to bust cache.
- Untested: live YouTube thumbnails and Padlet embeds, Safari/Firefox, real devices.
- v37b: hero photos replaced with curated real TECC photos via js/tecc-v37.js (edit SETS to change).
