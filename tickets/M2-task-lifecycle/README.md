# DAILY-TS-M2 — siklus tugas pribadi

- Status set: `closed` sebagai milestone achieved; seluruh ticket M2 approved, termasuk gate integrasi 05 (CK PASS). Lihat [closeout M2](../../checkpoints/DAILY-M2/close-001.md). Revisi artefak v1 dengan penambahan `PD-M2-01`; milestone `DAILY-IC-M2 / M2`.
- Repository kode: `https://github.com/mission-fsd-22/to-do-list`, commit `56685ccb3a8edf79301b512fa762eb1aac24d1db`. Perubahan sejak baseline Implementation Context `3808dcbed881e5029e764fca60479b4723c9b9dd` hanya gerbang skema/ERD pada `AGENTS.md`; aplikasi M1 tidak berubah. Prototipe `requirements/UI/daily-workspace-quill-v12.html`, SHA-256 `FFAE583386983A9EC0784A55ADF6490032C354D430FD8740D5C8AEE0915383F4`.
- Otoritas: [Project v4](../../contexts/project/project-v4.md), [Stack v3](../../contexts/stack/stack-v3.md), [Implementation Context](../../contexts/implementation/index.md), [M2](../../contexts/implementation/milestones/M2-task-lifecycle.md), [D-01/02/06/09/10](../../contexts/implementation/decisions.md), [verification](../../contexts/implementation/verification.md), dan `AGENTS.md` kode. Pengguna menyetujui skema/ERD M2 dalam percakapan ini sesudah revisi `modified_by_account_id`; persetujuan berlaku hanya untuk rancangan dan cakupan yang ditampilkan. Perubahan material mengulang gerbang.
- Predecessor: M1 localhost closed, DAILY-M1-01–05 approved/CK PASS. Handoff sesi, profil, shell, MySQL dan quality commands tetap dipakai. D-04 perangkat kedua tetap deferred; M2 tidak membuka LAN.
- Implementation Context v2 mencatat set penuh M2 belum siap saat itu: kontrak P01 dan pemeriksaan D-09 belum dibuat. Set ini membekukan kontrak P01 dari persetujuan skema/ERD pengguna dan mencatat pemeriksaan advisory/distribusi D-09 di bawah. Aktivasi editor tetap bersyarat pada bukti GO/CK 03/04, tanpa mengubah keputusan Stack atau klaim konteks historis.

## Registry dan urutan

| ID | Outcome pemilik | State | Dependensi langsung | Batch |
| --- | --- | --- | --- | --- |
| [DAILY-M2-01](DAILY-M2-01.md) | Skema tugas, kontrak dan validasi server | approved | M1 handoff | 1 |
| [DAILY-M2-02](DAILY-M2-02.md) | API dan penyimpanan tugas milik sesi | approved | 01 | 2, paralel dengan 03 |
| [DAILY-M2-03](DAILY-M2-03.md) | Dialog/editor Quill dan state lokal | approved | 01 | 2, paralel dengan 02 |
| [DAILY-M2-04](DAILY-M2-04.md) | Daftar dasar dan integrasi API/editor | approved (CK PASS) | 02, 03 | 3 |
| [DAILY-M2-04-01](DAILY-M2-04-01.md) | Stabilkan tes breakpoint shell | approved (CK PASS) | 04 CK PASS dan gate 05 dilanjutkan | 3R |
| [DAILY-M2-05](DAILY-M2-05.md) | Gate integrasi M2 | approved (CK PASS) | 04 dan 04-01 CK PASS | 4 |

Urutan semula `01 → {02,03} → 04 → 05`; setelah temuan gate, kelanjutan `04 CK PASS → 04-01 CK PASS → ulangi 05`. 01–04 telah CK PASS. 03 menyiapkan state editor terisolasi dan 04 mengaktifkan penyimpanan nyata. 05 memeriksa, bukan memperbaiki otomatis. 04-01 mengatasi satu blocker test harness tanpa membuka kembali owner 04.

### PD-M2-01 — penambahan perbaikan gate

Pengguna meminta `DAILY-M2-04-01` setelah [gate attempt 05](../../evidence/DAILY-M2-05-go-001/gate-report.md) menunjukkan `npm test` pertama gagal 1/20 pada tes breakpoint shell dan run ulang lulus. 04 tetap CK `PASS`; tidak ada AC, skema, atau implementasi 04 yang dibuka kembali. 05 tetap memiliki RC-01–05 dan tidak mengambil pekerjaan perbaikan; RC-04 belum terbukti pada attempt itu. Ticket baru memiliki satu outcome berbeda: menstabilkan harness visual M1-02 yang dikonsumsi M1-04. Biaya tambahan adalah pengulangan tes breakpoint, dua run suite Chromium, dan gate 05 baru pada commit hasil perbaikan. Jalur kelanjutan: baseline 04 CK PASS + bukti attempt 05 → 04-01 GO/CK → ulangi 05. Tidak ada siklus yang mensyaratkan 05 PASS untuk memperbaiki blocker 05. Ticket 04-01 adalah ticket berikutnya yang dapat dipilih untuk GO; pembuatan ticket ini tidak mengotorisasi implementasinya.

