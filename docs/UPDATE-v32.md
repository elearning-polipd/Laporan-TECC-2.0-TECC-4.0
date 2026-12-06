# UPDATE v32 · SKT & KPI rasmi 2026

Sumber rasmi: `SKT_E-LEARNING_2026.pdf` (surat BIPD 28 Nov 2025) dan `Kamus_KPI_2026.pdf` (JPPKK, disahkan 8 Dis 2025).

## Fail berubah
| Fail | Lokasi |
|---|---|
| data/kpi-data.js | dijana semula (v32) oleh docs/tolls/migrate_kpi_v32.py |
| js/skt-kpi-v29.js | paparan item, sasaran, garis masa, dokumen diterima |
| css/skt-kpi-v29.css | gaya item/garis masa |
| skt-kpi.html | teks pengenalan, `#k-timeline`, `?v=32` |
| js/lampiran-v31.js | label BLX → "SKT 5 · BLX" |
| docs/tolls/migrate_kpi_v32.py, kpi-data-v29-source.js | skrip dan sumber v29 (rollback) |

## Keputusan
- Politeknik Port Dickson = **Kategori 2** → sasaran **12 bahan** (Item 1+2+3+4, minimum 1 setiap item). Kat 1/2/3/4 = 14/12/9/8.
- KPI 14 (Teras 4, OS 4.1) = SKT item 1–4, KPI PERSYST. SKT item 5 BLX = 60% setiap semester; item 6 = 1 laporan semua ruang (SKT BIPD).
- **KPI 19 dibuang** (milik BKIK, bukan unit e-Pembelajaran). Micro-credential → KPI 14 Item 3.
- "JPA 100%" BLX dibuang (tiada dalam dokumen rasmi). Sasaran JPA kekal menunggu dokumen.
- Calon: ARCHI-SPACE (Item 1, 2), Micro-credential (Item 3), Video AI (Item 4). Enquiry/Safety Talk: tiada padanan jelas Item 1–4.
- Tiada pencapaian, peratusan atau bintang dikira.

## Perlu tindakan
- SKT mengira bahan sehingga **1 Dis 2026** (sudah lepas); pengisian PERSYST suku 4 tutup **14 Dis 2026**.
- Item 1, 2, 4 dikira hanya selepas didaftar di OER SHOUT!STORE.
- Surat SKT menulis MC "Mandiri 2026" dan "2025" tidak konsisten; sahkan dengan BIPD.
- Sahkan elemen AR ARCHI-SPACE (laman GitHub tidak dapat dibaca penuh, JavaScript).

## Rollback
Salin `docs/tolls/kpi-data-v29-source.js` ke `data/kpi-data.js` dan pulihkan fail JS/CSS/HTML v29.

## Tambahan: video pembangun 2026
- 7 baris video (vid1–vid7) daripada Sheet "NAMA PEMBANGUN VIDEO 2026" dimasukkan sebagai calon KPI 14: Item 2 (JKM, JMSK, JPA) dan Item 4 (JKE, JP, JPA, JKA). Nama pembangun, no. IC dan telefon tidak dimasukkan.
- Enam video berpautan ditanda DISAHKAN atas keputusan penyelaras unit (penyertaan eDOLA 2026). JKA belum ada pautan, kekal belum disahkan. Pengesahan bukan kiraan pencapaian KPI.
- Galeri video di halaman SKT & KPI (thumbnail dan pemain youtube-nocookie dimuat bila diklik). Thumbnail memerlukan akses internet pengguna.

## Tambahan: keputusan penyelaras (6 Dis 2026)
- Eviden yang dikemukakan penyelaras diterima sebagai disahkan. 6 video berpautan = Item 2 (3) dan Item 4 (3); JKA (Item 4) tiada pautan, kekal belum disahkan.
- 5 Micro-credential (JKA, JKE, JKM, JP, JPA) daripada daftar MC 2026 = Item 3, disahkan. Tajuk rasmi JKA dan JKM belum diisi dalam daftar. Tiada no. telefon atau nama pembangun dipaparkan.
- Panel "Rekod pembangunan": **11 / 12** (Item 1 menunggu data; Item 5 BLX menunggu data; Item 6 laporan tersedia). Ia rekod pembangunan, bukan status penghantaran PERSYST/SHOUT!STORE. Tiada peratusan dipaparkan.
- Kamus KPI 14 memerlukan minimum 1 bahan setiap item; Item 1 belum ada, jadi syarat kepelbagaian belum lengkap.

## Tambahan: e-Book (Item 1) dan jumlah akhir
- 6 e-Book daripada daftar eBOOK 2026 (JKA, JKE, JKM x2, JP, JMSK). Sheet itu tidak dapat dicari melalui penyambung Drive; data diambil daripada ringkasan yang dikemukakan penyelaras, bukan dibaca terus. Tiada pautan flipbook/SHOUT!STORE dimasukkan (tidak dibekalkan).
- 5 e-Book disahkan; JKA (Retreat House AR) masih dalam proses, kekal calon. JP belum ada SHOUT!STORE. JKM Automotive dan JMSK FORCE berkongsi ID SHOUT!STORE 5596 (perlu dibetulkan dalam daftar asal).
- **Jumlah rekod pembangunan: 18 / 12** = Item 1 (6) + Item 2 (3) + Item 3 (5) + Item 4 (4). JKA e-Book dan JKA video disahkan oleh penyelaras (6 Dis 2026); pautan JKA masih belum ada. Tiada peratusan dipaparkan. Syarat minimum 1 bahan setiap item dipenuhi dalam rekod; status penghantaran rasmi PERSYST/SHOUT!STORE belum disahkan.
