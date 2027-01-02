# DAILY-TS-M4-1 — sentralisasi terarah M4.1

- Status: `achieved` setelah [M4.1 closeout](../../checkpoints/DAILY-M4-1/close-001.md); ketiga ticket `approved` dengan CK-001 `PASS` pada code commit terintegrasi `703343e3e552ed944153b86adeb163430e388c3b`; revisi v1. Milestone [M4.1](../../contexts/implementation/milestones/M4.1-code-centralization.md), kode dasar `411fa099eef129d9b40b977c81850f062d8c60cb`. Parent [M4 closeout](../../checkpoints/DAILY-M4/close-001.md). [Audit ulang efektif](../../evidence/DAILY-M4-1-audit/audit-redo-001.md) dan [output discovery](../../evidence/DAILY-M4-1-audit/discovery-redo-001.json) adalah ledger kandidat; audit awal tetap historis.
- Otoritas: [Project v4](../../contexts/project/project-v4.md), [Stack v4](../../contexts/stack/stack-v4.md), [Implementation Context](../../contexts/implementation/index.md), D-01/02/06/08/10, `AGENTS.md`. Pengguna mengonfirmasi skema/ERD dan rancangan query C-01 tanpa perubahan struktur pada percakapan audit ulang. Perubahan material harus ditampilkan dan dikonfirmasi kembali sebelum ticket/kode terkait berubah. Baseline UI `requirements/UI/daily-workspace-quill-v12.html` SHA-256 `FFAE583386983A9EC0784A55ADF6490032C354D430FD8740D5C8AEE0915383F4`.
- Kualitas: D-10 dan konfigurasi yang ada memiliki `npm run lint`, `npm run format:check`, `npm test` (Chromium), `npm run test:db`. Tidak ada setup alat baru. Log gate menyebut commit kode, command, exit code, fixture, dan path bukti.

## Registry dan urutan

| Ticket | Outcome pemilik | State | Dependensi | Batch |
| --- | --- | --- | --- | --- |
| [DAILY-M4-1-01](DAILY-M4-1-01.md) | Mapper profil row dan transaksi internal repository akun, C-01/C-02 | approved (CK-001 PASS) | M4 closeout; konfirmasi skema/ERD/query | 1 |
| [DAILY-M4-1-02](DAILY-M4-1-02.md) | Kontrak jenis hasil Settings dan token danger, C-08/C-03 | approved (CK-001 PASS) | M4 closeout; API M4 stabil | 2 |
| [DAILY-M4-1-03](DAILY-M4-1-03.md) | Gate integrasi dan audit owner akhir | approved (CK-001 PASS) | 01 dan 02 CK PASS | 3 |

01/02 dapat dikerjakan paralel pada kode dan kontrak; batch berurutan mengurangi benturan bukti. 03 adalah keputusan agregat tersendiri dan tidak memiliki kode aplikasi. Penggabungan C-01/C-02 dalam 01 memakai owner dan regresi repository akun yang sama. Penggabungan C-08/C-03 dalam 02 memakai owner Settings/shell dan pemeriksaan dua tema yang sama. Tidak ada ticket untuk C-04/05/06 `keep-local` atau C-07 `reuse-existing`.

## Skema, ERD dan query yang disetujui

**Sudah ada:** `accounts(id BIGINT UNSIGNED PK, email_normalized VARCHAR(320) UNIQUE, name/job_title VARCHAR(160), password_hash VARCHAR(255), theme ENUM('light','dark') NOT NULL DEFAULT 'light', created_at/updated_at TIMESTAMP(3))`; `sessions(id BIGINT UNSIGNED PK, token_hash BINARY(32) UNIQUE, account_id BIGINT UNSIGNED FK, expires_at/revoked_at/created_at TIMESTAMP(3), INDEX(account_id), INDEX(expires_at))`; `tasks(id BIGINT UNSIGNED PK, account_id/modified_by_account_id BIGINT UNSIGNED FK, title VARCHAR(255), priority ENUM('LOW','MEDIUM','HIGH'), status ENUM('TODO','DONE'), start_date/due_date DATE NULL, content JSON, created_at/updated_at TIMESTAMP(3), completed_at TIMESTAMP(3) NULL, INDEX(account_id,updated_at,id))`; `schema_migrations(version VARCHAR(100) PK, applied_at TIMESTAMP(3))`.

