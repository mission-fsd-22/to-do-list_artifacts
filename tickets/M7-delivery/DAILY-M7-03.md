# DAILY-M7-03 — gate penerimaan Daily

- State: `approved` setelah [CK-001 PASS](../../feedback/DAILY-M7-03-ck-001.md) atas [GO-001](../../checkpoints/DAILY-M7-03/go-001.md), kode `a34e7e7a59df67e35455b68841aa63aeed050aba`; revisi 2 (`AM-M7-03-01`); batch M7-P03; sumber kode awal `6fa015827d2ee87e5791ffb1ef4a94aab5bcf645`.
- Authority: Project v4 SC-01–06/09–12, [M7](../../contexts/implementation/milestones/M7-delivery.md), M5/M6 closeout, D-04/D-07/D-08/D-11/D-16/D-17, AGENTS.md. Dependencies: 01/02/04/05 approved dan M5/M6 handoff. Activation: `not-applicable` (gate bukti). Reuse: R-M7-02/03 existing owners. Legacy: forbidden. SQL: tidak mengubah struktur/query; DB dua akun disposable untuk uji. Empty state: akun baru/list kosong dan hasil filter kosong harus tetap jujur.

## Outcome, entrypoint dan endpoint

Gate mengamati aplikasi terintegrasi melalui `npm start`/Chromium, HTTP/API, DB disposable dan perangkat kedua; endpoint adalah ledger `PASS/gap`, perbedaan sumber yang disengaja, prosedur operasi dan keputusan penerimaan. H-M7-01/02/04/05 adalah input, bukan pekerjaan implementasi P03. Bila ada gap, rute ke pemiliknya atau keputusan penundaan eksplisit peminta; jangan diam-diam memperluas ticket ini. API/DB tetap memakai skema UUID D-17 yang ditampilkan di [set](README.md#skema-erd-dan-query--d-17-sudah-dikonfirmasi); tidak ada perubahan struktur/query. Jika gate perlu mengubah query, tampilkan revisi ERD dan minta persetujuan sebelum pekerjaan itu.

## UI source trace

| HTML sumber → pemilik aplikasi | State gate yang representatif | AC/RC |
| --- | --- | --- |
| Welcome/register/login → `src/ui/auth/*` | validasi/error dan masuk, desktop/mobile | AC-01/RC-03-01 |
| My Tasks shell/sidebar/drawer → `src/ui/shell/*` | nav, tema, desktop/mobile | AC-01/RC-03-01 |
| List/filter → `src/ui/tasks/list/*`, `discovery/*` | kosong/berisi, filter/sort, selected/Done | AC-02/RC-03-02 |
| Editor/detail/dialog → `src/ui/tasks/editor/*`, `confirmation/*` | new/view/edit, Delta/checklist, dirty/delete | AC-02/RC-03-02 |
| Settings → `src/ui/settings/*` | profil, tema, Delete All batal/terima | AC-02/RC-03-02 |
| Tidak ada padanan halaman error → owner 04 | status 404/500 dan CSP | AC-03/RC-03-03 |

Sumber HTML tetap utuh. Variasi M5 yang sudah disetujui (cards, routes, selection, modal) dicatat sebagai beda sengaja, bukan cacat. Pemilik UI tetap komponen yang ditulis di tabel; P03 pemilik hanya gate.

## Acceptance dan Review Contract

| AC / RC | PASS iff; authority | Bukti minimum / regresi langsung |
| --- | --- | --- |
| AC-01 / RC-03-01 | Dua akun terpisah dapat daftar/masuk/keluar, sesi dan shell/profil bertahan reload, tanpa silang data; Project/M1/M6. | Satu alur Chromium dua akun, desktop/mobile sample; uji API owner negatif diwarisi dari 05 dan satu smoke revisi akhir. |
| AC-02 / RC-03-02 | Task create/edit/Done/reopen/delete, Delta/checklist, discovery Today/range/search/filter/sort/count/paging, Settings profil/tema/Delete All dan gagal simpan menghasilkan state benar; Project/M2–M5. | `npm test` dan `npm run test:db` pada commit integrasi akhir; sampel Chromium UI desktop/mobile light/dark untuk region relevan, data kosong/berisi dan dialog/validasi yang wakil. Rujuk bukti M5/M6 immutable untuk area tidak berubah; tidak mengambil ulang seluruh matriks. |
| AC-03 / RC-03-03 | UUID route/API, error docs, CSP enforced, backup/restore dan akses perangkat kedua nyata memenuhi handoff 05/04/02/01; M7/D-04/D-16/D-17. | Review bukti pemilik plus smoke jalur integrasi akhir (UUID URL, dokumen 404, CSP, health, browser kedua); tidak mengulang seluruh latihan restore atau matriks 04. |
| AC-04 / RC-03-04 | Ledger menautkan HTML→owner→AC→bukti dan membedakan PASS, gap, beda yang disetujui; SC-09 tak dianggap lulus tanpa perangkat kedua atau penundaan eksplisit; M7/AGENTS. | Ledger dengan SHA, environment, viewport, hasil dan keputusan penerimaan. |
| AC-05 / RC-03-05 | `npm run lint` dan `npm run format:check` lulus terpisah pada commit akhir untuk kode dalam cakupan; D-10. | Dua hasil command terpisah. |

P03 tidak menulis fitur baru. Test akhir cukup satu run suite per commit integrasi yang diuji, satu matriks UI **representatif** dan pemeriksaan bukti pendahulu; tidak mensyaratkan screenshot semua kombinasi. CK dapat memeriksa artefak dan rerun hanya untuk gap. Kegagalan masuk ledger dengan pemilik/tindak lanjut; keputusan acceptance mengikuti Project Context, tidak diasumsikan dari test hijau saja.

## AM-M7-03-01 — assertion visual mengikuti UUID

- Keputusan pengguna setelah [ledger preflight](../../evidence/DAILY-M7-03-preflight-001/gate-ledger.md): perbaiki assertion URL numerik lama di `tests/ui-live-visual.spec.js` agar menerima URL UUID, jalankan `npm test` sampai lulus pada commit akhir, jalankan ulang validasi ticket, perbarui ledger, lalu buat checkpoint GO `READY_FOR_CK`.
- Revisi edit scope terbatas pada assertion test tersebut dan bukti/ledger gate. `RC-03-02` tetap mewajibkan suite Chromium dan DB pada commit akhir; `RC-03-05` tetap mewajibkan lint/format terpisah. Tidak ada fitur baru, perubahan kode produksi, skema, migrasi, query, UI sumber, atau perilaku otorisasi.
- Hasil dan state preflight tetap historis. Handoff perangkat kedua dari 01 dan observasi Xiaomi 13T pada commit `6ced8e6e115f8c1d31637b67b0e23b42c4c71701` dapat dirujuk bila diff final hanya mengubah assertion test dan tidak dapat memengaruhi runtime; GO tetap harus menjalankan validasi commit akhir dan menjelaskan keterpakaiannya. Bila ada perubahan runtime atau gap baru, kumpulkan bukti baru atau kembalikan keputusan ke pemiliknya.

