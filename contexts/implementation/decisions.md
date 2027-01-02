# Decision Register — Daily

## D-17 — UUID IDs for M7

- Status: `confirmed` for M7 by explicit user confirmation after the existing live schema, ERD/cardinalities, proposed UUID structure, affected queries, and migration-only consequence were displayed. This decision authorizes planning and ticket scope; it does not record implementation completion.
- Existing observed schema: `accounts.id BIGINT UNSIGNED AUTO_INCREMENT PK`; `sessions.id BIGINT UNSIGNED AUTO_INCREMENT PK`, `sessions.account_id BIGINT UNSIGNED FK`; `tasks.id BIGINT UNSIGNED AUTO_INCREMENT PK`, `tasks.account_id BIGINT UNSIGNED FK`, and `tasks.modified_by_account_id BIGINT UNSIGNED FK`; `schema_migrations.version VARCHAR(100) PK`.
- Decision: use UUID text `CHAR(36) CHARACTER SET ascii COLLATE ascii_bin` for `accounts.id`, `sessions.id`, `tasks.id`, `sessions.account_id`, `tasks.account_id`, and `tasks.modified_by_account_id`. Keep `schema_migrations.version` unchanged. Preserve the existing relationships and cardinalities:

```mermaid
erDiagram
  accounts {
    CHAR36 id PK
  }
  sessions {
    CHAR36 id PK
    CHAR36 account_id FK
  }
  tasks {
    CHAR36 id PK
    CHAR36 account_id FK
    CHAR36 modified_by_account_id FK
  }
  accounts ||--o{ sessions : owns
  accounts ||--o{ tasks : owns
  accounts ||--o{ tasks : last_modified_by
```

- Migration rule: edit the existing initial migration files only; do not add a migration to convert IDs. A database that already recorded those migrations will not be changed by editing their files and must be recreated to use the approved schema. API ID values stay strings; route validation, ID generation, repository operations, and database/browser fixtures must be reconciled to UUIDs.
- Query boundary: all account/task/session ID joins, ownership predicates, direct task ID reads/writes/deletes, selected-ID operations, and creation/readback paths are in scope. Keep ownership and existing operation semantics. `schema_migrations` lookup remains string-version based. M7 tickets must show this accepted schema and affected query boundary; any material change requires a revised display and new confirmation.
- Effect: M7-P05 owns the UUID implementation and M7-P03 verifies it in final integration. No migration, query, application code, or live database has yet been changed. Reordering the package does not change the approved schema, ERD, query scope, or migration rule.

## D-15 — owner M6 dan batas data

