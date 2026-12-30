# DAILY-M3-1-03 — gate audit dan integrasi M3.1

- State: approved after [CK-001 PASS](../../feedback/DAILY-M3-1-03-ck-001.md); checkpoint [GO-001](../../checkpoints/DAILY-M3-1-03/go-001.md); batch 3; milestone M3.1-P03. Otoritas: [set](README.md), [M3.1](../../contexts/implementation/milestones/M3.1-code-centralization.md), [audit](../../evidence/DAILY-M3-1-audit/audit-report.md), [kajian CK](../../evidence/DAILY-M3-1-audit/ck-process-review.md), Stack v4, D-01/02/06/07/10, AGENTS.md.
- Commit kode terintegrasi yang disetujui: `9dce8dcf1726275c0c3c783d69e0d4ea7d2a2d6f`.
- Dependensi: 01/02 CK PASS dan commit kode terintegrasi. Penerus: closeout M3.1 dan hanya owner yang benar-benar berubah untuk M4/M5. Aktivasi: `not-applicable`, gate bukti tanpa kode produksi. Reuse: verifikasi RD-01–05. Legacy: forbidden. SQL: `ephemeral-test-setup` untuk DB test saja. Empty: akun tanpa tugas, hasil filter kosong dan editor create pertama termasuk gate.

## Outcome dan batas

Entrypoint operator adalah commit terintegrasi, checkpoint/CK owner, hash prototipe, metode audit `discover.mjs`, konfigurasi npm dan database uji disposable. Operator mengulang discovery terarah pada commit ini dan menjalankan satu set empat command D-10. Endpoint adalah catatan keputusan per baris dengan commit/exit code/artefak, owner untuk temuan, beda sengaja UI, serta handoff ke closeout. UP-04: operator → audit+test → ledger → keputusan milestone. Tidak membuat helper produksi, migrasi, query, kontrol atau perbaikan owner. Temuan kegagalan dikembalikan ke 01/02 atau perencanaan sesuai batas, bukan diam-diam diperbaiki di gate.

## Acceptance criteria dan Review Contract

| AC / RC | Otoritas dan syarat PASS | Harness, bukti, larangan pengganti dan regresi |
| --- | --- | --- |
| AC-01 / RC-01 | Stack v4/C-01/02: rerun metode audit pada commit integrasi; kalender dan descriptor masing-masing satu owner, semua konsumen langsung memakai owner, salinan lama/raw shared-role hilang; C-03/04 tetap lokal dan C-05 dipakai ulang. | Script/rg terikat commit, laporan semantik definisi/caller dan perbandingan audit baseline. Angka klon saja gagal. |
| AC-02 / RC-02 | M3.1/D-01/06/07: perilaku M1–M3 terkait sesi, tugas dan discovery tetap lulus, termasuk dua akun, tanggal batas/DST, default/empty, validasi, sort/count/paging dan editor default. | `npm test` Chromium dan `npm run test:db` MySQL disposable pada commit sama; matriks hasil dan cleanup. PASS owner lama tanpa gate integrasi gagal. |
| AC-03 / RC-03 | D-02/AGENTS: UI-01/02/03 memiliki sumber→owner→AC→bukti; desktop/mobile state terdampak source-faithful dan beda sengaja tercatat. | Chromium 1440/390 dan pasangan source/current untuk state tanggal/editor/discovery yang berubah; rujukan capture owner diterima jika commit, fixture, viewport dan kondisi sama. Screenshot auth/Settings baru tidak diperlukan. |
| AC-04 / RC-04 | D-10: `npm run lint`, `npm run format:check`, `npm test`, `npm run test:db` lulus pada commit final; migrasi tetap 001/002 dan test DB dibersihkan. | Empat log terpisah dengan commit sesudah commit, command, exit code dan scope, diff migrasi/teardown. Run penuh identik yang sudah terikat commit boleh dirujuk dengan path/hash; tidak ada rerun otomatis. |
| AC-05 / RC-05 | M3.1: tidak ada route/API shape, skema, provider, demo localStorage, M4 Settings/tema/Delete All atau M5 LAN baru; handoff hanya owner yang berubah. | Inventaris route, migrasi, modul dan diff; laporan gate menyebut pengecualian dan owner temuan. Klaim tanpa jejak kode gagal. |

Security readiness: tinjau SR-01/02/03 melalui bukti owner; SR-04 tetap keputusan M5. CK menilai jalur dan log secara independen. Perubahan kode setelah log menghanguskan bukti yang terdampak; tidak otomatis mengulang baris yang tetap proven. Gate gagal tidak menandai milestone achieved.
