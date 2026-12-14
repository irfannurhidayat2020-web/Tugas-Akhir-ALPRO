SIM-SERVIS — Sistem Manajemen Servis Kendaraan Berbasis Web
===========================================================

Isi folder:
- index.html : struktur halaman website
- style.css  : tampilan website
- app.js     : navigasi, pengelolaan data demo, dan perhitungan transaksi
- servis.c   : sumber kode C asli sebagai referensi logika perhitungan

CARA MENJALANKAN:
1. Buka folder di VS Code.
2. Pastikan Python sudah terpasang.
3. Buka terminal pada folder tersebut.
4. Jalankan:
      py -m http.server 8000
5.  Buka browser:
      http://localhost:8000

CATATAN:
- Perhitungan transaksi pada versi ini menggunakan JavaScript, bukan mengeksekusi fungsi C. File servis.c tetap disertakan sebagai referensi kode C.
- Data pelanggan, kendaraan, dan transaksi masih tersimpan sementara di memori browser. Data akan hilang ketika halaman dimuat ulang.
- Versi ini merupakan prototipe/demo dan belum menggunakan database atau login.
