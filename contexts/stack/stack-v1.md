# Stack Context — Daily To-Do List

## Project Baseline and Decision Boundary

Dasar keputusan adalah [Project Context v4](../project/project-v4.md) dan [rekam pendukungnya](../project/supporting-project-v4.md), terikat pada commit kode `0a9e0bbfc7ec5658c2d7345b6533db9172d1a5d7`. Daily memerlukan akun pribadi, tugas dengan rincian berformat, pencarian dan tampilan waktu, serta data yang tetap tersedia pada sesi dan perangkat lain. Beberapa pengguna dapat mengubah akun masing-masing secara bersamaan. Antarmuka memakai HTML, CSS, dan JavaScript tanpa layanan database eksternal.

Pengguna memilih MySQL pada komputer/server lokal yang dapat diakses perangkat lain, backend JavaScript, dan autentikasi sederhana yang dibuat sendiri. Pilihan ini menentukan teknologi dan jaminan konseptual; rancangan API, skema, konfigurasi jaringan, dan urutan pengerjaan menjadi tugas Implementation Context. Status Stack Context: **ready**, dengan pembuktian jaringan dan kontrol keamanan saat implementasi.

## Case Discovery Inventory

Ketujuh case berikut tetap diturunkan dari kebutuhan Project Context. Dengan MySQL lokal sebagai stack terpilih, case yang menyimpan atau membaca data dinilai melalui alur browser → backend → MySQL; detail skema dan transaksi ditetapkan pada Implementation Context.

### CD-01 Pendaftaran dan sesi akun

Ketika pengguna mendaftar, masuk, atau keluar, backend harus menggunakan data akun yang tersimpan di MySQL untuk memeriksa kredensial dan menetapkan atau menutup sesi yang sah. Otoritas sesi tidak boleh bergantung pada status lokal browser saja. Sumber: REQ-06, alur mengakses ruang kerja, dan SC-09. Risiko penyalahgunaan sesi adalah inferensi teknis.

### CD-02 Batas data antar pengguna

Ketika dua akun membuka atau mengubah tugas dan profil yang tersimpan di MySQL, backend harus membatasi setiap baca dan perubahan pada pemilik akun yang masuk, termasuk Delete All. Sumber: OUT-04, REQ-06, SC-04, SC-05, dan batas akses pada Project Context. Akses silang melalui permintaan yang dimanipulasi adalah inferensi teknis.

### CD-03 Penyimpanan dan akses lintas perangkat

Setelah backend berhasil menyimpan profil atau tugas ke MySQL, pengguna dapat keluar lalu masuk dari perangkat lain dan memperoleh data yang sama. Keberhasilan simpan tidak boleh dilaporkan sebelum penyimpanan berhasil; putusnya koneksi saat penyimpanan adalah inferensi teknis. Sumber: REQ-12 dan SC-09.

### CD-04 Perubahan serentak oleh pengguna berbeda

Saat dua pengguna mengubah data akun masing-masing pada waktu yang sama melalui backend yang sama, operasi MySQL pada satu akun tidak boleh menimpa perubahan akun lain. Sumber: REQ-12 dan SC-05. Tabrakan tulis atau pembaruan sebagian adalah inferensi teknis.

### CD-05 Siklus tugas dan rincian berformat

Ketika tugas dibuat, diubah, dicentang Done, dibuka kembali, atau dihapus, keadaan tugas yang dibaca kembali dari MySQL harus memuat judul, prioritas, tanggal, status, dan rincian berformat termasuk checklist yang sesuai. Delete All hanya menghapus tugas akun aktif. Sumber: REQ-02, REQ-04, REQ-05, REQ-07, SC-01, SC-03, SC-04, SC-10.

### CD-06 Penemuan tugas menurut waktu dan kriteria

Ketika pengguna memilih hari, Today, Upcoming, Completed, Overdue, pencarian, filter, atau urutan, backend dan browser harus menghasilkan daftar dari tugas milik akun tersebut yang tersimpan di MySQL sesuai status dan tanggalnya. Sumber: REQ-03, REQ-08, SC-02, SC-06, SC-11. Perbedaan tanggal antar perangkat adalah inferensi teknis.

### CD-07 Profil dan antarmuka responsif

Ketika pengguna membuka Daily pada ukuran layar berbeda, nama dan jabatan dari profil yang tersimpan di MySQL, hari dan tanggal, serta pilihan tema harus terlihat dan alur utama tetap dapat dipakai. Sumber: REQ-01, REQ-09, SC-12, dan Success and Acceptance.

## Stack Overview