- Status: `confirmed` untuk skema/ERD yang ada dan invariansi query M6; basis `observed` [audit M6](../../evidence/DAILY-M6-audit/baseline.md) pada kode `3e449d01d4c63d622acabe5e1617ec33c0473584`, `documented` Project/Stack v4 serta M5 closeout, dan `user-intent` dari konfirmasi eksplisit pengguna setelah skema, ERD/kardinalitas, serta usulan tanpa perubahan struktur atau SQL ditampilkan dalam percakapan.
- Pertanyaan: dapatkah modul browser, HTTP, akun, tugas dan test diatur menurut owner tanpa mengubah alur atau query? Usulan: gunakan peta owner pada [M6](milestones/M6-structure-csp.md), ekstraksi hanya pada seam berkonsumen nyata, pertahankan sesi server dan perilaku M5. Pemindahan repository tidak boleh mengubah SQL, transaksi, filter, sort, paging atau hasilnya.
- Dampak: M6-P01/P03/P04/P05/P06 dan M7-P03; import, static path, API, UI dan gate DB. Gate `AGENTS.md` terpenuhi untuk pemindahan repository P05 yang mempertahankan skema, relasi, SQL dan semantik query pada [M6](milestones/M6-structure-csp.md#gate-data-yang-perlu-konfirmasi). Ini tidak menyetujui perubahan fixture SQL, proyeksi, filter, sort, transaksi atau cakupan data; revisi material memerlukan skema/ERD/query yang ditampilkan lagi dan konfirmasi baru.

## D-16 — CSP M6

- Status: `confirmed` untuk policy CSP enforced M6 pada commit kode `6fa015827d2ee87e5791ffb1ef4a94aab5bcf645`; [02 CK PASS](../../feedback/DAILY-M6-02-ck-001.md) menerima Report-Only, [06 CK PASS](../../feedback/DAILY-M6-06-ck-001.md) menerima enforcement dan alur nyata. Basis historis `observed`: tiga pelanggaran inline style, header CSP belum ada, dan probe Quill terbatas dalam [audit M6](../../evidence/DAILY-M6-audit/baseline.md#audit-csp).
- Pertanyaan: bagaimana mengaktifkan policy tanpa merusak UI/Quill? Usulan: pindahkan inline style ke CSS class, uji policy same-origin melalui Report-Only pada alur nyata, lalu enforce setelah violation relevan bersih. Kandidat directive audit adalah titik awal untuk diuji, bukan policy final. Jangan gunakan `unsafe-inline`/`unsafe-eval` untuk menyembunyikan kegagalan. Trusted Types enforcement di luar M6.
- Dampak: M6-P02/P06, header HTTP dan asset browser; verifikasi Chromium meliputi auth, Settings, list, editor, dialog, semua mode Quill terpakai, dan event `securitypolicyviolation`. Jika policy memblokir alur, tahan enforce dan revisi rancangan.
- Hasil: policy yang ditegakkan adalah `default-src 'none'; script-src 'self'; style-src-elem 'self'; style-src-attr 'none'; connect-src 'self'; img-src 'self'; font-src 'self'; object-src 'none'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'`. [Ledger M6-06](../../evidence/DAILY-M6-06-go-001/README.md) mencatat nol violation relevan pada alur sah dan dua probe terlarang yang diblokir. Trusted Types enforcement tetap di luar M6.

## D-14 — M5 03B/03C confirmation handoff correction

- Source binding: code repository `https://github.com/mission-fsd-22/to-do-list`, commit `3e449d01d4c63d622acabe5e1617ec33c0473584`.
- Status: `confirmed`; claim `user-intent` from the user's “yasudah perbaiki” direction recorded with the [03C implementation evidence](../../evidence/DAILY-M5-03C-go-001/README.md). This is a planning correction to the consumed handoff, not a retroactive change to [03B CK-001 PASS](../../feedback/DAILY-M5-03B-ck-001.md).
- Decision: the 03B-owned shared modal accepts `{kind:'dirty'|'delete',count?,trigger,intent}` and returns only `confirmed|cancelled`. The modal owns copy, focus and dismissal; it receives no task IDs and performs no mutation. For deletion, the 03C caller freezes distinct selected IDs and count before opening the modal, keeps the IDs within its action handler, sends the original array once to the confirmed 03A `POST /delete` endpoint only after `confirmed`, and discards it on cancellation or session reset. The detail Delete control remains in the 03B route action row. The approved 03B full-width/viewport-height route sizing, bottom action row, mobile detail metadata block and list-only header New remain the presentation boundary consumed by 03C.
- Supersession: this decision replaces only the earlier wording in 03C that said the confirmation request carries task IDs. It clarifies the existing 03B `H-M5-03B` request/outcome interface and 03C `AC-02` consumer proof; the 03B accepted route/form/detail/dirty-modal behavior and 03A ownership, endpoint and query scope remain in force. The historical GO-002 and CK-001 records remain unchanged. 03C's effective ticket must identify this decision before a GO checkpoint claims the revised AC-02 review contract.
- Evidence and effect: [03B effective ticket and amendment](../../tickets/M5-task-cards-routes/DAILY-M5-03B.md#am-m5-03b-01--user-authorized-route-ui-refinement), [03B GO-002](../../checkpoints/DAILY-M5-03B/go-002.md), [03C current-commit proof](../../evidence/DAILY-M5-03C-go-001/README.md). 03C owns deletion activation, selected toolbar and frozen-ID lifecycle; 03B remains the shared confirmation and route presentation owner. No database structure, query, endpoint, or storage decision changes.

## D-11

- Question: What compact card/grid and browser-route contract replaces the task table and task modals in M5?
- Status: `confirmed` for the reviewed list-route visual direction and the user-refined `/new`, `/:id`, and `/:id/edit` desktop/mobile light/dark visual studies. The list contract includes the top-left selection checkbox, right-aligned `Overdue` (conditional) → `To Do`/`Done` → `Low`/`Medium`/`High` badges, bounded excerpt, compact unlabeled date row, relative modified footer, two-across mobile cards, priority fills and ink-blue shell/action palette. The source mobile Task overview collapse/expand control remains; the revised list study restores its omitted button and removes an unrequested checked-card outline. Route surfaces use the source editor fields and rich details on open pages without an editor modal box or duplicate exits. Mobile new/edit prioritize editor space; mobile detail/edit hide header New task; mobile edit puts Created/Modified dates below the editor and Modified by beside Cancel/Save changes on the next line. The user also confirmed one reusable confirmation modal for dirty `/new`/edit departure and destructive task actions, including the warning “Data yang belum disimpan akan hilang jika kembali. Yakin ingin kembali?”. P01 selected the 10 px tightened badges after Chromium measurement on contract-valid preview records, and recorded the shared modal presentation, `Move to To Do` reopen label, and route/history/dirty-form acceptance matrix. Live app/API evidence remains for P02–P04. Claim `user-intent` for `/`, `/new`, `/:id`, `/:id/edit`, list `Check all`/`Uncheck all`/`Delete`/`Done`, and detail-route `Done`. Checkbox selection alone cannot complete a task; New/edit cannot directly set Done. P01 is closed as a planning gate; ticket generation may proceed.
- Evidence: [M5 visual trace](milestones/M5-task-cards-routes.md#confirmed-visual-reference-for-the-list-route), the user's attached photograph and browser feedback, committed list [mobile light](../../evidence/M5-P01-preview-fit/overview-expanded-390-light.png), [mobile dark](../../evidence/M5-P01-preview-fit/overview-expanded-390-dark.png), [mobile selected](../../evidence/M5-P01-preview-fit/selected-no-outline-390-light.png), and [desktop light](../../card-preview/m5-list-route-desktop-light.png) captures, the [12 new/view/edit route captures](../../card-preview/m5-task-routes-preview.md), the [contract-valid preview measurement](../../evidence/M5-P01-preview-fit/README.md#follow-up-measurement-on-contract-valid-content), and [P01 closure with revised list and modal captures and route matrix](../../evidence/M5-P01-preview-fit/closure.md). The current source HTML and committed `src/ui/task-list.js`/`.css` and `task-editor.js` are the comparison baseline. The user's latest instruction confirms the refined route study for later M5 visual work, not implementation now. The older [card study](../../card-preview/m5-card-preview.md) retains palette/history value but has superseded New and selection placement. Sample data and visual controls do not establish production behavior.
- Effect: M5-P01 has frozen the planning UX contract: 252 px card, 10 px tightened badge fit, toolbar, two/three-line caps, top-left checkbox and badge order, one-line dates, relative modified footer, six priority colors, confirmation variants, and route/history outcomes. M5-P02 derives Overdue using D-07's existing local-day rule, a safe noninteractive excerpt from the existing Delta, and elapsed modified time from `updatedAt`. The list read already includes `content`, dates and `updatedAt`. M5-P03A consumes D-12/D-13 for bounded selected-task mutations; P03B owns routes/form and the shared confirmation modal; P03C consumes both for destructive route/list actions. Existing task APIs, owner isolation, Delta and discovery are preserved. M7-P03 must test the agreed departures from the source.
- Revisit trigger: responsive sizing/readability, completion and bulk-selection behavior, route transition, or data/query design changes materially.

## D-12

- Question: May M5 use the existing schema and account-scoped task reads and add an account-scoped multi-ID delete query?
- Status: `confirmed`; claim `user-intent` from the user's explicit confirmation after the existing `accounts`/`sessions`/`tasks` tables, their ERD/cardinality, the no-schema-change proposal, affected list/detail reads, and the proposed selected-task deletion boundary were displayed in chat.
- Decision: retain the existing structure and discovery query semantics. Card data comes from the account-owned list read; detail/edit data comes from the account-owned single-task read. Delete selected is a validated, bounded multi-ID operation restricted by authenticated `account_id` and submitted task IDs, with explicit stale/partial outcome handling. No client-supplied account ID is trusted. The user specifies `POST /delete` receiving an array of selected task IDs after modal confirmation on `/` or `/:id`; SQL shape remains ticket-level design within this boundary.
- Effect: the `AGENTS.md` schema/ERD/query gate is satisfied for M5-P03A deletion and P03B reads/single-status, as consumed by P03C, within this scope. A material change to structure, relationships, reads, or deletion scope requires a revised display and fresh explicit confirmation.

## D-13

- Question: May M5 add a bounded, account-scoped status update for selected To Do cards on `/`, with no schema change?
- Status: `confirmed` for the existing schema/ERD and added bounded, account-scoped bulk-Done query. The user explicitly confirmed the displayed tables, column types, keys, relationships/cardinalities, no structural change, and affected update scope after the preview and revised D-13 proposal were shown in chat. D-12 remains confirmed for its earlier scope.
- Decision: `Check all`/`Uncheck all` select only the visible page (at most 50 cards), and a checkbox never mutates status. `Done` on `/` updates selected `TODO` tasks owned by the authenticated account to `DONE`, sets `completed_at`, `modified_by_account_id`, and `updated_at`, and reports changed/skipped counts without exposing foreign tasks. `Done` on `/:id` uses the existing single-task account-scoped status operation. New starts `TODO`; edit omits the status selector. There is no column, enum, key, or relationship change. A detail-route action can restore a Done task to To Do, preserving the existing reversal behavior; confirm its UX during P01.
- Effect: the `AGENTS.md` schema/ERD/query gate is satisfied for M5-P03A bulk-Done work consumed by P03C within this exact scope. A material change to the schema, relationships, selection limit, ownership predicate, or update semantics needs a revised display and fresh explicit confirmation. See the schema/ERD and confirmed query boundary in the [M5 context](milestones/M5-task-cards-routes.md).

Repository kode: `https://github.com/mission-fsd-22/to-do-list`; commit rekonsiliasi M2.1: `7e511fc6b3c062bcab434b1cd126508446bb634d`. Keputusan D-01–D-10 di bawah mempertahankan asal dan status masing-masing; rujukan commit M1/M2 di dalamnya adalah bukti historis.

## Handoff keputusan setelah M3.1

[Closeout M3.1](../../checkpoints/DAILY-M3-1/close-001.md) pada commit `9dce8dcf1726275c0c3c783d69e0d4ea7d2a2d6f` membuktikan satu owner kalender lokal perangkat pada editor/discovery dan satu owner descriptor discovery server pada validator/repository. D-07 tetap berlaku tanpa perubahan aturan hari atau struktur/query; M4/M7 mempertahankan owner tersebut jika jalurnya tersentuh. D-08 untuk M4 dan D-04 untuk M7 masih terbuka.

## Handoff keputusan setelah M4

[M4 closeout](../../checkpoints/DAILY-M4/close-001.md) pada integrated code commit `411fa099eef129d9b40b977c81850f062d8c60cb` confirms D-08: theme preference is account data stored in MySQL, with the approved `accounts.theme` migration and session-owned profile/theme API. D-04 remains deferred for M7 LAN/HTTPS and trusted second-device work.

## Handoff keputusan setelah M2.1

[Closeout M2.1](../../checkpoints/DAILY-M2-1/close-001.md) menyelesaikan owner transport JSON browser (D-01/D-10), rincian Delta browser (D-06/D-09), ekspresi transisi `completed_at` repository (D-06), dan token scrim UI (D-02). Tidak ada keputusan produk, stack, skema atau query baru dari closeout itu. M3 dan M4 merekonsiliasi owner tersebut pada ticket yang mengonsumsinya. Sesudah closeout, pengguna menetapkan tanggal lokal setiap perangkat untuk M3 dan menyetujui skema/ERD M3 tanpa perubahan struktur; D-07 diperbarui di bawah. D-08 (`proposed` untuk persistensi tema M4) dan D-04 (`deferred` untuk M7) tetap terbuka.

Keputusan berikut membatasi bentuk implementasi, bukan menentukan endpoint, tabel, algoritma, atau nama file. Klaim `confirmed` bersumber dari Project/Stack Context; inferensi implementasi ditandai eksplisit.

## D-01

- Pertanyaan: Siapa pemilik identitas, sesi, dan data akun?
- Status: `confirmed`; klaim: `documented` untuk backend/MySQL dan isolasi akun, `inferred` untuk rincian pemisahan modul.
- Bukti: [Project v4](../project/project-v4.md#stakeholders-and-governance), [Stack v3](../stack/stack-v3.md#cross-stack-behavior-and-trade-offs).
- Keputusan: backend menetapkan sesi dan melakukan semua akses MySQL; browser tidak menjadi sumber identitas atau data otoritatif. Semua baca/ubah pengguna kelak memakai identitas sesi, termasuk Delete All.
- Dampak: M1-P01/P03/P04, kontrak akses paket tugas berikutnya. Gate: uji dua akun dan permintaan lintas akun. Kunjungi lagi bila Stack Context mengubah auth atau storage.

## D-02

- Pertanyaan: Bagaimana prototipe memandu UI tanpa memperluas M1?
- Status: `confirmed`; klaim: `user-intent` dari `C:/Workspace/to-do-list/AGENTS.md` dan `observed` dari `C:/Workspace/to-do-list/requirements/UI/daily-workspace-quill-v12.html` (SHA-256 tercatat di indeks). Keduanya berada di repository kode, di luar artifact store.
- Keputusan: bagian sambutan, masuk, daftar, signed-in shell, navigasi dan tampilan My Tasks kosong menjadi baseline visual/perilaku M1. `localStorage`, akun demo, label “Prototype lokal”, dan kontrol export tidak dibawa sebagai data/fungsi produksi. Bagian daftar/filter/editor/Settings menunggu scope ticket berikutnya.
- Dampak: M1-P02/P04/P05, kontrak shell bersama untuk UI berikutnya. Gate: perbandingan Playwright desktop/mobile pada state sepadan; beda sengaja dicatat. Kunjungi lagi jika baseline UI atau Project Context berubah.

## D-03

- Pertanyaan: Apa pemeriksaan kode berulang untuk sumber M1?
- Status: `confirmed`; klaim: `documented` [Stack v3](../stack/stack-v3.md#stack-overview).
- Keputusan: ESLint 10 memeriksa JavaScript browser/server/test, Prettier 3 memeriksa HTML/CSS/JavaScript sumber proyek, Playwright 1.66.1 menjalankan Chromium yang cocok untuk alur UI. Pemilik konfigurasi adalah paket M1-P01; entrypoint lint/format/test dan aturan rinci ditetapkan ticket P01, lalu digunakan seluruh paket kode. Kode prototipe dan artefak Atlas berada di luar scope format/lint aplikasi. Baseline legacy: tidak ada kode aplikasi. Pengecualian: belum ada; setiap pengecualian harus dicatat pada ticket.
- Dampak: M1-P01–P05 dan [verifikasi](verification.md). Gate: perintah repeatable lulus; versi terpasang dan browser dicatat. Kunjungi lagi jika Stack Context mengubah versi atau alat.

## D-04

- Pertanyaan: Bagaimana Daily diakses perangkat kedua dalam scope delivery?
- Rekonsiliasi M7: [01 CK-002](../../feedback/DAILY-M7-01-ck-002.md) dan [03 CK-001](../../feedback/DAILY-M7-03-ck-001.md) menerima bukti HTTP LAN dari perangkat kedua nyata. [M7 closeout](../../checkpoints/DAILY-M7/close-001.md) menutup gate delivery ini; uraian implementasi yang masih menunggu di bawah adalah konteks keputusan saat dibuat.
- Status: `confirmed` untuk HTTP LAN menurut instruksi langsung peminta; implementasi dan bukti perangkat kedua belum ada.
- Bukti: peminta menetapkan laptop menjalankan `npm start`, perangkat kedua pada jaringan yang sama membuka IPv4 laptop, dan scope Daily hanya sampai HTTP. [Stack v5](../stack/stack-v5.md) menggantikan pilihan HTTPS v4 untuk delivery M7. Checkpoint M1 dan dokumen historis tetap merekam batas localhost/HTTPS saat dibuat.
- Keputusan: M7-P01 menyediakan jalur `http://<IPv4-laptop>:<port>` di LAN yang sama, dengan bind ke antarmuka jaringan dan akses firewall yang sesuai. Tidak ada terminasi TLS atau sertifikat. Cookie sesi pada HTTP tidak memakai atribut `Secure`; pertahankan `HttpOnly`, `SameSite`, validasi Origin, masa sesi dan otorisasi akun yang ada. Trafik login, cookie dan tugas tidak terenkripsi; batasi penggunaan ke LAN yang dipercaya dan jangan membuka port ke internet. `npm start` menjadi perintah harian setelah konfigurasi awal. Ini bukan klaim bahwa akses perangkat kedua sudah berfungsi.
- Dampak: M7-P01 dapat diticketkan berdasarkan keputusan transport ini; P03 tetap menunggu bukti perangkat kedua nyata. M1 tetap ditutup untuk localhost dan RC-05 historis tetap `BLOCKED`. Revisit bila scope berubah ke jaringan publik atau HTTPS.

## D-05

- Pertanyaan: Apakah data demo `localStorage` perlu migrasi?
- Status: `deferred`; klaim: `unknown` untuk data pengguna nyata, `observed` untuk data demo prototipe.
- Bukti: `C:/Workspace/to-do-list/requirements/UI/daily-workspace-quill-v12.html` dan [Stack v3](../stack/stack-v3.md#cross-stack-behavior-and-trade-offs).
- Batas: M1 membuat data produksi baru di MySQL. Bila ada data demo yang wajib dipertahankan, refresh konteks dan tambahkan kerja migrasi sebelum cutover; jangan diam-diam memindahkan akun contoh atau hash browser.
- Dampak: transisi data, bukan paket M1 saat ini.

## D-06

- Pertanyaan: Apa batas otoritas dan representasi tugas sesudah M1?
- Status: `confirmed` untuk otoritas backend/MySQL dan Quill Delta dari [Project v4](../project/project-v4.md#definisi-domain) dan [Stack v3](../stack/stack-v3.md#cross-stack-behavior-and-trade-offs); `proposed` untuk rincian validasi dan interface.
- Keputusan: tugas milik akun sesi, status To Do/Done dan waktu selesai konsisten, rincian disimpan sebagai Delta terstruktur. Server memvalidasi bidang tugas dan membatasi setiap operasi pada pemilik. Browser tidak mengirim identitas yang dipercaya. Pilihan skema, payload dan sanitasi yang tepat menjadi gate M2-P01, dengan uji round-trip Delta/checklist dan konten berbahaya.
- Dampak: M2-P01–P05, M3-P01/P02, M4-P01; revisit bila sumber tugas atau status berubah.

## D-07

- Pertanyaan: Apa arti hari kalender dan timestamp untuk tampilan waktu lintas perangkat?
- Status: `confirmed` untuk acuan tanggal lokal tiap perangkat melalui keputusan eksplisit pengguna saat permintaan ticket set M3. Definisi Today/Upcoming/Overdue tetap [Project v4](../project/project-v4.md#meninjau-pekerjaan); prototipe yang memakai hari lokal browser adalah bukti UI.
- Keputusan: setiap pemuatan daftar menggunakan tanggal kalender lokal perangkat peminta. Field `DATE` dibandingkan langsung dengan tanggal itu. Untuk filter pada `created_at`, `updated_at`, dan `completed_at` yang tersimpan sebagai timestamp UTC, batas hari lokal perangkat dikonversi menjadi instan UTC; rentang From/To bersifat inklusif sebagai tanggal lokal dan dieksekusi sebagai interval UTC setengah terbuka agar hari pergantian daylight saving tetap utuh. Browser memasok kriteria tanggal/batas waktu kepada backend; backend memvalidasi bentuknya dan tetap membatasi akun dari sesi. Perangkat pada zona berbeda boleh memperoleh Today/Upcoming/Overdue berbeda pada saat yang sama. Tidak ada zona akun tersimpan atau perubahan skema.
- Dampak: M3-P01 merinci matriks tanggal kosong, Done, batas hari dan keselarasan UI/query; M3-P02–P04 membuktikan hasil pada dua zona perangkat dan hasil yang sama untuk acuan lokal yang sama. M7 mewarisi semantik per perangkat ini. Revisit bila produk kemudian mensyaratkan satu zona akun lintas perangkat.

## D-08

- Pertanyaan: Di mana pilihan tema tersimpan?
- Status: `confirmed`; klaim `user-approved` dari persetujuan eksplisit pada M4 ticket set, dengan implementasi dan verifikasi pada M4 closeout.
- Keputusan: preferensi tema akun disimpan di backend/MySQL melalui `accounts.theme ENUM('light','dark') NOT NULL DEFAULT 'light'`; UI memakai token terang/gelap sumber. Data `localStorage` prototipe tidak dipakai sebagai otoritas. Detail skema, query owner predicate dan respons API tercatat pada M4 ticket set.
- Dampak: M4-P01/P02/P03 selesai; M7 mempertahankan tema per akun pada integrasi produk. Revisit hanya jika Project Context mengubah persistensi preferensi.

## D-09

- Pertanyaan: Bagaimana Quill dan rincian tidak tepercaya dibawa ke produksi?
- Rekonsiliasi M7: [disposisi advisori Quill](../../checkpoints/DAILY-M7/quill-advisory-001.md) menerima jalur Delta yang digunakan setelah review sink dan CSP M6. Ekspor HTML Quill atau perubahan jalur render membuka penilaian kembali; uraian proposal di bawah adalah konteks sebelum bukti implementasi.
- Status: `proposed` untuk jalur distribusi/validasi tepat; klaim `documented` untuk Quill 2.0.3 dan advisory ekspor HTML di [Stack v3](../stack/stack-v3.md#cross-stack-behavior-and-trade-offs), `observed` untuk CDN pada prototipe.
- Batas: simpan Delta terstruktur, validasi input backend dan render tanpa mempercayai ekspor HTML. Sebelum M2-P03/P04 diaktifkan, periksa advisory versi terpasang, jalur pemuatan pada lingkungan lokal/LAN dan perilaku bila editor tak tersedia. Pemeriksaan dapat mengubah rincian ticket, bukan memilih stack baru diam-diam.
- Dampak: M2-P01/P03/P04/P05 dan gate keamanan M7.

## D-10

- Pertanyaan: Bagaimana code quality M1 diterapkan ke paket lanjutan?
- Status: `confirmed`; klaim `observed` dari `package.json`/`eslint.config.js` pada commit `3808dcbed881e5029e764fca60479b4723c9b9dd`, sejalan D-03 dan [Stack v3](../stack/stack-v3.md#stack-overview).
- Keputusan: entrypoint `npm run lint`, `npm run format:check`, `npm test` dan `npm run test:db` tetap dipakai untuk kode `src`, `tests` dan konfigurasi yang dicakup. Pemilik konfigurasi awal M1-P01; perluasan scope file pada ticket paket yang menambah sumber baru. Prototipe dan artefak Atlas tetap di luar lint/format aplikasi. Baseline legacy M1 lulus pada gate yang direkam; pengecualian baru harus dicatat dalam ticket.
- Dampak: paket kode M2–M4.1 dan M7 serta [verifikasi](verification.md); terapkan ke M5/M6 sesuai scope yang nanti ditetapkan. Revisit jika Stack Context atau konfigurasi proyek berubah.
