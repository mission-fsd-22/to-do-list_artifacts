# Stack Context — Daily To-Do List

Revisi v5, direkonsiliasi dengan commit kode `a34e7e7a59df67e35455b68841aa63aeed050aba`: peminta memilih HTTP pada LAN yang sama melalui IPv4 laptop sebagai batas delivery Daily. Pilihan HTTPS di v4 tidak berlaku untuk M7; catatan M1–M6 di bawah tetap historis.

## Project Baseline and Decision Boundary

Dasar keputusan adalah [Project Context v4](../project/project-v4.md) dan [rekam pendukungnya](../project/supporting-project-v4.md), terikat pada commit kode `0a9e0bbfc7ec5658c2d7345b6533db9172d1a5d7`. Daily memerlukan akun pribadi, tugas dengan rincian berformat, pencarian dan tampilan waktu, serta data yang tetap tersedia pada sesi dan perangkat lain. Beberapa pengguna dapat mengubah akun masing-masing secara bersamaan. Antarmuka memakai HTML, CSS, dan JavaScript tanpa layanan database eksternal.

Pengguna memilih MySQL pada komputer/server lokal yang dapat diakses perangkat lain, backend JavaScript, dan autentikasi sederhana yang dibuat sendiri. Pengguna juga memilih Playwright dengan Chromium untuk pengujian aplikasi melalui browser: alur fungsional, keadaan setelah tindakan, dan tampilan visual UI. Pilihan ini menentukan teknologi dan jaminan konseptual; rancangan API, skema, konfigurasi jaringan, dan urutan pengerjaan menjadi tugas Implementation Context. Status Stack Context: **ready**, dengan pembuktian jaringan, kontrol keamanan, fungsi, dan tampilan aktual saat implementasi.

## Case Discovery Inventory

Case berikut berasal dari Project Context. Untuk data yang disimpan atau dibaca, alurnya lewat backend dan DB MySQL lokal. Detail skema dan transaksi ditentukan di Implementation Context.

### CD-01 Pendaftaran dan sesi akun

Saat pengguna mendaftar, backend menyimpan akun di DB. Saat masuk, backend memeriksa kredensial dan mengelola sesi hingga pengguna keluar. Sumber: REQ-06, alur mengakses ruang kerja, dan SC-09. Risiko penyalahgunaan sesi adalah inferensi teknis.

### CD-02 Batas data antar pengguna

Saat pengguna melihat atau mengubah profil dan tugas, setiap query DB harus dibatasi ke akun yang sedang masuk. Ini juga berlaku untuk Delete All. Sumber: OUT-04, REQ-06, SC-04, SC-05, dan batas akses pada Project Context. Akses silang melalui permintaan yang dimanipulasi adalah inferensi teknis.

### CD-03 Penyimpanan dan akses lintas perangkat

Profil dan tugas yang berhasil disimpan di DB harus tersedia lagi setelah pengguna keluar, termasuk saat masuk dari perangkat lain. Jika penyimpanan gagal, aplikasi tidak boleh menampilkan pesan berhasil. Sumber: REQ-12 dan SC-09. Putusnya koneksi saat menyimpan adalah inferensi teknis.

### CD-04 Perubahan serentak oleh pengguna berbeda

Saat dua pengguna menyimpan perubahan bersamaan, query DB untuk satu akun tidak boleh menimpa data akun lain. Sumber: REQ-12 dan SC-05. Tabrakan tulis atau pembaruan sebagian adalah inferensi teknis.

### CD-05 Siklus tugas dan rincian berformat

Saat tugas dibuat, diubah, ditandai Done, dibuka kembali, atau dihapus, hasil baca dari DB harus sesuai dengan perubahan terakhir. Ini mencakup judul, prioritas, tanggal, status, rincian berformat, dan checklist. Delete All hanya menghapus tugas akun aktif. Sumber: REQ-02, REQ-04, REQ-05, REQ-07, SC-01, SC-03, SC-04, SC-10.

### CD-06 Penemuan tugas menurut waktu dan kriteria

Saat pengguna memilih hari atau tampilan Today, Upcoming, Completed, dan Overdue, query tugas harus mengikuti akun, status, dan tanggal yang tepat. Pencarian, filter, dan urutan bekerja pada data yang sama. Sumber: REQ-03, REQ-08, SC-02, SC-06, SC-11. Perbedaan tanggal antar perangkat adalah inferensi teknis.