```mermaid
erDiagram
  accounts ||--o{ sessions : owns
  accounts ||--o{ tasks : owns
  accounts ||--o{ tasks : last_modified_by
```

**Usulan struktur:** tidak ada tabel/kolom/kunci/relasi/indeks/migrasi baru. **Query terdampak 01:** GET profil tetap membaca akun dari `sessions.token_hash` yang belum dicabut/belum kedaluwarsa; PATCH profil/tema tetap memakai `UPDATE accounts ... WHERE id = ?` dari sesi dan baca row dalam transaksi. Mapper row `{id:string,email,name,jobTitle,theme}` dibagi; proyeksi SQL boleh dibagi hanya jika dua bentuk join/alias tetap jelas dan identik. Profil `createAccount` dari input/default `light` tetap terpisah, tanpa SELECT baru. Parameter terikat; tidak ada ID browser. DELETE All dan discovery tidak berubah. Persetujuan percakapan audit ulang berlaku pada rancangan ini.

## Aktivasi, use path dan handoff

| ID | Jalur produksi → endpoint/efek → bukti yang diminta |
| --- | --- |
| UP-01 / H-01 | `app.js` GET/PATCH profil dan PATCH tema → `account-repository.js` mapper row + transaksi akun → MySQL → JSON profil → `account-client.js`/Settings; API/DB dua akun dan fault, inspeksi caller/SQL. Aktif di 01. |
| UP-02 / H-02 | `account-client.js` bootstrap/mutasi Settings → `daily.js.setState` menerima hasil berjenis → pesan/form/status visual → pengguna; Chromium sukses/validasi/gagal/401/refresh gagal. Aktif di 02. |
| UP-03 / H-03 | `daily.css` body light/dark → token danger → `.danger` dan `#settings #clear` di auth/Settings/task/filter/editor yang relevan; computed style + screenshot desktop/mobile dua tema. Aktif di 02. |
| UP-04 | Operator → discovery terikat commit + D-10 + ledger source/current → keputusan gate → closeout M4.1/M5. `not-applicable` runtime, di 03. |

H-01 adalah DTO profil M4 tanpa field baru; ID/email berasal dari server, theme `light|dark`, error 400/401/503 tetap. H-02 adalah kontrak internal hasil Settings dengan jenis eksplisit untuk sukses profil/tema/hapus, validasi dan failure; nama internal bebas, tetapi render/reset tidak boleh mengandalkan persamaan teks. Teks dan error tetap sesuai M4, policy request/401 tetap klien akun. H-03 adalah role CSS danger light `#b34d4d`, dark `#ef9999`; komponen mengonsumsi token, tidak mengubah role warna lain. P03 menerima bukti owner dan hasil perilaku P01/P02, bukan interface runtime baru.

## ReuseDecision dan metode

| ID / kind | Keputusan, bukti, owner dan konsumen |
| --- | --- |
| RD-01 `identifier-schema`/`data-access` | `extract-shared` C-01: dua row mapper di `account-repository.js:51–65,68–99` menghasilkan DTO sama. Owner 01, konsumen GET dan PATCH profil/tema. `createAccount` dari input/default bukan row mapper. |
| RD-02 `data-access` | `extract-shared` lokal C-02: `createAccount`/`updateProfile` mengulang lifecycle transaksi. Owner 01, dua operasi akun konsumen; error asli, rollback/destroy/release wajib sama. Jangan berbagi dengan task repository. |
| RD-03 `state-workflow`/`identifier-schema` | `extract-shared` C-08: literal `Profile saved.`/`All tasks deleted.` dipakai klien untuk hasil dan shell untuk policy visual/reset. Owner kontrak 02 pada state Settings; `account-client.js` memproduksi, `daily.js` mengonsumsi. Teks tetap konten UI, bukan identifier perilaku. |
| RD-04 `style-role` | `extract-shared` C-03: `#b34d4d` pada `.danger`/`#clear`, dark `#ef9999`; owner token `daily.css` 02, konsumen dua selector. `#30332e` punya role berbeda dan tetap terpisah. |
| RD-05 `state-workflow`/`predicate-validator`/`data-access` | `keep-local` C-04/05/06: kebijakan login/logout/Settings, validasi auth/account, dan transaksi akun/task berbeda trust/error/lifecycle. |
| RD-06 `integration-adapter`/`ui-region` | `reuse-existing` C-07: JSON transport, kalender, descriptor, rich content, scrim dan shell tetap owner sebelumnya. |

