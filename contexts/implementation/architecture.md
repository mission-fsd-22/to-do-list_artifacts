# Architecture Overview — M1

## Produk akhir dan batasnya

`documented`: Daily adalah ruang kerja tugas pribadi responsif untuk pemilik akun. Alur akhir mencakup daftar/masuk/keluar, profil dan tanggal, buat/ubah/selesaikan/hapus tugas dengan rincian Quill Delta, pencarian dan tampilan waktu, pengaturan profil dan tema, serta data yang dapat dibuka kembali dari perangkat lain. Dua akun bekerja serentak pada data masing-masing. Penerimaan akhir memeriksa alur, pemisahan akun, data tersimpan, dan layar desktop/mobile. Dasar: [Project v4](../project/project-v4.md) dan [Stack v3](../stack/stack-v3.md).

`documented`: Browser memakai HTML/CSS/JavaScript; Node.js/Express lokal melayani permintaan; hanya backend mengakses MySQL InnoDB melalui mysql2. Tidak ada layanan database eksternal. Quill 2.0.3, ESLint 10, Prettier 3, Playwright 1.66.1 dengan Chromium yang cocok adalah pilihan Stack Context. `inferred`: server lokal harus tetap hidup dan terjangkau untuk penggunaan perangkat lain. Ketersediaan nyata belum terbukti.

## Keadaan repository dan transisi

`observed`: Pada commit kode `e768fb8a670628b377555edbdf3bf6f739e4fa03`, repository hanya memiliki kebutuhan, panduan, dan prototipe HTML; tidak ada aplikasi, package metadata, skema, pengujian, atau data produksi. Prototipe menyimpan akun/tugas pada `localStorage`, memakai hash kata sandi di browser, dan membuat pengguna contoh. Itu artefak perilaku/UI, bukan state yang harus dipertahankan atau dipindahkan. Klasifikasi `greenfield`; migrasi demo tetap keputusan tertunda bila data nyata kemudian diidentifikasi.

## Bentuk implementasi M1

M1 membuktikan irisan produk terkecil yang memiliki identitas nyata: pendaftaran, masuk, pemuatan profil dan tanggal dalam kerangka My Tasks kosong, dan keluar. Akun, profil, serta sesi ditetapkan backend; browser hanya menyimpan state tampilan sementara. MySQL adalah sumber akun dan profil. Setiap permintaan terlindungi memakai identitas sesi dari backend. Query pemilik data menjadi kontrak yang wajib dipakai oleh kerja tugas berikutnya. Simpan dianggap berhasil setelah backend mengonfirmasi penulisan DB; kegagalan tetap terlihat sebagai kegagalan.

Wilayah UI yang direncanakan bersama: token warna/tema dan tipografi; kartu sambutan/masuk/daftar; kerangka ruang kerja dengan header, sidebar/nav, profil, mobile bar/drawer. Pemilik konseptual M1 adalah halaman akses akun dan kerangka My Tasks kosong. Settings, daftar/filter, editor, dan dialog tugas belum dibuat pada M1. Kontrak bersama untuk navigasi dan state signed-out/signed-in dibentuk sekali; variasi desktop sidebar dan mobile drawer berasal dari prototipe. Nama komponen dan API internal ditentukan saat ticket tanpa mengganti kontrak visual.

Interface utama: browser ↔ server aplikasi (alur akun dan pembacaan profil); server ↔ MySQL (akun dan sesi/profil); UI autentikasi ↔ kerangka My Tasks melalui hasil sesi. Tidak ada fixture akun demo produksi. Data uji Playwright dibuat dan dibersihkan pada lingkungan uji terisolasi; tidak memerlukan adapter fixture ke backend karena P03 sudah membentuk backend nyata.

Tekanan metode: sesi dan kredensial menuntut penyimpanan server, hash satu arah dan pembatasan percobaan; pemisahan akun menuntut otorisasi pada permintaan, bukan sekadar penyaringan DOM; ketahanan simpan menuntut hasil DB yang eksplisit. Tidak ada workflow eksternal yang membenarkan queue/outbox. Detail hash, sesi, perlindungan permintaan, dan kontrak API menjadi desain ticket P03 dengan pembuktian keamanan pada gate M1.

## Handoff

M1 menyerahkan identitas sesi tepercaya, profil tersimpan, kerangka navigasi responsif, serta pola pengujian browser/backend. Paket berikutnya dapat memakai kontrak pemilik akun untuk tugas. Bila kontrak sesi/data berubah, refresh keputusan dan semua dependensi sebelum membuat ticket tugas.