### CD-07 Profil dan antarmuka responsif

Saat Daily dibuka pada layar ponsel atau desktop, nama dan jabatan dari DB, hari dan tanggal, serta pilihan tema tetap terlihat. Alur utama juga tetap dapat dipakai. Sumber: REQ-01, REQ-09, SC-12, dan Success and Acceptance.

## Stack Overview

| Stack | Stack Version | Peran |
| --- | --- | --- |
| HTML | Living Standard | Struktur antarmuka browser |
| CSS | Web platform standards | Tata letak responsif dan tema |
| JavaScript | ECMAScript 2026; fitur dibatasi dukungan browser/Node.js 24 | Perilaku antarmuka dan backend |
| Node.js | 24.24.0 LTS | Runtime backend lokal; terverifikasi pada host M7 |
| Express | 5.3.0 | Server aplikasi dan batas permintaan browser |
| MySQL Community Server dengan InnoDB | 8.4.13 LTS | Penyimpanan bersama akun, profil, dan tugas |
| mysql2 | 3.27.0 | Penghubung Node.js ke MySQL |
| Quill | 2.0.3 | Editor rincian tugas berbasis Delta |
| Autentikasi dan sesi buatan sendiri | N/A — method | Penetapan identitas dan sesi pada backend |
| HTTP di LAN melalui IPv4 laptop | N/A — method | Akses browser perangkat lain tanpa sertifikat; login, cookie sesi dan data tugas tidak terenkripsi |
| ESLint | 10.17.0 | Pemeriksaan statis JavaScript |
| Prettier | 3.10.3 | Format konsisten HTML, CSS, dan JavaScript |
| Playwright Test (`@playwright/test`) | 1.66.1 | Pengujian alur aplikasi melalui browser, asersi perilaku, dan pembandingan tampilan UI |
| Chromium yang dikelola Playwright | 161.0.8219.4 (revisi 1260, sesuai Playwright 1.66.1) | Browser acuan untuk pengujian fungsional dan visual |

## Case Handling

