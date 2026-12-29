# Verifikasi dan readiness — Daily

Repository kode: `https://github.com/mission-fsd-22/to-do-list`; commit sumber refresh: `3808dcbed881e5029e764fca60479b4723c9b9dd`.

## Readiness board

| Area | Keadaan | Dasar / konsekuensi |
| --- | --- | --- |
| Target produk dan stack | complete | Project v4, Stack v3 selaras. |
| Keadaan repo | complete | Greenfield dari file sumber dan Git commit saat ini. |
| Batas arsitektur M1 | complete | Browser, server, MySQL, sesi dan scope UI tercatat. |
| Keputusan M1 | partial | HTTPS/sertifikat LAN dan data demo ditunda dengan pemicu jelas. |
| Paket dan dependensi M1 | complete | Lima paket, graf dan bukti di dokumen M1. |
| Bukti implementasi | complete untuk localhost | DAILY-M1-01–05 approved dan CK PASS; bukti gate localhost tercatat pada DAILY-M1-05. Akses lintas perangkat deferred berdasarkan keputusan penutupan M1 dan tidak diklaim selesai. |

Catatan historis M1 di atas tetap berlaku pada saat checkpoint M1. Refresh ini melengkapi M2–M5; status Implementation Context: `ready` untuk perencanaan milestone berikutnya. Kesiapan ticket M2-P01/P02 menunggu rincian kontrak Delta/tanggal pada ticket; M2-P03 menunggu pemeriksaan Quill D-09. M3-P01 dan paket bergantung `not-ready` sampai D-07 diputuskan. M5-P01 `not-ready` sampai D-04 diputuskan. Tidak ada klaim akses lintas perangkat sebelum bukti nyata.

## Kontrak bukti M1

| Alur / batas | Bukti minimum |
| --- | --- |
| Daftar, masuk, keluar | Playwright Chromium: state sambutan/daftar/masuk, validasi dan error, masuk berhasil, muat ulang, keluar, sesi lama tidak dapat membuka workspace. |
| Identitas dan penyimpanan | Uji backend/DB: email unik, hash kata sandi bukan plaintext, profil akun yang sama kembali pada sesi browser baru; simpan gagal tidak dilaporkan berhasil. |
| Pemisahan akun | Dua akun: respons data hanya milik sesi masing-masing; permintaan dimanipulasi atau tanpa sesi ditolak. Perubahan akun berbeda tidak saling menimpa. |
| UI sumber | Playwright Chromium pada desktop dan mobile: sambutan, form masuk/daftar (termasuk error), shell My Tasks kosong, profil, hari/tanggal, sidebar desktop dan drawer mobile. Bandingkan screenshot dengan bagian sumber pada state data sepadan; catat viewport, browser, font/render environment, expected/actual/diff dan beda sengaja. |
| Kualitas dan operasi | Lint, format, test repeatable; versi paket terpasang dan advisory saat instalasi dicatat. Akses LAN/HTTPS diuji sebelum perangkat lain digunakan. |

M1 belum meliputi daftar berisi tugas, filter, editor, dialog hapus, Settings, tema, atau pembuktian Quill; bukti untuk area itu masuk milestone berikutnya. Sumber HTML tidak diubah untuk membuat pembandingan lulus. Bila bukti gagal, paket terkait diperbaiki atau gate M1 dinyatakan gagal dan rencana direvisi. Keterbatasan Chromium dan screenshot lintas OS dicatat; pemeriksaan backend dan perangkat kedua tidak digantikan oleh screenshot.

## Penelitian terarah dan risiko

- `R-01` (`answered`, confidence tinggi untuk batas perencanaan): apakah ada aplikasi/data otoritatif yang perlu dipertahankan? Inspeksi file repo dan prototipe pada commit sumber menemukan hanya kebutuhan/prototipe. Dampak: M1 mulai dengan akun MySQL baru; tinjau ulang bila data nyata diidentifikasi.
- `R-02` (`answered`, confidence tinggi untuk keputusan stack): stack terpilih dan risiko versi diambil dari [rekam Stack v3](../stack/supporting-stack-v3.md), termasuk Node lokal yang perlu diperbarui, advisory Quill/mysql2, dan pasangan Playwright/Chromium. Tidak membuat klaim versi terpasang baru. Dampak M1: pemeriksaan instalasi P01; Quill ditunda.
- `R-03` (`planned`): jalur HTTPS LAN, sertifikat yang dipercaya perangkat kedua, dan cookie sesi. Bukti yang diperlukan: koneksi nyata dua perangkat dan hasil sesi. Dampak: D-04, gate jaringan.
- `R-04` (`planned` untuk pekerjaan daftar tugas): batas hari/zona waktu Today/Overdue, data uji dan pembandingan visual saat data terisi. Tidak menghalangi M1 karena M1 hanya menampilkan tanggal hari ini dan daftar kosong.

