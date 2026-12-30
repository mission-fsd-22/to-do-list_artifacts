# DAILY-M4-03 — gate terintegrasi Settings M4

- State: `awaiting_review` after [GO-001](../../checkpoints/DAILY-M4-03/go-001.md) on code commit `411fa099eef129d9b40b977c81850f062d8c60cb`; batch 3; milestone M4-P03; baseline kode `9dce8dcf1726275c0c3c783d69e0d4ea7d2a2d6f` di `https://github.com/mission-fsd-22/to-do-list`.
- Authority: [M4](../../contexts/implementation/milestones/M4-settings.md), [set](README.md), [verifikasi](../../contexts/implementation/verification.md), D-10 dan `AGENTS.md`. Dependencies: output 01 H-M4-01 dan 02 H-M4-02; M3/M3.1 preservasi. Successor: M5 memakai ledger M4 dan current-code baseline.
- Activation: `not-applicable` (gate bukti, tanpa capability runtime baru). Reuse: RD-M4-01..06 sebagai pemeriksaan, tidak membuat owner baru. Legacy: `forbidden` untuk workaround/fallback. SQL: `ephemeral-test-setup` hanya untuk gate DB; tidak mengubah migrasi. Empty: akun/tugas kosong harus tetap dibuktikan.

## Outcome, exact scope dan ownership

Jalankan gate M4 pada commit kode terintegrasi dan catat hasil per kontrak 01/02: profil, tema tersimpan, Delete All, logout, isolasi akun dan preservasi My Tasks. Baca perubahan dan jalur nyata, inventaris migrasi, tes dan screenshot. Ticket ini tidak mengimplementasikan API/UI baru, tidak mengambil repair owner 01/02, tidak mengklaim jaringan/perangkat kedua, export atau rilis akhir. Jika gate gagal, laporkan gap ke owner dan cek ulang setelah repair yang disetujui.

## Entrypoint, endpoint, handoff dan expected use-path

Entrypoint: operator/CI menjalankan D-10 `npm run lint`, `npm run format:check`, `npm test` (Chromium), `npm run test:db` pada commit hasil 01+02; data uji disposable dan akun browser terisolasi. Endpoint: ledger gate M4 berisi command, exit status, SHA kode, evidence API/DB dan Playwright desktop/mobile, source diff dan keputusan pass/fail; tidak ada state produksi yang berubah oleh ticket gate. `UP-M4-03`: commit terintegrasi → commands + inspeksi source/actual path → ledger → M5. Handoff ke M5: SHA kode yang diperiksa, bukti migrasi 003, route/UI aktif, tema dan isolation serta daftar beda sumber. Tidak ada persiapan dormant.

## Required invariants, SQL dan security

True runtime path dari 01/02 harus dapat ditelusuri: cookie sesi → account/task repository → MySQL → JSON → Settings/shell/token/list; tidak ada `localStorage` produksi, data demo, route/owner ganda atau fallback browser. SQL test DB disposable dibersihkan; migration inventory intended 001/002/003 saja. Akun baru light, task kosong, Delete All 0 row dan first created task/discovery harus bekerja. SR-M4-01..05 diverifikasi sebagai batas 01/02, tanpa kontrol baru. Kegagalan DB atau 401 tidak boleh memunculkan UI sukses. D-04 tetap deferred M5.

## Acceptance criteria dan Review Contract

| AC / RC | Authority/type; PASS iff | Harness, observasi, evidence; forbidden substitute dan regresi |
| --- | --- | --- |
| AC-01 / RC-01 | D-10: empat gate lint, format, Chromium dan DB lulus pada SHA terintegrasi, scope file/config sesuai repo | Command logs baru pada SHA, exit 0, migration inventory + cleanup DB; log lama/tes parsial dilarang; regresi M1–M3.1. |
| AC-02 / RC-02 | D-01/Project v4: API/DB dua akun membuktikan profil/theme dan Delete All hanya akun aktif, TODO/DONE, empty/invalid/401/403/503 | HTTP+disposable MySQL row evidence dan code path trace; mock/screenshot saja dilarang; regresi akun/tugas/discovery. |
| AC-03 / RC-03 | D-02/UI-M4-01..04: Settings, shell, list/filter/editor/dialog light/dark pada desktop/mobile sesuai sumber dengan beda disengaja tercatat | Playwright Chromium current-code screenshot pair 1440px/390px, data sepadan, visual comparison, fokus/dialog/cancel/confirm; hanya baseline historis dilarang; regresi shell M1 dan UI M2/M3. |
| AC-04 / RC-04 | M4/M2.1/M3.1: jalur JSON, scrim, kalender dan descriptor tetap satu owner, logout/401 dan empty state utuh; no legacy fallback | Static call-path inspection + Playwright/API regression current-code; evidence owner map dan hasil. Unit-only dilarang; direct regressions M1–M3.1. |
| AC-05 / RC-05 | M4→M5: ledger membatasi klaim M4, memberi SHA/handoff dan menyebut `#export` sengaja di luar scope serta D-04 tetap terbuka | Review ledger dan links evidence; tanpa bukti LAN tidak boleh mengklaim perangkat kedua; regresi keputusan scope. |

Setiap RC `PASS iff` observasi dan evidence pada barisnya tersedia. Baseline screenshot sumber yang stabil boleh dirujuk dengan artifact commit/path/blob terverifikasi; capture aplikasi dan test execution pada SHA integrasi harus baru. GO melaporkan actual path dan perbedaan; CK memeriksa secara independen. Bila bukti pihak luar/perangkat kedua tak tersedia, itu tidak menghalangi M4 karena hanya M5 yang mengklaimnya.

## Hard stop

Gate gagal tidak memberi `PASS`; kirim finding ke owner 01/02 atau planning bila kontrak berubah. Jangan memperluas 03 menjadi repair ticket atau mengubah persetujuan skema/ERD secara diam-diam.
