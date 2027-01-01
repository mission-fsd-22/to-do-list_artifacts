# DAILY-M7 — percobaan pembaruan Node 24

- Kode Daily yang diuji: `https://github.com/mission-fsd-22/to-do-list` commit `a34e7e7a59df67e35455b68841aa63aeed050aba`.
- Lingkungan: Windows, 2027-01-01. Node sistem awal dan akhir: `v24.19.0` di `C:\Program Files\nodejs\node.exe`.
- Target: Node `v24.24.0` dalam lini `>=24 <25` yang ditetapkan `package.json`. [Rilis resmi](https://nodejs.org/en/blog/release/v24.24.0).
- Status: **kompatibilitas aplikasi terbukti pada 24.24.0; pemasangan Node sistem masih terbuka**.

## Percobaan dan hasil

Paket MSI resmi `node-v24.24.0-x64.msi` diunduh dari `nodejs.org` dan SHA-256-nya cocok dengan `SHASUMS256.txt`: `50f26ad6f4edf20c2e85800d344addc9c8173b174c2920cb926d4514282622c6`. `winget` lokal tidak menyediakan versi `24.24.0` pada ID `OpenJS.NodeJS.LTS`; versi LTS yang ditawarkan berada di lini 26, di luar batas proyek. Pemasangan MSI tanpa elevasi keluar dengan kode `1603`; log Windows Installer menunjukkan `Error 1730: You must be an Administrator to remove this application`. Pemeriksaan ulang `C:\Program Files\nodejs\node.exe --version` masih `v24.19.0`.

Arsip ZIP resmi `node-v24.24.0-win-x64.zip` memiliki SHA-256 yang cocok: `97cde0e6f2bfc44422cdb37ea507ca06f257b8bd70852ee532d44684e46561fc`. Arsip diekstrak ke `C:\Users\ASUS\AppData\Local\Programs\node-v24.24.0\node-v24.24.0-win-x64`. Dengan folder itu di awal `PATH` **hanya untuk proses pemeriksaan**, `node --version` = `v24.24.0` dan `npm --version` = `11.21.3`.

- `npm test`: exit 0, 38 passed, 5 skipped yang sudah ada sebelumnya (Chromium, 43 kasus).
- `npm run test:db`: exit 0; migrasi UUID, akun/sesi, task, discovery, Settings, fault path, dan teardown fixture disposable lulus.

Tidak ada kode aplikasi, skema, migrasi, query, lockfile, atau konfigurasi runtime yang diubah. Pemeriksaan memakai database uji disposable; database lokal `daily` tidak menjadi target. Folder Node portabel memungkinkan validasi kompatibilitas tetapi tidak mengganti runtime sistem yang ditemukan oleh `node` pada shell biasa.

## Tindak lanjut

Jalankan MSI resmi dengan hak Administrator, lalu periksa `node --version` dari shell baru. Bila menunjukkan `v24.24.0`, catat instalasi sistem sebagai selesai; hasil suite di atas telah membuktikan kompatibilitas kode yang sama pada versi tersebut. Sampai itu terjadi, gap patch Node pada [ledger M7-03](../../evidence/DAILY-M7-03-go-001/ledger.md) tetap terbuka.
