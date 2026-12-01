# Push v30.2 (cara betul supaya gambar tak hilang)
Folder baharu: assets/images/tecc2-explorer/ (5 fail .webp) MESTI ada dalam commit.
Cara disyorkan (bukan "Upload files" di web GitHub, had ~100 fail dan folder baharu kerap tertinggal):
  GitHub Desktop atau git:  git add -A && git commit -m "v30.2" && git push
Selepas push, semak 2 URL ini dalam browser (mesti keluar gambar, bukan 404):
  .../assets/images/tecc2-explorer/room-tables.webp
  .../assets/images/tecc2-explorer/laptop-learning.webp
Tekan Ctrl+F5 selepas deploy siap (tab Actions hijau).
Perubahan v30.2: palet Ciri Pintar (neon/mint/lavender/coral) pada bahagian Maklumat asas ruang; betulkan laluan gambar Pembentangan; buang fail css/1.

## v30.3 (tambahan): TECC 4.0 Explorer
v30.4: tambah 9 gambar baharu dalam assets/images/tecc4-explorer/ (galeri kecil setiap zon).
v30.5: tambah 4 gambar latihan SimLab ke zon I2 (gambar skrin lesen dibuang/dipotong).
v30.6: bersihkan maklumat berulang pada TECC 4.0 (galeri lama, pelan atas statik, kad Jadual 2.2, nota berulang, status strip), betulkan teks sumber dan tajuk hero.
Fail baharu/ubah: tecc4.html, css/tecc4-explorer.css, js/tecc4-explorer.js. Tiada gambar baharu (semua guna gambar sedia ada).
Zon: I2, Kolaborasi, Arena Pembentangan (Garis Panduan Jadual 2.2) + Studio Kandungan Digital. Kedudukan zon pada pelan atas ialah bacaan daripada pelan cadangan; sahkan.
