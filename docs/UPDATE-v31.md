# UPDATE v31: Digital Evidence Explorer (Page 4, Bukti & Lampiran)

Tarikh: 6 Dis 2026. Asas: repo rasmi `elearning-polipd/Laporan-TECC-2.0-TECC-4.0`, commit `035300c` (1 Dis 2026). Hanya Page 4 diubah. Tiada halaman lain, tiada angka, tiada pemetaan SKT/KPI/Teras diubah.

## Fail (untuk push)
| Fail | Tindakan | Lokasi |
|---|---|---|
| `lampiran.html` | DIUBAH (susunan baharu; jadual asal dikekalkan dalam bahagian "Daftar penuh") | akar |
| `css/lampiran-v31.css` | BARU | `css/` |
| `js/lampiran-v31.js` | BARU | `js/` |
| `docs/UPDATE-v31.md` | BARU (fail ini) | `docs/` |

Tiada gambar baharu. Semua foto diambil daripada fail sedia ada (`assets/images/...`), jadi tiada laluan gambar baharu yang boleh rosak.

Fail ini tidak lagi dirujuk oleh `lampiran.html` tetapi DIKEKALKAN untuk rollback: `css/lampiran-v14.css`, `js/lampiran-v14.js`. `css/collage-v11.css` dan `js/collage-v11.js` masih digunakan halaman lain; hanya dibuang daripada `lampiran.html`.

## Struktur halaman (7 bahagian)
1. **Hero:** tipografi bergerak, foto bertukar perlahan (3 foto bilik sebenar), kaunter beranimasi.
2. **Empat koleksi (bento):** Maklumat Asas 3, Penggunaan & Aktiviti 35 (+57 rekod aktiviti), SOP & Penyelenggaraan 6, Penyebarluasan 5. Saiz dan komposisi berbeza. Jumlah dikira daripada `D.register` (jumlah 49).
3. **Pemapar eviden:** dikemas kini terus apabila koleksi dipilih (tiada lompatan halaman). Koleksi 02 ada togol Dokumen (35) / Aktiviti (57). Panel: foto, tajuk, tarikh, ruang, penerangan, dokumen dan pautan, aktiviti berkaitan, pemetaan SKT/KPI. Senarai dimuat 6 item dahulu, "Muat lagi".
4. **Program utama:** 5 panel foto (ARCHI-SPACE & AKRI 2026, Digital Discovery Series, Lawatan BIPD, Bukit Beruang, Membina TECC 4.0). Klik membuka panel butiran.
5. **Garis masa:** 2025 (Permulaan), Jan-Dis 2026, dan "Tanpa tarikh" (1 rekod). Bar kecil = bilangan rekod. Bulan tanpa rekod dipaparkan "Tiada aktiviti direkodkan"; tiada aktiviti direka.
6. **Perpustakaan eviden:** carian + penapis (ruang, jenis, ada foto) bagi 106 entri (49 dokumen + 57 aktiviti). 10 paparan pertama, "Muat lagi".
7. **Daftar penuh:** dua bahagian boleh dikembangkan (Daftar bukti, surat dan lampiran; Matriks bulan x bukti). Jadual asal, `#fRoom`, `#fComp`, `#registerRows`, `#evidenceRows` kekal, jadi `render.js` masih mengisinya. Pautan lama `lampiran.html#register` dan `#evidenceRows` membuka bahagian berkaitan.

Pil navigator melekat: Koleksi, Pemapar, Program utama, Garis masa, Perpustakaan, Daftar penuh + pautan TECC 2.0, TECC 4.0, SKT & KPI.

## Peraturan integriti yang diikuti
- Semua teks, tarikh, jam, status dan peserta dibaca daripada `data/site-data.js` dan `js/activity-v24.js`. Tiada angka diubah atau dicipta. Jam dipaparkan seperti direkod; tiada jumlah baharu dikira.
- Pemetaan SKT/KPI dibaca daripada `data/kpi-data.js` dan ditanda "Pemetaan cadangan; belum disemak dengan dokumen rasmi", dengan pautan ke `skt-kpi.html?id=...`.
- Foto dipadankan dengan aktiviti melalui nama fail dan rekod (audit v29: "penyelaras perlu mengesahkan"). Nota ini dipaparkan di bawah setiap foto.
- **Pratonton imej hanya untuk dokumen jenis foto/video.** Jadual bilik, pelan dan dokumen rasmi TIDAK dipratonton (jadual ada tandatangan). Hanya butang Buka. Pratonton PDF (atas klik) hanya untuk panduan rasmi tempatan.
- Dokumen tanpa foto dalam daftar menunjukkan panel tipografi "Tiada foto dalam daftar", bukan gambar stok.
- `new_c9` (tajuk Dis 2026 vs rekod Simlab Ogos 2025) tidak dipautkan automatik ke aktiviti c9 kerana ketidakpadanan yang sedia ada.
- Aktiviti p5 (tarikh 2026-99-99, pendua c22) dipaparkan di "Tanpa tarikh", tidak dikira dua kali.
- Latar putih, palet Ciri Pintar (neon, lavender, coral, mint, soft mint, hijau gelap). Imej WebP sahaja.

## Gerakan dan akses
Taip bergerak pada hero, kaunter, kemunculan berperingkat, zum foto perlahan, peralihan tab. Tiada scroll hijacking. `prefers-reduced-motion` mematikan semua animasi. Halaman bermula dari atas (tanpa hash). Tab, togol dan penapis tidak menggerakkan skrol. Dialog guna `<dialog>` (Esc menutup, fokus dipulangkan). Tab koleksi: anak panah kiri/kanan.

## Ujian (Chromium, Playwright)
- 1280, 1440, 1100, 1001, 900, 768, 414, 360 px: tiada limpahan mendatar, tiada teks terpotong dalam jubin.
- Semua 106 item dibuka dalam pemapar; semua bulan dan 5 program dibuka: 0 ralat konsol, 0 respons 404.
- Kaunter 49 / 57 / 2 / 4; jubin 3 + 35 + 6 + 5 = 49.
- BM dan EN; reduced-motion; hash `#register`.
- Jadual asal masih diisi (49 baris dokumen).
- Tidak diuji: Safari, Firefox, peranti sebenar, fon Google (tiada rangkaian dalam persekitaran ujian), pautan luaran.

## Perlu keputusan / semakan Jules
1. **Foto berulang antara tempat.** Peraturan lama "satu foto satu tempat". Pemapar eviden menunjukkan foto aktiviti yang sama dengan halaman TECC 2.0/4.0 kerana itulah eviden aktiviti tersebut. Hero guna 3 foto yang sebelum ini tidak digunakan (`idx-studio-lebar`, `hero/tecc2`, `hero/tecc4`). Beritahu jika mahu pemapar tanpa foto ulang.
2. Kad program (ARCHI-SPACE & AKRI = c11 + c8 + c6; Membina TECC 4.0 = c21 + c22 + p1 + c23) ialah pengumpulan saya berdasarkan tajuk aktiviti. Sahkan.
3. Foto Lawatan BIPD tiada lencana bilik (kekal seperti keputusan v21).
4. Selepas push: semak 3 URL gambar hero (`assets/images/gallery/idx-studio-lebar.webp`, `assets/images/hero/tecc2.webp`, `assets/images/hero/tecc4.webp`), Ctrl+F5 selepas Actions hijau.

## Rollback
Pulihkan `lampiran.html` v30.5 (commit `035300c`) dan padam `css/lampiran-v31.css` serta `js/lampiran-v31.js`.
