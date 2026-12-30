# DAILY-TS-M4 — Settings dan data akun

- Status set: ticket 01 `approved` after [CK-001](../../feedback/DAILY-M4-01/ck-001.md); ticket 02 `approved` after [CK-001](../../feedback/DAILY-M4-02/ck-001.md); revisi `v1`; paket M4-P01–P03. Ticket set ini bukan klaim M4 selesai.
- Repository kode: `https://github.com/mission-fsd-22/to-do-list`; baseline commit `9dce8dcf1726275c0c3c783d69e0d4ea7d2a2d6f`. Baseline UI: `requirements/UI/daily-workspace-quill-v12.html`, SHA-256 `FFAE583386983A9EC0784A55ADF6490032C354D430FD8740D5C8AEE0915383F4`.
- Otoritas: [Project v4](../../contexts/project/project-v4.md), [Stack v4](../../contexts/stack/stack-v4.md), [Implementation Context v4](../../contexts/implementation/index.md), [M4](../../contexts/implementation/milestones/M4-settings.md), [D-01/02/06/08/10](../../contexts/implementation/decisions.md), [verifikasi](../../contexts/implementation/verification.md), dan `AGENTS.md` kode. Dalam percakapan pembuatan set ini pengguna secara eksplisit menyetujui D-08: tema per akun tersimpan di MySQL, serta skema/ERD/query di bawah. Persetujuan perlu diulang bila rancangan material berubah; status `proposed` pada snapshot Decision Register lama dibaca bersama persetujuan eksplisit ini, bukan sebagai penolakan.
- Predecessor: [M2 closeout](../../checkpoints/DAILY-M2/close-001.md), [M2.1 closeout](../../checkpoints/DAILY-M2-1/close-001.md), [M3 closeout](../../checkpoints/DAILY-M3/close-001.md), [M3.1 closeout](../../checkpoints/DAILY-M3-1/close-001.md) achieved. Handoff: sesi/profil/shell M1, task repository/list/editor M2, JSON transport dan scrim M2.1, discovery M3, kalender/descriptor M3.1. D-04 jaringan milik M5.

## Registry, urutan dan biaya validasi

| ID | Outcome dan alasan batas | State | Dependensi | Batch |
| --- | --- | --- | --- | --- |
| [DAILY-M4-01](DAILY-M4-01.md) | Persistensi profil/tema dan Delete All akun sesi; batas skema, query, API, otorisasi dan migrasi | approved | predecessor M1/M2/M2.1; persetujuan D-08 + data | 1 |
| [DAILY-M4-02](DAILY-M4-02.md) | Settings, navigasi, tema dan dialog Delete All memakai API 01; batas visual/interaksi | approved | 01; preservasi M3/M3.1 | 2 |
| [DAILY-M4-03](DAILY-M4-03.md) | Gate integrasi Settings pada commit akhir; bukti lintas owner tanpa mengambil implementasi 01/02 | awaiting_review after [GO-001](../../checkpoints/DAILY-M4-03/go-001.md) | 02 dan output 01 | 3 |

Graf `predecessor + keputusan pengguna → 01 → 02 → 03 → M5`. Tidak ada kerja paralel aman di dalam set. Ticket 01 menambah biaya migrasi dan uji MySQL/API dua akun; 02 menambah Playwright serta perbandingan desktop/mobile dua tema; 03 menambah gate lint/format/API/DB/Chromium pada commit terintegrasi. Bila 03 menemukan gap, perbaikan kembali ke owner 01/02; 03 tidak mensyaratkan `PASS` dirinya sendiri.

## Kontrak skema/ERD/query yang disetujui

**Ada:** `accounts(id BIGINT UNSIGNED PK, email_normalized VARCHAR(320) UNIQUE, name VARCHAR(160), job_title VARCHAR(160), password_hash VARCHAR(255), created_at/updated_at TIMESTAMP(3))`; `sessions(id BIGINT UNSIGNED PK, token_hash BINARY(32) UNIQUE, account_id BIGINT UNSIGNED FK, expires_at/revoked_at/created_at TIMESTAMP(3))`; `tasks(id BIGINT UNSIGNED PK, account_id/modified_by_account_id BIGINT UNSIGNED FK, title VARCHAR(255), priority ENUM(LOW,MEDIUM,HIGH), status ENUM(TODO,DONE), start_date/due_date DATE NULL, content JSON, created_at/updated_at TIMESTAMP(3), completed_at TIMESTAMP(3) NULL)` dengan indeks `(account_id,updated_at,id)`. `schema_migrations(version VARCHAR(100) PK, applied_at TIMESTAMP(3))` mencatat migrasi 001/002. Satu akun memiliki 0..n sesi dan 0..n tugas; satu akun dapat menjadi pengubah terakhir 0..n tugas.

