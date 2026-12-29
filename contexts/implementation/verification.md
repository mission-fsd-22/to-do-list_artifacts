# Verifikasi dan readiness — M1

## Readiness board

| Area | Keadaan | Dasar / konsekuensi |
| --- | --- | --- |
| Target produk dan stack | complete | Project v4, Stack v3 selaras. |
| Keadaan repo | complete | Greenfield dari file sumber dan Git commit saat ini. |
| Batas arsitektur M1 | complete | Browser, server, MySQL, sesi dan scope UI tercatat. |
| Keputusan M1 | partial | HTTPS/sertifikat LAN dan data demo ditunda dengan pemicu jelas. |
| Paket dan dependensi M1 | complete | Lima paket, graf dan bukti di dokumen M1. |
| Bukti implementasi | missing | Wajar: belum ada kode/ticket. Gate M1 belum tercapai. |

Status Implementation Context: `ready` untuk ticket M1, bukan pernyataan bahwa M1 sudah tercapai. Ticket-generation readiness M1: `ready`; untuk pekerjaan sesudah M1: `not-ready` hingga paketnya disusun. Tidak ada keputusan yang memblokir pembuatan ticket M1. Pembuktian akses perangkat kedua dan kebijakan sesi harus ditutup sebelum mengklaim hasil produk penuh.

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
