# Decision Register — M1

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
