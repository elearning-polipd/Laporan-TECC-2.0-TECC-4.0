# Push v30.2 (cara betul supaya gambar tak hilang)
Folder baharu: assets/images/tecc2-explorer/ (5 fail .webp) MESTI ada dalam commit.
Cara disyorkan (bukan "Upload files" di web GitHub, had ~100 fail dan folder baharu kerap tertinggal):
  GitHub Desktop atau git:  git add -A && git commit -m "v30.2" && git push
Selepas push, semak 2 URL ini dalam browser (mesti keluar gambar, bukan 404):
  .../assets/images/tecc2-explorer/room-tables.webp
  .../assets/images/tecc2-explorer/laptop-learning.webp
Tekan Ctrl+F5 selepas deploy siap (tab Actions hijau).
Perubahan v30.2: palet Ciri Pintar (neon/mint/lavender/coral) pada bahagian Maklumat asas ruang; betulkan laluan gambar Pembentangan; buang fail css/1.