**Usulan disetujui:** `accounts.theme ENUM('light','dark') NOT NULL DEFAULT 'light'`, melalui intended migration 003. Tidak ada tabel, FK atau relasi baru; akun lama memperoleh default `light`. Tidak ada migrasi atau seed khusus tes.

```mermaid
erDiagram
  accounts ||--o{ sessions : owns
  accounts ||--o{ tasks : owns
  accounts ||--o{ tasks : last_modified_by
```

GET profil sesi menambah `theme` pada hasil `accounts` yang sudah di-join melalui `sessions.token_hash` valid. Pembaruan nama/jabatan dan tema menggunakan `WHERE accounts.id = ?` dari sesi, bukan ID browser. Delete All menggunakan `DELETE FROM tasks WHERE account_id = ?` dari sesi, tanpa filter status, sehingga TODO dan DONE akun itu terhapus; nol row tetap sukses idempoten. Query discovery tetap memakai skema/descriptor yang ada, tidak berubah. Error database tidak memberi hasil sukses parsial. SQL tes memakai database disposable dan cleanup.

## Entrypoint, endpoint, handoff, aktivasi dan penggunaan

| ID | Jalur yang diharapkan | Aktivasi dan bukti |
| --- | --- | --- |
| UP-M4-01 / H-M4-01 | Sesi HTTP → `app.js` profile/mutation routes → validasi + `account-repository.js`/`task-repository.js` → MySQL → JSON profil `{id,email,name,jobTitle,theme}` / hasil Delete All → klien 02 | 01 `active-in-this-ticket`; HTTP + MySQL disposable, dua akun, empty dan DB gagal |
| UP-M4-02 / H-M4-02 | shell `daily.js` → Settings + `account-client.js`/`task-client.js` → `requestJson` bersama → H-M4-01 → profil/sidebar, theme tokens, daftar kosong, sesi keluar → pengguna | 02 `active-in-this-ticket`; Playwright Chromium desktop/mobile dan source comparison |
| UP-M4-03 | operator gate → perintah D-10, API/DB, Chromium dan visual ledger → keputusan M4 → M5 | 03 `not-applicable` runtime; bukti baru pada commit terintegrasi |

H-M4-01: GET `/api/profile` mengembalikan ID string, email, name, jobTitle, theme; PATCH `/api/profile` menerima `{name:string,jobTitle:string}` dan mengembalikan profil; PATCH `/api/profile/theme` menerima `{theme:'light'|'dark'}` dan mengembalikan profil; DELETE `/api/tasks` mengembalikan 204 tanpa data tugas. Semua mutasi memakai same-origin guard dan sesi yang ada; invalid 400, tanpa sesi 401, DB gagal 503. H-M4-02 membawa profil terverifikasi, tema dan perubahan jumlah/daftar ke shell/task UI; saat 401 semua state akun dibersihkan. Tiap ticket merinci entrypoint dan endpointnya.

## ReuseDecision dan readiness

| ID / kind | Bukti dan keputusan; owner → konsumen |
| --- | --- |
| RD-M4-01 `data-access` | `reuse-existing`: `account-repository.js` memiliki akun/sesi/profil dan `task-repository.js` memiliki task owner predicate; 01 memperluas pemilik masing-masing, tidak membuat DB layer paralel. |
| RD-M4-02 `integration-adapter` | `reuse-existing`: `src/ui/json-transport.js` dipakai `account-client.js` dan `task-client.js`; 02 memakai transport yang sama, sementara kebijakan 401/error tetap pada klien masing-masing. |
| RD-M4-03 `ui-region` | `reuse-existing`: `daily.js`/`daily.css` memiliki shell, heading, nav, drawer dan profil My Tasks; Settings adalah varian pada shell yang sama, dengan Settings aktif dan New task tersembunyi. `task-list.js` dan editor tetap owner row/modal My Tasks, tidak disalin ke Settings. |
| RD-M4-04 `style-role` | `extract-shared` dalam 02: token body di `daily.css` menjadi owner nilai light/dark untuk shell, Settings, daftar/filter, editor, dialog dan scrim; komponen konsumen memakai peran token, tidak menyalin warna tema. Kontrak input kelas tema pada body, output nilai CSS role; fallback light sebelum profil terverifikasi. |
| RD-M4-05 `predicate-validator` | `keep-local`: server memvalidasi payload dan otorisasi; UI memberi pesan dan draft validation. Trust/error semantics berbeda sehingga validasi UI tidak mengganti server. |
| RD-M4-06 `state-workflow` | `reuse-existing`: logout/sesi dari `account-client.js`, reset tugas dari `task-client.js`, kalender `local-calendar.js`, descriptor server `task-discovery-fields.js`; Settings tidak menduplikasi owner itu. |

