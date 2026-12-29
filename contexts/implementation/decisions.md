# Decision Register — Daily

Repository kode: `https://github.com/mission-fsd-22/to-do-list`; commit sumber refresh: `3808dcbed881e5029e764fca60479b4723c9b9dd`.

Keputusan berikut membatasi bentuk implementasi, bukan menentukan endpoint, tabel, algoritma, atau nama file. Klaim `confirmed` bersumber dari Project/Stack Context; inferensi implementasi ditandai eksplisit.

## D-01

- Pertanyaan: Siapa pemilik identitas, sesi, dan data akun?
- Status: `confirmed`; klaim: `documented` untuk backend/MySQL dan isolasi akun, `inferred` untuk rincian pemisahan modul.
- Bukti: [Project v4](../project/project-v4.md#stakeholders-and-governance), [Stack v3](../stack/stack-v3.md#cross-stack-behavior-and-trade-offs).
- Keputusan: backend menetapkan sesi dan melakukan semua akses MySQL; browser tidak menjadi sumber identitas atau data otoritatif. Semua baca/ubah pengguna kelak memakai identitas sesi, termasuk Delete All.
- Dampak: M1-P01/P03/P04, kontrak akses paket tugas berikutnya. Gate: uji dua akun dan permintaan lintas akun. Kunjungi lagi bila Stack Context mengubah auth atau storage.

## D-02

- Pertanyaan: Bagaimana prototipe memandu UI tanpa memperluas M1?
- Status: `confirmed`; klaim: `user-intent` dari `C:/Workspace/to-do-list/AGENTS.md` dan `observed` dari `C:/Workspace/to-do-list/requirements/UI/daily-workspace-quill-v12.html` (SHA-256 tercatat di indeks). Keduanya berada di repository kode, di luar artifact store.
- Keputusan: bagian sambutan, masuk, daftar, signed-in shell, navigasi dan tampilan My Tasks kosong menjadi baseline visual/perilaku M1. `localStorage`, akun demo, label “Prototype lokal”, dan kontrol export tidak dibawa sebagai data/fungsi produksi. Bagian daftar/filter/editor/Settings menunggu scope ticket berikutnya.
- Dampak: M1-P02/P04/P05, kontrak shell bersama untuk UI berikutnya. Gate: perbandingan Playwright desktop/mobile pada state sepadan; beda sengaja dicatat. Kunjungi lagi jika baseline UI atau Project Context berubah.

## D-03

- Pertanyaan: Apa pemeriksaan kode berulang untuk sumber M1?
- Status: `confirmed`; klaim: `documented` [Stack v3](../stack/stack-v3.md#stack-overview).
- Keputusan: ESLint 10 memeriksa JavaScript browser/server/test, Prettier 3 memeriksa HTML/CSS/JavaScript sumber proyek, Playwright 1.66.1 menjalankan Chromium yang cocok untuk alur UI. Pemilik konfigurasi adalah paket M1-P01; entrypoint lint/format/test dan aturan rinci ditetapkan ticket P01, lalu digunakan seluruh paket kode. Kode prototipe dan artefak Atlas berada di luar scope format/lint aplikasi. Baseline legacy: tidak ada kode aplikasi. Pengecualian: belum ada; setiap pengecualian harus dicatat pada ticket.
- Dampak: M1-P01–P05 dan [verifikasi](verification.md). Gate: perintah repeatable lulus; versi terpasang dan browser dicatat. Kunjungi lagi jika Stack Context mengubah versi atau alat.

## D-04

- Pertanyaan: Bagaimana HTTPS dan kepercayaan sertifikat disediakan bagi perangkat kedua?
- Status: `deferred`; klaim: `documented` bahwa HTTPS diperlukan, `unknown` untuk pengaturan LAN/sertifikat nyata.
- Bukti: [Stack v3](../stack/stack-v3.md#deferred-decisions-and-implementation-handoff).
- Batas sementara: M1 ditutup untuk scope localhost berdasarkan bukti DAILY-M1-05. Akses lintas perangkat tetap deferred dan tidak diklaim selesai. Sebelum membuka server ke perangkat lain atau menerima gate produk lintas perangkat, pekerjaan lanjutan menetapkan konfigurasi jaringan dan bukti koneksi HTTPS tepercaya, termasuk cookie aman. Checkpoint DAILY-M1-05 tetap mencatat RC-05 `BLOCKED` dan hasil gate pada saat checkpoint `needs-review`; keputusan penutupan milestone localhost tidak mengubah catatan tersebut.
- Dampak: M1-P01/P03/P05 dan delivery berikutnya. Pemicu: uji perangkat kedua atau operasi LAN.

## D-05

- Pertanyaan: Apakah data demo `localStorage` perlu migrasi?
- Status: `deferred`; klaim: `unknown` untuk data pengguna nyata, `observed` untuk data demo prototipe.
- Bukti: `C:/Workspace/to-do-list/requirements/UI/daily-workspace-quill-v12.html` dan [Stack v3](../stack/stack-v3.md#cross-stack-behavior-and-trade-offs).
- Batas: M1 membuat data produksi baru di MySQL. Bila ada data demo yang wajib dipertahankan, refresh konteks dan tambahkan kerja migrasi sebelum cutover; jangan diam-diam memindahkan akun contoh atau hash browser.
- Dampak: transisi data, bukan paket M1 saat ini.

## D-06

- Pertanyaan: Apa batas otoritas dan representasi tugas sesudah M1?
- Status: `confirmed` untuk otoritas backend/MySQL dan Quill Delta dari [Project v4](../project/project-v4.md#definisi-domain) dan [Stack v3](../stack/stack-v3.md#cross-stack-behavior-and-trade-offs); `proposed` untuk rincian validasi dan interface.
- Keputusan: tugas milik akun sesi, status To Do/Done dan waktu selesai konsisten, rincian disimpan sebagai Delta terstruktur. Server memvalidasi bidang tugas dan membatasi setiap operasi pada pemilik. Browser tidak mengirim identitas yang dipercaya. Pilihan skema, payload dan sanitasi yang tepat menjadi gate M2-P01, dengan uji round-trip Delta/checklist dan konten berbahaya.
- Dampak: M2-P01–P05, M3-P01/P02, M4-P01; revisit bila sumber tugas atau status berubah.

## D-07

- Pertanyaan: Apa arti hari kalender dan timestamp untuk tampilan waktu lintas perangkat?
- Status: `blocked` untuk ticket query M3; klaim `documented` untuk definisi Today/Upcoming/Overdue pada [Project v4](../project/project-v4.md#meninjau-pekerjaan), `observed` bahwa prototipe memakai tanggal lokal browser, `unknown` untuk zona acuan lintas perangkat.
- Batas: M2 dapat menyimpan tanggal kalender dan timestamp tanpa mengklaim hasil M3. Sebelum M3-P01 lulus, tetapkan tanggal acuan, zona untuk field timestamp, batas rentang inklusif dan semantik tanggal kosong; uji dua perangkat pada hari acuan sama. Ini mencegah perbedaan query backend/label browser.
- Dampak: M3-P01–P04 dan gate M5; revisit setelah keputusan kalender teruji.

## D-08

- Pertanyaan: Di mana pilihan tema tersimpan?
- Status: `proposed`; klaim `inferred` dari kebutuhan data akun lintas sesi/perangkat [Project v4](../project/project-v4.md#success-and-acceptance) dan pilihan MySQL [Stack v3](../stack/stack-v3.md#cross-stack-behavior-and-trade-offs). Sumber meminta tema terlihat tetapi tidak eksplisit menyatakan preferensinya harus tetap sama setelah masuk kembali.
- Usulan: preferensi tema akun disimpan di backend/MySQL; UI memakai token terang/gelap sumber. Data `localStorage` prototipe tidak dipakai sebagai otoritas. Konfirmasi persistensi preferensi sebelum M4-P01 dibekukan; detail skema dan respons API milik ticket itu.
- Dampak: M4-P01/P02/P03, pembuktian M5; revisit jika Project Context mengubah persistensi preferensi.

## D-09

- Pertanyaan: Bagaimana Quill dan rincian tidak tepercaya dibawa ke produksi?
- Status: `proposed` untuk jalur distribusi/validasi tepat; klaim `documented` untuk Quill 2.0.3 dan advisory ekspor HTML di [Stack v3](../stack/stack-v3.md#cross-stack-behavior-and-trade-offs), `observed` untuk CDN pada prototipe.
- Batas: simpan Delta terstruktur, validasi input backend dan render tanpa mempercayai ekspor HTML. Sebelum M2-P03/P04 diaktifkan, periksa advisory versi terpasang, jalur pemuatan pada lingkungan lokal/LAN dan perilaku bila editor tak tersedia. Pemeriksaan dapat mengubah rincian ticket, bukan memilih stack baru diam-diam.
- Dampak: M2-P01/P03/P04/P05 dan gate keamanan M5.

## D-10

- Pertanyaan: Bagaimana code quality M1 diterapkan ke paket lanjutan?
- Status: `confirmed`; klaim `observed` dari `package.json`/`eslint.config.js` pada commit `3808dcbed881e5029e764fca60479b4723c9b9dd`, sejalan D-03 dan [Stack v3](../stack/stack-v3.md#stack-overview).
- Keputusan: entrypoint `npm run lint`, `npm run format:check`, `npm test` dan `npm run test:db` tetap dipakai untuk kode `src`, `tests` dan konfigurasi yang dicakup. Pemilik konfigurasi awal M1-P01; perluasan scope file pada ticket paket yang menambah sumber baru. Prototipe dan artefak Atlas tetap di luar lint/format aplikasi. Baseline legacy M1 lulus pada gate yang direkam; pengecualian baru harus dicatat dalam ticket.
- Dampak: semua paket kode M2–M5 dan [verifikasi](verification.md). Revisit jika Stack Context atau konfigurasi proyek berubah.
