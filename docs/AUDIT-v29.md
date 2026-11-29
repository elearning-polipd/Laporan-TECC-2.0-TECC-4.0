# TECC v29 – page-by-page audit (baseline = v28)

Scope and honesty note: v29 is a targeted verification and compliance release, not a redesign. v28 already follows the project palette (white/cream background, mint = TECC 2.0, lavender = TECC 4.0) and has strong photography, so the navy/indigo palette suggested in the master prompt was NOT adopted (project rule 14: no dark backgrounds). Audit depth is stated per page. IDs refer to `ISSUE-REGISTER-v29.csv`.

Inputs actually available: the v28 ZIP and the master prompt. The official SKT/KPI/Teras documents, TECC 2.0/4.0 guidelines and latest booking exports were NOT attached. The only official file in the package is the 1-page "Format Laporan Ruang Pembelajaran Termaju POLYCC".

## Report-format crosswalk (official 1-page format vs site)
| Section | Requirement | Where on the site | Status |
|---|---|---|---|
| 1 Basic information | Institution, space name/type, location, period, capacity (students), start year | tecc2/tecc4 Pengenalan + Maklumat asas | Check: confirm student capacity and start year are explicit for both rooms (TECC 4.0 profile data holds commissioning date and size only) |
| 2 Usage method + activity record | Method 1 timetable; Method 2 table with date, activity, **number of participants**, summary | Penggunaan + activity log | Gap D3: participant counts missing for 54 of 56 records |
| 3 Procedures / SOP / maintenance | Status and document reference for SOP, responsible officer, maintenance | Pentadbiran + SOP register | Check SOP version and officer names |
| 4 Dissemination platforms | Channels used to share activities | Sorotan dan penyebarluasan | Present; verify links after deployment |
| Format rule | "Reporting must use Google Sites" | This site is custom HTML | Decision needed: confirm coordinator/BIPD approval of this site (or provide a Google Sites mirror) |

## Page 1 – index.html (Laman Utama)
- Purpose: entry point, room choice, dashboard, comparison, journey, impact, evidence, platforms.
- Strengths: clear hero, sticky pill navigator, dashboard figures reconcile with data (824.5 h = 82.5 %; 641.82 h = 64.2 %; combined 73.4 %).
- Problems: nav text wrapping (U2, fixed); stray CTA (U3, fixed); homepage length 7,205 px desktop / 11,404 px mobile; Canva quick-guide embed untestable here (E1).
- Navigation: opens at top, no idle drift, language toggle keeps scroll (verified).
- Data: figures from `D`; no change.
- SKT/KPI: quick access pill added to the navigator and CTA pill kept.
- Mobile/tablet: no horizontal overflow at 390 and 820 px.
- Priority: Medium. Depth: browser run, axe, screenshot review.

## Page 2 – tecc2.html (TECC 2.0)
- Strengths: tabbed chapters (8), interactive zone plan, dashboards, activity timeline.
- Problems: 2 px mobile overflow (N1, fixed); contrast (A3, fixed at 390 px); 1-hour booking reconciliation (D2); module associations (CAMP21, SMART DT, Web Wizard, Canvas) correctly not assigned to TECC 2.0 in the KPI mapping (CAMP21/SMART DT = location pending).
- Priority: High for D2. Depth: browser run, tab test, axe; chapter content not re-read line by line.

## Page 3 – tecc4.html (TECC 4.0)
- Strengths: ARCHI-SPACE story, platform section, honest labels on AI illustrations, lavender identity.
- Problems: table keyboard access (A2, fixed); desktop contrast on sticky-story overlays (A3, pending); overlapping approved bookings (D1); mixed-language hero (S1). EV-XPLORE is kept separate from KK Bukit Beruang in the mapping (c7 vs c24); Powerful Video with Flow stays "outside TECC".
- Priority: High for D1. Depth: browser run, tab test, axe, screenshot review.

## Page 4 – lampiran.html (Bukti & Lampiran)
- Strengths: searchable, filterable cards by room and report component; documents as icons, no unrelated photo previews.
- Problems: only 38 of 77 register rows (L1); no SKT/KPI/Teras/date/verification filters; contrast and scroll-region fixes applied (A2, A3).
- Priority: Medium. Depth: browser run, axe, screenshot.

## Page 5 – skt-kpi.html (SKT, KPI & Teras)
- v28 problems: U1 (no chrome, dark hero, 4 criteria, no Teras/evidence/status filters, BM only).
- v29: rebuilt (see UPDATE-v29.md). All official fields pending. 20 programmes, 9 contribution types, 12-field mapping, outstanding requirements generated per programme, CSV register.
- Priority: Critical (K1) until official documents are supplied. Depth: full interaction tests.

## Page 6 – panduan.html (Panduan Pelaporan)
- Strengths: rubric cards, star table, four report components, org chart.
- Problems: maturity ladder looked like an awarded level (K2, fixed); star-table ARIA (A1, fixed).
- Not done: embedded official PDFs and accordions beyond what exists; guideline PDFs were not supplied.
- Priority: Critical (K2, fixed). Depth: browser run, axe, targeted visual check.

## Page 7 – arkib2025.html (Arkib Laporan)
- Strengths: click-to-load embed cards for historical Google Sites/Canva, 2024/2025 kept apart from 2026 totals.
- Problems: embeds untestable here (E1); contrast fixed at 390 px.
- Not done: no new timeline/storytelling layout. Priority: Low. Depth: browser run, axe, screenshot.

## Items from the master prompt NOT implemented in v29 (be aware before submission)
1. Official Teras / SKT / KPI wording, targets and counting methods (documents missing).
2. New motion typography, bento redesign and navy palette (conflicts with project rules; existing motion kept).
3. Evidence library filters by SKT/KPI/Teras/date/verification (planned after K1).
4. Embedded PDF viewers on Panduan/Lampiran beyond the existing modal viewer.
5. Image format conversion (already WebP) and heavier performance work (page weight not profiled).
