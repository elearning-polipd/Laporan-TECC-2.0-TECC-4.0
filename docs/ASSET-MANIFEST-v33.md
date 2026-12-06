# Asset manifest v33 · Page 5 (skt-kpi.html)

## Used now (all already in the repo, no new images added)
| Where | File | What it is |
|---|---|---|
| Hero collage | assets/images/platform/archi-ebook.webp | ARCHI-SPACE e-book preview (screenshot) |
| Hero collage | assets/images/platform/archi-youtube.webp | ARCHI-SPACE video on website (screenshot) |
| Hero collage | assets/images/platform/archi-web-hero.webp | ARCHI-SPACE website (screenshot) |
| Hero collage | assets/images/gallery/micro-credential-polycc.webp | POLYCC MC platform (screenshot) |
| Hero collage | assets/images/gallery/cidos-polycc.webp | CIDOS POLYCC (screenshot) |
| Behind the Innovation | assets/images/platform/webwizard-sesi-1.webp | Digital Discovery · Web Wizard, 11 Nov 2026 |
| Behind the Innovation | assets/images/platform/canvas-magic-sesi.webp | Digital Discovery · Canvas, 12 Nov 2026 |
| Behind the Innovation | assets/images/gallery/tecc4-bengkel-green-screen-rakaman.webp | RMI Future workshop · Green Screen & VR, 2 Jul 2026 |
| Video thumbnails | https://i.ytimg.com/vi/<id>/hqdefault.jpg | Real YouTube thumbnails, loaded live in the browser |

Edit the lists in `docs/tolls/migrate_kpi_v32.py` (`showcase.hero`, `showcase.behind`) and re-run it to swap images.

## Still needed (placeholders are shown until these exist)
| Slot | Filename | Size |
|---|---|---|
| e-Book cover, Retreat House (JKA) | assets/images/skt/ebook-dca30364.webp | 600x840 |
| e-Book cover, Introduction to Lighting (JKE) | assets/images/skt/ebook-deq50093.webp | 600x840 |
| e-Book cover, Electrical and Electronics Technology Vol. 2 (JKM) | assets/images/skt/ebook-djj20262.webp | 600x840 |
| e-Book cover, Automotive Electrical and Electronic (JKM) | assets/images/skt/ebook-dja20103.webp | 600x840 |
| e-Book cover, Product and Service Marketing Vol. 1 (JP) | assets/images/skt/ebook-dpm30063.webp | 600x840 |
| e-Book cover, FORCE – Engineering Science (JMSK) | assets/images/skt/ebook-dbs10042.webp | 600x840 |
| MC banners (course ids 1579, 1580, 1581, 1582, 1451) | assets/images/skt/mc-<id>.webp | 960x540 |

Then run `python3 docs/tolls/migrate_kpi_v32.py`. Existing files are picked up automatically.

## Not used on purpose
No external institutional photos, no AI-generated images (the unused `platform/te-stimulus-*.webp` are AI illustrations and stay out).
No phone numbers, IC numbers or developer names exist in the data.
