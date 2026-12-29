# M3 — penemuan dan tampilan tugas

Repository kode: `https://github.com/mission-fsd-22/to-do-list`; commit sumber: `3808dcbed881e5029e764fca60479b4723c9b9dd`.

Status: `planned`. Trace: OUT-02/OUT-04, REQ-03/08/12, SC-02/05/06/11. Dasar: [Project v4](../../project/project-v4.md), [Stack v3](../../stack/stack-v3.md), [keputusan](../decisions.md), [verifikasi](../verification.md).

## Outcome dan gate

Pengguna menemukan tugas miliknya lewat Today, Upcoming, To Do, Completed, Overdue, pencarian judul, filter prioritas/tanggal, pengurutan dan halaman daftar. Hasil dan hitungan mengikuti status serta tanggal tugas tersimpan, termasuk saat daftar kosong. Tanpa M3, tugas M2 hanya dapat dilihat pada daftar dasar. Settings dan serah lintas perangkat tetap M4/M5.

Entry: M2-P05 lulus; kontrak data/status/tanggal tugas stabil. Sebelum membekukan ticket query, sepakati kontrak hari kalender untuk browser/server: tanggal acuan pengguna, zona waktu, batas `Today`/`Upcoming`/`Overdue`, konversi timestamp pada filter tanggal, serta hasil tugas dengan tanggal kosong. Prototipe memakai hari lokal browser; perilaku antar perangkat harus konsisten untuk tanggal acuan yang sama. Jika pilihan ini belum jelas, M3-P01 `blocked` dan paket query/UI yang bergantung belum ticket-ready.

Exit: matriks tugas hari ini, mendatang, lewat tenggat, tanpa tenggat, Done, dan dua akun membuktikan setiap view. Pencarian, filter tanggal dan prioritas, sort, hitungan, pagination dan reset validasi terbukti pada backend dan Playwright. Perbandingan desktop/mobile pada state sepadan meliputi popup, pilihan aktif, empty state, dan pager. Kegagalan mengembalikan paket penyebab ke rework; M4 dapat berjalan sendiri setelah M2, tetapi gate produk akhir menunggu M3.

## UI sumber → pemilik → penerimaan → bukti

| Sumber HTML/CSS/JS | Pemilik konseptual | Kriteria dan bukti |
| --- | --- | --- |
| `#stats`, `.filter-card`, `quickFilters`, `matches`, `#overviewToggle` | Overview M3-P03 | Lima view, hitungan, state aktif dan collapse mobile sesuai sumber; Playwright dan screenshot data terisi/kosong. |
| `#search`, `#filterToggle/#filterPopup`, `#sortToggle/#sortPopup`, `#activeFilters`, `syncFilterDraft`/`render` | Toolbar M3-P03 | Pencarian, prioritas, field/rentang tanggal, validasi From/To, reset, sort dan penutupan popup/Escape sesuai sumber; Playwright desktop/mobile. |
| `#tasks`, `#pager`, `renderPager`, `.task-table` | Daftar M2-P04 diperluas M3-P03 | Hasil, empty message, jumlah, 10/25/50 per halaman, prev/next dan reset page saat query berubah; screenshot desktop/mobile. |

Kontrak bersama daftar M2-P04: baris, preview, checkbox dan tindakan tidak berubah ketika kriteria berubah. M3 hanya memiliki overview, toolbar, penyaringan dan pager; token dan shell tetap milik M1. Semua pilihan harus memakai data akun aktif dari backend.

## Execution-planning map — kandidat, bukan ticket

| Paket dan trace | Outcome, batas, exclusions | Dependensi dan interface | Preservasi / fixture | Bukti dan handoff; trigger |
| --- | --- | --- | --- | --- |
| `M3-P01` · OUT-02, SC-02/06/11 | Kontrak tanggal, view, filter, urutan, count dan paging yang konsisten. Tidak membuat UI/query. | M2-P01 + M2-P05 (`interface prerequisite`); field tugas ↔ kriteria browser/backend. | Pertahankan status/tanggal M2. Fixture: tidak berlaku. | Matriks kasus dan expected result untuk hari batas, tanggal kosong/Done, urutan tie/null dan dua akun; handoff ke P02/P03. Trigger: zona waktu/hari belum disepakati. |
| `M3-P02` · OUT-02/04, SC-02/05/06/11 | Query daftar dan hitungan milik akun dengan view, pencarian, filter, sort dan paging. Tidak membuat UI/Settings. | M3-P01 (`interface prerequisite`); API daftar ↔ DB. | Pertahankan API tugas M2 dan otorisasi sesi M1. Fixture: tidak berlaku. | Uji query kombinasi kriteria, batas tanggal, null, paging deterministik, dua akun, input tak sah; handoff data ke P03. |
| `M3-P03` · OUT-02, SC-02/06/11 | Overview, toolbar dan pager dari sumber; hubungkan ke P02. Tidak mengubah editor/Settings. | M3-P01 + M3-P02 (`interface prerequisite`); UI daftar M2 ↔ API discovery. | Pertahankan row/aksi M2. Fixture: tidak berlaku; data uji hanya di test DB. | Playwright Chromium desktop/mobile untuk semua view, kombinasi search/filter/sort, error range, popup/Escape, jumlah/pager, screenshot sumber setara; handoff UI discovery ke P04. |
| `M3-P04` · DEL-01, SC-02/05/06/11 | Gate penemuan dan rekonsiliasi hasil. Tidak mengklaim Settings atau lintas perangkat. | M3-P03 (`verification prerequisite`); browser/backend/DB. | Pertahankan hasil M2 untuk query default. Fixture: tidak berlaku. | Lint/format, uji API/DB dan Playwright matriks desktop/mobile, beda sengaja tercatat; handoff M3 ke penerimaan akhir. |

Graf: `M2-P01 → M3-P01`; `M2-P05 → M3-P01`; `M3-P01 → M3-P02`; `M3-P01 → M3-P03`; `M3-P02 → M3-P03`; `M3-P03 → M3-P04`. Tidak ada fixture produksi atau adapter pengganti. Risiko utama adalah hari/zona waktu, sort tidak deterministik, dan hitungan yang berbeda dari hasil; gate P01 dan pembuktian kombinasi mencegah drift.