## Kontrak data yang disetujui

**Ada:** `accounts.id BIGINT UNSIGNED PK`, email unik dan profil; `sessions.account_id BIGINT UNSIGNED FK → accounts.id`, token/expiry/revocation; `schema_migrations.version VARCHAR(100) PK`. M1 tidak diubah. **Usulan M2 yang disetujui:** `tasks(id BIGINT UNSIGNED PK AUTO_INCREMENT, account_id BIGINT UNSIGNED NOT NULL FK → accounts.id, modified_by_account_id BIGINT UNSIGNED NOT NULL FK → accounts.id, title VARCHAR(255) NOT NULL, priority ENUM('LOW','MEDIUM','HIGH') NOT NULL, status ENUM('TODO','DONE') NOT NULL, start_date DATE NULL, due_date DATE NULL, content JSON NOT NULL, created_at TIMESTAMP(3) NOT NULL, updated_at TIMESTAMP(3) NOT NULL, completed_at TIMESTAMP(3) NULL)`; indeks `(account_id, updated_at, id)`. Satu akun punya 0..n sesi dan 0..n tugas; satu akun dapat tercatat sebagai pengubah terakhir pada 0..n tugas. `account_id` dan `modified_by_account_id` selalu berasal dari sesi pada penulisan. Status `TODO` berarti `completed_at` null; `DONE` berarti terisi. `content` menyimpan `{format:'quill-delta',version:1,data:{ops:[...]}}`.

Query M2: daftar `WHERE account_id = ? ORDER BY updated_at DESC, id DESC`; baca/ubah/status/hapus satu `WHERE id = ? AND account_id = ?`; penulisan mengisi `modified_by_account_id` dari akun sesi. Metadata `Modified by` diambil lewat join `accounts.id = tasks.modified_by_account_id`, tetap dibatasi `tasks.account_id`. Tidak ada query search/filter/sort lanjutan M3 dan tidak ada Delete All M4. P01 harus menguji migrasi pada DB kosong/berakun serta konsistensi FK tanpa mengubah skema akun/sesi. Migrasi test seed tidak masuk migration graph.

## Entrypoint → endpoint → handoff / aktivasi

| ID | Jalur use nyata yang direncanakan | Aktivasi / bukti |
| --- | --- | --- |
| UP-01 / H-01 | `npm run migrate` → runner M1 → migrasi tasks dan kontrak validasi → skema/validator yang dipakai API 02 dan editor 03 | 01 `preparation-only` untuk fungsi tugas; 02 membuktikan pemakaian DB/validator, 04 membuktikan bentuk editor |
| UP-02 / H-02 | permintaan akun bersesi → Express task routes → validasi 01 → task repository dan MySQL → JSON tugas/error ke browser | 02 `active-in-this-ticket`; uji HTTP+DB dua akun |
| UP-03 / H-03 | shell M1 → New task/editor modal → Delta, metadata dan event save/cancel → 04 | 03 `preparation-only`; fixture visual test saja, tanpa data produksi; 04 menggantinya |
| UP-04 / H-04 | browser signed-in → My Tasks list/editor 03 → task API 02 → DB → daftar/editor yang diperbarui | 04 `active-in-this-ticket`; Playwright desktop/mobile dan reload/login kembali |
| UP-05 | test/gate entrypoint → bukti kode/DB/browser M2 → keputusan milestone | 05 `not-applicable` runtime; laporan gate |

H-01: kontrak DB/JSON dan server validator milik 01, konsumen 02 dan 03; ID account dari sesi, ID tugas string pada JSON, tanggal `YYYY-MM-DD` atau null, timestamp ISO UTC, Delta tervalidasi. H-02: API milik 02 menyediakan daftar/tugas tunggal dan hasil mutasi atau error stabil kepada 04; gagal simpan tidak mengubah state yang diklaim sukses. H-03: editor 03 mengirim draft terstruktur dan event cancel kepada 04, tanpa pemilik akun dari browser. H-04: komposisi 04 menyerahkan daftar dasar/state tugas nyata kepada M3 serta operasi satu tugas kepada M4; M3/M4 mengikuti keputusan milestone masing-masing. Kegagalan API tidak boleh ditutup dengan localStorage atau data demo.

## Reuse dan UI binding

