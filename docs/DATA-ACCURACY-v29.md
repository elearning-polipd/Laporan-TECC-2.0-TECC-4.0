# Data accuracy and dashboard verification (v29)

Method: `node docs/tools/verify_data_v29.js` recomputes totals from `data/site-data.js` and `data/kpi-data.js`. Nothing was changed in the figures.

## Reconciled (matches)
| Check | Result |
|---|---|
| TECC 2.0 dashboard rows 633 + 42 + 50.25 + 48 + 6.25 + 45 | 824.5 h = 82.5 % of 999 h |
| TECC 4.0 = 80 (2025 base) + 425.5 (2026 activities) + 136.32 (approved bookings) | 659.32 h = 64.2 % |
| Activity rows tecc4 507.5 h minus 2 h overlap with Raya JPA booking | 523 h (matches `activityHours`) |
| TECC 4.0 approved bookings | 57 rows (56 booked + 1 done) = 136 h 19 m (matches) |
| Combined factor | (824.5 + 659.32) / 1,998 = 73.4 % |
| Duplicate activity IDs / duplicate title+date | none |
| KPI rows pointing to missing activities | none |

## Reporting decisions confirmed in data
Raya JPA (c12) 1 h; Web Wizard (c10) 3.83 h and Canvas (p0) 4 h recorded under TECC 4.0 (user-confirmed per handoff); Video AI phase 2 (p2) 3.75 h after 4.25 h overlap deduction; AKRI preparation (c6) 10.75 h; SOLS AI briefing (c14) 2 h; Powerful Video with Flow mapped as outside TECC (no room hours). No KPI row carries an achievement or counted flag (0 of 20).

## Open discrepancies (not changed)
| ID | Finding | Effect | Needed |
|---|---|---|---|
| D1 | Approved TECC 4.0 booking overlaps: 16 Apr (1.00 h), 29 Jul (2.25 h) | If double-counted, 136.32 h should be 133.07 h and TECC 4.0 638.57 h (63.9 %) | Coordinator confirms zone split or removes overlap |
| D2 | TECC 2.0 booking table 47 h vs 48 h declared | 1 h gap | Reconcile with key log |
| D3 | Participant counts present for 2 of 56 activities | Official format requires them | Supply counts from attendance lists |
| D5 | 16 activities carry 0 h by design (for example takwim items, coaching, visits, phase-1 video and records whose hours sit in booking rows) | None, but each needs a one-line reason in the report | Confirm |

## Not verifiable here
Booking exports were not supplied, so booking rows were checked for internal consistency only, not against the e-Booking system or key log.
