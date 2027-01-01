# Architecture Overview — Daily

Keputusan transport M7: [D-04](decisions.md#d-04) dan Stack v5 memilih HTTP pada LAN yang sama melalui IPv4 laptop. [M7 closeout](../../checkpoints/DAILY-M7/close-001.md) menerima bind, perangkat kedua, UUID, pemulihan dan gate integrasi pada commit kode `a34e7e7a59df67e35455b68841aa63aeed050aba`. Rujukan HTTPS serta pekerjaan P01–P03 yang masih menunggu di handoff lama di bawah adalah historis.

## Arah M6 setelah M5

Status pelaksanaan: [M6 achieved](../../checkpoints/DAILY-M6/close-001.md) pada commit kode `6fa015827d2ee87e5791ffb1ef4a94aab5bcf645`. Peta owner browser/HTTP/test dan CSP enforced yang telah ditinjau ada pada [06 GO](../../checkpoints/DAILY-M6-06/go-001.md) dan [06 CK PASS](../../feedback/DAILY-M6-06-ck-001.md); paragraf berikut mempertahankan arah perencanaan pada baseline M5.

`observed` pada [audit M6](../../evidence/DAILY-M6-audit/baseline.md), kode commit `3e449d01d4c63d622acabe5e1617ec33c0473584`: browser, HTTP dan test telah memiliki kontrak hidup M1–M5 tetapi beberapa entry/coordinator mencampur owner. `proposed` pada [M6](milestones/M6-structure-csp.md): pisahkan batas akun/sesi, task/discovery, shell dan infrastruktur HTTP; pertahankan browser→Express→MySQL dengan `account_id` dari sesi server. Repository tetap owner data domain dan pemindahannya menunggu gate D-15. Test fixture disposable menjadi batas verifikasi bersama tanpa mengubah perilaku data. Policy CSP dimiliki batas HTTP, sedangkan CSS class menghilangkan tiga inline style UI; Report-Only mendahului enforce sesuai D-16. Ini tidak mengubah stack atau produk. M7-P03 mengonsumsi hasil regresi M6; M7-P01/P02 tetap menangani HTTPS dan operasi.

## M5 planning contract — compact list and routable task lifecycle

`user-intent` and `observed`: [M5 context](milestones/M5-task-cards-routes.md) proposes compact cards and separate `/`, `/new`, `/:id`, and `/:id/edit` browser routes; `POST /delete` accepts selected IDs after modal confirmation on `/` or `/:id` in the existing HTML/CSS/JavaScript shell. The user confirmed that each Low/Medium/High priority gets a card color in both light and dark themes and requested a short detail excerpt in the card middle, one unlabeled start-left/due-right header date row, and relative modified time in the footer. The top row puts the selection checkbox at left and right-aligns adjacent badges in order conditional Overdue, To Do/Done, then priority. The list proposes `Check all`, `Uncheck all`, `Delete`, and `Done`; selection never changes status by itself. The detail route offers Done for a To Do task; new/edit no longer offer direct status editing. The user confirmed one reusable confirmation modal for dirty-form departure and destructive task actions; P03B owns it and P03C consumes it for delete. The New button uses the existing theme-specific primary contrast token. The selected preview's six priority fills and P01's 10 px badge adjustment are planning targets, with live-app verification assigned to P02/P04; the code checkout is clean at the M4.1 commit. M5 bounds a safe noninteractive text excerpt, with full rich content on the view route. The live backend already supplies `content`, start/due dates and `updatedAt` in its account-owned task list and single-task JSON; no schema or list-query change is proposed. D-12 is confirmed for existing reads, single-task status, and selected-task bulk deletion. D-13 is confirmed for the bounded, account-scoped multi-ID Done update with no schema change. Shared shell, discovery, transport, Delta, calendar, validation and theme owners remain. Direct loading and browser history must be supported by the route delivery decision. The [P01 closure](../../evidence/M5-P01-preview-fit/closure.md) fixes preview-level sizing and route/modal outcomes; live-app acceptance remains P02–P04.

Repository kode: `https://github.com/mission-fsd-22/to-do-list`; commit rekonsiliasi M2.1: `7e511fc6b3c062bcab434b1cd126508446bb634d`. Bagian M1 dan perencanaan sesudah M1 di bawah mempertahankan dasar historis `3808dcbed881e5029e764fca60479b4723c9b9dd`.

## Keadaan setelah M3.1

`observed`: [closeout M3.1](../../checkpoints/DAILY-M3-1/close-001.md) pada commit `9dce8dcf1726275c0c3c783d69e0d4ea7d2a2d6f` menempatkan hari/batas tengah malam perangkat di `src/ui/local-calendar.js`, dipakai editor dan discovery. Descriptor field discovery di `src/task-discovery-fields.js` dipakai validator dan repository server. Skema, semantik query, API, dan hasil UI M1–M3 tetap; M4 mempertahankan owner tersebut pada jalur yang tersentuh Settings/tema/Delete All, M7 memeriksanya bersama seluruh produk. Pada saat handoff M3.1, D-08 dan D-04 masih terbuka; M4 kemudian mengonfirmasi D-08 dan D-04 tetap deferred untuk M7.

## Keadaan setelah M4

`observed`: [M4 closeout](../../checkpoints/DAILY-M4/close-001.md) pada integrated commit `411fa099eef129d9b40b977c81850f062d8c60cb` menambahkan dan membuktikan Settings/profil/tema/Delete All pada batas yang disetujui, sambil mempertahankan satu owner JSON transport, scrim, kalender lokal dan descriptor discovery. D-08 kini confirmed; D-04 tetap deferred untuk M7.

## Keadaan setelah M2.1

`observed`: [closeout M2.1](../../checkpoints/DAILY-M2-1/close-001.md) dan kode pada commit rekonsiliasi menunjukkan M1 akun/sesi/shell serta M2 tugas telah berjalan pada localhost. Transport JSON browser dimiliki `src/ui/json-transport.js` dan dipakai klien akun/tugas; kontrak rincian Delta browser dimiliki `src/ui/task-rich-content.js` dan dipakai editor/daftar; ekspresi transisi `completed_at` memiliki satu owner di `src/task-repository.js`; scrim memiliki satu token di `src/ui/daily.css` yang dipakai drawer/editor/dialog hapus. M2.1 tidak menambah skema, route atau kemampuan M3/M4. Pemilik modul akun, tugas, shell dan kebijakan error lokal tetap pada batasnya.

M3 memperluas pembacaan daftar melalui task-client dan menjaga row/preview M2; M4 memperluas Settings/profil dan token tema tanpa menyalin transport atau scrim; M7 memeriksa empat seam tersebut bersama alur produk, operasi dan perangkat kedua. Pengguna telah memilih tanggal lokal tiap perangkat untuk D-07 dan menyetujui skema/ERD M3 tanpa perubahan struktur; query M3 memakai tanggal perangkat sebagai kriteria tak tepercaya dan tetap memaksa pemilik dari sesi. Pekerjaan data M4 menunggu D-08 dan persetujuan skema/ERD. D-04 tetap memblokir pembuktian LAN M7. Ini handoff owner yang sudah ada.

## Produk akhir dan batasnya

`documented`: Daily adalah ruang kerja tugas pribadi responsif untuk pemilik akun. Alur akhir mencakup daftar/masuk/keluar, profil dan tanggal, buat/ubah/selesaikan/hapus tugas dengan rincian Quill Delta, pencarian dan tampilan waktu, pengaturan profil dan tema, serta data yang dapat dibuka kembali dari perangkat lain. Dua akun bekerja serentak pada data masing-masing. Penerimaan akhir memeriksa alur, pemisahan akun, data tersimpan, dan layar desktop/mobile. Dasar: [Project v4](../project/project-v4.md) dan [Stack v4](../stack/stack-v4.md).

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

## Rekonsiliasi repository setelah M1

`observed` pada commit kode `3808dcbed881e5029e764fca60479b4723c9b9dd`: aplikasi Node/Express, migrasi MySQL akun/sesi, endpoint daftar/masuk/profil baca/keluar, UI akses dan My Tasks kosong, serta uji backend/Playwright sudah ada. Ini mengubah klasifikasi perencanaan berikutnya menjadi `hybrid`: batas akun/sesi dan shell localhost adalah kode nyata yang harus dipertahankan; tugas, Settings, dan bagian prototipe lainnya masih belum diimplementasi. Klasifikasi greenfield di atas adalah sejarah saat M1 direncanakan, bukan deskripsi repo saat ini. Tidak ditemukan skema tugas atau data tugas produksi di kode yang diinspeksi; keberadaan data pengguna pada instalasi nyata tetap `unknown`.

| Batas kini | Pertahankan / perluas | Pemilik dan konsumen berikutnya |
| --- | --- | --- |
| `src/app.js`, `src/auth.js`, `src/account-repository.js`, `src/migrations/001_accounts.sql` | Sesi server, cookie dan asal permintaan, akun/profil baca, MySQL otoritatif; perluas kontrak akses yang selalu dibatasi pemilik. | Akun M1 → tugas M2, discovery M3, Settings M4, jaringan M7. |
| `src/ui/index.html`, `daily.css`, `daily.js`, `account-client.js` | UI sambutan/daftar/masuk, shell, profil/tanggal dan empty state. Ganti hanya placeholder area tugas saat paket M2/M3 mengaktifkannya. | Shell M1 → editor/daftar M2, toolbar M3, Settings M4. |
| `tests/*`, `playwright.config.js`, `eslint.config.js`, `package.json` | Uji sesi/DB dan entrypoint lint/format/Chromium tetap berlaku; perluas skenario, jangan menimpa bukti M1. | Paket kode dan gate M2–M4.1 serta M7; nilai M5/M6 saat scope dibuat. |
| Prototipe `requirements/UI/daily-workspace-quill-v12.html` | Referensi tampilan/state/interaksi; `localStorage`, akun contoh dan CDN demo bukan sumber data aplikasi. | Setiap pemilik UI membandingkan bagian scope ticket pada data sepadan. |

## Bentuk implementasi sesudah M1

`documented` oleh Project/Stack: tugas, rincian Delta, profil dan preferensi harus bertahan lewat backend dan MySQL; browser tidak memegang identitas atau data otoritatif. `inferred` dari kode kini: kontrak sesi yang sudah berjalan menjadi pintu masuk bersama untuk endpoint tugas/Settings. Perubahan state hanya dianggap berhasil setelah respons simpan DB; kegagalan tidak boleh memalsukan keberhasilan UI. Setiap baca, ubah, status dan hapus memakai akun sesi sebagai pemilik, bukan ID akun dari browser. Delete All terbatas pada akun sesi dan semua status.

M2 menetapkan bentuk tugas dan menghubungkan editor/daftar ke data nyata. M3 menambahkan semantik view waktu serta query/filter/pager pada daftar M2. M4 menambahkan Settings; M3 dan M4 paralel aman setelah M2 karena keduanya menggunakan kontrak tugas, dengan verifikasi tema bersama saat integrasi. M7 menyatukan bukti dan menutup D-04 sebelum akses jaringan. Backup/restore MySQL diuji sebelum serah. Tidak ada queue atau workflow eksternal: permintaan sinkron dan transaksi DB yang tepat cukup untuk perubahan lokal ini; batas transaksi dan kesalahan ditentukan pada ticket dari invariant paket.

Wilayah UI berulang yang perlu dibandingkan saat ticket set: shell/nav/header/profil dan token gaya M1 dipakai oleh My Tasks dan Settings dengan judul, aksi New task, dan nav aktif yang berbeda; daftar tugas M2 menjadi konsumen discovery M3; dialog/editor M2 berbagi tema dengan daftar/Settings. Ini calon batas bersama berdasar peran dan konsumen, bukan perintah untuk membuat API komponen tertentu. Validasi tanggal/status/Delta, aturan pemilik, state Done, serta token tema adalah kontrak yang memperoleh lebih dari satu konsumen; ticket set memutuskan lokasi dan bentuk reuse dari kode aktual.

Riset yang mengubah batas: inspeksi repo menunjukkan M1 adalah batas hidup sehingga M2 harus menjaga sesi dan MySQL yang ada; Project/Stack menetapkan Quill Delta dan hari lokal prototipe, tetapi kesetaraan kalender antar perangkat belum diputuskan untuk M3; lingkungan TLS/sertifikat perangkat kedua belum ada untuk M7. Jangan mempromosikan asumsi tersebut menjadi keputusan implementasi tanpa bukti/gate di [decisions.md](decisions.md).