SecurityReadiness `applicable`: SR-M4-01 `implement-now` isolasi seluruh query/mutasi oleh sesi (D-01); SR-M4-02 `implement-now` validasi profil/tema dan same-origin untuk mutasi (D-01/06, pola `app.js`); SR-M4-03 `implement-now` Delete All atomik owner-scoped dan kegagalan tidak ditampilkan berhasil (Project v4/M4); SR-M4-04 `preserve-seam` tidak menyimpan profil/tema/task di `localStorage` produksi dan tidak mengubah kontrak sesi; SR-M4-05 `preserve-seam` error/UI 401 dan tidak membuka LAN; D-04 `deferred-policy` M5. Lensa: OWASP ASVS 5 API/authorization/input, OWASP Top 10 access control/injection, NIST CSF 2 Protect dan NIST 800-53 AC/SI; bukan klaim compliance. Metode: mutasi DB dengan hasil terobservasi, predicate akun dari sesi, verifikasi dua akun dan failure path. Tidak perlu transaksi lintas sistem atau seed produksi.

Frontend-awareness: visual language established oleh prototipe dan shell M1–M3; Settings adalah permukaan baru dalam shell yang sama. Hirarki `Profile → Account → Appearance → Data`, tipografi/padding panel sumber, breakpoint drawer 700px, dan token tema dari sumber mengikat 02. Review gate memeriksa hierarchy, token, state, fokus, overlay, desktop/mobile dan visual diff. Tidak membuat desain baru.

## UI sumber → pemilik → kriteria → bukti

| Binding | Bagian sumber dan state | Owner, kriteria dan bukti baru |
| --- | --- | --- |
| UI-M4-01 | `#settings`, `#username`, `#job`, `#accountEmail`, `#saveProfile`; kosong/terisi/validasi/error | `daily.js` shell + Settings 02 AC-01/02; Playwright desktop/mobile, API nyata, screenshot sumber/aplikasi state sepadan |
| UI-M4-02 | `#nav`, `#heading`, `#new`, `.profile`, mobile drawer; My Tasks vs Settings aktif | shell `daily.js` 02 AC-01; Playwright keyboard/drawer desktop/mobile |
| UI-M4-03 | `#theme`, `body.dark`, token `--bg/--side/--surface/--line/--text/--muted/--accent`, scrim; light/dark | `daily.css` 02 AC-03; screenshot Settings, shell, daftar/filter/editor/dialog pada desktop/mobile kedua tema; banding sumber |
| UI-M4-04 | `#clear`, `confirm('Permanently delete all tasks?')`, `#tasks`, `#logout`; batal/terima/kosong/error | Settings 02 AC-04/05; API 01; Playwright dialog, dua akun, reload dan logout. Jika native confirm diganti dialog aplikasi, catat beda UI dan uji. |

Kontrak bersama: shell/nav/profil dan token punya satu owner `daily.js`/`daily.css`; My Tasks mengonsumsi shell serta menampilkan overview/toolbar/list/editor M2/M3, Settings mengonsumsi shell serta menampilkan panel tanpa New task. Source HTML tetap referensi; `#export` tidak masuk scope menurut Project v4, dan perbedaan itu dicatat di bukti. `localStorage` demo bukan sumber data produksi. Screenshot aplikasi/tes pada revisi ticket harus baru; baseline sumber yang tidak berubah boleh dirujuk dari committed evidence dengan artifact commit/path/blob. Catat viewport, data setara, expected/actual dan beda sengaja.

## Quality, empty state dan hard stop

D-10 adalah otoritas `npm run lint`, `npm run format:check`, `npm test` Chromium, `npm run test:db`. Tidak ada setup formatter/linter baru; 01/02 memeriksa cakupan perubahan masing-masing dan 03 gate gabungan. `ephemeral-test-setup` memakai DB disposable seperti harness `tests/task-api-db.js` dengan cleanup; intended migration 003 hanya kolom tema. Akun baru light dan nol tugas tetap dapat membuka Settings; Delete All 0 row sukses, tidak membuat data. Setelah tugas pertama dibuat melalui API M2, daftar/count muncul seperti biasa. Profil lama tetap tersedia setelah reload/login; tema kembali dari akun MySQL, termasuk sesi/perangkat lain saat kelak tersedia, tanpa klaim uji LAN M5.

Hard stop: perubahan material kolom/ERD/query memerlukan persetujuan ulang; perubahan otoritas sesi/owner atau kebutuhan ekspor mengarah ke refresh konteks. D-04/TLS/perangkat kedua berada pada M5. Next eligible: `DAILY-M4-01` untuk CK; 02–03 menunggu output sebelumnya. Set ini tidak menjalankan CK.
