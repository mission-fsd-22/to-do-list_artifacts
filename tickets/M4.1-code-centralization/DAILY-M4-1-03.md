# DAILY-M4-1-03 — gate integrasi sentralisasi M4.1

- State: `approved` setelah [CK-001 PASS](../../../to-do-list_artifacts/feedback/DAILY-M4-1-03/ck-001.md) pada code commit `703343e3e552ed944153b86adeb163430e388c3b`; batch 3; M4.1-P03. Otoritas: [set](README.md), [milestone](../../contexts/implementation/milestones/M4.1-code-centralization.md), audit ulang C-01/02/03/08, D-01/02/08/10, `AGENTS.md` dan M4 closeout.
- Dependensi: 01 dan 02 CK `PASS` pada commit terintegrasi yang diinventarisasi. Penerus: closeout M4.1 dan handoff owner final ke M5. Aktivasi: `not-applicable`, karena ticket ini menilai hasil dan tidak menambah jalur runtime. Reuse: verifikasi RD-01–06; tidak mengambil ownership implementasi. Legacy: `forbidden`. SQL: `not-applicable`; pengujian DB disposable dan dibersihkan. Empty: akun baru/nol tugas serta sesi invalid diperiksa sebagai regresi, tanpa seed produksi.

## Outcome, scope dan jalur operator

Operator mengikat kode final pada satu commit, mererun metode discovery, menginspeksi definisi/caller terpilih, dan memutuskan apakah H-01/02/03 aktif serta M4 tetap terpenuhi. Jalur UP-04: operator → inventaris/diff/discovery → lint/format/Chromium/API-DB dan ledger visual yang relevan → checkpoint gate → CK → closeout/handoff M5. Endpoint adalah keputusan audit `PROVEN` atau finding terarah per RC; tidak ada output produksi atau data persisten baru. Handoff ke M5 adalah owner repository profil/transaksi akun, jenis hasil Settings, token danger, dan bukti regresi pada commit final. Jika gate gagal, perbaikan kembali ke 01/02 melalui alur yang berlaku; 03 tidak menyisipkan kode.

## Invarian, metode dan batas

Inventaris `rg --files src`, diff dari commit audit `411fa099...`, dan `discover.mjs` yang sama seperti audit ulang; review manual tetap diperlukan untuk klon semantik. Pemilik C-01/02/03/08 tunggal dan salinan yang diganti hilang. C-04/05/06 tetap lokal dan C-07 tetap memakai owner yang ada. Route, schema/migrasi, bentuk API, owner predicate, tema per akun, Delete All, discovery, kalender, rich content, JSON transport dan scrim tetap. Baseline source HTML tidak berubah. D-04 dan `#export` tetap di luar scope.

Security readiness mengonsumsi SR-M41-01/02/03 dari owner tickets; SR-M41-04 D-04 tetap `deferred-policy`. Tidak ada kontrol baru pada gate. Bukti M4 historis boleh dirujuk untuk baseline sumber yang tidak berubah dengan path/hash; implementasi/visual yang berubah perlu bukti pada commit final. Jika commit final identik dengan run owner lengkap dan fixture/config sama, gate dapat memakai log itu dengan identitas/path/hash tepat; tidak mengulang capture tanpa risiko yang berubah.

## Acceptance criteria dan Review Contract

| AC / RC | Otoritas dan syarat PASS | Harness, bukti, larangan pengganti dan regresi |
| --- | --- | --- |
| AC-01 / RC-01 | Audit C-01/02/03/08: satu mapper row dan lifecycle transaksi akun, jenis hasil Settings eksplisit, danger token dipakai konsumen; duplikat/literal yang diganti hilang; C-04/05/06 tetap lokal dan C-07 tetap owner sebelumnya. | Discovery JSON baru, diff, inventaris definisi/caller, jejak route→DB/JSON→browser dan CSS computed style. Jumlah klon saja gagal. |
| AC-02 / RC-02 | D-01/M4: profil/tema/Delete All tetap owner-scoped, empty/filled/invalid/401/503/rollback dan dua akun benar; discovery/default task tetap. | API/MySQL disposable terarah pada commit final, query/migrasi inventory, cleanup; mock API atau screenshot saja gagal. |
| AC-03 / RC-03 | D-02/AGENTS: UI-01–04 pada set mempertahankan source-faithfulness bagian terdampak pada desktop/mobile light/dark, dialog/error dan drawer/scrim; beda sengaja dicatat. | Chromium alur dan screenshot current vs sumber sepadan, viewport/data/state/expected/actual; sumber immutable boleh rujuk bukti M4, aplikasi yang berubah perlu capture baru. |
| AC-04 / RC-04 | D-10: `npm run lint`, `npm run format:check`, `npm test`, `npm run test:db` lulus pada commit terintegrasi atau bukti owner yang terbukti identik dan lengkap untuk command terkait. | Log terpisah commit, command, exit, config/fixture dan locator; log dari commit lain atau test parsial tidak menggantikan gate. |
| AC-05 / RC-05 | M4.1: tidak ada route/schema/API/provider/fitur baru; handoff owner ke M5 jelas dan D-04 tidak diklaim selesai. | Diff file, daftar route/migrasi/package, laporan keputusan per RC dan referensi CK owner. PASS parent tidak otomatis diwariskan. |

Tidak ada page/komponen baru. GO mencatat source → owner → AC → bukti final dan menyebut tiap perbedaan yang disengaja. CK meninjau bukti yang terikat commit secara independen tanpa mewajibkan run/capture ganda ketika kondisi sama. Perubahan material query/struktur/kontrak UI harus kembali ke keputusan dan persetujuan yang berlaku sebelum ticket owner direvisi.
