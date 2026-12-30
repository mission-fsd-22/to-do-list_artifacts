# M4.1 — audit sentralisasi terarah sesudah M4

- Audit baca saja terhadap kode commit `411fa099eef129d9b40b977c81850f062d8c60cb`; worktree kode bersih. M4 ditutup oleh [close-001](../../checkpoints/DAILY-M4/close-001.md) dan seluruh tiket M4 memperoleh CK `PASS`.
- Otoritas: [Project v4](../../contexts/project/project-v4.md), [Stack v4/metode audit](../../contexts/stack/stack-v4.md#metode-audit-sentralisasi-kode-pasca-milestone), [M4](../../contexts/implementation/milestones/M4-settings.md), [M4 ticket set](../../tickets/M4-settings/README.md), [M4 integrated CK](../../feedback/DAILY-M4-03/ck-001.md), D-01/02/06/08/10, dan `AGENTS.md` kode. Baseline predecessor: [M3.1 closeout](../../checkpoints/DAILY-M3-1/close-001.md) pada `9dce8dcf1726275c0c3c783d69e0d4ea7d2a2d6f`.
- Baseline source UI tetap `requirements/UI/daily-workspace-quill-v12.html`, SHA-256 `FFAE583386983A9EC0784A55ADF6490032C354D430FD8740D5C8AEE0915383F4`.

## Metode dan inventaris

Perintah audit yang dijalankan:

```text
rg --files src
git diff --name-only 9dce8dcf1726275c0c3c783d69e0d4ea7d2a2d6f..411fa099eef129d9b40b977c81850f062d8c60cb -- src package.json package-lock.json playwright.config.js eslint.config.js
node .atlas/evidence/DAILY-M3-1-audit/discover.mjs C:\Workspace\to-do-list
rg -n "localStorage|sessionStorage|fetch\\(" src
```

Discovery memakai script immutable yang sama dengan M3.1, Node `v24.19.0`, Espree `11.2.0`, dan ripgrep lokal. Hasil ringkas tersimpan di [discovery-summary.json](discovery-summary.json); output mesin lengkap dapat direproduksi dari command di atas. Script tidak mengubah kode atau konfigurasi produksi.

Discovery mencakup 29 unit produksi: 21 JavaScript, 4 CSS, 1 HTML, dan 3 SQL. Perubahan sejak M3.1 hanya berada pada `account-contract.js`, `account-repository.js`, `app.js`, `migrate.js`, `migrations/003_account_theme.sql`, `task-repository.js`, `ui/account-client.js`, `ui/daily.css`, `ui/daily.js`, `ui/task-client.js`, dan `ui/task-editor.css`.

Relasi satu hop yang diverifikasi:

| Jalur | Pemilik dan konsumen langsung |
| --- | --- |
| HTTP akun | `app.js` → `account-contract.js`, `account-repository.js`, `auth.js`; GET/PATCH `/api/profile`, PATCH `/api/profile/theme`, dan DELETE `/api/tasks` memakai session profile dan owner predicate. |
| Browser akun | `index.html` → `account-client.js` → `daily.js`, `task-client.js`, `json-transport.js`; Settings memakai shell yang sama, bukan shell kedua. |
| Tema | `daily.js` menerapkan `body.dark`; `daily.css` memiliki role token light/dark; task list, discovery, editor dan dialog mengonsumsi token itu. |
| Data | `migrate.js` mendaftarkan `001_accounts`, `002_tasks`, `003_account_theme`; `003` hanya menambah `accounts.theme`. Tidak ada seed produksi. |

Detektor menemukan 8 jendela klon empat baris dan dua warna berulang. Klon yang terdeteksi adalah rollback/transaksi repository, daftar format Delta server/browser, aturan panel CSS, dan import bersama rich-content; semuanya sudah diperiksa manual terhadap batas domain. Detektor tidak menentukan kepemilikan semantik, pemanggilan dinamis, atau peran warna. Tidak ada keputusan yang dibuat dari jumlah klon saja.

## Boundary dan keputusan kandidat

| ID / kind / disposisi | Definisi, caller, kontrak dan bukti | Batas pekerjaan M4.1 |
| --- | --- | --- |
| C-01 `identifier-schema` + `data-access` — `extract-shared` pada owner akun | Bentuk profil `{id,email,name,jobTitle,theme}` diulang pada `account-repository.js:14–20`, `51–65`, dan `74–87`. Proyeksi SQL alias juga berulang pada `findSessionProfile` dan `updateProfile`. Caller langsungnya adalah route akun di `app.js:99,143,152,166,171` dan bootstrap/mutasi Settings di `account-client.js:42–83,143–174`. | Satukan kolom/proyeksi dan mapper profil di `account-repository.js`; pertahankan ID/email dari server, `theme` default `light`, alias JSON, session join, `WHERE id = ?` dari sesi, dan API response. Tidak membuat tabel/kolom/route baru. Ini menyentuh pembacaan query; ticket final/kode wajib menampilkan kembali skema/ERD/query dan menunggu konfirmasi eksplisit pengguna bila rancangan dipakai. |
| C-02 `data-access` — `extract-shared` lokal | `createAccount` dan `updateProfile` memiliki pola connection → begin → work → commit → rollback/destroy → release di `account-repository.js:2–33` dan `68–99`. Keduanya berada pada owner akun dan memakai transaksi dengan kebutuhan hasil yang berbeda. | Boleh memusatkan wrapper transaksi internal akun saja; jangan menggabungkannya dengan `task-repository.js:55–70`, karena timezone, lifecycle task dan owner contract berbeda. Tidak memindahkan otorisasi atau kebijakan error ke helper global. |
| C-03 `style-role` — `extract-shared` | `daily.css:67` dan `257–262` memakai `#b34d4d` untuk role danger yang sama; tema gelap memberi override `#ef9999` untuk `.danger` dan Delete All. | Jadikan warna danger sebagai token light/dark di owner `daily.css`, lalu konsumsi oleh `.danger` dan `#settings #clear`. Nilai render yang disetujui M4 harus tetap sama; verifikasi screenshot Settings, task error, filter error dan dialog pada desktop/mobile kedua tema. |
| C-04 `integration-adapter`/`state-workflow` — `keep-local` | `account-client.js` memiliki `profile`, `settingsMutation`, `submit`, dan logout dengan kemiripan pending/generation/request, tetapi kontraknya berbeda: bootstrap profile, mutasi Settings, autentikasi, dan revoke session memiliki state/error/401 semantics berbeda. `daily.js` sudah menjadi owner render shell/theme, sedangkan `task-client.js` menjadi owner reset/reload task. | Jangan membuat request-state helper generik atau memindahkan policy 401/error/session antar klien. Pertahankan `requestJson` sebagai satu transport dan owner state yang sudah diverifikasi M2.1/M4. |
| C-05 `predicate-validator` — `keep-local` | `account-contract.js:12–31` memvalidasi perubahan profile/theme dengan `AccountValidationError`; `auth.js:14–64` memvalidasi registration/login dengan return `null`, email/password constraints, dan trust boundary berbeda. | Tidak menyatukan validator akun dan auth hanya karena `name`/`jobTitle` sama-sama dipangkas dan dibatasi 160 karakter. Server tetap owner validasi; UI validasi Settings tetap UX-only. |
| C-06 `data-access` — `keep-local` | Rollback/transaksi `account-repository.js` dan `task-repository.js` tampak serupa, tetapi akun mengelola identitas/session/profile sementara task mengatur UTC, snapshot discovery, status transition, dan owner task. | Tidak membuat DB wrapper lintas domain. `deleteAllTasks` tetap owner task dan memakai `WHERE account_id = ?`; M2.1 completed-at dan M3.1 descriptor/calendar tidak dipindahkan. |
| C-07 `reuse-existing` — seam predecessor | `json-transport.js`, `local-calendar.js`, `task-discovery-fields.js`, `daily.css:--scrim`, `daily.js` shell, dan `task-rich-content.js` masing-masing masih memiliki satu owner. Static scan tidak menemukan `localStorage`/`sessionStorage`, duplicate Settings shell, legacy route, atau fallback. | Tidak ada paket M4.1 untuk mengulang sentralisasi yang sudah selesai. M4.1 hanya mengonsumsi seam itu dan memeriksa regresi pada tema, Settings, Delete All, discovery, editor dan drawer. |

## Skema/ERD yang ada dan rancangan query C-01

**Ada:** `accounts.id BIGINT UNSIGNED PK`, `email_normalized VARCHAR(320) UNIQUE`, `name VARCHAR(160)`, `job_title VARCHAR(160)`, `password_hash VARCHAR(255)`, `theme ENUM('light','dark') NOT NULL DEFAULT 'light'`, `created_at/updated_at TIMESTAMP(3)`; `sessions.id BIGINT UNSIGNED PK`, `token_hash BINARY(32) UNIQUE`, `account_id BIGINT UNSIGNED FK → accounts.id`, expiry/revocation timestamps; `tasks.id BIGINT UNSIGNED PK`, `account_id` dan `modified_by_account_id BIGINT UNSIGNED FK → accounts.id`, task fields/status/timestamps; `schema_migrations.version VARCHAR(100) PK`. Indeks session dan task tetap seperti M4 ticket set. Satu akun memiliki 0..n sesi dan 0..n tugas, serta dapat menjadi pengubah terakhir 0..n tugas.

```mermaid
erDiagram
  accounts ||--o{ sessions : owns
  accounts ||--o{ tasks : owns
  accounts ||--o{ tasks : last_modified_by
```

**Usulan struktur:** tidak ada. Tidak ada tabel, kolom, indeks, FK, kardinalitas, migration, endpoint, atau bentuk response baru yang diusulkan.

**Usulan query C-01:** pusatkan hanya pemilihan kolom/alias dan pemetaan row menjadi profile DTO. GET profile tetap join `sessions.token_hash` ke `accounts`, PATCH profile/theme tetap memakai `accountId` dari session dan `UPDATE accounts ... WHERE id = ?`, lalu mengembalikan DTO yang sama. DELETE All tetap `DELETE FROM tasks WHERE account_id = ?`; query discovery tidak berubah. Parameter tetap terikat dan tidak ada identifier dari browser.

Skema/ERD di atas adalah keadaan yang sudah ada; C-01 hanya usulan cara berbagi proyeksi query/mapper. Persetujuan schema/ERD/query eksplisit pengguna belum diminta ulang untuk implementasi M4.1. Bila M4.1 dilanjutkan ke ticket atau kode yang memakai C-01, tampilkan rancangan ini lagi dan tunggu konfirmasi pengguna sebelum membuat ticket final, menulis query, migrasi, atau kode terkait.

## UI source → owner → kriteria → bukti

| Bagian source dan state | Owner aplikasi | Kriteria/bukti untuk pekerjaan turunan M4.1 |
| --- | --- | --- |
| `#settings`, `#username`, `#job`, `#accountEmail`, `#saveProfile`; kosong, valid, invalid, 503 | `daily.js` + `account-client.js`, API owner `app.js`/`account-repository.js` | Profile DTO tetap memantulkan nama/jabatan/email/theme setelah save, reload dan login; error tidak terlihat sukses. Gunakan live API/MySQL dan screenshot desktop 1440×900/mobile 390×844. |
| `#theme`, `body.dark`, `--bg/--side/--surface/--line/--text/--muted/--accent/--scrim`; light/dark | `daily.css` + `daily.js` | Jika C-03 diambil, danger token menghasilkan warna yang sama pada Settings, filter/editor/task error dan Delete All di kedua tema; tidak mengubah role token lain. Bandingkan source/current dan catat beda sengaja. |
| `#clear`, `#tasks`, `#logout`; cancel/confirm, empty/filled, 401/503 | `daily.js` + `account-client.js` + `task-client.js` | Delete All tetap idempoten dan owner-scoped, cancel tidak mengirim DELETE, failure tidak menampilkan sukses, logout/401 membersihkan profile/theme/list. Pakai regresi M4 live Chromium/DB. |
| My Tasks overview/filter/list/editor/drawer; tema dan empty state | Owner M2/M3/M2.1/M3.1 yang ada | Tidak berpindah owner. M4.1 hanya membuktikan preservasi discovery, calendar, descriptor, JSON transport, rich content dan scrim pada state yang tema/Settings sentuh. |

Source tetap referensi, tidak diubah. `#export` tetap di luar scope Project v4/M4; D-04 LAN/TLS/perangkat kedua tetap M5.

## Kesimpulan dan gate

Audit menemukan tiga kandidat terarah: C-01 mapper/proyeksi profil akun, C-02 wrapper transaksi internal repository akun, dan C-03 token role danger. Empat batas dipertahankan: policy state klien, validator auth/account, transaksi lintas domain, dan seluruh seam M2.1/M3.1 yang sudah memiliki owner tunggal.

Tidak ada kegagalan M4 aktif, perubahan kode, perubahan schema/query, atau kebutuhan rework yang ditemukan. Audit ini belum membuat ticket set M4.1 dan tidak mengaktifkan refactor. Jika pengguna memilih melanjutkan, ticket set harus membatasi pekerjaan pada kandidat yang dipilih, mengulang gate skema/ERD/query untuk C-01, mencatat source → owner → acceptance → evidence, lalu memiliki gate integrasi pada commit baru dengan lint, format, Chromium, DB/API dan visual evidence yang relevan.
