# M3.1 — audit sentralisasi terarah sesudah M3

- Audit baca saja terhadap kode commit `7b23f962f5433f7557a08aeaa7e66779ab4e2ca6`; worktree kode bersih. Semua DAILY-M3-01–04 telah CK `PASS` dan [closeout M3](../../checkpoints/DAILY-M3/close-001.md) kini tercatat. Audit awal mengidentifikasi closeout sebagai prasyarat; prasyarat itu telah terpenuhi tanpa mengubah kode M3.
- Otoritas: [Project v4](../../contexts/project/project-v4.md), [Stack v4/metode audit](../../contexts/stack/stack-v4.md#metode-audit-sentralisasi-kode-pasca-milestone), [M3](../../contexts/implementation/milestones/M3-task-discovery.md), [ticket set M3](../../tickets/M3-task-discovery/README.md), [gate M3](../../feedback/DAILY-M3-04-ck-001.md), dan `AGENTS.md` kode. Baseline sumber UI tetap `requirements/UI/daily-workspace-quill-v12.html` SHA-256 `FFAE583386983A9EC0784A55ADF6490032C354D430FD8740D5C8AEE0915383F4`.
- Metode: `rg --files src`; `git diff --name-only 7e511fc6b3c062bcab434b1cd126508446bb634d..7b23f962f5433f7557a08aeaa7e66779ab4e2ca6 -- src package.json package-lock.json playwright.config.js eslint.config.js`; `node .atlas/evidence/DAILY-M3-1-audit/discover.mjs C:/Workspace/to-do-list > .atlas/evidence/DAILY-M3-1-audit/discovery.json`. [Script](discover.mjs) disalin tanpa perubahan dari audit M2.1; [hasil mesin](discovery.json) menyimpan inventaris/impor/ekspor/route/aset/tabel/klon. Node 24.19.0 dan Espree 11.2.0.
- Seluruh 25 unit produksi `src` tercakup: 18 JavaScript, 4 CSS, 1 HTML, 2 SQL. Perubahan sejak baseline M2.1 terbatas pada `app.js`, `task-discovery.js`, `task-repository.js`, `ui/index.html`, `ui/task-client.js`, dan `ui/task-discovery-ui.js/css`. Tujuh jendela klon empat baris dan nol warna CSS berulang terdeteksi; detektor ini tidak mengukur kesamaan semantik, pemanggilan dinamis, atau kepemilikan. `tests`, prototipe dan vendor tidak dihitung sebagai unit produksi; test dan artefak gate dibaca untuk dampak/validasi.

## Entrypoint dan batas satu hop

| Jalur | Pemilik dan konsumen langsung |
| --- | --- |
| Browser | `index.html` memuat CSS discovery dan `account-client.js`; `account-client.js` → shell `daily.js` dan `task-client.js`; `task-client.js` → editor, list, `json-transport.js`, dan `task-discovery-ui.js`. Discovery UI memiliki kartu, toolbar, popup dan pager; editor memiliki tanggal awal default. |
| API/data | GET `/api/tasks` di `app.js` → `validateDiscoveryQuery` di `task-discovery.js` → `listTasks`/`discover` di `task-repository.js` → `tasks` dan join `accounts`. Identitas tetap dari sesi; tanpa parameter, bentuk M2 `{tasks}` tetap. |
| Data | Migrasi `001_accounts.sql` dan `002_tasks.sql` tidak berubah sejak M2.1. `accounts` memiliki sesi dan tugas, serta dapat menjadi pengubah terakhir tugas. Tidak ada seed produksi. |

## Boundary dan keputusan kandidat

| ID / kind / disposisi | Definisi, caller, kontrak dan bukti | Batas pekerjaan M3.1 |
| --- | --- | --- |
| C-01 `state-workflow` — `extract-shared` browser | `task-client.js:9–18` membentuk hari lokal dan tengah malam untuk discovery; `task-editor.js:23–31` membentuk hari lokal yang sama untuk default Start date. Dua implementasi format hari perangkat dapat menyimpang pada pergantian hari/zona. `task-client.js:20–41` satu-satunya pembangun URL discovery. | Satu modul kalender browser yang memberi `localDay` dan batas tengah malam lokal; dipakai klien discovery dan editor. Query wire `localDay`, `fromInstant`, `toExclusive`, local-day D-07 dan perilaku DST tetap. Jangan memindahkan pemilik request/reload atau validasi server. Bukti: hari batas, dua zona, DST, editor default dan discovery desktop/mobile. |
| C-02 `identifier-schema` + `data-access` — `extract-shared` **di sisi server saja** | `task-discovery.js:26–42` mengizinkan date field/sort; `task-repository.js:79–92` memetakan key yang sama ke kolom SQL, serta menentukan DATE vs timestamp lewat akhiran `At` di `filteredPredicate`. Validasi dan query mempunyai dua daftar yang harus bergerak bersama. Caller: route GET `/api/tasks`, lalu UI melalui JSON. | Buat satu descriptor allowlist server untuk key, kolom, tipe DATE/timestamp dan sort yang sah; validator dan repository mengonsumsi descriptor itu. Pertahankan SQL identifier dari kode, nilai terikat parameter, operator DATE inklusif/timestamp `< toExclusive`, null, count, snapshot, tie `id`, owner predicate, bentuk respons dan default GET. Ini menyentuh query, jadi ticket final/kode menunggu konfirmasi skema/ERD. |
| C-03 `predicate-validator` — `keep-local` | `task-contract.js` dan editor memeriksa tanggal/rincian untuk write; discovery UI memeriksa rentang draft; server discovery memvalidasi URL tak tepercaya. Kesamaan aturan kalender tidak membuat browser sumber otoritas. | C-01 hanya menyatukan pembentukan hari/batas browser; validator server, validator write, dan validasi UX tetap pada trust boundary masing-masing. |
| C-04 `data-access` — `keep-local` | Jendela klon mesin terutama rollback akun/tugas dan rollback read/write di `task-repository.js`; siklus transaksi dan koneksi berbeda. `task-contract.js`/`task-rich-content.js` berbagi bentuk Delta di batas kepercayaan berbeda. | Tidak membuat wrapper DB global atau satu validator browser/server dari klon sintaks. Risiko regresi melampaui pengurangan salinan. |
| C-05 `ui-region`/`style-role` — `reuse-existing` | `task-discovery-ui.js` sudah satu owner kartu/filter/pager; `task-list.js` memiliki baris/aksi; `daily.js/css` shell/token; `task-rich-content.js` Quill; `json-transport.js` HTTP. Klon CSS `daily.css`/`task-editor.css` adalah aturan layout berbeda. | Pertahankan owner dan variasi; tidak membuat komponen popup generik, shell kedua, atau token gaya dari warna/aturan yang kebetulan sama. |

## Skema/ERD yang ada dan rancangan query C-02

**Ada** pada migrasi 001/002: `accounts(id BIGINT UNSIGNED PK, email_normalized VARCHAR(320) UNIQUE, name VARCHAR(160), job_title VARCHAR(160), password_hash VARCHAR(255), created_at/updated_at TIMESTAMP(3))`; `sessions(id BIGINT UNSIGNED PK, token_hash BINARY(32) UNIQUE, account_id BIGINT UNSIGNED FK → accounts.id, expires_at/revoked_at/created_at TIMESTAMP(3), INDEX(account_id), INDEX(expires_at))`; `tasks(id BIGINT UNSIGNED PK, account_id/modified_by_account_id BIGINT UNSIGNED FK → accounts.id, title VARCHAR(255), priority ENUM(LOW,MEDIUM,HIGH), status ENUM(TODO,DONE), start_date/due_date DATE NULL, content JSON, created_at/updated_at TIMESTAMP(3), completed_at TIMESTAMP(3) NULL, INDEX(account_id,updated_at,id))`. `schema_migrations(version VARCHAR(100) PK, applied_at TIMESTAMP(3))` dicatat oleh runner migrasi. Satu akun memiliki 0..n sesi dan 0..n tugas, dan dapat menjadi pengubah terakhir 0..n tugas.

```mermaid
erDiagram
  accounts ||--o{ sessions : owns
  accounts ||--o{ tasks : owns
  accounts ||--o{ tasks : last_modified_by
```

**Usulan struktur:** tidak ada tabel, kolom, indeks, FK, kardinalitas atau migrasi baru. **Usulan query:** hanya cara kode memilih kolom/operator dari allowlist yang berubah. GET discovery tetap memakai `tasks.account_id = accountId` dari sesi; `dateField`/`sort` yang sama tetap diterima, nilai search/tanggal/prioritas terikat parameter, DATE `>= from`/`<= to`, timestamp `>= fromInstant`/`< toExclusive`, null tidak cocok dengan rentang, count kartu tanpa toolbar filter, `total` dengan filter, snapshot konsisten, paging dan sort null/tie sama. GET default dan write tidak berubah. Pengguna mengonfirmasi skema/ERD dan rancangan query M3.1 ini dalam percakapan audit; perubahan material harus ditampilkan dan disetujui ulang.

## UI sumber → pemilik → kriteria → bukti M3.1

| Sumber/state | Pemilik | Kriteria penerimaan dan bukti yang diperlukan |
| --- | --- | --- |
| `#form/#start`, editor create/edit, validasi tanggal, desktop/mobile | `task-editor.js` memakai C-01; dialog/editor tetap milik M2 | Start date baru sesuai hari lokal perangkat; edit mempertahankan nilai tersimpan, validasi tetap. Chromium dengan tanggal tetap dan capture pada 1440/390 untuk state yang berubah. |
| `#stats`, `quickFilters`, `#search`, `#filterPopup`, `#sortPopup`, `#activeFilters`, `#pager`; kosong/terisi, range error, popup, mobile collapse | `task-discovery-ui.js` tetap owner; `task-client.js` memakai C-01 untuk query | Today/Upcoming/Overdue, rentang timestamp DST, count/pager serta error dan reset tetap sama. Chromium/API/DB pada data sepadan; bandingkan tampilan desktop/mobile dengan source dan catat beda sengaja. |
| Kerangka My Tasks, row/checklist/aksi, drawer/scrim | `daily.js/css`, `task-list.js`, M2.1 shared owners | Tidak berpindah owner; regresi M2/M3 pada gate integrasi, capture hanya state yang terdampak. |

## Kesimpulan dan gate

Dua kandidat terarah (C-01/02), tiga keputusan mempertahankan batas (C-03–05). Tidak ada kegagalan M3 aktif yang teridentifikasi; M3 sudah ditutup pada bukti CK-nya. [Milestone M3.1](../../contexts/implementation/milestones/M3.1-code-centralization.md) memakai hasil audit dan [audit proses CK M2.1](ck-process-review.md) untuk gate proporsional. Closeout parent dan konfirmasi skema/ERD/query telah terpenuhi; ticket set M3.1 belum dibuat. Audit ini tidak mengubah kode, database atau query.
