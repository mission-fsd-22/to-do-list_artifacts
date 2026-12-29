# DAILY-TS-M3 — penemuan tugas

- Status set: ticket 01 `approved` setelah CK-001 PASS; ticket 02 `approved` setelah CK-001 PASS; ticket 03 `awaiting_review` setelah GO-001; ticket 04 tetap `planned` menunggu CK/PASS 03. Revisi artefak `v1`; milestone `M3`, paket M3-P01–P04.
- Repository kode: `https://github.com/mission-fsd-22/to-do-list`; baseline kode `7e511fc6b3c062bcab434b1cd126508446bb634d`. Baseline prototipe `requirements/UI/daily-workspace-quill-v12.html`, SHA-256 `FFAE583386983A9EC0784A55ADF6490032C354D430FD8740D5C8AEE0915383F4`.
- Otoritas: [Project v4](../../contexts/project/project-v4.md#meninjau-pekerjaan), [Stack v4](../../contexts/stack/stack-v4.md#cd-06-penemuan-tugas-menurut-waktu-dan-kriteria), [Implementation Context v4](../../contexts/implementation/index.md), [M3](../../contexts/implementation/milestones/M3-task-discovery.md), [D-01/02/06/07/10](../../contexts/implementation/decisions.md), [verifikasi](../../contexts/implementation/verification.md), dan `AGENTS.md` kode. Pengguna secara eksplisit menyetujui skema/ERD M3 tanpa perubahan struktur dan memilih tanggal lokal tiap perangkat dalam percakapan ticket set ini. Persetujuan harus diulang jika rancangan skema/query berubah material.
- Predecessor: [M2 closeout](../../checkpoints/DAILY-M2/close-001.md) dan [M2.1 closeout](../../checkpoints/DAILY-M2-1/close-001.md) achieved. Handoff yang dipakai: sesi/owner M1, `tasks` dan daftar M2, `json-transport.js`, `task-rich-content.js`, dan token scrim M2.1. Tidak ada fixture produksi atau jalur `localStorage`.

## Registry, urutan, dan ukuran

| ID | Outcome dan alasan batas | State | Dependensi langsung | Batch |
| --- | --- | --- | --- | --- |
| [DAILY-M3-01](DAILY-M3-01.md) | Kontrak kalender perangkat, view dan hasil query; keputusan lintas backend/UI yang perlu dinilai sebelum kode | approved | M2/M2.1 closeout, D-07 | 1 |
| [DAILY-M3-02](DAILY-M3-02.md) | Satu API discovery owner-scoped dengan count/paging; batas query/otorisasi yang dapat diuji tanpa UI | approved | 01 | 2 |
| [DAILY-M3-03](DAILY-M3-03.md) | Overview, toolbar dan pager My Tasks melalui API nyata; batas visual/interaksi | awaiting_review | 01, 02 | 3 |
| [DAILY-M3-04](DAILY-M3-04.md) | Gate terintegrasi pada commit akhir, tanpa mengambil perbaikan milik owner | planned | 03 dan output 02 | 4 |

Graf: `M2/M2.1 + D-07 → 01 → 02 → 03 → 04`; tidak ada pekerjaan paralel aman di dalam set karena tiap output dikonsumsi ticket berikutnya. Ticket 01 menambah biaya review matriks kalender sebelum perubahan API; 02 menambah bukti MySQL/API terisolasi; 03 menambah Playwright dan pembandingan visual; 04 menambah run gate current-code. Masing-masing mempunyai completion signal sendiri. Bila owner 02/03 gagal, 04 melaporkan gap dan mengembalikannya ke owner tanpa siklus dependensi pada PASS 04.

## Kontrak data dan kalender yang disetujui

**Ada:** `accounts(id BIGINT UNSIGNED PK, email_normalized VARCHAR(320) UNIQUE, name/job_title/password_hash VARCHAR, created_at/updated_at TIMESTAMP(3))`; `sessions(id BIGINT UNSIGNED PK, token_hash BINARY(32) UNIQUE, account_id BIGINT UNSIGNED FK, expires_at/revoked_at/created_at TIMESTAMP(3))`; `tasks(id BIGINT UNSIGNED PK, account_id/modified_by_account_id BIGINT UNSIGNED FK, title VARCHAR(255), priority ENUM(LOW,MEDIUM,HIGH), status ENUM(TODO,DONE), start_date/due_date DATE NULL, content JSON, created_at/updated_at TIMESTAMP(3), completed_at TIMESTAMP(3) NULL)` dengan indeks `(account_id,updated_at,id)`. `schema_migrations(version VARCHAR(100) PK, applied_at TIMESTAMP(3))` hanya mencatat 001/002. Satu akun memiliki 0..n sesi, 0..n tugas dan dapat menjadi pengubah terakhir 0..n tugas. **Usulan struktur:** tidak ada tabel, kolom, relasi, indeks, atau migrasi baru.

```mermaid
erDiagram
  accounts ||--o{ sessions : owns
  accounts ||--o{ tasks : owns
  accounts ||--o{ tasks : last_modified_by
```

Query M3 tetap memakai `tasks.account_id = accountId` dari sesi. View memakai `status`, `start_date`, `due_date` dan tanggal lokal perangkat. Pencarian judul, prioritas, salah satu dari lima field tanggal (`start_date`, `due_date`, `created_at`, `updated_at`, `completed_at`), sort, count dan paging diterapkan pada data akun itu. Rentang tanggal `DATE` inklusif; rentang timestamp UTC memakai batas instan hari lokal `[awal From, awal hari setelah To)`. Nilai tanggal kosong tidak cocok dengan rentang pada field itu; `due_date NULL` tidak Overdue. Sort null selalu di akhir dan tie diputus oleh `id`; daftar default tetap `updated_at DESC, id DESC`. Query count kartu view mengabaikan search/filter toolbar seperti prototipe, sedangkan `total` pager menghitung hasil seluruh kriteria sebelum limit. Daftar dan hitungan dibaca dari snapshot konsisten agar page/count tidak drift karena penulisan serentak. Kriteria browser tidak dipercaya untuk identitas: sesi tetap satu-satunya sumber `accountId`.

## Entrypoint → endpoint → handoff dan aktivasi

| ID | Expected use path / kontrak | Aktivasi dan bukti yang harus dibuat |
| --- | --- | --- |
| UP-01 / H-01 | reviewer ticket 01 → kontrak tanggal/view/filter/sort/paging dan matriks → input untuk route/repository 02 dan UI 03 | 01 `not-applicable` runtime; review matriks yang dapat diuji |
| UP-02 / H-02 | GET `/api/tasks` discovery bersesi + kriteria tervalidasi → `src/app.js` → `listTasks` owner `src/task-repository.js` → MySQL → JSON `{tasks,counts,total,page,pageSize}` → `task-client.js` 03; GET tanpa kriteria tetap `{tasks}` M2 | 02 `active-in-this-ticket`; HTTP + DB dua akun, kosong, invalid dan batas waktu |
| UP-03 / H-03 | shell My Tasks M1 → `createTaskWorkspace` → overview/toolbar/pager 03 → `requestJson` bersama → H-02 → `createTaskList` M2 → pengguna | 03 `active-in-this-ticket`; Playwright desktop/mobile dengan API/DB nyata |
| UP-04 | operator gate → command D-10 + API/DB + Chromium + pembandingan sumber → ledger gate M3 → M5 | 04 `not-applicable` runtime; bukti baru pada commit terintegrasi |

H-01 mendefinisikan `localDay YYYY-MM-DD`, view, search, priority, dateField, from/to, timestamp bounds UTC, sort, order, page dan pageSize; input kriteria dari browser tak tepercaya, akun dari sesi. H-02 mempertahankan field `tasks` dan bentuk tiap Task JSON M2; untuk permintaan discovery berparameter ia menambah metadata count/paging. `counts` berisi Today/Upcoming/To Do/Completed/Overdue dari semua tugas akun sebelum toolbar filter; `total` hasil query terfilter. H-03 memakai hasil itu tanpa salinan seluruh tugas akun di browser. Tidak ada fallback ke daftar browser atau data demo. Bila halaman diminta melewati halaman terakhir setelah data berubah, kontrak 01 menentukan hasil koreksi halaman dan UI 03 menampilkannya.

## ReuseDecision dan readiness

| ID / kind | Bukti kemunculan dan keputusan; owner → konsumen |
| --- | --- |
| RD-M3-01 `data-access` | `reuse-existing`: `src/task-repository.js` sudah memiliki owner `listTasks`, UTC connection, `taskJson`, owner predicate; 02 memperluasnya untuk route existing. `src/account-repository.js` memiliki transaksi akun berbeda dan tetap lokal. |
| RD-M3-02 `integration-adapter` | `reuse-existing`: `src/ui/json-transport.js` dipakai account-client dan task-client; 03 melalui task-client, tanpa fetch/error transport baru di toolbar. Error 401 dan generation guard tetap lokal di task-client. |
| RD-M3-03 `ui-region` | `reuse-existing`: `src/ui/daily.js` shell/header/nav milik M1 dan `task-list.js` row/preview/aksi milik M2; 03 menambah overview/toolbar/pager di My Tasks. Settings kelak memakai shell tetapi bukan overview. Tidak ada duplikasi shell/list. |
| RD-M3-04 `identifier-schema`/`predicate-validator` | `keep-local`: server 02 memvalidasi query dan memberi hasil otoritatif; browser 03 memberi draft validation/label. Keduanya memakai H-01, tetapi trust/error semantics berbeda. Tidak ada validator browser yang mengganti server. |
| RD-M3-05 `style-role` | `reuse-existing`: token surface/type/accent dan scrim di `daily.css`; UI 03 mengambil peran yang sama untuk popup tanpa owner warna kedua. Tema gelap masih M4. |
| RD-M3-06 `state-workflow` | `reuse-existing`: `task-client.js` mengelola sesi, reload, mutate dan generation; 03 mempertahankan owner ini, termasuk refresh setelah status/edit/delete dan reset pada pergantian akun. |

Security readiness `applicable`: SR-M3-01 `implement-now` otorisasi semua query/count dari sesi (D-01); SR-M3-02 `implement-now` validasi/allowlist parameter dan SQL terparameterisasi (D-06/D-07); SR-M3-03 `preserve-seam` error/session dan tanpa browser DB/localStorage; SR-M3-04 `preserve-seam` rich-content aman dan localhost D-04 tetap. D-04 untuk LAN/HTTPS adalah `deferred-policy` M5, bukan blocker M3 localhost. Lensa: OWASP ASVS API/otorisasi/input, OWASP Top 10 access-control/injection, NIST CSF Protect dan NIST AC/SI; bukan klaim kepatuhan. Metode terpilih: satu predicate plan untuk page/total dan snapshot baca konsisten; bukti HTTP+MySQL membedakan salah hitung serta drift. Tidak ada queue, seed migrasi, atau kebijakan keamanan baru.

## UI sumber → pemilik → kriteria → bukti yang direncanakan

| Binding | Sumber dan state | Pemilik / kriteria / bukti |
| --- | --- | --- |
| UI-M3-01 | `#stats`, `.filter-card`, `quickFilters`, `matches`, `#overviewToggle`; lima kartu, angka nol/terisi, aktif, collapse di mobile | 03 AC-01 → Playwright Chromium desktop 1440px dan mobile 390px, screenshot sumber/aplikasi keadaan sepadan |
| UI-M3-02 | `#search`, `#filterToggle/#filterPopup`, `#sortToggle/#sortPopup`, `#activeFilters`, `syncFilterDraft`, CSS breakpoint 1050/700/520; kosong/terisi, validasi From>To, reset, popup/Escape/fokus | 03 AC-02/03 → interaksi dan screenshot desktop/mobile, tema terang yang sudah aktif |
| UI-M3-03 | `#tasks`, `.task-table`, `renderTable`, `#pager`, `renderPager`; empty/filled, Done, detail/checkbox/edit/delete, 10/25/50, prev/next, page reset | row `task-list.js` M2 dikonsumsi 03 AC-04/05 → Playwright data nyata dan perbandingan desktop/mobile |

Kontrak bersama My Tasks: `daily.js`/`daily.css` memiliki shell dan token; `task-list.js`/`task-list.css` memiliki row, Delta preview, checkbox dan tindakan. 03 memiliki overview, toolbar, filter UI dan pager, dengan `task-client.js` pemilik komposisi API. Varian Settings M4 tidak menampilkan kontrol M3; editor M2 tetap modal tugas. Tidak ada halaman baru. Sumber `localStorage`/akun demo tidak dipakai produksi, tema gelap dan Settings tetap M4. Screenshot baseline sumber yang tidak berubah boleh dirujuk dari artefak committed dengan commit/path/blob; semua capture aplikasi/tes M3 harus baru pada revisi ticket. Tiap checkpoint mencatat viewport, data sepadan, expected/actual dan beda sengaja.

## Quality, SQL, empty state dan readiness

D-10 adalah satu otoritas: `npm run lint` (ESLint 10), `npm run format:check` (Prettier 3), `npm test` (Playwright Chromium), `npm run test:db` (MySQL). Tidak ada setup formatter/linter baru; 02 dan 03 memeriksa file yang berubah secara terpisah, 04 menjalankan gate gabungan. `ephemeral-test-setup` memakai skema/akun uji disposable seperti `tests/task-api-db.js` dan cleanup; migrasi intended tetap 001/002, tanpa seed uji pada graph. Akun baru dengan nol tugas menghasilkan semua count 0, `tasks:[]`, `total:0`, halaman efektif 1/1, dan pesan sumber; tidak ada inisialisasi tugas tersembunyi. Pembuatan tugas M2 berikutnya adalah handoff pertama yang mengubah hasil M3.

Hard stop: perubahan material skema/ERD/query memerlukan persetujuan baru; pelanggaran kontrak sesi/owner atau hasil kalender memerlukan refresh keputusan. M4 D-08 dan M5 D-04 tetap di luar set. Next eligible: `DAILY-M3-01` untuk GO setelah set ini dibekukan; 02–04 menunggu output predecessor. Ticket set ini tidak menjalankan GO/CK atau mengklaim fitur M3 selesai.