Jika akses LAN, kebijakan sesi, atau perubahan Stack Context membuat kontrak M1 tidak dapat dipenuhi, refresh keputusan dan paket sebelum ticket yang bergantung dibuat. Backup/recovery MySQL serta transisi operasi tetap perlu rencana sebelum serah produk akhir; tingkat pemulihan tidak ditetapkan oleh sumber yang ada.

## Readiness board lanjutan dan bukti lintas fase

| Area | Status | Bukti/gate |
| --- | --- | --- |
| Project/Stack dan produk akhir | `documented`, selaras | Project v4, Stack v3; OUT-01–04, REQ-01–09/12, SC-01–06/09–12 tercakup M1–M5. |
| Repo kini | `observed`, hybrid | Commit `3808dcbed881e5029e764fca60479b4723c9b9dd`; akun/sesi/shell hidup, tugas/Settings belum ada. |
| Paket M2–M5 | `planned` | Setiap paket memiliki batas, dependency, interface, bukti, handoff dan fixture/replacement pada dokumen milestone. |
| Aturan hari M3 | `blocked` | D-07; kontrak kalender dan matriks query perlu disepakati sebelum ticket query. |
| Quill M2 | `proposed` | D-09; validasi Delta, advisory dan pemuatan harus diperiksa sebelum aktivasi editor. |
| Jaringan M5 | `blocked` | D-04; TLS tepercaya, secure cookie dan perangkat kedua belum dibuktikan. |
| Operasi M5 | `planned` | Backup/restore, startup, health, versi paket aktual dan penanganan DB gagal perlu bukti. |

| Batas | Verifikasi minimum dan kegagalan gate |
| --- | --- |
| Akun dan data | Uji API/DB untuk sesi, pemilik tiap operasi, dua akun serentak, permintaan tanpa sesi/ID asing, simpan DB gagal; kegagalan mengembalikan paket pemilik ke rework. |
| Tugas dan Delta | Create/edit/Done/reopen/delete tunggal, validasi tanggal/prioritas, timestamp, round-trip format/checklist, konten berbahaya, reload/masuk ulang; bukti UI dan DB harus cocok. |
| Discovery | Matriks Today/Upcoming/To Do/Completed/Overdue, batas hari, tanggal kosong, search, filter, sort, count dan paging deterministik pada akun aktif. |
| Settings | Profil, email, tema dan persistensinya sesuai D-08, Delete All batal/terima semua status akun aktif, keluar; akun lain utuh. |
| UI sumber | Untuk setiap bagian yang masuk scope ticket: bagian HTML → pemilik → kriteria → Playwright Chromium desktop/mobile; state kosong/berisi/error/dialog/tema yang relevan; catat viewport, data, expected/actual dan beda sengaja. M1 hanya membuktikan bagian M1. |
| Kualitas/operasi | `npm run lint`, `npm run format:check`, `npm test`, `npm run test:db` sesuai D-10; advisory versi terpasang, backup/restore dan health pada M5. |
| Lintas perangkat | Perangkat kedua nyata melalui HTTPS yang dipercaya, sesi aman, profil/tugas tersedia setelah masuk; jika gagal atau tidak tersedia, SC-09 belum terbukti dan M5 tidak ditutup tanpa keputusan peminta. |

Riset lanjutan: `R-05` (`answered`, confidence tinggi untuk batas repo): inspeksi `src/app.js`, migrasi akun/sesi, `src/ui/*`, `tests/*` dan package metadata menunjukkan M1 telah diimplementasi tetapi belum ada tugas/Settings; dampak klasifikasi hybrid dan preservasi M1. `R-06` (`planned`): keputusan kalender D-07, dibuktikan dengan kasus hari batas dan zona dua perangkat sebelum M3-P01. `R-07` (`planned`): advisory, distribusi dan validasi Quill D-09 sebelum editor produksi. `R-08` (`planned`): lingkungan TLS/sertifikat D-04 dan pemulihan MySQL sebelum M5. Klaim versi atau keamanan yang dapat berubah harus diperiksa ulang pada versi yang benar-benar dipasang saat ticket/gate, bukan diturunkan dari prototipe.

Readiness ticket generation per milestone: M2 `not-ready` sebagai set penuh (P01 cukup terinci sebagai calon ticket berikutnya; editor menunggu D-09 dan kontrak P01), M3 `not-ready` (D-07 dan M2), M4 `not-ready` (D-08 dan M2), M5 `not-ready` (D-04 dan bukti predecessor). Implementation Context tetap `ready` sebagai peta dan rute keputusan; ini tidak menyatakan semua ticket dapat langsung dibekukan. Perubahan source context, prototipe, sesi, skema tugas atau keputusan hari/TLS mewajibkan rekonsiliasi dependency, decision dan status downstream sebelum ticket terkait dibuat.
