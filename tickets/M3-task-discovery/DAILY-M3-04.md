# DAILY-M3-04 — gate integrasi penemuan tugas M3

- State: `awaiting_review` after [GO-001](../../checkpoints/DAILY-M3-04/go-001.md); batch 4; milestone M3-P04; trace DEL-01, SC-02/05/06/11. Code baseline `7e511fc6b3c062bcab434b1cd126508446bb634d` di `https://github.com/mission-fsd-22/to-do-list`.
- Authority: [M3 exit](../../contexts/implementation/milestones/M3-task-discovery.md), [verification](../../contexts/implementation/verification.md), [D-01/02/07/10](../../contexts/implementation/decisions.md), [set](README.md), owner tickets [02](DAILY-M3-02.md)/[03](DAILY-M3-03.md), `AGENTS.md` kode.
- Dependencies: 03 integrated output and 02 API/DB output accepted; 01 calendar contract. Successor: M5 consumes M3 evidence after closeout; M4 can run independently. Activation: `not-applicable` (review gate only). Reuse: RD-M3-01–06 verification, no extraction. Legacy: forbidden. SQL: `ephemeral-test-setup` only; no migration/data production. Empty: zero-task account is required gate case.

## Outcome, scope dan use path

Operator/reviewer menjalankan satu gate pada commit kode terintegrasi: API/DB matrix, browser Chromium desktop/mobile, quality commands, source comparison dan regression M1/M2 langsung. Entrypoint adalah revisi kode tertentu, kontrak 01, output owner 02/03, skema uji disposable dan prototipe ber-hash tetap. Endpoint adalah ledger per RC dengan `PASS`, `needs-review` atau `BLOCKED`, plus handoff kontrak discovery dan gap teridentifikasi ke M5 atau owner perbaikan. `UP-M3-04`: operator → command/test/capture current-code → ledger source→owner→AC→bukti → keputusan gate. Tidak ada endpoint runtime, perbaikan kode, atau persetujuan ticket otomatis.

True path yang dinilai: sesi → GET discovery owner-scoped → MySQL → task-client → overview/toolbar/daftar/pager. GET default M2, mutasi satu task dan rich-content tetap berfungsi. Gate tidak menghidupkan fallback filter browser, seed produksi, fitur Settings/dark theme/Delete All, atau LAN. Jika owner row gagal, laporan menunjuk owner dan regression boundary; 04 tidak mengambil implementasi atau menunggu PASS dirinya sendiri untuk memperbaiki gap.

## Acceptance criteria dan Review Contract

| AC / RC | Authority/type; PASS iff | Harness, observasi, evidence; forbidden substitute dan regresi |
| --- | --- | --- |
| AC-01 / RC-01 | M3/D-01/07, INTEGRATION: satu matriks query current-code membuktikan lima view, overlap/tanggal kosong/Done, dua akun, dua zona lokal, search/filter/sort, count/total dan paging konsisten dengan 01/02. | Fresh `npm run test:db` dan HTTP+MySQL cases pada commit gate, expected/actual IDs/count; owner PASS lama atau mock gagal. |
| AC-02 / RC-02 | M3/D-02, UI: Chromium desktop/mobile membuktikan overview, popup/filter/sort/search, empty/filled/validation/active/pager dan row M2, dengan binding UI-M3-01–03 → owner → AC → bukti. | Fresh `npm test`, capture sumber/aplikasi sepadan 1440/390 dan breakpoint relevan, interaksi/fokus, ledger beda sengaja. Screenshot saja gagal. |
| AC-03 / RC-03 | M2/M2.1, REGRESSION: default GET M2, akun/sesi, create/edit/Done/reopen/delete/checklist/preview dan shared transport/rich-content/scrim tetap berjalan pada kode M3; tidak ada data antar akun. | Fresh API/DB/browser regression terarah + owner call/selector inventory; closeout lama saja gagal. |
| AC-04 / RC-04 | D-10/AGENTS, VALIDATION: `npm run lint`, `npm run format:check`, `npm test`, `npm run test:db` lulus pada commit yang sama; migration graph tetap 001/002, fixture disposable dibersihkan. | Empat log/exit code terpisah, commit hash, migration inventory dan teardown; sukses sebagian atau fixture tertinggal gagal. |
| AC-05 / RC-05 | M3/M5, HANDOFF: ledger menyatakan keputusan per row, seluruh beda sengaja/limitasi, kontrak kalender per perangkat, exclusions M4/M5, dan owner tiap gap. | Checkpoint dengan tautan bukti, baseline source commit/path/blob bila dipakai; pernyataan PASS tanpa locator/observasi gagal. |

Security readiness yang dinilai: SR-M3-01 owner isolation dan SR-M3-02 query validation dari 02; SR-M3-03 transport/session dan SR-M3-04 rich-content/scrim dari 03. Tidak ada kebijakan baru. Data kosong: satu akun baru tanpa tasks menunjukkan kartu 0, JSON `tasks:[]`, total 0, pager 1/1 dan empty message, lalu task pertama memperbarui hasil; tanpa seed migration. Evidence `evidence/DAILY-M3-04-<checkpoint>/`. Kegagalan gate menjadi laporan needs-review/BLOCKED dan rute perbaikan owner; tidak mengklaim milestone achieved sampai seluruh RC terbukti.
