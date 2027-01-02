# M6 — batas modul dan Content Security Policy

Status: `achieved` pada commit kode `6fa015827d2ee87e5791ffb1ef4a94aab5bcf645`; lihat [M6 closeout](../../../checkpoints/DAILY-M6/close-001.md), [ticket set](../../../tickets/M6-structure-csp/README.md), dan [06 CK PASS](../../../feedback/DAILY-M6-06-ck-001.md). Peta kandidat di bawah adalah rekam perencanaan pada baseline kode `3e449d01d4c63d622acabe5e1617ec33c0473584`, bukan status pelaksanaan saat ini. D-15 telah dikonfirmasi untuk P05 tanpa perubahan query. Sumber perencanaan: [audit M6](../../../evidence/DAILY-M6-audit/baseline.md), [M5 closeout](../../../checkpoints/DAILY-M5/close-001.md), [Project v4](../../project/project-v4.md), [Stack v4](../../stack/stack-v4.md), [keputusan](../decisions.md), [verifikasi](../verification.md), dan `C:/Workspace/to-do-list/AGENTS.md`.

## Hasil yang dituju

`documented`: Daily adalah workspace tugas pribadi responsif dengan akun/sesi, task milik akun, discovery, Quill Delta, Settings dan tema tersimpan. Browser memakai HTML/CSS/JavaScript, Express melayani API, dan MySQL lokal menyimpan data. M5 sudah membuktikan card, route, tindakan dan modal pada localhost; M7 masih perlu jaringan HTTPS, perangkat kedua dan operasi. `observed` dalam audit: modul UI/server dan fixture test saat ini masih padat, tiga atribut `style=` produksi melanggar probe `style-src-attr 'none'`, dan server belum mengirim CSP. `proposed`: M6 membuat kepemilikan modul lebih jelas dan menerapkan CSP yang terbukti cocok dengan alur aplikasi, sambil mempertahankan perilaku M5. Tanpa M6, M7 tetap dapat menilai fitur, tetapi tidak memiliki baseline CSP enforced atau struktur owner yang teruji setelah reorganisasi.

Klasifikasi `hybrid`: kode M1–M5 dan data/API localhost sudah menjadi batas hidup; prototipe HTML adalah acuan UI, bukan aplikasi/data produksi. M6 tidak menambah fitur, halaman, library, DB, query, endpoint atau perubahan visual yang disengaja. `requirements/UI/daily-workspace-quill-v12.html` tetap utuh. Perbedaan card/route M5 yang telah disetujui tetap berlaku.

## Batas arsitektur dan preservasi

| Area | Keadaan teramati → arah usulan | Kontrak yang dipertahankan |
| --- | --- | --- |
| Browser | `task-client.js` menggabungkan route/history, task action, request dan dirty draft; `daily.js/css` menggabungkan auth, shell, Settings; `account-client.js` menggabungkan sesi dan Settings. Pisah owner menurut area hanya pada seam yang teruji. | Satu bootstrap, satu profil/sinyal session loss, stale-response generation, draft/Back/Forward, konfirmasi sebelum mutasi, route M5 dan tampilan sumber yang masuk scope. |
| HTTP | `src/app.js` menggabungkan static/health, origin/session, akun, tugas dan fallback. Usulan komposisi app + router domain/middleware terarah. | Urutan middleware, status/error, cookie, origin, `/delete`, direct routes dan otorisasi. Tidak membuat HTTP handler baru sebagai fitur. |
| Data | Repository akun/tugas dan descriptor discovery tetap owner domain; lokasi file dapat ditata setelah gate data. | Sesi server menentukan `account_id`; SQL, transaksi, filter, sort, paging, status, delete dan hasilnya tidak berubah. |
| Test | Setup disposable MySQL berulang dan spec Chromium besar; usulan fixture dan spec per alur. | Isolasi dua akun, cleanup, lifecycle server, source/current capture, gate serial bila berbagi DB. Tidak mengubah skenario atau SQL fixture tanpa gate baru. |
| CSP | Tiga inline style produksi dan tidak ada header CSP; asset Quill same-origin. Usulan CSS class, Report-Only lalu enforce. | Tidak memakai `unsafe-inline`/`unsafe-eval`; tidak mengubah konten pengguna menjadi string HTML; Quill/Delta tetap berfungsi. Trusted Types belum menjadi scope enforced M6. |

Peta lokasi audit (`src/platform`, `src/http`, `src/account`, `src/task`, `src/ui/auth|shell|settings|tasks`) adalah usulan owner, bukan kontrak nama file. `server.js`, `migrate.js`, `migrations/` dan `ui/index.html` dapat tetap sebagai entry/static root. Setiap pemindahan harus memetakan path lama→baru untuk import, `package.json`, test, URL module/CSS, `express.static` dan `/vendor/quill/`; URL 200/404 dibuktikan. Hindari direktori shared umum tanpa konsumen nyata. `task-list`, discovery, confirmation, kalender lokal, rich content, JSON transport dan settings result tetap owner yang telah mempunyai konsumen.

