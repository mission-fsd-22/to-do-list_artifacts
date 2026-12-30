# M2 — siklus tugas pribadi

Repository kode: `https://github.com/mission-fsd-22/to-do-list`; commit sumber: `3808dcbed881e5029e764fca60479b4723c9b9dd`.

Status: `achieved`. Closeout: [DAILY-M2 close-001](../../checkpoints/DAILY-M2/close-001.md), based on DAILY-M2-05 GO-002 and CK-001 `PASS`. Trace: OUT-01/OUT-02/OUT-03/OUT-04, REQ-02/04/05/07/12, SC-01/03/04/05/10. Dasar: [Project v4](../../project/project-v4.md), [Stack v3](../../stack/stack-v3.md), [arsitektur](../architecture.md), [keputusan](../decisions.md), [verifikasi](../verification.md).

## Outcome dan gate

Pengguna yang masuk dapat membuat, melihat, mengubah, menyelesaikan, membuka kembali, dan menghapus satu tugas miliknya. Judul, prioritas, tanggal, status, rincian Quill Delta dan checklist bertahan setelah muat ulang/masuk kembali; akun lain tetap terpisah. Ini membuat ruang kerja M1 berguna untuk mencatat pekerjaan. Penemuan lewat filter/pencarian/urutan menunggu M3, Settings dan Delete All M4, serta akses perangkat kedua M7.

Entry: gate M1 localhost dan kontrak sesi/pemilik data tersedia. Data tugas baru di MySQL; akun dan sesi yang sudah dibuat tetap berlaku. Pekerjaan desain kontrak tugas mendahului implementasi API dan UI. M2 tidak membuka server ke LAN. Tentukan batas validasi Delta, tanggal lokal dan timestamp, serta pemulihan saat Quill gagal dimuat sebelum ticket yang mengandalkannya dibekukan. Pembacaan advisory Quill pada versi yang dipasang adalah gate sebelum mengaktifkan editor; jangan gunakan ekspor HTML sebagai sumber tepercaya.

Exit: uji backend/DB membuktikan setiap baca/ubah/hapus terikat sesi dan pemilik, validasi tanggal/judul/prioritas/Delta, perubahan Done dan waktu selesai, error simpan, dua akun mengubah tugas sendiri bersamaan. Playwright Chromium membuktikan alur tersebut pada desktop/mobile dan membandingkan UI sumber pada keadaan kosong, berisi, Done, validasi, dialog, serta editor. Bila gagal, rework paket terkait dan jangan membuat ticket M3 yang bergantung pada kontrak tugas. Handoff: kontrak tugas dan daftar dasar berisi data untuk M3; delete-all tetap M4.

## UI sumber → pemilik → penerimaan → bukti

| Sumber HTML/CSS/JS | Pemilik konseptual | Kriteria dan bukti |
| --- | --- | --- |
| `#new`, `#modal`, `#form`, `#title`, `#status`, `#priority`, `#start`, `#due`, `.properties`, `.footer`; `open`/submit | Editor tugas M2-P03 | Dialog buat/ubah, default tanggal mulai, validasi, metadata, batal/simpan dan fokus sesuai prototipe; Playwright desktop/mobile pada data sepadan. |
| `#ribbon`, `#editor`, `.ql-*`, `checkProgress`, preview rincian pada `renderTable` | Editor dan tampilan rincian M2-P03/P04 | Format dan checklist bertahan sebagai Delta sesudah muat ulang; fallback kegagalan editor jelas; konten berbahaya tidak dieksekusi; screenshot editor dan preview desktop/mobile. |
| `#tasks`, `.task-table`, `.table-scroll`, baris rincian, checkbox, Edit dan hapus satu | Daftar dasar M2-P04 | Empty/filled/Done, coretan judul, preview/full detail, tanggal, prioritas dan konfirmasi hapus satu sesuai sumber; uji alur dan screenshot desktop/mobile. |
| Shell, header dan token M1 | Pemilik M1, dikonsumsi M2-P03/P04 | Kontrak signed-in, nav dan drawer tetap; perbedaan visual disengaja dicatat dalam bukti. |

`#stats`, `#search`, filter, sort, `#activeFilters`, dan `#pager` dimiliki M3; `#settings` dan Delete All dimiliki M4. Navigasi dan token adalah kontrak bersama M1. Varian My Tasks menampilkan New task; varian Settings kelak menyembunyikannya. M2 tidak mengaktifkan kontrol M3/M4 tanpa perilaku nyata.