Metode: inventaris `rg --files src`, diff baseline, rerun `discover.mjs`, inspeksi semantik dan caller; verifikasi runtime di owner ticket serta gate final. Detektor klon tidak menggantikan review perilaku. Tidak ada abstraksi generik lintas domain atau state machine baru.

## UI source → owner → AC → bukti

Kontrak bersama adalah shell/nav/profil/tokens M1/M4; Settings menampilkan panel dan menyembunyikan New task, My Tasks memakai daftar/filter/editor M2/M3. 02 hanya mengubah state internal dan role danger, tanpa halaman/kontrol baru. Sumber tetap referensi, bukan file aplikasi.

| UI ID | Bagian source dan state | Owner → penerimaan → bukti |
| --- | --- | --- |
| UI-01 | `#settings/#username/#job/#accountEmail/#saveProfile`; kosong/berisi, validasi, sukses/gagal | `daily.js` + `account-client.js` 02; AC-01/02 → Chromium live desktop 1440×900/mobile 390×844, API nyata, screenshot source/current state sepadan; 01 AC-01 menjaga DTO. |
| UI-02 | `#theme`, `body.dark`, `.danger`, `#clear`; light/dark | `daily.css` 02; AC-03 → computed color dan screenshot Settings, error yang terdampak, dialog pada dua tema/viewport; catat beda sengaja. |
| UI-03 | `#clear/#tasks/#logout`; cancel/confirm, empty/filled, 401/503 | `daily.js`/`account-client.js`/`task-client.js` 02; AC-02/04 → Chromium dan API/DB dua akun; M4 owner task tetap. |
| UI-04 | My Tasks list/filter/editor/drawer dan scrim | Owner M2/M3/M2.1/M3.1 yang ada; 03 AC-02 → regresi terarah pada tema/error/drawer yang tersentuh; tidak memindahkan owner. |

Source `#export` tetap di luar scope Project v4. D-04 TLS/LAN/perangkat kedua tetap M5. Baseline source M4 yang immutable boleh dirujuk dengan hash/path; observasi aplikasi untuk UI yang berubah harus baru dan terikat commit. Tidak perlu menangkap ulang layar yang tidak terdampak.

## Readiness, blocker dan titik lanjut

Security readiness `applicable`: SR-M41-01 `implement-now` akun dari sesi, bound parameter, transaksi/error utuh (D-01/M4; ASVS authorization/API, NIST AC/SI) → 01 RC-02/03; SR-M41-02 `preserve-seam` JSON transport dan kebijakan 401 tiap klien → 02 RC-02/04; SR-M41-03 `preserve-seam` teks aman dan tema per akun → 02 RC-03/04; SR-M41-04 `deferred-policy` D-04 → M5. Tidak ada `planning-review-required`. Fixture DB adalah `ephemeral-test-setup` disposable dan dibersihkan; migrasi 001–003 tetap.

GO berikutnya: 01 atau 02. 03 baru eligible setelah keduanya CK `PASS`. Jika query/struktur, API shape, sumber UI, atau batas owner berubah material, hentikan ticket terdampak dan rekonsiliasi keputusan serta gerbang persetujuan.