| Stack | Stack Version | Peran |
| --- | --- | --- |
| HTML | Living Standard | Struktur antarmuka browser |
| CSS | Web platform standards | Tata letak responsif dan tema |
| JavaScript | ECMAScript 2026; fitur dibatasi dukungan browser/Node.js 24 | Perilaku antarmuka dan backend |
| Node.js | 24.24.0 LTS | Runtime backend lokal; pembaruan dari 24.19.0 yang terpasang |
| Express | 5.3.0 | Server aplikasi dan batas permintaan browser |
| MySQL Community Server dengan InnoDB | 8.4.13 LTS | Penyimpanan bersama akun, profil, dan tugas |
| mysql2 | 3.27.0 | Penghubung Node.js ke MySQL |
| Quill | 2.0.3 | Editor rincian tugas berbasis Delta |
| Autentikasi dan sesi buatan sendiri | N/A — method | Penetapan identitas dan sesi pada backend |
| HTTPS untuk akses perangkat lain | N/A — method | Perlindungan transport login dan sesi di jaringan lokal |
| ESLint | 10.17.0 | Pemeriksaan statis JavaScript |
| Prettier | 3.10.3 | Format konsisten HTML, CSS, dan JavaScript |

## Case Handling

| Case | Stack dan cara menangani | Kelebihan untuk case | Batas atau risiko |
| --- | --- | --- | --- |
| [CD-01 — Pendaftaran dan sesi akun](#cd-01-pendaftaran-dan-sesi-akun) | [Node.js](#stack-overview) menyediakan kriptografi bawaan; [Express](#stack-overview) menerima permintaan; [mysql2](#stack-overview) menghubungkan backend dengan data akun di [MySQL](#stack-overview); [autentikasi dan sesi buatan sendiri](#stack-overview) menetapkan identitas di server; [HTTPS](#stack-overview) melindungi transport. | Akun dapat dipakai dari browser lain dengan otoritas sesi pada backend. | Kode autentikasi sendiri memerlukan pemeriksaan ketat untuk hash kata sandi, cookie, masa sesi, dan pembatasan percobaan masuk. |
| [CD-02 — Batas data antar pengguna](#cd-02-batas-data-antar-pengguna) | [Express](#stack-overview) menerapkan identitas sesi pada tindakan; [mysql2](#stack-overview) dan [MySQL](#stack-overview) menyimpan kepemilikan tugas dan profil. | Batas akun ditegakkan pada backend, termasuk Delete All. | Filter antarmuka saja tidak cukup; setiap baca dan ubah harus diuji terhadap pemilik. |
| [CD-03 — Penyimpanan dan akses lintas perangkat](#cd-03-penyimpanan-dan-akses-lintas-perangkat) | [MySQL](#stack-overview) menjadi sumber data bersama; [Node.js](#stack-overview), [Express](#stack-overview), dan [mysql2](#stack-overview) melayani browser pada jaringan lokal. | Data tetap ada setelah sesi atau perangkat berganti. | Ketersediaan server, jangkauan jaringan, backup, dan pemulihan harus dibuktikan pada lingkungan nyata. |
| [CD-04 — Perubahan serentak oleh pengguna berbeda](#cd-04-perubahan-serentak-oleh-pengguna-berbeda) | [MySQL dengan InnoDB](#stack-overview) memberi transaksi dan penguncian baris; [mysql2](#stack-overview) menyalurkan operasi per pengguna. | Penyimpanan per akun dapat dipisahkan sehingga perubahan kedua pengguna tetap ada. | Desain transaksi dan penanganan kegagalan tetap menentukan hasil akhir. |
| [CD-05 — Siklus tugas dan rincian berformat](#cd-05-siklus-tugas-dan-rincian-berformat) | [HTML](#stack-overview), [CSS](#stack-overview), dan [JavaScript](#stack-overview) menampilkan dan mengubah tugas; [Quill](#stack-overview) menangani Delta; [Express](#stack-overview) dan [MySQL](#stack-overview) mempertahankan keadaan. | Prototipe editor dan alur tugas dapat menjadi dasar tanpa mengandalkan penyimpanan browser. | Quill 2.0.3 memiliki advisory pada ekspor HTML; jalur itu tidak boleh menjadi sumber HTML tepercaya. |
| [CD-06 — Penemuan tugas menurut waktu dan kriteria](#cd-06-penemuan-tugas-menurut-waktu-dan-kriteria) | [JavaScript](#stack-overview) menampilkan kriteria; [Express](#stack-overview) dan [MySQL](#stack-overview) menyediakan daftar milik akun dengan kriteria konsisten. | Pencarian, filter, dan urutan dapat bekerja pada data yang sama di semua perangkat. | Batas hari dan zona waktu perlu ditetapkan serta diuji pada implementasi. |
| [CD-07 — Profil dan antarmuka responsif](#cd-07-profil-dan-antarmuka-responsif) | [HTML](#stack-overview), [CSS](#stack-overview), dan [JavaScript](#stack-overview) menyajikan profil, tanggal, tema, serta navigasi responsif; [MySQL](#stack-overview) menyimpan profil. | Bentuk antarmuka yang sudah ada dapat diuji pada layar ponsel dan desktop. | Tampilan aktual dan kemudahan pakai belum dibuktikan oleh pilihan stack. |

## Manual Validation Candidates

| Stack | Stack Version | Peran | Yang harus dibuktikan sebelum dipilih |
| --- | --- | --- | --- |

Tidak ada kandidat eksperimental saat ini.

## Cross-Stack Behavior and Trade-offs

Browser berkomunikasi dengan backend, dan hanya backend yang berbicara dengan MySQL. Keputusan ini memenuhi akses lintas perangkat tanpa memberi browser kredensial database. MySQL lokal memenuhi batas tanpa layanan database eksternal; konsekuensinya komputer/server tersebut harus hidup dan dapat dijangkau pengguna. Penyimpanan `localStorage` dalam prototipe adalah bukti perilaku UI, bukan sumber data akhir. Perpindahan data demo dari browser belum menjadi kebutuhan yang terkonfirmasi.

Simulasi implementasi: pengguna masuk dari ponsel, backend memeriksa kredensial dan memberikan sesi, lalu memuat profil serta tugas miliknya dari MySQL. Pengguna lain pada perangkat kedua mengubah tugas miliknya; transaksi tidak menimpa perubahan akun pertama. Kedua perangkat kemudian menampilkan status Done, rincian Delta, dan hasil filter yang sesuai. Simulasi ini menetapkan bukti yang perlu dicari, bukan membuktikan hasil implementasi.

Autentikasi buatan sendiri adalah keputusan pengguna untuk cakupan sederhana. Detail hash kata sandi, masa sesi, cookie, perlindungan permintaan, dan TLS tetap harus dirancang dan diuji. Quill dipilih untuk data Delta seperti prototipe; fitur ekspor HTML yang memiliki advisory tidak menjadi dasar rendering tepercaya. Implementasi harus memeriksa jalur tampilan rincian serta pembaruan advisori sebelum rilis.

## Validation Scenarios and Residual Risks

| Case | Skenario yang dapat membantah pilihan | Bukti yang diharapkan |
| --- | --- | --- |
| [CD-01](#cd-01-pendaftaran-dan-sesi-akun) | Daftar, masuk dengan kata sandi benar/salah, keluar, lalu coba tindakan dengan sesi lama. | Hanya sesi sah bisa bekerja; sesi keluar tidak lagi memberi akses. |
| [CD-02](#cd-02-batas-data-antar-pengguna) | Dua akun membuat tugas, lalu permintaan baca/ubah/hapus menggunakan identitas tugas akun lain. | Data akun lain tidak muncul atau berubah. |
| [CD-03](#cd-03-penyimpanan-dan-akses-lintas-perangkat) | Simpan profil dan tugas melalui backend ke MySQL, tutup sesi, lalu masuk dari perangkat lain di jaringan yang dituju; ulangi saat koneksi penyimpanan gagal. | Profil dan tugas sama tersedia kembali dari MySQL; kegagalan koneksi tidak dilaporkan sebagai simpan berhasil. |
| [CD-04](#cd-04-perubahan-serentak-oleh-pengguna-berbeda) | Dua akun menyimpan perubahan ke MySQL hampir bersamaan melalui backend. | Kedua perubahan tetap ada setelah muat ulang. |
| [CD-05](#cd-05-siklus-tugas-dan-rincian-berformat) | Simpan, ubah, centang, buka kembali, hapus satu, dan Delete All dengan rincian serta checklist. | Status, coretan, isi Delta, dan cakupan hapus sesuai SC-01, SC-03, SC-04, SC-10; teks berbahaya tidak berjalan sebagai skrip. |
| [CD-06](#cd-06-penemuan-tugas-menurut-waktu-dan-kriteria) | Buat tugas hari ini, mendatang, terlambat, dan Done; gabungkan pencarian, filter, dan urutan. | Hasil sesuai SC-02, SC-06, SC-11 pada tanggal yang sama di perangkat uji. |
| [CD-07](#cd-07-profil-dan-antarmuka-responsif) | Buka halaman utama dan Settings pada lebar ponsel dan desktop; ganti tema. | Nama, jabatan, hari/tanggal, navigasi, dan tema tetap terlihat dan dapat digunakan. |

Risiko tersisa: jangkauan LAN dan HTTPS belum diuji dari perangkat kedua; Node.js lokal masih 24.19.0 dan perlu pembaruan keamanan sebelum melayani perangkat lain; strategi backup, pemulihan, serta batas hari perlu dirinci. Pemilihan stack tidak menggantikan uji implementasi.

## Deferred Decisions and Implementation Handoff

Implementation Context menentukan batas komponen, kontrak antarmuka, aturan validasi, skema dan transaksi, pengelolaan sesi, konfigurasi jaringan dan HTTPS, penanganan kesalahan, serta cara pemeriksaan. Konfirmasi apakah data demo `localStorage` harus dipindahkan diperlukan hanya bila ada data yang memang harus dipertahankan. Tidak ada layanan database terkelola atau ekspor JSON wajib dalam baseline ini.

Sebelum uji lintas perangkat, perbarui Node.js pada lini 24 LTS dan buktikan server lokal dapat diakses melalui jalur yang melindungi login/sesi. Pantau advisory Quill dan mysql2 pada versi yang benar-benar dipasang. [Supporting Stack Context](supporting-stack-v1.md) memuat sumber, alternatif, ledger cakupan, serta batas keputusan ini.
