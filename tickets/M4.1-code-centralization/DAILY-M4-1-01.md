# DAILY-M4-1-01 — profil dan transaksi lokal repository akun

- State: `approved` setelah [CK-001 PASS](../../feedback/DAILY-M4-1-01/ck-001.md) pada code commit `ab08d71879621925a247606ff0ba477b26faa828`; batch 1; M4.1-P01, audit C-01/C-02. Otoritas: [set](README.md), [milestone](../../contexts/implementation/milestones/M4.1-code-centralization.md), [audit ulang](../../evidence/DAILY-M4-1-audit/audit-redo-001.md), D-01/08/10, M4 closeout dan `AGENTS.md`.
- Dependensi: M4 closeout pada kode `411fa099eef129d9b40b977c81850f062d8c60cb` dan konfirmasi pengguna atas skema/ERD/query C-01 tercatat pada audit ulang. Penerus: 03 mengonsumsi H-01 dan bukti owner; 02 mengonsumsi API M4 yang sama tanpa menunggu implementasi 01.
- Aktivasi: `active-in-this-ticket`. Reuse: RD-01/02 `extract-shared`, RD-05 `keep-local`. Legacy: `forbidden`. SQL: tidak ada `intended-migration`/`production-data`; fixture `ephemeral-test-setup`. Empty: tidak ada sesi valid → GET 401 dan tidak ada profil; akun baru → theme `light` dan profil tersaji; akun hilang saat update tetap gagal dan rollback.

## Outcome dan scope

Di `account-repository.js`, dua pembacaan row profil menggunakan satu mapper dengan output `{id:string,email:string,name:string,jobTitle:string,theme:'light'|'dark'}`. Proyeksi kolom SQL boleh dibagi hanya jika join/alias yang berbeda tetap jelas dan query tidak berubah semantik. Profil `createAccount` berasal dari input akun tersanitasi dan default `light`, bukan row yang memerlukan query baru. Lifecycle transaksi `createAccount`/`updateProfile` dipusatkan dalam helper **internal akun** hanya dengan kontrak begin, commit, rollback saat gagal, destroy bila rollback gagal, release bila dapat dipakai, dan error asli yang sama. Tidak ada export/helper global DB, perubahan API, route, skema atau task repository.

## Entrypoint, endpoint, handoff dan expected use path

Entrypoint: `app.js` GET `/api/profile` menerima hash cookie sesi yang diverifikasi, PATCH `/api/profile`/`theme` menerima payload tak tepercaya yang divalidasi `account-contract.js` dan `accountId` dari sesi; POST akun menerima registration yang divalidasi `auth.js`. Route memanggil `findSessionProfile`, `changeProfile`/`changeTheme`, dan `createAccount` dengan `pool`. Payload invalid tetap 400, tanpa sesi 401, DB gagal 503. Browser tidak memasok ID atau identifier SQL.

Endpoint: DTO JSON profil M4 untuk GET/PATCH dan registration, atau error/status M4 tanpa sukses parsial. Pembacaan PATCH berlangsung di transaksi yang sama; hasil commit tersedia ke `account-client.js`. H-01: producer 01/repository → `app.js` JSON → `account-client.js` dan ticket 02/03; schema DTO di atas, identitas akun dari sesi, tidak ada retry/fallback baru. UP-01: route akun → repository mapper/transaksi → MySQL → JSON → Settings pengguna. Bukti aktual wajib menelusuri route, helper, query, response dan dua akun; unit helper saja tidak cukup.

Jalur tunggal baru mengganti dua mapper row dan dua blok lifecycle transaksi di repository akun. GO menandai salinan lama hilang dan tidak meninggalkan wrapper kompatibilitas. Rollback task, validator auth/account dan policy UI tetap di owner masing-masing.

## Data, state dan invarian

Skema/ERD dan query yang dikonfirmasi lengkap di [set](README.md#skema-erd-dan-query-yang-disetujui). GET tetap join sesi valid pada `token_hash`; PATCH tetap `UPDATE accounts ... WHERE id = ?` dan SELECT akun dengan `accountId` dari sesi; prepared parameters tetap. Delete All `WHERE account_id = ?` dan discovery tidak berubah. SQL-01 `ephemeral-test-setup`: database disposable/isolated dari harness `tests/task-api-db.js`/`tests/db-integration.js`, migrasi 001–003, fixture dua akun dan cleanup; tidak ada seed/migration test dalam graph. Empty session/row dan DB fault tidak menciptakan DTO sukses. Setelah akun pertama dibuat, GET dengan sesi valid menampilkan DTO itu dan tema light.

SR-M41-01 `implement-now`: owner dari sesi, parameter terikat, rollback/release dan error tanpa hasil parsial (D-01/M4; ASVS authorization/API, NIST AC/SI). SR-M41-02 `preserve-seam`: `json-transport.js` dan policy 401 browser tetap. SR-M41-04 D-04 LAN/TLS `deferred-policy` M5. Metode transaksi yang dipilih adalah helper lokal untuk dua operasi dengan lifecycle sama; tidak menggabungkan task UTC/snapshot/owner. Pengecualian: tidak menambah query untuk profil pendaftaran.

## Acceptance criteria dan Review Contract

| AC / RC | Otoritas dan syarat PASS | Harness, bukti, larangan pengganti dan regresi |
| --- | --- | --- |
| AC-01 / RC-01 | Audit C-01: GET dan update memakai satu mapper row dengan DTO M4 identik; input registration/default light tetap terpisah; dua mapper lama tidak aktif. | Diff + inventaris definisi/caller + API/DB GET/PATCH/registration dua akun; response field/tipe dan query diperiksa. Unit mapper saja gagal. |
| AC-02 / RC-02 | C-02/SR-M41-01: create/update memakai satu lifecycle transaksi **akun**; commit hanya setelah pekerjaan sukses; rollback, destroy/release, error asli dan tidak ada sukses parsial pada fault. Task transaction tetap lokal. | Fault injection begin/work/commit/rollback dan inspeksi koneksi; DB disposable membandingkan sebelum/sesudah. Mock murni saja tidak membuktikan persistensi. |
| AC-03 / RC-03 | D-01/M4: ID akun selalu dari sesi, SQL values terikat, GET sesi invalid/kedaluwarsa 401, update akun hilang/fault gagal, profil dan tema akun lain utuh, Delete All/discovery tidak berubah. | API + MySQL dua akun, expired/revoked session, fault, diff query/migrasi dan hasil DB. Screenshot saja gagal. |
| AC-04 / RC-04 | D-10: `npm run lint`, `npm run format:check`, dan `npm run test:db` terarah lulus pada commit ticket dengan konfigurasi yang ada. | Log terpisah menyebut commit, command, exit code, fixture/cleanup dan scope. Bukti commit lama tidak menggantikan run kode berubah. |

Tidak ada perubahan DOM/CSS; UI-01 dari set hanya mengonsumsi DTO M4 yang dipertahankan. Bukti UI ticket 02/03 memeriksa profil yang tampil. GO mencatat jalur produksi UP-01, salinan yang hilang, query yang tetap, dan hasil negatif. CK menilai RC secara independen. Bila rancangan query/skema material berubah, hentikan dan tampilkan revisi skema/ERD/query untuk konfirmasi baru sebelum lanjut.