## Jejak UI sumber → owner → penerimaan → bukti

Kontrak bersama shell, token tema, navigasi dan drawer berlaku pada My Tasks/list/new/detail/edit dan Settings; variasi header New/nav aktif/route mengikuti M5. Ticket set kelak memilih hanya baris yang benar-benar disentuh paket, lalu mengunci state dan capture yang sepadan.

| Bagian sumber dan state | Calon pemilik / dependensi | Penerimaan dan bukti Chromium |
| --- | --- | --- |
| Sambutan, daftar, masuk: kosong, input, validasi/error | Auth view/client; token dan session bootstrap bersama | Copy, jarak, fokus dan kesalahan setara; tiga inline style menjadi CSS class dengan computed style setara. Source/current 390/1440 px, tema bila relevan. |
| Shell My Tasks/Settings: sidebar, header, profil, drawer, tema | Shell view/styles, Settings view/client; satu profil dan token bersama | Satu shell lintas route, focus/inert drawer dan breakpoint 700/701 px; source/current desktop/mobile light/dark. |
| List, filter dan card: kosong/berisi/terpilih, popup, rentang invalid, pager | Workspace coordinator; list/discovery tetap owner; shell dan kalender lokal dependency | Card M5 dan filter/count/selection tetap; source/current untuk bagian sumber dan referensi M5 untuk beda sengaja pada 320/390/700/701/1280 px sesuai perubahan. |
| New/edit/detail, dirty/Delete dialog: valid/invalid, Quill gagal, 401/404, cancel/confirm | Workspace route/action, editor dan confirmation; shell, rich content, task API dependency | Draft/history/konfirmasi dan Delta tetap; direct route/Back/Forward, mobile/desktop, CSP violation events dan screenshot keadaan sepadan. |

## Execution-planning map — kandidat, bukan ticket

Semua paket menelusuri kebutuhan Project v4 akan alur tugas yang stabil, isolasi akun dan UI responsif; M6 terutama menurunkan risiko regresi sebelum penerimaan M7. Fixture produksi/adapter pengganti: `not applicable` untuk semua paket; fixture disposable test tetap hanya data uji.

| ID | Hasil, batas dan eksklusi | Dependensi dan interface; preservasi | Bukti penerimaan dan handoff |
| --- | --- | --- | --- |
| `M6-P01` | Bekukan matriks owner, path lama→baru, state UI dan CSP sink/header; putuskan seam kecil berdasar audit. Tidak mengubah kode. | M5 closeout (`preservation prerequisite`); audit A-00–06/C-01–07/CSP-01–04. | Matriks source→owner→AC→bukti, daftar import/asset, kebijakan CSP kandidat dan daftar alur probe; handoff ke P02–P06. |
| `M6-P02` | Pindahkan inline style ke CSS class dan jalankan policy Report-Only pada alur nyata; belum enforce. | P01 (`sequence`); auth/shell/theme, HTTP header, Quill dan API browser. | Computed style/screenshot sepadan, daftar violation per alur, tidak ada user data di HTML sink; handoff policy terkoreksi ke P06. |
| `M6-P03` | Ekstrak fixture disposable DB/server dan pecah spec Chromium berdasarkan alur tanpa mengubah test contract. | P01 (`sequence`); test↔server/DB, hasil M5. Paralel aman dengan P02 setelah P01; jangan paralel menjalankan suite pada DB yang sama. | Gate lama tetap lulus, cleanup dan account isolation terbukti, source/current capture dapat ditelusuri; handoff gate per owner ke P04/P05/P06. Perubahan SQL fixture memerlukan gate revisi. |
| `M6-P04` | Reorganisasi browser menurut auth/shell/Settings/task; pisah coordinator route/history/action/request pada seam A-01. Editor detail dipisah hanya jika perlu dan terbukti. | P01+P03 (`sequence/verification prerequisite`); P02 bila CSS yang sama disentuh (`interface prerequisite`); browser↔API, Quill, static assets. | Route/history/dirty/401 dan seluruh area UI terdampak setara; import/URL asset lulus; handoff owner browser ke P06. |
| `M6-P05` | Reorganisasi HTTP/account/task/platform dan router/middleware; pemindahan repository hanya sesudah konfirmasi skema/ERD/query. Tidak mengubah query. | P01+P03 (`sequence/verification prerequisite`), gate data `D-15` (`decision gate`); server↔session↔repository↔MySQL. Paralel aman dengan P04 setelah prasyarat, kecuali kontrak/static path yang disentuh bersama. | API/DB, status/error/cookie/origin/account isolation dan URL 200/404 sama; handoff owner server ke P06. |
| `M6-P06` | Ekstraksi kecil hanya C-02/03 yang terbukti, enforce CSP setelah laporan bersih, gate integrasi. Tidak menerapkan Trusted Types. | P02+P04+P05 (`verification prerequisite`); P03 menyediakan gate; UI/HTTP/vendor Quill. | `npm run lint`, `npm run format:check`, `npm test`, `npm run test:db`; no relevant CSP violations pada auth, shell, Settings, list, editor, dialog; regression M5 dan capture; handoff ke M7-P03. |

