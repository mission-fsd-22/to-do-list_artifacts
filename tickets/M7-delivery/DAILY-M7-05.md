# DAILY-M7-05 — UUID sebagai identitas akhir

- State: `approved`; batch M7-P05; CK review: [PASS](../../feedback/DAILY-M7-05-ck-001.md); sumber kode `6fa015827d2ee87e5791ffb1ef4a94aab5bcf645`; implementasi `b3e8dbf69bac6567e25a6e29948c13736de33b9e` pada [GO-001](../../checkpoints/DAILY-M7-05/go-001.md).
- Authority: [D-17](../../contexts/implementation/decisions.md#d-17--uuid-ids-for-m7), [M7](../../contexts/implementation/milestones/M7-delivery.md), M6 closeout, D-10, AGENTS.md. Dependencies: D-17/M6. H-M7-05 → 02/03.
- Activation: `active-in-this-ticket`; R-M7-01 `extract-shared` kontrak ID UUID, tanpa menggabungkan otoritas validator browser/server. Legacy ID numerik: forbidden. SQL: `intended-migration` untuk edit migrasi awal; `ephemeral-test-setup` untuk DB disposable. Empty state: database baru tanpa akun/tugas; registrasi membuat UUID pertama, daftar kosong.

## Scope dan skema yang telah dikonfirmasi

**Ada sekarang:** `accounts.id`, `sessions.id/account_id`, `tasks.id/account_id/modified_by_account_id` = `BIGINT UNSIGNED`; PK ID `AUTO_INCREMENT`; FK sesi→akun, tugas→pemilik akun dan pengubah akun. Kolom terkait lain: `sessions.token_hash BINARY(32) UNIQUE`; `accounts.email_normalized VARCHAR(320) UNIQUE`, `theme ENUM('light','dark')`; `tasks.status ENUM('TODO','DONE')`, `content JSON`, `start_date/due_date DATE`, timestamp(3), `INDEX(account_id,updated_at,id)`; `schema_migrations.version VARCHAR(100) PK`. **Disetujui D-17, belum ada:** keenam kolom ID/FK menjadi `CHAR(36) CHARACTER SET ascii COLLATE ascii_bin`, PK tanpa AUTO_INCREMENT; kolom, indeks, kardinalitas lainnya tetap. ERD: `accounts ||--o{ sessions`, `accounts ||--o{ tasks` (owner), `accounts ||--o{ tasks` (last modified). Diagram penuh ada di [set](README.md#skema-erd-dan-query--d-17-sudah-dikonfirmasi). Persetujuan terdahulu D-17 berlaku hanya untuk desain ini.

Edit `001_accounts.sql`/`002_tasks.sql` yang sudah ada; `003_account_theme.sql` dan `schema_migrations.version` tetap. Tidak membuat migrasi konversi. DB yang pernah memakai migrasi lama direkreasi sebelum jalur baru. Semua INSERT akun/sesi/tugas menghasilkan UUID, seluruh join dan predicate account/task/session ID memakai string UUID, termasuk detail, status, delete single/selected, owner check, count/list/discovery, dan readback. Filter/sort/paging tidak berubah semantik; tiebreak `id` sekarang leksikal UUID yang deterministik. Fixture numerik diganti di test yang memakai ID. Tidak ada seed produksi, adapter ID numerik, atau query SQL untuk data demo.

## Entrypoint, endpoint, handoff dan use path

`npm start` → migrator MySQL disposable/baru → tabel UUID → route akun/sesi/tugas yang menerima ID string dari URL/body tak tepercaya → validasi UUID pada batas HTTP → repository berparameter dan `account_id` dari sesi → respons JSON ID string dan navigasi `/:id`/edit di browser. H-M7-05 menyerahkan kontrak UUID teks, migrasi awal dan bukti DB/API/UI ke 02/03. Invalid UUID menghasilkan 400/404 sesuai kontrak route yang ada; UUID sah milik akun lain tidak terungkap. Insert gagal tidak melaporkan sukses. Tidak ada penyimpanan browser baru.

## Acceptance dan Review Contract

| AC / RC | PASS iff; authority | Bukti minimum / regresi langsung |
| --- | --- | --- |
| AC-01 / RC-05-01 | Migrasi awal pada DB kosong menghasilkan PK/FK UUID dengan relasi, indeks, `schema_migrations` tetap; tidak ada migrasi konversi/seed; D-17. | Inventaris diff migrasi, `SHOW CREATE TABLE`/metadata, FK dan DB disposable dibersihkan. |
| AC-02 / RC-05-02 | Akun, sesi, tugas dibuat dan dibaca kembali sebagai UUID string melalui jalur nyata; bad/foreign ID ditolak, dua akun terisolasi, operasi selected tetap berbatas pemilik; D-17/SR-M7-02. | Test DB/API terfokus pada registrasi→login→create→read/update/status/delete, invalid/foreign ID dan selected action; tanpa seluruh matriks discovery. |
| AC-03 / RC-05-03 | `/:id` dan `/:id/edit` menerima UUID, reload/navigasi dan hasil list/detail tetap benar; M5/D-17. | Chromium alur satu tugas pada desktop **atau** mobile; cek URL, hasil setelah reload. Bandingkan hanya region yang berubah bila ada perubahan render; bukti visual M5 diwarisi. |
| AC-04 / RC-05-04 | Database kosong memberi daftar kosong, registrasi pertama berhasil dan tidak memerlukan seed; D-17/M7. | DB disposable baru dan satu first-use path. |
| AC-05 / RC-05-05 | `npm run lint` dan `npm run format:check` lulus terpisah untuk cakupan kode; D-10. | Dua exit code, SHA dan config repo. |

SQL classification: edit dua migrasi awal = `intended-migration` hanya untuk DB baru; fixture test = `ephemeral-test-setup` melalui `tests/support/disposable-fixture.js` dengan cleanup; tidak ada `production-data`. GO mencatat inventaris SQL, actual use path dan hasil test terfokus; CK memeriksa itu. 02 memegang uji dump/restore; 03 memegang matriks terintegrasi. Hard stop: perubahan struktur/query/aturan migrasi di luar D-17 memerlukan tampilan revisi dan persetujuan baru.