## Execution-planning map — kandidat, bukan ticket

| Paket dan trace | Outcome, batas, exclusions | Dependensi dan interface | Preservasi / fixture | Bukti dan handoff; trigger |
| --- | --- | --- | --- | --- |
| `M2-P01` · OUT-01/04, SC-01/05/10 | Kontrak tugas, aturan otorisasi, tanggal/status/Delta dan migrasi MySQL siap dipakai. Tidak membuat UI atau query filter lanjutan. | M1-P03 (`interface prerequisite`); backend ↔ MySQL, sesi → pemilik tugas. | Pertahankan akun/sesi M1 dan migrasi ulang yang aman. Fixture: tidak berlaku. | Migrasi pada DB kosong dan berakun, skenario data valid/tidak valid, identitas pemilik dan format Delta terdokumentasi; handoff ke P02/P03. Trigger: jika semantik Delta/tanggal tak cukup jelas, tetapkan sebelum ticket P02/P03. |
| `M2-P02` · OUT-01/02/03/04, SC-01/03/04/05/10 | API dan penyimpanan create/read/update/status/delete satu tugas dengan pembatasan pemilik. Tidak membuat search/filter, Delete All atau UI. | M2-P01 (`interface prerequisite`); browser ↔ backend ↔ DB. | Pertahankan sesi M1, tidak menyentuh data akun lain. Fixture: tidak berlaku. | Uji DB/API dua akun, validasi, status dan timestamp, Delta/checklist, gagal DB, update/hapus ID asing; handoff data nyata ke P04/M3. |
| `M2-P03` · OUT-01, SC-01/10 | Editor dialog dan Quill mengikuti sumber untuk buat/ubah, validasi, format dan checklist. Tidak membuat daftar/filter/Settings. | M2-P01 (`interface prerequisite`); UI ↔ kontrak tugas, shell M1. Paralel aman dengan P02 sampai integrasi P04. | Pertahankan auth/shell M1. Fixture visual terisolasi untuk state editor; diganti P04. | Playwright interaksi dialog/validasi/editor dan perbandingan desktop/mobile; handoff editor ke P04. Trigger: advisory Quill dan jalur pemuatan harus diperiksa sebelum aktivasi. |
| `M2-P04` · OUT-01/02/03/04, SC-01/03/04/05/10 | Daftar dasar berisi data, preview rincian, checkbox Done/buka kembali, edit, hapus satu; hubungkan editor P03 ke API P02. Tidak membuat pencarian/filter/pager atau Delete All. | M2-P02 + M2-P03 (`interface prerequisite`); UI ↔ API, shell/navigasi M1. | Pertahankan empty state M1 dan pemisahan akun; mengganti fixture editor P03 dengan API nyata, invariant state/form dan Delta sama. | Playwright desktop/mobile buat→muat ulang→ubah→Done→buka kembali→hapus, dialog batal, gagal simpan; screenshot state sepadan dan beda sengaja; handoff daftar dan state tugas M3. |
| `M2-P05` · DEL-01, SC-01/03/04/05/10 | Gate integrasi M2 dan rekonsiliasi visual/perilaku. Tidak mengklaim M3, M4, atau M7; M5/M6 belum ditetapkan. | M2-P04 (`verification prerequisite`); browser/backend/DB/test evidence. | Pertahankan auth dan akses akun M1. Fixture: tidak berlaku. | Lint/format, API/DB, Playwright Chromium, bukti desktop/mobile sumber→pemilik→kriteria→hasil; handoff gate M2 ke M3. |

Graf: `M1-P03 → M2-P01`; `M2-P01 → M2-P02`; `M2-P01 → M2-P03`; `M2-P02 → M2-P04`; `M2-P03 → M2-P04`; `M2-P04 → M2-P05`. P02 dan P03 paralel aman setelah P01 sampai integrasi P04. Fixture: `M2-P03 → state editor lokal/kontrak tugas → M2-P04 → bentuk, validasi dan Delta tetap sama pada data nyata`.

Risiko: Delta dan checklist dapat menjadi jalur skrip atau rusak bila dibentuk ulang; simpan gagal dapat menyisakan state UI palsu; perubahan status harus konsisten dengan `completedAt`. Batasi bentuk input server, render dengan Quill terkontrol, dan verifikasi round-trip serta kegagalan DB. Ubah rencana bila kontrak tugas atau advisori Quill membatalkan jalur ini.
