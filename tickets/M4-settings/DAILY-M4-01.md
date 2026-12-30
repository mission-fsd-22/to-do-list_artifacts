# DAILY-M4-01 — API profil, tema dan Delete All akun sesi

- State: `awaiting_review` after [GO-001](../../checkpoints/DAILY-M4-01/go-001.md); batch 1; milestone M4-P01; baseline kode `9dce8dcf1726275c0c3c783d69e0d4ea7d2a2d6f` di `https://github.com/mission-fsd-22/to-do-list`.
- Authority: [M4](../../contexts/implementation/milestones/M4-settings.md), [set/skema disetujui](README.md#kontrak-skemaerdquery-yang-disetujui), Project v4, Stack v4, D-01/06/08/10 dan `AGENTS.md` kode. Dependensi: M1 sesi/profil, M2 tugas, M2.1 transport seam, persetujuan pengguna. Successor: 02 memakai H-M4-01; 03 gate.
- Activation: `active-in-this-ticket`. Reuse: RD-M4-01/05. Legacy: `forbidden` untuk storage browser/akun demo atau route mutasi ganda. SQL: `intended-migration` 003 dan `ephemeral-test-setup`, tanpa production-data seed. Empty: ES-M4-01.

## Outcome dan exact scope

Tambahkan kolom `accounts.theme` yang disetujui; perluas GET profil sesi; sediakan PATCH `/api/profile` untuk nama/jabatan, PATCH `/api/profile/theme` untuk tema, dan DELETE `/api/tasks` untuk semua tugas akun sesi. Owner: `src/account-repository.js` untuk profil/tema, `src/task-repository.js` untuk penghapusan tugas, `src/app.js` untuk route/otorisasi, dan kontrak validasi server di modul akun yang sesuai. Uji HTTP+MySQL nyata dengan dua akun. Tidak membuat Settings UI, export/import, akun demo, query discovery baru atau operasi LAN.

## Entrypoint

Caller adalah `account-client.js`/Settings 02 melalui HTTP. GET `/api/profile` memakai cookie sesi yang dibaca `profileForRequest`; PATCH `/api/profile` menerima JSON `{name:string,jobTitle:string}`, PATCH `/api/profile/theme` menerima `{theme:'light'|'dark'}`, dan DELETE `/api/tasks` tidak menerima account ID dari browser. Semua input browser tak tepercaya; server memangkas dan memvalidasi nama/jabatan nonkosong sesuai batas `VARCHAR(160)`, theme allowlist, JSON/content type, same-origin dan sesi. Invalid → 400 `validation_error` dengan field, sesi absen → 401, origin salah → 403, DB gagal → 503. Akun diambil dari sesi valid saja.

## Endpoint dan H-M4-01

GET profil dan mutasi berhasil mengembalikan profil JSON `{id:string,email:string,name:string,jobTitle:string,theme:'light'|'dark'}`; email tidak berubah. Delete All berhasil mengembalikan HTTP 204 tanpa body, juga bila 0 row. H-M4-01 menyerahkan bentuk JSON/status/error ini ke klien 02 lewat HTTP `requestJson`; identitas `id` hanya hasil server, bukan input otoritas. Sukses profil/tema terjadi setelah commit MySQL; kegagalan tidak memberi state berhasil. Delete All selesai setelah DELETE owner-scoped commit. Pengulangan DELETE aman dengan 204, tidak menghapus akun/sesi dan tidak mengubah tugas akun lain. Aktivasi dibuktikan route pada komposisi `createApp`, request HTTP bersesi dan verifikasi DB, bukan tes helper saja.

## Expected use-path dan true path

`UP-M4-01`: sesi cookie → `app.js` profile/mutation routes → validator server + `profileForRequest` → owner repository → MySQL → HTTP response → `account-client.js` 02. True path: satu query owner per operasi dengan account ID dari sesi; hapus jalur duplikat/fallback jika muncul. GET profil M1 tetap satu endpoint yang diperluas. `task-discovery-fields.js` dan query M3 tidak berubah. H-M4-01 adalah handoff langsung ke 02; 03 hanya memeriksa integrasinya.

## SQL, first use dan invariants

SQL-M4-01 `intended-migration`: 003 menambah `accounts.theme ENUM('light','dark') NOT NULL DEFAULT 'light'` dan didaftarkan pada `src/migrate.js`; data lama menjadi light. SQL-M4-02 `ephemeral-test-setup`: skema/akun/tugas disposable di harness tes DB, teardown setelah uji; bukan migrasi/seed graph. Inventaris GO/CK membuktikan 001/002 tidak diubah dan tidak ada test-only migration. Query GET profil join sesi-akun menambah theme; update profil/tema `WHERE accounts.id = ?` dari sesi; Delete All `DELETE FROM tasks WHERE account_id = ?` tanpa status predicate. Skema/ERD lengkap dan kardinalitas ada di set; query discovery dan indeks unchanged.

`ES-M4-01`: akun baru/akun lama tanpa tugas memiliki theme light, profil nyata, dan Delete All 204 dengan 0 row. Tidak membuat task tersembunyi. Setelah task pertama M2 dibuat, DELETE menghapusnya dan discovery M3 kembali kosong. Dua akun, task TODO/DONE, ID asing di body/query, invalid profile/theme, tanpa sesi, origin salah, kegagalan DB dan pengulangan DELETE adalah kasus wajib. Kegagalan mutasi tidak boleh mengubah profil/tema yang terlihat sebagai berhasil.

## Security readiness dan metode

SR-M4-01 `implement-now`: semua baca/ubah berdasarkan akun sesi; bukti dua akun dan tanpa sesi (D-01, ASVS authorization/OWASP broken access control, NIST AC). SR-M4-02 `implement-now`: validasi input, SQL bind dan same-origin mutasi mengikuti `app.js` (D-01/06, ASVS input/API, NIST SI). SR-M4-03 `implement-now`: Delete All owner-scoped dan hasil commit/error jujur (Project v4/M4). SR-M4-04 `preserve-seam`: browser tidak menjadi otoritas identitas/tema, sesi M1 tetap. D-04 deferred ke M5. Metode transaksi dan uji DB failure dipakai bila dibutuhkan agar outcome tidak dilaporkan sukses sebelum DB berhasil; tidak menambah queue atau fallback.

## Acceptance criteria dan Review Contract

| AC / RC | Authority/type; PASS iff | Harness, observasi, evidence; forbidden substitute dan regresi |
| --- | --- | --- |
| AC-01 / RC-01 | Persetujuan skema/D-08: migrasi 003 menambah tepat theme dengan default light; existing account/profile kembali light | Disposable MySQL migrasi ulang dan inspeksi schema/migration inventory; evidence GO SQL/DB log. Unit-only atau seed test migration dilarang; regresi 001/002. |
| AC-02 / RC-02 | D-01/Project v4/SR-M4-01: GET profil dan mutasi nama/jabatan/theme hanya akun sesi, validasi invalid/401/403, hasil tersimpan setelah login/reload | HTTP+MySQL dua akun, cookie sah/absen, origin salah, payload invalid, DB gagal; evidence response + rows. Mock repository saja dilarang; regresi sesi/profil M1. |
| AC-03 / RC-03 | Project v4/M4/SR-M4-03: Delete All menghapus TODO dan DONE akun aktif saja, 0 row idempoten, gagal DB tidak sukses | HTTP+DB dua akun, query count sebelum/sesudah, ulang, 401/403/503; evidence logs/rows. DELETE tanpa akun atau hanya status tertentu dilarang; regresi single-task CRUD/discovery M2/M3. |
| AC-04 / RC-04 | D-01/06/SR-M4-02: JSON input tervalidasi, SQL parameter, same-origin dan owner predicate tidak dapat dilewati browser | Adversarial HTTP invalid/foreign ID/theme/oversize + code trace; evidence status/DB unchanged. Client validation saja dilarang; regresi auth/errors. |
| AC-05 / RC-05 | D-10: lint, format, API/DB tests pada file berubah lulus dengan konfigurasi repo | `npm run lint`, `npm run format:check`, `npm run test:db` atau scoped equivalent yang tetap membuktikan jalur nyata; log GO. Functional-only dilarang; legacy baseline D-10. |

Setiap RC adalah `PASS iff` hasil di kolom tengah dan bukti kolom kanan terpenuhi pada commit ticket; cek langsung juga mencatat endpoint H-M4-01 dan tidak ada fallback. Persyaratan API lintas akun memakai DB disposable dan cleanup. Error UI/screenshot milik 02.

## Validation dan hard stop

GO mencatat route/verb H-M4-01, migration inventory, code locations, HTTP+DB evidence dan source commit. CK menelusuri actual use path dari `createApp` hingga MySQL/response. Jika rancangan kolom, relasi atau query owner berubah material dari persetujuan, berhenti dan tampilkan revisi untuk persetujuan baru. Prasyarat MySQL disposable sudah memiliki pola di `tests/task-api-db.js`; jika tidak tersedia saat GO, laporkan bukti terblokir, jangan ganti dengan mock.
