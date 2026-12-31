# Verifikasi dan readiness — Daily

## M7 transport update — current

D-04 dan Stack v5 menetapkan HTTP pada LAN yang sama melalui IPv4 laptop. M7-P01 tidak lagi menunggu keputusan HTTPS/sertifikat dan dapat diticketkan; akses nyata dari perangkat kedua, bind/firewall, login/logout, cookie tanpa `Secure`, dan data bersama belum dibuktikan. Trafik login, cookie sesi, dan tugas tidak terenkripsi. Catatan HTTPS di bawah adalah riwayat gate sebelum keputusan ini, bukan kriteria penerimaan M7 saat ini.

## Gate M6 — achieved

[M6 closeout](../../checkpoints/DAILY-M6/close-001.md) mengikat enam ticket approved dan final CK `PASS` pada commit kode `6fa015827d2ee87e5791ffb1ef4a94aab5bcf645`. [06 CK-001](../../feedback/DAILY-M6-06-ck-001.md) membuktikan CSP enforced pada alur nyata, tanpa violation relevan; probe inline dan off-origin diblokir. [Bukti integrasi](../../evidence/DAILY-M6-06-go-001/README.md) mencatat peta source→owner→AC→observasi dan beda M5 yang disengaja, capture desktop/mobile light/dark, serta lint, format, HTTP, Chromium (37 passed, lima skip URL lama), dan MySQL/API disposable lulus pada SHA yang sama. D-15 dipertahankan tanpa perubahan skema atau query. [Audit awal](../../evidence/DAILY-M6-audit/baseline.md) tetap baseline historis. M7-P03 menerima handoff M6; status D-04 saat closeout M6 masih blocked, lalu diperbarui untuk HTTP LAN di atas.

## M5 ticket-source gate — planning record

[M5 context](milestones/M5-task-cards-routes.md) was `ready` for ticket generation after [P01 planning closure](../../evidence/M5-P01-preview-fit/closure.md). The 10 px badge fit, confirmation appearance, reopen label, and route/history/dirty-form matrix are recorded there. The user confirmed the committed [mobile light](../../evidence/M5-P01-preview-fit/overview-expanded-390-light.png), [mobile dark](../../evidence/M5-P01-preview-fit/overview-expanded-390-dark.png), [mobile selected](../../evidence/M5-P01-preview-fit/selected-no-outline-390-light.png), and [desktop light](../../card-preview/m5-list-route-desktop-light.png) captures as the list-route visual direction. They are standalone sample-data studies, not application evidence. D-12 remains confirmed for earlier reads, single-task status, and bulk deletion; D-13 remains confirmed for bounded account-scoped bulk Done with no schema change. P02/P04 must compare the implemented `/` UI with the source HTML for shared regions and with these captures for the intentional card/selection/palette differences: two-across mobile cards, top-left selection, `Overdue → status → priority` badges, unlabeled date row, two-line title, three-line safe noninteractive excerpt, relative modified footer, New in the header, five existing quick filters with the source mobile Task overview collapse/expand button, and Check/Uncheck in `#activeFilters` with contextual actions below. Selected task cards have no persistent outline; checkbox and action count communicate selection, while keyboard focus remains visible. Chromium checks must cover 390 and 320 px action fit, desktop, both themes, empty/filled/filtered/selected/Done/Overdue, valid long Delta/title/date content, light/dark New contrast, focus, and no overflow. P03A/B/C and P04 still prove selected and detail Done, deletion/cancel, stale/foreign IDs, account isolation, list count/filter refresh, and `/`, `/new`, `/:id`, `/:id/edit` direct load/history/session/validation behavior and deletion modal from list/detail. Record source → owner → acceptance → evidence and any justified visual adjustment from the selected captures. This paragraph records the P01 planning state; current implementation evidence is in the M5 handoff below.