| Case | Stack dan cara menangani | Kelebihan untuk case | Batas atau risiko |
| --- | --- | --- | --- |
| [CD-01 — Pendaftaran dan sesi akun](#cd-01-pendaftaran-dan-sesi-akun) | [Express](#stack-overview) menerima permintaan; [mysql2](#stack-overview) menghubungkan backend ke data akun di [MySQL](#stack-overview); [Node.js](#stack-overview) menyediakan kriptografi bawaan; [autentikasi dan sesi buatan sendiri](#stack-overview) mengelola sesi; [HTTP di LAN](#stack-overview) melayani browser perangkat lain. [Playwright Test](#stack-overview) di [Chromium](#stack-overview) menguji alur daftar, masuk, dan keluar. | Akun bisa dipakai dari browser lain, sementara perubahan akses setelah masuk dan keluar dapat diamati. | HTTP tidak mengenkripsi kredensial, cookie sesi, atau data tugas. Batasi akses ke jaringan tepercaya; periksa hash kata sandi, masa sesi, dan pembatasan percobaan masuk. |
| [CD-02 — Batas data antar pengguna](#cd-02-batas-data-antar-pengguna) | [Express](#stack-overview) menerapkan identitas sesi pada tindakan; [mysql2](#stack-overview) dan [MySQL](#stack-overview) menyimpan kepemilikan tugas dan profil. | Batas akun ditegakkan pada backend, termasuk Delete All. | Filter antarmuka saja tidak cukup; setiap baca dan ubah harus diuji terhadap pemilik. |
| [CD-03 — Penyimpanan dan akses lintas perangkat](#cd-03-penyimpanan-dan-akses-lintas-perangkat) | [MySQL](#stack-overview) menjadi sumber data bersama; [Node.js](#stack-overview), [Express](#stack-overview), dan [mysql2](#stack-overview) melayani browser pada jaringan lokal. [Playwright Test](#stack-overview) di [Chromium](#stack-overview) memeriksa data setelah muat ulang dan masuk kembali. | Data yang tersimpan dapat diperiksa lagi dalam sesi browser baru. | Ketersediaan server, jangkauan jaringan perangkat lain, backup, dan pemulihan tetap harus dibuktikan pada lingkungan nyata. |
| [CD-04 — Perubahan serentak oleh pengguna berbeda](#cd-04-perubahan-serentak-oleh-pengguna-berbeda) | [mysql2](#stack-overview) menjalankan query melalui backend; [MySQL dengan InnoDB](#stack-overview) mendukung transaksi dan penguncian baris. | Perubahan pada akun berbeda bisa tersimpan tanpa saling menimpa. | Cakupan query dan penanganan transaksi tetap perlu diuji. |
| [CD-05 — Siklus tugas dan rincian berformat](#cd-05-siklus-tugas-dan-rincian-berformat) | [HTML](#stack-overview), [CSS](#stack-overview), dan [JavaScript](#stack-overview) menampilkan dan mengubah tugas; [Quill](#stack-overview) menangani Delta; [Express](#stack-overview) dan [MySQL](#stack-overview) mempertahankan keadaan. [Playwright Test](#stack-overview) di [Chromium](#stack-overview) menguji buat, ubah, Done, buka kembali, dan hapus. | Keadaan tugas setelah tindakan dapat ditegaskan dari browser, termasuk rincian berformat setelah muat ulang. | Quill 2.0.3 memiliki advisory pada ekspor HTML; jalur itu tidak boleh menjadi sumber HTML tepercaya. |
| [CD-06 — Penemuan tugas menurut waktu dan kriteria](#cd-06-penemuan-tugas-menurut-waktu-dan-kriteria) | [JavaScript](#stack-overview) menampilkan kriteria; [Express](#stack-overview) dan [MySQL](#stack-overview) menyediakan daftar milik akun dengan kriteria konsisten. [Playwright Test](#stack-overview) di [Chromium](#stack-overview) memeriksa hasil pencarian, filter, dan urutan. | Hasil yang dilihat pengguna dapat dibandingkan dengan kriteria yang dipilih pada alur browser. | Tanggal lokal setiap perangkat telah dipilih dan diuji pada M3/M3.1; perubahan semantik kelak memerlukan keputusan baru. |
| [CD-07 — Profil dan antarmuka responsif](#cd-07-profil-dan-antarmuka-responsif) | [HTML](#stack-overview), [CSS](#stack-overview), dan [JavaScript](#stack-overview) menyajikan profil, tanggal, tema, serta navigasi responsif; [MySQL](#stack-overview) menyimpan profil. [Playwright Test](#stack-overview) di [Chromium](#stack-overview) menegaskan perubahan profil/tema dan membandingkan screenshot pada ukuran layar yang ditentukan. | Perilaku dan tampilan antarmuka dapat diperiksa berulang pada layar ponsel dan desktop. | Perbedaan sistem operasi, font, dan versi browser dapat mengubah screenshot; pemeriksaan visual tetap membutuhkan peninjauan hasil. |

## Manual Validation Candidates

| Stack | Stack Version | Peran | Yang harus dibuktikan sebelum dipilih |
| --- | --- | --- | --- |

Tidak ada kandidat eksperimental saat ini.

## Cross-Stack Behavior and Trade-offs

Browser berkomunikasi dengan backend, dan hanya backend yang berbicara dengan MySQL. Keputusan ini memenuhi akses lintas perangkat tanpa memberi browser kredensial database. MySQL lokal memenuhi batas tanpa layanan database eksternal; konsekuensinya komputer/server tersebut harus hidup dan dapat dijangkau pengguna. Penyimpanan `localStorage` dalam prototipe adalah bukti perilaku UI, bukan sumber data akhir. Perpindahan data demo dari browser belum menjadi kebutuhan yang terkonfirmasi.

Simulasi implementasi: pengguna masuk dari ponsel, backend memeriksa kredensial dan memberikan sesi, lalu memuat profil serta tugas miliknya dari MySQL. Pengguna lain pada perangkat kedua mengubah tugas miliknya; transaksi tidak menimpa perubahan akun pertama. Kedua perangkat kemudian menampilkan status Done, rincian Delta, dan hasil filter yang sesuai. Simulasi ini menetapkan bukti yang perlu dicari, bukan membuktikan hasil implementasi.

Autentikasi buatan sendiri adalah keputusan pengguna untuk cakupan sederhana. Pemeriksaan M7 mencakup sesi, cookie, pembatasan permintaan, dan pemisahan data akun pada jalur implementasi. Pada HTTP LAN, cookie sesi tidak memakai atribut Secure dan trafik login/sesi tidak terenkripsi. Quill dipilih untuk data Delta seperti prototipe; fitur ekspor HTML yang memiliki advisori tidak menjadi dasar rendering tepercaya. Jalur Delta dan CSP yang digunakan telah diperiksa, sedangkan advisori paket tetap dipantau.

Playwright Test bersama Chromium yang versinya sesuai menjadi sarana pengujian ujung ke ujung melalui browser: menjalankan tindakan pengguna, menegaskan keadaan UI, dan memeriksa respons aplikasi setelah alur akun, tugas, pencarian, profil, serta tema. Pembandingan screenshot melengkapi asersi fungsional untuk responsivitas dan perubahan tampilan. Kedua jenis pemeriksaan membutuhkan keadaan data yang dapat diulang; screenshot juga membutuhkan lingkungan render yang konsisten. Pengujian browser tidak menggantikan pemeriksaan backend untuk aturan otorisasi dan transaksi atau uji nyata dari perangkat kedua.

## Validation Scenarios and Residual Risks

| Case | Skenario yang dapat membantah pilihan | Bukti yang diharapkan |
| --- | --- | --- |
| [CD-01](#cd-01-pendaftaran-dan-sesi-akun) | Daftar, masuk dengan kata sandi benar/salah, keluar, lalu coba tindakan dengan sesi lama. | Hanya sesi sah bisa bekerja; sesi keluar tidak lagi memberi akses. |
| [CD-02](#cd-02-batas-data-antar-pengguna) | Dua akun membuat tugas, lalu permintaan baca/ubah/hapus menggunakan identitas tugas akun lain. | Data akun lain tidak muncul atau berubah. |
| [CD-03](#cd-03-penyimpanan-dan-akses-lintas-perangkat) | Simpan profil dan tugas ke DB, tutup sesi, lalu masuk dari perangkat lain; ulangi saat koneksi penyimpanan gagal. | Profil dan tugas tersedia kembali; kegagalan koneksi tidak dilaporkan sebagai simpan berhasil. |
| [CD-04](#cd-04-perubahan-serentak-oleh-pengguna-berbeda) | Dua akun menyimpan perubahan hampir bersamaan lewat backend. | Kedua perubahan tetap ada setelah muat ulang. |
| [CD-05](#cd-05-siklus-tugas-dan-rincian-berformat) | Simpan, ubah, centang, buka kembali, hapus satu, dan Delete All dengan rincian serta checklist. | Status, coretan, isi Delta, dan cakupan hapus sesuai SC-01, SC-03, SC-04, SC-10; teks berbahaya tidak berjalan sebagai skrip. |
| [CD-06](#cd-06-penemuan-tugas-menurut-waktu-dan-kriteria) | Buat tugas hari ini, mendatang, terlambat, dan Done; gabungkan pencarian, filter, dan urutan. | Hasil sesuai SC-02, SC-06, SC-11 pada tanggal yang sama di perangkat uji. |
| [CD-07](#cd-07-profil-dan-antarmuka-responsif) | Jalankan alur halaman utama dan Settings di Chromium pada lebar ponsel dan desktop; ganti tema dan bandingkan screenshot pada keadaan data yang sama. | Nama, jabatan, hari/tanggal, navigasi, dan tema tetap terlihat dan dapat digunakan; perubahan visual yang tidak diharapkan muncul pada hasil perbandingan untuk ditinjau. |

Rekonsiliasi M7: akses HTTP LAN dari perangkat kedua nyata, sesi dan data tersimpan, serta latihan backup/restore MySQL UUID dibuktikan dalam [gate M7-03](../../feedback/DAILY-M7-03-ck-001.md) dan handoff pemiliknya. Node sistem host telah terverifikasi pada 24.24.0. Risiko transport HTTP tetap: login, cookie sesi, dan tugas tidak terenkripsi di LAN. Temuan Quill 2.0.3 pada ekspor HTML ditutup untuk jalur Delta Daily yang digunakan, dengan pemicu penilaian ulang tercatat pada [keputusan advisori](../../checkpoints/DAILY-M7/quill-advisory-001.md). Aturan hari lokal perangkat sudah ditetapkan dan diuji pada M3/M3.1.

## Deferred Decisions and Implementation Handoff

Implementation Context menentukan batas komponen, kontrak antarmuka, aturan validasi, skema dan transaksi, pengelolaan sesi, konfigurasi HTTP LAN, penanganan kesalahan, serta cara pemeriksaan. Untuk Playwright, tentukan alur browser dan asersi perilaku yang mewakili case, ukuran layar, keadaan data, pengelolaan screenshot acuan, dan lingkungan render yang konsisten. Konfirmasi apakah data demo `localStorage` harus dipindahkan diperlukan hanya bila ada data yang memang harus dipertahankan. Tidak ada layanan database terkelola atau ekspor JSON wajib dalam baseline ini.

M7 membuktikan akses dari perangkat kedua melalui IPv4 laptop dan pembaruan Node host pada lini 24 LTS. Pantau advisori paket pada versi yang benar-benar dipasang dan nilai ulang Quill bila ekspor HTML atau jalur render berubah. [Supporting Stack Context](supporting-stack-v5.md) memuat sumber, alternatif, ledger cakupan, serta batas keputusan ini.

## Metode audit sentralisasi kode pasca milestone

Refresh v4 terikat commit kode `1ce6543e850039f25a804cb5d5e99bf90859b2ad`. Pilihan stack produk dari v3 tetap berlaku; bagian ini menambah keputusan metode audit saja.

**Selected, khusus audit M2.1:** inventaris `rg --files src` dan diff Git dari baseline Implementation Context ke commit closeout M2; pemetaan definisi, impor, ekspor, route dan pemakai langsung dengan Node.js 24 + parser Espree 11.2.0 yang sudah ada pada dependency ESLint; pencarian `rg -n` untuk relasi HTML/CSS/aset, skema SQL, nilai gaya dan calon klon; lalu bandingkan kontrak kandidat secara manual terhadap konteks dan caller. Keluaran mesin adalah laporan JSON berisi unit produksi, relasi, serta calon duplikasi. Script dan command persisnya disimpan sebagai bukti M2.1. Metode baca saja, tanpa dependency produksi baru.

Metode ini dipilih karena `rg`/Git sudah tersedia, Espree menangani sintaks JavaScript lebih tepat daripada pencocokan teks saja, dan M2 memakai JS, HTML, CSS serta SQL dalam satu repo kecil. ESLint/Prettier memeriksa kualitas/format, bukan kesamaan tanggung jawab. Detektor klon eksternal dapat memberi sinyal tekstual tambahan tetapi memerlukan setup baru dan tetap tidak menentukan batas domain. Cakupan mesin: seluruh `src` milik proyek, entrypoint impor/route/aset dan kandidat klon sintaks/nilai. Batasnya: pemanggilan dinamis, perubahan perilaku lintas bahasa, klon pendek/semantik, arti warna CSS dan kepemilikan domain tetap memerlukan penelusuran satu hop dan penilaian manusia. Tidak ada ambang persentase duplikasi yang otomatis menjadi kewajiban refactor.

Metode tersebut telah dijalankan dan diverifikasi pada [closeout M2.1](../../checkpoints/DAILY-M2-1/close-001.md), commit kode `7e511fc6b3c062bcab434b1cd126508446bb634d`. Hasilnya menempatkan transport JSON browser, kontrak rincian tugas browser, ekspresi transisi `completed_at` repository, dan token scrim pada satu pemilik masing-masing. [M3.1 closeout](../../checkpoints/DAILY-M3-1/close-001.md) pada commit `9dce8dcf1726275c0c3c783d69e0d4ea7d2a2d6f` kemudian menempatkan kalender lokal perangkat dan descriptor field discovery pada satu pemilik masing-masing. Ini hasil pemeliharaan dalam stack terpilih, bukan pilihan teknologi baru; M4/M5 mengonsumsi pemilik tersebut bila relevan dan tetap menyelesaikan keputusan tema serta HTTPS yang terbuka.
