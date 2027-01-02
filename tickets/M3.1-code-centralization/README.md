# DAILY-TS-M3-1 — sentralisasi terarah M3.1

- Status: batch 3 `approved`; revisi v1; milestone `DAILY-IC-M3.1`. Repository kode: `https://github.com/mission-fsd-22/to-do-list`, commit sumber `7b23f962f5433f7557a08aeaa7e66779ab4e2ca6`. Batch 3 disetujui melalui [CK-001 PASS](../../feedback/DAILY-M3-1-03-ck-001.md).
- Otoritas: [Project v4](../../contexts/project/project-v4.md), [Stack v4](../../contexts/stack/stack-v4.md), [Implementation Context](../../contexts/implementation/index.md), [M3.1](../../contexts/implementation/milestones/M3.1-code-centralization.md), [D-01/02/06/07/10](../../contexts/implementation/decisions.md), [M3 closeout](../../checkpoints/DAILY-M3/close-001.md), [audit C-01–05](../../evidence/DAILY-M3-1-audit/audit-report.md) dan [kajian gate CK](../../evidence/DAILY-M3-1-audit/ck-process-review.md). Baseline kode audit `7b23f962f5433f7557a08aeaa7e66779ab4e2ca6`; hash sumber UI `FFAE583386983A9EC0784A55ADF6490032C354D430FD8740D5C8AEE0915383F4`.
- Gerbang database: pengguna telah mengonfirmasi skema/ERD yang ada dan rancangan query C-01/C-02 pada percakapan audit M3.1; rekamannya ada pada milestone dan audit di atas. Persetujuan mencakup pemusatan pembentukan parameter tanggal dan descriptor pemilihan kolom/operator tanpa perubahan semantik atau struktur. Perubahan material memerlukan tampilan rancangan baru dan konfirmasi ulang sebelum ticket/kode terkait dilanjutkan.
- Kualitas: D-10 memakai `npm run lint`, `npm run format:check`, `npm test` (Playwright Chromium), `npm run test:db`. Konfigurasi yang sudah ada tetap owner; tidak ada ticket setup baru.

## Registry dan urutan

| Ticket | Outcome pemilik | State | Dependensi | Batch |
| --- | --- | --- | --- | --- |
| [DAILY-M3-1-01](DAILY-M3-1-01.md) | Satu kalender browser untuk editor dan discovery | approved | M3 closeout; gate skema/ERD/query | 1 |
| [DAILY-M3-1-02](DAILY-M3-1-02.md) | Satu descriptor field discovery server | approved | M3 closeout; gate skema/ERD/query | 2 |
| [DAILY-M3-1-03](DAILY-M3-1-03.md) | Audit ulang dan keputusan integrasi | approved | 01 dan 02 CK PASS pada commit terintegrasi | 3 |

01 dan 02 aman dikerjakan paralel dari segi kode dan kontrak; batch berurutan mengurangi benturan fixture dan bukti. Keduanya independen karena batas browser dan server berbeda. 03 layak terpisah karena keputusan agregat terhadap hasil dua owner, tanpa mengulang implementasi. Tidak ada ticket untuk C-03/04 `keep-local` atau C-05 `reuse-existing`.

## Skema dan ERD yang disetujui

**Sudah ada:** migrasi `src/migrations/001_accounts.sql` dan `002_tasks.sql`. `accounts`: `id BIGINT UNSIGNED PK`, `email_normalized VARCHAR(320) UNIQUE`, `name/job_title VARCHAR(160)`, `password_hash VARCHAR(255)`, `created_at/updated_at TIMESTAMP(3)`. `sessions`: `id BIGINT UNSIGNED PK`, `token_hash BINARY(32) UNIQUE`, `account_id BIGINT UNSIGNED FK`, `expires_at/revoked_at/created_at TIMESTAMP(3)`, indeks `account_id` dan `expires_at`. `tasks`: `id BIGINT UNSIGNED PK`, `account_id/modified_by_account_id BIGINT UNSIGNED FK`, `title VARCHAR(255)`, `priority ENUM(LOW,MEDIUM,HIGH)`, `status ENUM(TODO,DONE)`, `start_date/due_date DATE NULL`, `content JSON`, `created_at/updated_at TIMESTAMP(3)`, `completed_at TIMESTAMP(3) NULL`, indeks `(account_id,updated_at,id)`. `schema_migrations(version VARCHAR(100) PK, applied_at TIMESTAMP(3))` adalah ledger runner.

```mermaid
erDiagram
  accounts ||--o{ sessions : owns
  accounts ||--o{ tasks : owns
  accounts ||--o{ tasks : last_modified_by
```

**Usulan struktur:** tidak ada. **Query terdampak:** 01 mempertahankan `localDay`, `fromInstant`, `toExclusive` yang sama pada zona/hari yang sama. 02 memakai descriptor allowlist server untuk memilih `t.start_date`, `t.due_date`, `t.created_at`, `t.updated_at`, `t.completed_at`, `t.title`, dan ekspresi prioritas yang sudah ada. Semua nilai tetap parameter terikat; owner dari sesi `t.account_id = ?`; DATE `>= from` dan `<= to`; timestamp `>= fromInstant` dan `< toExclusive`; null, tie `t.id DESC`, count, snapshot, paging, GET tanpa query `{tasks}` dan write tetap. Data uji hanya di database disposable yang dibersihkan; tidak ada migrasi atau seed.

## Graf use path, handoff, dan aktivasi