The [P01 card-fit plan](milestones/M5-task-cards-routes.md#p01-card-fit-decision-for-ticket-generation) and [closure](../../evidence/M5-P01-preview-fit/closure.md) name valid boundary records and Chromium widths 320/390/700/1280 for both themes. The 252 px card and 10 px badge adjustment are planning targets; fresh application captures and behavior are still required at P02/P04. P02 implements working Check/Uncheck and selection state without displaying contextual Done/Delete before P03C activates their server path. P03A supplies bounded selected-task mutation outcomes, P03B owns route/form behavior and the reusable confirmation modal, and P03C consumes both for deletion from `/` or `/:id` and selected actions; P04 gates the integrated path. The modal covers dirty new/edit departure and single/bulk deletion, with action-specific copy and focus behavior. P01 has settled delete presentation, `Move to To Do`, and route/history acceptance; P03B/P03C/P04 prove them in the live application. No new schema or query scope is proposed beyond confirmed D-12/D-13.

The user also confirmed the [12 new/view/edit route visual captures](../../card-preview/m5-task-routes-preview.md) for later M5 implementation. P01/P03B compare `/new`, `/:id`, and `/:id/edit` with those light/dark desktop/mobile captures and the source editor: open page surface, no outer box or duplicate X/back actions, retained title/fields/Quill toolbar/details, no status selector on new/edit, and a single route-appropriate exit. Mobile new/edit prioritize editor height and a one-row scrollable toolbar; mobile edit shows Created/Modified dates below the editor, then Modified by beside Cancel and Save changes on one line. Header New task is hidden on mobile detail/edit and retained on desktop. The standalone study passed no-horizontal-overflow checks at 390 px in all states and at 320 px on dark edit, including the Modified by/action row. This is prototype evidence only. The list/detail deletion modal has no confirmed visual capture; real route navigation, Quill behavior, validation, session and mutation flows still require application evidence.

## Handoff verifikasi sesudah M5

[M5 closeout](../../checkpoints/DAILY-M5/close-001.md) mengikat enam ticket approved dan [04 CK-001 PASS](../../feedback/DAILY-M5-04-ck-001.md) pada code commit `3e449d01d4c63d622acabe5e1617ec33c0473584`. [04 GO](../../checkpoints/DAILY-M5-04/go-001.md) mencatat matriks HTML sumber → owner aplikasi → AC/RC → bukti dan perbedaan yang disetujui. [Bukti terintegrasi](../../evidence/DAILY-M5-04-go-001/README.md) mencatat lint/format exit 0, Chromium 34 passed/5 retired-path skips dan capture route/modal terfokus yang lulus, serta MySQL/API disposable exit 0. M7-P03 mengonsumsi baseline cards/routes/actions ini; M7-P01/P02 tetap memerlukan D-04, perangkat kedua, backup/restore dan operasi. Paragraf perencanaan M5 di atas adalah rekam historis, bukan status gate saat ini.

Repository kode: `https://github.com/mission-fsd-22/to-do-list`; commit rekonsiliasi M2.1: `7e511fc6b3c062bcab434b1cd126508446bb634d`. Bagian bukti M1/v2 di bawah adalah snapshot historis.

## Handoff verifikasi sesudah M3.1

[Closeout M3.1](../../checkpoints/DAILY-M3-1/close-001.md) mengikat kalender lokal browser, descriptor discovery server dan gate lint/format, Chromium 33/33 serta API/DB pada commit `9dce8dcf1726275c0c3c783d69e0d4ea7d2a2d6f`. M4 mempertahankan hasil M3/M3.1 pada UI/data yang disentuh tema dan Delete All; M7 menguji integrasi lengkap serta dua owner M3.1. D-08 dan D-04 tetap belum diputuskan.

## Handoff verifikasi sesudah M4

[M4 closeout](../../checkpoints/DAILY-M4/close-001.md) mengikat Settings, profil, tema per akun, Delete All, logout, isolation dan M3/M3.1 owner preservation pada integrated code commit `411fa099eef129d9b40b977c81850f062d8c60cb`. D-08 is confirmed by the approved schema/ERD/query and M4 evidence; D-04 remains deferred/blocking for M7 LAN/HTTPS, trusted second-device and delivery operations.

## Handoff verifikasi sesudah M4.1

[M4.1 closeout](../../checkpoints/DAILY-M4-1/close-001.md) mengikat mapper profil dan transaksi lokal repository akun, jenis hasil Settings, token danger, serta preservasi owner M4 pada code commit terintegrasi `703343e3e552ed944153b86adeb163430e388c3b`. Ketiga ticket CK `PASS`; gate terakhir mencatat lint, format, Chromium 38/38, API/DB disposable, dan perbandingan UI yang terdampak. M7 mengonsumsi handoff ini; D-04 tetap deferred/blocking untuk akses perangkat kedua.

## Handoff verifikasi sesudah M2.1

[Closeout M2.1](../../checkpoints/DAILY-M2-1/close-001.md) mengikat audit dan gate integrasi pada commit di atas: empat owner bersama telah diverifikasi, dengan preservasi alur akun M1 dan tugas M2. [Closeout M3](../../checkpoints/DAILY-M3/close-001.md) mengikat query/view/filter/paging, Playwright desktop/mobile, API/DB dan regresi owner bersama pada commit terintegrasi `7b23f962f5433f7557a08aeaa7e66779ab4e2ca6`. M4 harus membuktikan profil/tema/Delete All sambil mempertahankan klien JSON dan scrim drawer/editor/dialog; M7 memeriksa seluruh alur terintegrasi dan perangkat kedua. D-07 telah dikonfirmasi untuk tanggal lokal tiap perangkat; D-08 dan D-04 tetap terbuka sesuai [keputusan](decisions.md).

## Readiness board

| Area | Keadaan | Dasar / konsekuensi |
| --- | --- | --- |
| Target produk dan stack | complete | Project v4, Stack v4 selaras; baris M1 berikut mempertahankan snapshot historis. |
| Keadaan repo | complete | Greenfield dari file sumber dan Git commit saat ini. |
| Batas arsitektur M1 | complete | Browser, server, MySQL, sesi dan scope UI tercatat. |
| Keputusan M1 | partial | HTTPS/sertifikat LAN dan data demo ditunda dengan pemicu jelas. |
| Paket dan dependensi M1 | complete | Lima paket, graf dan bukti di dokumen M1. |
| Bukti implementasi | complete untuk localhost | DAILY-M1-01–05 approved dan CK PASS; bukti gate localhost tercatat pada DAILY-M1-05. Akses lintas perangkat deferred berdasarkan keputusan penutupan M1 dan tidak diklaim selesai. |

Catatan readiness pada refresh Implementation Context v2 di bawah ini adalah snapshot historis sebelum ticket M2 dibekukan dan dijalankan. M2 kini achieved sesuai closeout; M3-P01 dapat diticketkan setelah D-07 dan persetujuan skema/ERD pengguna, M7-P01 tetap menunggu D-04, dan tidak ada klaim akses lintas perangkat sebelum bukti nyata.

## Kontrak bukti M1

| Alur / batas | Bukti minimum |
| --- | --- |
| Daftar, masuk, keluar | Playwright Chromium: state sambutan/daftar/masuk, validasi dan error, masuk berhasil, muat ulang, keluar, sesi lama tidak dapat membuka workspace. |
| Identitas dan penyimpanan | Uji backend/DB: email unik, hash kata sandi bukan plaintext, profil akun yang sama kembali pada sesi browser baru; simpan gagal tidak dilaporkan berhasil. |
| Pemisahan akun | Dua akun: respons data hanya milik sesi masing-masing; permintaan dimanipulasi atau tanpa sesi ditolak. Perubahan akun berbeda tidak saling menimpa. |
| UI sumber | Playwright Chromium pada desktop dan mobile: sambutan, form masuk/daftar (termasuk error), shell My Tasks kosong, profil, hari/tanggal, sidebar desktop dan drawer mobile. Bandingkan screenshot dengan bagian sumber pada state data sepadan; catat viewport, browser, font/render environment, expected/actual/diff dan beda sengaja. |
| Kualitas dan operasi | Lint, format, test repeatable; versi paket terpasang dan advisory saat instalasi dicatat. Akses LAN/HTTPS diuji sebelum perangkat lain digunakan. |

M1 belum meliputi daftar berisi tugas, filter, editor, dialog hapus, Settings, tema, atau pembuktian Quill; bukti untuk area itu masuk milestone berikutnya. Sumber HTML tidak diubah untuk membuat pembandingan lulus. Bila bukti gagal, paket terkait diperbaiki atau gate M1 dinyatakan gagal dan rencana direvisi. Keterbatasan Chromium dan screenshot lintas OS dicatat; pemeriksaan backend dan perangkat kedua tidak digantikan oleh screenshot.

## Penelitian terarah dan risiko

- `R-01` (`answered`, confidence tinggi untuk batas perencanaan): apakah ada aplikasi/data otoritatif yang perlu dipertahankan? Inspeksi file repo dan prototipe pada commit sumber menemukan hanya kebutuhan/prototipe. Dampak: M1 mulai dengan akun MySQL baru; tinjau ulang bila data nyata diidentifikasi.
- `R-02` (`answered`, confidence tinggi untuk keputusan stack): stack terpilih dan risiko versi diambil dari [rekam Stack v3](../stack/supporting-stack-v3.md), termasuk Node lokal yang perlu diperbarui, advisory Quill/mysql2, dan pasangan Playwright/Chromium. Tidak membuat klaim versi terpasang baru. Dampak M1: pemeriksaan instalasi P01; Quill ditunda.
- `R-03` (`planned`): jalur HTTPS LAN, sertifikat yang dipercaya perangkat kedua, dan cookie sesi. Bukti yang diperlukan: koneksi nyata dua perangkat dan hasil sesi. Dampak: D-04, gate jaringan.
- `R-04` (`planned` untuk pekerjaan daftar tugas): batas hari/zona waktu Today/Overdue, data uji dan pembandingan visual saat data terisi. Tidak menghalangi M1 karena M1 hanya menampilkan tanggal hari ini dan daftar kosong.

Jika akses LAN, kebijakan sesi, atau perubahan Stack Context membuat kontrak M1 tidak dapat dipenuhi, refresh keputusan dan paket sebelum ticket yang bergantung dibuat. Backup/recovery MySQL serta transisi operasi tetap perlu rencana sebelum serah produk akhir; tingkat pemulihan tidak ditetapkan oleh sumber yang ada.

## Readiness board lanjutan dan bukti lintas fase

| Area | Status | Bukti/gate |
| --- | --- | --- |
| Project/Stack dan produk akhir | `documented`, selaras | Project v4, Stack v4; M5 dan M6 achieved, M7 tetap delivery akhir. |
| Repo pada refresh Implementation Context v2 | snapshot historis, hybrid | Baseline `3808dcbed881e5029e764fca60479b4723c9b9dd` mendahului implementasi tugas. Gate M2 final dinilai pada `1ce6543e850039f25a804cb5d5e99bf90859b2ad`; M2 closeout: [close-001](../../checkpoints/DAILY-M2/close-001.md). |
| M2 | `achieved` | DAILY-M2-05 GO-002 CK-001 `PASS`; closeout DAILY-M2 close-001 mencatat seluruh ticket approved dan handoff M3/M4. |
| M3 | `achieved` | [Closeout](../../checkpoints/DAILY-M3/close-001.md): ticket 01–04 approved, CK `PASS`; gate API/DB, Chromium desktop/mobile, regresi M2 dan kualitas pada commit terintegrasi. |
| M3.1 | `achieved` | [Closeout](../../checkpoints/DAILY-M3-1/close-001.md): ticket 01–03 approved, CK `PASS`; kalender/descriptor bersama dan gate terintegrasi pada commit M3.1. |
| M4 | `achieved` | [Closeout](../../checkpoints/DAILY-M4/close-001.md): tickets 01–03 approved, CK `PASS`; integrated API/DB, Chromium desktop/mobile, source comparison, account isolation and quality gates. |
| M4.1 | `achieved` | [Closeout](../../checkpoints/DAILY-M4-1/close-001.md): ticket 01–03 approved, CK `PASS`; gate integrasi lint, format, Chromium desktop/mobile, API/DB disposable, source comparison dan handoff owner M7 pada commit final. |
| M5 | `achieved` | [Closeout](../../checkpoints/DAILY-M5/close-001.md): enam ticket approved, CK `PASS`; gate integrasi source/route/action, lint, format, Chromium desktop/mobile dan API/DB disposable pada commit `3e449d01d4c63d622acabe5e1617ec33c0473584`. |
| M6 | `achieved` | [Closeout](../../checkpoints/DAILY-M6/close-001.md): enam ticket approved, final CK `PASS`; enforced CSP dan gate kualitas/API/DB/UI pada commit `6fa015827d2ee87e5791ffb1ef4a94aab5bcf645`. |
| M7 | `planned`; P04/P01 ticket-ready | P04 dokumen error dimulai lebih dulu; P05 UUID menurut D-17 kemudian P02 backup/restore pada skema akhir. P01 memakai D-04 HTTP LAN dan menunggu bukti perangkat kedua; P03 menerima seluruh handoff untuk gate akhir. Handoff M5/M6 telah direkonsiliasi. |
| Aturan hari M3 | `confirmed` untuk acuan perangkat | D-07; batas hari dan matriks query tetap menjadi bukti M3-P01/P02. |
| Quill M2 | bounded path verified | M2-05 GO-002/CK-001 membuktikan validasi Delta, pemuatan lokal dan kegagalan aset pada scope M2; D-09 tetap perlu penilaian ulang untuk rilis/perangkat kedua. |
| M2.1 sentralisasi | achieved | [Closeout](../../checkpoints/DAILY-M2-1/close-001.md) pada commit `7e511fc6b3c062bcab434b1cd126508446bb634d`, seluruh ticket 01–05 CK `PASS`; audit C-01–07 di [laporan audit](../../evidence/DAILY-M2-1-audit/audit-report.md). |
| Jaringan M7 / P01 | `ticket-ready`; bukti pending | D-04 memilih HTTP LAN melalui IPv4 laptop; bind/firewall, cookie tanpa Secure, dan perangkat kedua belum dibuktikan. P04/P05 dapat berjalan tanpa jalur ini. |
| Dokumen error M7 / P04 | `ticket-ready` | Owner route/registry/page HTTP dan regresi API JSON/CSP dari M6; cakupan status dan teks dirinci di ticket. UI sumber Daily tidak memiliki halaman error yang setara, sehingga catat area ini sebagai tambahan delivery, bukan perbandingan HTML palsu. |
| UUID M7 / P05 | `planned` | D-17 telah mengonfirmasi skema/ERD/query dan aturan migrasi awal; ticket tetap menampilkan kembali skema dan dampak query yang sudah disetujui. Bukti DB disposable, FK, isolasi akun, UUID route/API/UI diperlukan sebelum P02. |
| Operasi M7 / P02 | `planned`, sesudah P05 | Backup/restore skema UUID akhir, startup, health, versi paket aktual dan penanganan DB gagal perlu bukti. |

| Batas | Verifikasi minimum dan kegagalan gate |
| --- | --- |
| Akun dan data | Uji API/DB untuk sesi, pemilik tiap operasi, dua akun serentak, permintaan tanpa sesi/ID asing, simpan DB gagal; kegagalan mengembalikan paket pemilik ke rework. |
| Tugas dan Delta | Create/edit/Done/reopen/delete tunggal, validasi tanggal/prioritas, timestamp, round-trip format/checklist, konten berbahaya, reload/masuk ulang; bukti UI dan DB harus cocok. |
| Discovery | Matriks Today/Upcoming/To Do/Completed/Overdue, batas hari, tanggal kosong, search, filter, sort, count dan paging deterministik pada akun aktif. |
| Settings | Profil, email, tema dan persistensinya sesuai D-08, Delete All batal/terima semua status akun aktif, keluar; akun lain utuh. |
| UI sumber | Untuk setiap bagian yang masuk scope ticket: bagian HTML → pemilik → kriteria → Playwright Chromium desktop/mobile; state kosong/berisi/error/dialog/tema yang relevan; catat viewport, data, expected/actual dan beda sengaja. M1 hanya membuktikan bagian M1. |
| Kualitas/operasi | `npm run lint`, `npm run format:check`, `npm test`, `npm run test:db` sesuai D-10; advisory versi terpasang, backup/restore dan health pada M7. |
| Lintas perangkat | Perangkat kedua nyata melalui HTTP LAN pada IPv4 laptop, sesi sesuai batas HTTP, profil/tugas tersedia setelah masuk; jika gagal atau tidak tersedia, SC-09 belum terbukti dan M7 tidak ditutup tanpa keputusan peminta. |

Riset lanjutan: `R-05` (`answered`, confidence tinggi untuk batas repo): inspeksi `src/app.js`, migrasi akun/sesi, `src/ui/*`, `tests/*` dan package metadata menunjukkan M1 telah diimplementasi tetapi belum ada tugas/Settings; dampak klasifikasi hybrid dan preservasi M1. `R-06` (`planned`): keputusan kalender D-07, dibuktikan dengan kasus hari batas dan zona dua perangkat sebelum M3-P01. `R-07` (`planned`): advisory, distribusi dan validasi Quill D-09 sebelum editor produksi. `R-08` (`planned`): bind/firewall HTTP LAN, perangkat kedua dan pemulihan MySQL sebelum M7. Klaim versi atau keamanan yang dapat berubah harus diperiksa ulang pada versi yang benar-benar dipasang saat ticket/gate, bukan diturunkan dari prototipe.

Readiness per milestone: M2, M2.1, M3, M3.1, M4, M4.1, M5 and M6 are `achieved` through their linked closeouts above. M7 remains `planned`: the package map is reconciled and P04 can be ticketed first, while HTTP LAN implementation and second-device evidence still block the final gate. Implementation Context v26 changes the M7 planning order without changing code or the M5/M6 contracts. Changes to source context, prototype, session, schema, or day/network transport decisions require reconciliation before the affected downstream work.
