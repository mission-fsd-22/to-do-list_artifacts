# DAILY-M3-1-01 — kalender lokal bersama di browser

- State: approved after [CK-001 PASS](../../feedback/DAILY-M3-1-01-ck-001.md); batch 1; milestone M3.1-P01 / audit C-01. GO: [checkpoint](../../checkpoints/DAILY-M3-1-01/go-001.md). Otoritas: [set](README.md), [M3.1](../../contexts/implementation/milestones/M3.1-code-centralization.md), D-02/07/10, AGENTS.md, M3 closeout.
- Dependensi: M3 closeout dan persetujuan skema/ERD/query yang dicatat set. Penerus: 03 menerima H-01 dan bukti owner. Aktivasi: `active-in-this-ticket`. Reuse: RD-01 `extract-shared`, RD-03/05 dipertahankan. Legacy: forbidden. SQL: `not-applicable` untuk perubahan SQL; fixture DB bila dipakai `ephemeral-test-setup`. Empty: akun tanpa tugas menampilkan kartu/daftar kosong dan editor create tetap mendapat hari lokal.

## Outcome, scope dan jalur nyata

Satu modul kalender browser memiliki pembentukan `localDay` (`YYYY-MM-DD`) dan tengah malam lokal menjadi UTC ISO untuk `fromInstant`/`toExclusive`. Entrypoint 1: `account-client` mengaktifkan `createTaskWorkspace`, `task-discovery-ui.getQuery()` memasok `view/search/priority/dateField/from/to/sort/order/page/pageSize` dari kontrol browser; `discoveryPath` di `task-client.js` menyusun URL dan tetap owner request, reload, error dan session loss. Entrypoint 2: `createTaskEditor.open({mode,task,profile,trigger})` dari workspace memakai kalender untuk Start date baru; task edit, save, dan validasi tanggal tetap milik editor. Tanggal input adalah nilai UI, bukan sumber otoritas server; URL tervalidasi di server.

Endpoint: GET discovery mempertahankan parameter wire yang sama dan UI menampilkan hasil akun; editor create menampilkan nilai `#start` hari lokal, edit mempertahankan nilai tersimpan. H-01 adalah fungsi/value kalender bersama yang dipanggil kedua konsumen, tanpa state persisten, efek samping atau retry. Hari/batas yang invalid tidak boleh diam-diam menjadi tanggal lain; UI validasi dan server tetap menangani inputnya. UP-01/02 harus ditelusuri dari komposisi ke kedua efek nyata, bukan unit test helper saja.

Jalur tunggal sesudah perubahan: kedua konsumen → modul kalender browser → URL atau `#start`. Hapus `localDate/localMidnight` lama di `task-client.js` dan `localDay` duplikat di `task-editor.js`; jangan simpan fallback. `task-discovery-ui.js` tetap owner kontrol/popup/pager, `task-list.js` owner row, `daily.js/css` owner shell/token. Tidak membuat pengambil waktu global, kalender server, halaman atau kontrol baru.

## Invarian, security dan UI

SR-01 (`preserve-seam`, D-07/D-01; OWASP ASVS input validation): kalender browser menyajikan parameter saja; validasi URL tak tepercaya tetap `validateDiscoveryQuery`, identitas tetap sesi. SR-04 D-04 LAN/HTTPS `deferred-policy`, tidak mengubah jaringan. Data kosong tidak diisi seed/default tugas; setelah task pertama disimpan, reload discovery memakai hasil API. Kontrak UI sumber `#form/#start` dan `#stats`/quick filters/popup/pager pada 1440/390 tetap; tema/Settings tidak masuk. Tidak ada perubahan CSS/DOM yang direncanakan. Tanggal create mengikuti perangkat, edit mengikuti nilai tersimpan; rentang timestamp memakai tengah malam lokal dengan DST dan batas atas eksklusif.

## Acceptance criteria dan Review Contract

| AC / RC | Otoritas dan syarat PASS | Harness, bukti, larangan pengganti dan regresi |
| --- | --- | --- |
| AC-01 / RC-01 | C-01/D-07: satu owner kalender dipanggil kedua jalur produksi; salinan lama hilang, `localDay`, `fromInstant`, `toExclusive` sama dengan kontrak M3 termasuk DST. | Inventaris definisi/caller, perbandingan URL pada hari batas dan dua zona, tes Chromium dengan jam/zona terkendali. Unit test helper saja gagal. |
| AC-02 / RC-02 | D-02/AGENTS: create/edit/default Start date, Today/Upcoming/Overdue, range, empty/filled, error range/reset, count/pager dan popup yang terpengaruh tetap source-faithful di desktop/mobile. | Chromium alur state relevan 1440/390 dan source/current screenshot pada data/viewport sepadan; catat beda sengaja. Bukti halaman lain tidak diperlukan. |
| AC-03 / RC-03 | D-01/07: server tetap memvalidasi parameter dan memakai akun sesi; URL tanpa/invalid rentang tidak diterima sebagai tanggal lain; hasil kosong tidak dibuat-buat. | Browser+API/DB terarah untuk parameter, hasil dua akun, nol tugas dan first task. Screenshot saja gagal membuktikan otoritas. |
| AC-04 / RC-04 | D-10: `npm run lint`, `npm run format:check` dan Chromium terarah lulus pada commit ticket. | Log terpisah menyebut commit sesudah commit, command, exit code dan scope; run lama tidak menggantikan run kode berubah. |

GO mencatat pemetaan UI-01/02: sumber → `task-editor`/`task-client` → AC → bukti. CK menelusuri kedua konsumen dan hanya meminta ulang bukti yang tidak terikat commit/revisi. Perubahan material tanggal/query memicu ulang gerbang AGENTS.md sebelum implementasi lanjut.