| ID / code kind | Keputusan, bukti, pemilik → konsumen |
| --- | --- |
| RD-01 `ui-region` | `reuse-existing`: `src/ui/daily.js` shell/nav/header/profile M1 dan `daily.css` token; My Tasks 04 dan Settings M4 adalah varian region yang sama. 04 menambah New task pada header My Tasks; Settings kelak menyembunyikannya. Auth tetap varian terpisah. Jangan salin shell. |
| RD-02 `identifier-schema`/`predicate-validator` | `extract-shared`: bentuk tugas/status/Delta/date yang sama dipakai route 02 dan UI editor/daftar 03/04. 01 pemilik kontrak JSON dan validator server; browser memakai skema handoff untuk petunjuk input, tetapi tidak menggantikan enforcement server. |
| RD-03 `data-access` | `keep-local`: `src/account-repository.js` hanya akun/sesi; task repository 02 memakai pool `src/db.js` namun tidak menggabungkan kebijakan query tugas dengan kredensial. Semua query tugas memakai pemilik sesi. |
| RD-04 `ui-region`/`style-role` | `extract-shared`: dialog editor 03 dimiliki satu komponen, dipakai buat/ubah pada 04; varian title/default/date/metadata saja. Token M1 dan CSS prototipe memberi warna, jarak, tipografi. Preview rincian pada daftar 04 memakai Delta sama tetapi kontrol read-only berbeda, jadi tidak menyalin dialog. |
| RD-05 `state-workflow` | `keep-local`: status tugas di server 02 adalah otoritatif; checkbox dan pilihan status editor 03/04 adalah dua pemicu UI atas transisi yang sama. Tidak membuat state database bayangan di browser. |

| Binding | Sumber → pemilik → kriteria → bukti |
| --- | --- |
| UI-01 | HTML line 36 `#new`, `#modal`, `#form`, `#title`, `.properties`, `.footer`; CSS lines 2–4, 32; JS lines 43–44 → 03 → AC-01/02/03 → Chromium dialog create/edit, validasi, focus/cancel pada desktop/mobile, screenshot |
| UI-02 | HTML line 36 `#ribbon`, `#editor`; CSS lines 4, 8; JS lines 42–44 → 03 editor dan 04 detail preview → 03 AC-02/04, 04 AC-03 → Delta/checklist round-trip, error editor, screenshot |
| UI-03 | HTML line 36 `#tasks`; CSS lines 8, 15; JS line 40 `renderTable` → 04 → AC-01/02/03/04 → empty/filled/Done, preview/full, dialog delete, desktop/mobile screenshot |
| UI-04 | HTML line 36 `aside`, `#nav`, `main header`; CSS lines 31–33 → shell M1, 03/04 konsumen → 04 AC-05 → no shell regression, signed-in/drawer screenshot |

`#stats`, `#search`, filter, sort, `#activeFilters`, `#pager` dimiliki M3; Settings/Delete All/tema dimiliki M4. Tidak diaktifkan M2. Sumber memakai CDN, localStorage dan akun demo; produksi memakai aset Quill lokal, backend dan MySQL. Perbedaan ini dicatat pada bukti visual. Kontrak visual adalah terang M1; tema gelap menunggu M4. Footer pager fixed sumber adalah M3, sehingga 04 tidak menampilkan pager palsu.

## Quill D-09, keamanan, quality dan gate

Pemeriksaan 2026-12-29: Quill 2.0.3 belum tercantum pada `package.json` M1; sumber memuat CDN. [Advisory GHSA-v3m3-f69x-jf25](https://github.com/advisories/GHSA-v3m3-f69x-jf25) mencatat XSS pada ekspor HTML 2.0.3. [Dokumentasi instalasi Quill](https://v2.quilljs.com/docs/installation) menjelaskan paket npm dan aset CSS/JS. 03 memasang versi Stack 2.0.3 dan melayani aset lokal; 01/02 membatasi Delta pada teks, checklist, format toolbar dan divider yang didukung; 03/04 merender Delta melalui Quill terkendali, tidak memakai `getSemanticHTML()`/ekspor HTML sebagai HTML tepercaya. Bila aset/editor gagal dimuat, dialog menjelaskan kegagalan dan melarang simpan; 04 menampilkan rincian aman tanpa mengeksekusi konten. Uji ulang advisory pada versi terpasang saat GO/gate. Jika jalur ini tidak dapat memenuhi keamanan, hentikan aktivasi dan refresh D-09/Stack; jangan mengganti versi/provider diam-diam.

SR-01 `implement-now` (D-01/D-06): otorisasi setiap operasi tugas dan `modified_by_account_id` dari sesi, 02/04. SR-02 `implement-now` (D-06/D-09): validasi input/Delta serta render aman, 01/02/03/04. SR-03 `implement-now` (M2/Project): DB gagal dilaporkan gagal dan tidak menciptakan sukses UI, 02/04. SR-04 `preserve-seam` (D-04): localhost saja, tanpa mengubah konfigurasi cookie/LAN M1. Cakupan rujukan: OWASP ASVS 5 input/API/otorisasi, OWASP Top 10 2025 injection/access control/supply chain, NIST CSF 2 Protect dan NIST SP 800-53 AC/SC/SI; tidak ada klaim audit kepatuhan.

D-10 adalah kebijakan tunggal: `npm run lint` (ESLint 10, JavaScript `src/tests`), `npm run format:check` (Prettier 3, HTML/CSS/JS aplikasi), `npm test` (Playwright Chromium), `npm run test:db` (DB). Tiap ticket kode membuktikan scope berubah; 05 menggabungkan hasil. Prototipe/Atlas di luar lint/format. Fixture test disposable/cleanup, tidak ada seed migrasi. Bukti source yang tidak berubah boleh merujuk artefak committed M1; screenshot implementasi dan run browser untuk state M2 harus baru pada commit ticket. P05 tidak mengklaim M3–M5 atau perangkat kedua.