| ID | Jalur komposisi → endpoint → efek; bukti yang dibutuhkan |
| --- | --- |
| UP-01 / H-01 | `account-client` → `task-client.createTaskWorkspace`/`discoveryPath` → kalender bersama → URL GET `/api/tasks` → hasil kartu/daftar; log URL dan Chromium tanggal batas/DST. Aktivasi di 01. |
| UP-02 / H-01 | `task-client` → `task-editor.createTaskEditor.open` → kalender bersama → nilai `#start` create; edit/validasi tetap lokal; Chromium desktop/mobile. Aktivasi di 01. |
| UP-03 / H-02 | `app.js` GET `/api/tasks` → `validateDiscoveryQuery` → descriptor server → `listTasks/discover` → MySQL dan JSON → UI; API/DB nyata, invalid input, dua akun. Aktivasi di 02. |
| UP-04 | Operator → audit terikat commit dan empat command D-10 → keputusan gate dan handoff owner M3.1; tidak ada aktivasi runtime. Di 03. |

H-01: 01 menyediakan nilai hari lokal `YYYY-MM-DD` dan batas tengah malam lokal sebagai UTC ISO bertipe string untuk dua konsumen browser; `task-client` tetap owner URL/reload, editor tetap owner form. H-02: 02 menyediakan descriptor immutable key→kolom SQL dari kode, jenis DATE/timestamp, izin sort kepada validator/repository server; hanya key tervalidasi boleh masuk identifier SQL. Tidak ada handoff lintas browser/server baru. Setiap owner membuktikan seluruh konsumen langsung memakai owner tunggal dan salinan lama hilang. Jalur lama tidak diberi fallback.

## ReuseDecision dan batas

| ID / kind | Disposisi, bukti, owner, konsumen dan regresi |
| --- | --- |
| RD-01 `state-workflow`/`transform` | `extract-shared` C-01: `task-client.js` dan `task-editor.js` membentuk hari lokal sendiri. Owner modul kalender browser di 01; dua konsumen memakai fungsi hari dan batas. Tanggal dan DST tetap D-07. |
| RD-02 `identifier-schema`/`data-access` | `extract-shared` C-02: `task-discovery.js` mengizinkan field/sort, `task-repository.js` memetakan kolom dan menyimpulkan tipe dari akhiran nama. Owner descriptor server di 02; validator dan repository mengonsumsi, SQL/otorisasi tetap. |
| RD-03 `predicate-validator` | `keep-local` C-03: validasi draft UI, write server dan query URL server mempunyai trust/error boundary berbeda; kalender bersama bukan validator bersama. |
| RD-04 `data-access` | `keep-local` C-04: rollback akun/tugas dan read/write berbeda siklus transaksi; jangan membuat wrapper DB global. |
| RD-05 `ui-region`/`style-role` | `reuse-existing` C-05: `task-discovery-ui.js` memiliki kartu/filter/pager, `task-list.js` baris, `daily.js/css` shell, `task-rich-content.js` Delta, `json-transport.js` HTTP. Tidak ada owner UI baru. |

## Binding UI sumber → owner → kriteria → bukti

Sumber `requirements/UI/daily-workspace-quill-v12.html` tetap artefak referensi. Kontrak bersama My Tasks adalah shell M1, row/aksi M2 dan discovery M3; 01 hanya mengubah nilai kalender, bukan markup, token, navigasi, atau kontrol. Tampilan terang yang sudah diimplementasi adalah baseline; tema/Settings M4 di luar scope.

| ID | Bagian dan state sumber | Owner → penerimaan → bukti |
| --- | --- | --- |
| UI-01 | `#form/#start`, dialog create/edit dan validasi, desktop/mobile | `task-editor.js` memakai kalender 01; AC-01/02 → Chromium tanggal tetap, hari batas, create/edit/validasi, screenshot source/current state terdampak 1440/390. |
| UI-02 | `#stats`, quick filters, `#filterPopup`, `#sortPopup`, `#activeFilters`, `#pager`; kosong/terisi, range error, popup, mobile collapse | `task-discovery-ui.js` tetap owner; `task-client.js` memakai 01; AC-02/03 → Chromium + API/DB untuk Today/Upcoming/Overdue, rentang, count/pager/reset dan capture sepadan yang terdampak. |
| UI-03 | Row/checkbox dan shell/nav/drawer | `task-list.js`, `daily.js/css` tetap owner; 03 AC-02/03 → regresi terarah dan ledger beda sengaja; tidak membuat halaman baru. |

P02 tidak mengubah UI; hasil query yang tampil dibuktikan pada API/DB dan gate 03. Jika implementasi P02 mengubah DOM/CSS atau bentuk respons, perluasan bukti dan tinjauan scope sebelum lanjut. Bukti sumber yang immutable boleh dirujuk dengan path/hash; bukti aplikasi mengikuti commit kode yang diperiksa.

## Readiness dan titik lanjut

SR-01 `preserve-seam`: browser hanya membentuk tanggal, server tetap memvalidasi URL; SR-02 `implement-now`: identifier SQL dari allowlist kode dan nilai parameter terikat, owner dari sesi; SR-03 `preserve-seam`: snapshot/rollback dan error DB tetap repository; SR-04 `deferred-policy`: D-04 LAN/HTTPS milik M5, tidak dibuka di sini. Keempatnya dipetakan pada ticket owner. Tidak ada `planning-review-required` pada rancangan yang disetujui. Semua ticket 01–03 telah approved; [closeout](../../checkpoints/DAILY-M3-1/close-001.md) mencatat milestone achieved. Jika query, skema, zona tanggal, atau scope berubah material, hentikan ticket terkait dan perbarui keputusan/persetujuan.