Graf: `M5 closeout → P01 → {P02,P03}`; `P01+P03+P02[seam CSS] → P04`; `P01+P03+D-15 → P05`; `P02+P04+P05 → P06 → M7-P03`. P02/P03 paralel aman; P04/P05 dapat paralel setelah prasyarat bila static path dan app/browser interface disepakati. D-15 telah dikonfirmasi untuk scope P05 yang tidak mengubah query. Paket UI tidak diperluas ke halaman lain hanya karena prototipe memilikinya.

## Gate data yang perlu konfirmasi

`observed` dari migrasi 001–003 dan [audit](../../../evidence/DAILY-M6-audit/baseline.md#batas-data-untuk-m6):

| Tabel saat ini | Kolom dan tipe relevan | Kunci/relasi |
| --- | --- | --- |
| `accounts` | `id BIGINT UNSIGNED`, `email_normalized VARCHAR(320)`, `name/job_title VARCHAR(160)`, `password_hash VARCHAR(255)`, `theme ENUM('light','dark')`, `created_at/updated_at TIMESTAMP(3)` | PK `id`, UNIQUE email; tema default light |
| `sessions` | `id BIGINT UNSIGNED`, `token_hash BINARY(32)`, `account_id BIGINT UNSIGNED`, `expires_at/revoked_at/created_at TIMESTAMP(3)` (`revoked_at` nullable) | PK `id`, UNIQUE token; FK account→accounts ON DELETE CASCADE, indeks account dan expiry |
| `tasks` | `id BIGINT UNSIGNED`, `account_id/modified_by_account_id BIGINT UNSIGNED`, `title VARCHAR(255)`, `priority ENUM('LOW','MEDIUM','HIGH')`, `status ENUM('TODO','DONE')`, `start_date/due_date DATE NULL`, `content JSON`, `created_at/updated_at TIMESTAMP(3)`, `completed_at TIMESTAMP(3) NULL` | PK `id`, kedua FK→accounts, indeks `(account_id,updated_at,id)` |
| `schema_migrations` | `version VARCHAR(100)`, `applied_at TIMESTAMP(3)` | PK version |

```mermaid
erDiagram
  accounts ||--o{ sessions : owns
  accounts ||--o{ tasks : owns
  accounts ||--o{ tasks : last_modified_by
```

`confirmed` untuk M6-P05: **tidak ada perubahan struktur** dan tidak ada SQL/semantik query baru. Baca profil tetap melalui sesi valid dan akun terkait. Baca task/detail/discovery tetap memakai `tasks.account_id` dari sesi, filter/sort/paging M3 dan tanggal lokal D-07. Status/delete tetap memakai owner dan predikat ID/status M5 D-12/D-13. P05 hanya memindah lokasi repository tanpa mengubah query. Pengguna mengonfirmasi skema, ERD dan invariansi ini setelah ditampilkan dalam percakapan. Bila fixture, proyeksi, filter, sort, transaksi atau SQL berubah, revisi rancangan dan minta konfirmasi lagi sesuai `AGENTS.md`; persetujuan M5 tetap hanya berlaku untuk scope M5.

## Keputusan, risiko dan exit

`D-15` (confirmed untuk batas data M6) mengikat reorganisasi dan gate data; `D-16` (proposed, dievaluasi P02 sebelum enforce) mengikat urutan Report-Only→enforce tanpa unsafe source. Probe audit berhasil untuk Quill dasar, tetapi tidak membuktikan seluruh mode; pengujian format/checklist/divider/detail read-only/gagal asset dan seluruh `innerHTML` sink adalah syarat P06. Risiko utama: path asset rusak, session/error drift, draft hilang, fixture DB bocor, atau CSP menghalangi Quill. Setiap paket dapat ditahan/revert secara lokal pada commit sebelum refactor; jangan lanjut ke enforce bila violation relevan belum nol. Baseline audit adalah bukti discovery, bukan PASS implementasi.

M6 `achieved` hanya bila P01–P06 yang dipilih dalam ticket approved lulus, data gate terpenuhi untuk P05, CSP enforced terbukti pada alur scope, regresi UI/API/DB dan gate kualitas lulus pada commit implementasi yang sama, serta source→owner→AC→bukti dan beda sengaja tercatat. Jika gagal: rework paket pemilik atau revisi scope/keputusan; M7-P03 tidak menganggap M6 selesai. M7-P01/P02 tetap memiliki gate HTTPS perangkat kedua dan backup/restore sendiri; M6 tidak menyelesaikan D-04.
