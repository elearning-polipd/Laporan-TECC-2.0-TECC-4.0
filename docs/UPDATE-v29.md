# TECC v29 – change log (from v28)

v29 = UX, compliance and evidence verification release. Original v28 is kept unchanged as `TECC-v28-SKT-KPI.zip` (your upload). No reported hours, KPI achievements, star ratings or maturity levels were changed or created.

## Added
- **skt-kpi.html rebuilt** as "Pemetaan SKT, KPI & Teras e-Pembelajaran 2026" (BM/EN): overview tiles, criterion x contribution heat grid, official-field panels, 20-programme explorer with cards and matrix, 12-field mapping per programme, outstanding-requirement lists, documents checklist, crosswalk to the official 1-page report format. Filters: Teras, SKT/KPI, room, contribution type, evidence type, status, search. Deep links `?id=`, `?room=`, `?criterion=` still work.
- Contribution taxonomy (direct, supporting, capacity-building, candidate product, verified product, actual teaching implementation, supporting evidence, pending, not applicable). Assignments are an **internal proposal** per programme and are labelled as such.
- `data/kpi-data.js` regenerated from `docs/tools/build_kpi_v29.py` (single source). `data/skt-kpi.json` and `docs/skt-kpi-teras-mapping-register.csv` are generated from it. Official fields (`teras`, `objective`, `wording`, `target`, `unit`, `method`, `jpaTarget`) are null; fill them in the build script or data file once documents are available and the Teras filter activates automatically.
- `participants` field on activities (c7 = 15, c9 = 5, taken from existing notes; others not recorded).
- Removed unused `js/skt-kpi.js` (v28 page script; recoverable from the v28 ZIP).
- `css/v29.css`, `js/v29.js` (shared accessibility and layout refinements, safe to delete), `css/skt-kpi-v29.css`, `js/skt-kpi-v29.js`.
- Verification tools in `docs/tools/`: data, links, photos, photo register, KPI build.

## Changed
- Panduan: maturity ladder no longer highlights AMBER as a current level (now "Jangkaan umur / Age window", dashed outline, explicit "not a rating" text).
- Navigation: no wrapping of main menu labels at laptop widths; stray SKT/KPI CTA turned into a pill; "SKT & KPI" pill in the homepage navigator.
- Accessibility: ARIA roles (compare pills, star table), keyboard-reachable scrollable tables, focus ring, muted-text contrast, 2 px mobile overflow.
- Photos: removed in-event duplicates (a1 tecc2-sesi-1, c8 e73 led-2, collage k6). Files remain in `assets/`.
- Meta: duplicate og:title / og:description / theme-color removed on all pages.

## Not changed (needs you)
See `ISSUE-REGISTER-v29.csv`: K1 (official documents), D1/D2 (booking reconciliation), D3 (participants), P1 (remaining duplicate photos), A3 (desktop contrast on TECC 4.0 overlays), E1 (external embeds), L1 (evidence library filters).

## Deploy
Upload the ZIP contents to the repository root (keep folders). The ZIP has no `.git` folder.

## v29.1 (30 Nov 2026) — TECC 4.0 jam mengikut Register
- Jumlah TECC 4.0 = **659.32 j (66.0% / 999 j)** = aktiviti 523 j + tempahan 136.32 j. Pilihan pengguna, selaras dengan Register.
- 17.5 j daripada angka ini belum diperincikan: dipaparkan sebagai baris "Jam log belum diperincikan" (c25, status separa). Mesti dipadankan dengan log sebelum penghantaran.
- Web Wizard dibundarkan kepada 4 j (asal 3.83 j). Persediaan AKRI (c8) menjadi 31 j supaya jumlah tidak berganda.
- Sasaran TECC 2.0 75–80% setiap semester disahkan daripada Garis Panduan TECC 2.0 (Dasar Pusat 2023–2027, Elemen 2 item 11).
- Dokumen rasmi SKT/KPI sebenarnya ada dalam Drive pengguna; kenyataan lama "tidak dibekalkan" dalam dokumen v29 adalah salah. Lihat Google Sheet "TECC 2026 | SKT-KPI-Teras Register".
- Nota: docs/AUDIT-v29.md masih memaparkan angka lama 641.82 j sebagai keadaan audit asal.
- Laman utama, bahagian Platform digital: (1) bahagian kini sejajar dengan lebar halaman, sebelum ini melekat pada tepi skrin kerana `.v23 #pf22 .pf` membuang jidar; (2) butang "Lihat di sini" tidak lagi ditambah pada pautan dalaman; (3) pautan "Lihat foto" yang lapuk pada kad Web Wizard dan Canvas Magic dibuang.
