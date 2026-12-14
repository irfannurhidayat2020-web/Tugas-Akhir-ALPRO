SIM-SERVIS — Sistem Manajemen Servis Kendaraan Berbasis Web
===========================================================

VERSI TANPA EMSCRIPTEN

Pada versi ini, website tidak lagi membutuhkan Emscripten, WebAssembly,
atau proses compile servis.c untuk menjalankan fitur transaksi.
Perhitungan tarif servis dilakukan langsung oleh JavaScript di app.js.

Isi folder:
- index.html : struktur halaman website
- style.css  : tampilan website
- app.js     : navigasi, pengelolaan data demo, dan perhitungan transaksi
- servis.c   : sumber kode C asli sebagai referensi logika perhitungan

CARA MENJALANKAN:
1. Ekstrak ZIP.
2. Buka folder SIM_SERVIS_Web di VS Code.
3. Pastikan Python sudah terpasang.
4. Buka terminal pada folder tersebut.
5. Jalankan:
      python -m http.server 8000
6. Buka browser:
      http://localhost:8000

CATATAN:
- Tidak perlu menginstal Emscripten.
- Tidak perlu menjalankan emcc.
- Tidak perlu Flask atau pip.
- Perhitungan transaksi pada versi ini menggunakan JavaScript, bukan mengeksekusi
  fungsi C. File servis.c tetap disertakan sebagai referensi kode C.
- Data pelanggan, kendaraan, dan transaksi masih tersimpan sementara di memori
  browser. Data akan hilang ketika halaman dimuat ulang.
- Versi ini merupakan prototipe/demo dan belum menggunakan database atau login.
