# M3 — penemuan dan tampilan tugas

Repository kode: `https://github.com/mission-fsd-22/to-do-list`; commit baseline perencanaan: `7e511fc6b3c062bcab434b1cd126508446bb634d`.

Status: `achieved`. Closeout: [DAILY-M3 close-001](../../../checkpoints/DAILY-M3/close-001.md), based on DAILY-M3-01–04 CK-001 `PASS` and the integrated M3-P04 gate at code commit `7b23f962f5433f7557a08aeaa7e66779ab4e2ca6`. D-07 dan skema/ERD M3 telah dikonfirmasi pengguna untuk ticket set. Trace: OUT-02/OUT-04, REQ-03/08/12, SC-02/05/06/11. Dasar: [Project v4](../../project/project-v4.md), [Stack v4](../../stack/stack-v4.md), [M2.1 closeout](../../../checkpoints/DAILY-M2-1/close-001.md), [keputusan](../decisions.md), [verifikasi](../verification.md).

## Outcome dan gate

Pengguna menemukan tugas miliknya lewat Today, Upcoming, To Do, Completed, Overdue, pencarian judul, filter prioritas/tanggal, pengurutan dan halaman daftar. Hasil dan hitungan mengikuti status serta tanggal tugas tersimpan, termasuk saat daftar kosong. Tanpa M3, tugas M2 hanya dapat dilihat pada daftar dasar. Settings dan serah lintas perangkat tetap M4/M5.

Entry: M2-P05 dan M2.1 closeout lulus; kontrak data/status/tanggal tugas stabil. M3 menggunakan transport JSON browser `src/ui/json-transport.js` melalui `task-client.js`, kontrak rincian `src/ui/task-rich-content.js` melalui daftar M2, dan token scrim `daily.css` untuk popup/backdrop yang memerlukannya; pemilik shell dan row dasar tidak berpindah. Pengguna telah memilih tanggal lokal setiap perangkat pada D-07 dan menyetujui skema/ERD M3 tanpa perubahan struktur. M3-P01 merinci batas `Today`/`Upcoming`/`Overdue`, konversi timestamp filter dari hari lokal menjadi batas UTC, tanggal kosong, count, sort dan paging. Dua perangkat dengan acuan lokal sama harus menghasilkan hasil yang sama; perangkat di zona berbeda boleh berbeda. Perubahan material rancangan skema/query mengulang gerbang `AGENTS.md`.

Exit: matriks tugas hari ini, mendatang, lewat tenggat, tanpa tenggat, Done, dan dua akun membuktikan setiap view. Pencarian, filter tanggal dan prioritas, sort, hitungan, pagination dan reset validasi terbukti pada backend dan Playwright. Perbandingan desktop/mobile pada state sepadan meliputi popup, pilihan aktif, empty state, dan pager. Kegagalan mengembalikan paket penyebab ke rework; M4 dapat berjalan sendiri setelah M2, tetapi gate produk akhir menunggu M3.

## UI sumber → pemilik → penerimaan → bukti

| Sumber HTML/CSS/JS | Pemilik konseptual | Kriteria dan bukti |
| --- | --- | --- |
| `#stats`, `.filter-card`, `quickFilters`, `matches`, `#overviewToggle` | Overview M3-P03 | Lima view, hitungan, state aktif dan collapse mobile sesuai sumber; Playwright dan screenshot data terisi/kosong. |
| `#search`, `#filterToggle/#filterPopup`, `#sortToggle/#sortPopup`, `#activeFilters`, `syncFilterDraft`/`render` | Toolbar M3-P03 | Pencarian, prioritas, field/rentang tanggal, validasi From/To, reset, sort dan penutupan popup/Escape sesuai sumber; Playwright desktop/mobile. |
| `#tasks`, `#pager`, `renderPager`, `.task-table` | Daftar M2-P04 diperluas M3-P03 | Hasil, empty message, jumlah, 10/25/50 per halaman, prev/next dan reset page saat query berubah; screenshot desktop/mobile. |

Kontrak bersama daftar M2-P04: baris, preview, checkbox dan tindakan tidak berubah ketika kriteria berubah. M3 hanya memiliki overview, toolbar, penyaringan dan pager; token dan shell tetap milik M1. Semua pilihan harus memakai data akun aktif dari backend.

Handoff M2.1: M3-P02 memperluas daftar melalui task-client yang sudah memakai transport JSON bersama, tanpa menyalin penanganan request di toolbar. M3-P03 mempertahankan preview/Delta pada pemilik rincian browser dan memakai token scrim bersama bila popup memerlukan overlay. Verifikasi M3-P04 harus membuktikan hasil filter/paging dan perilaku dasar M2 pada kode terintegrasi; closeout M2.1 adalah bukti predecessor, bukan bukti fitur discovery.

## Execution-planning map — kandidat, bukan ticket

| Paket dan trace | Outcome, batas, exclusions | Dependensi dan interface | Preservasi / fixture | Bukti dan handoff; trigger |
| --- | --- | --- | --- | --- |
| `M3-P01` · OUT-02, SC-02/06/11 | Kontrak tanggal, view, filter, urutan, count dan paging yang konsisten. Tidak membuat UI/query. | M2-P01 + M2-P05 + M2.1 closeout (`interface prerequisite`); field tugas ↔ kriteria browser/backend. | Pertahankan status/tanggal M2 dan owner M2.1. Fixture: tidak berlaku. | Matriks kasus dan expected result untuk hari batas, tanggal kosong/Done, urutan tie/null dan dua akun; handoff ke P02/P03. Trigger: kebutuhan satu zona akun lintas perangkat yang baru. |
| `M3-P02` · OUT-02/04, SC-02/05/06/11 | Query daftar dan hitungan milik akun dengan view, pencarian, filter, sort dan paging. Tidak membuat UI/Settings. | M3-P01 dan konfirmasi skema/ERD/query (`decision gate`); API daftar ↔ DB. | Pertahankan API tugas M2, transport JSON M2.1 dan otorisasi sesi M1. Fixture: tidak berlaku. | Uji query kombinasi kriteria, batas tanggal, null, paging deterministik, dua akun, input tak sah; handoff data ke P03. |
| `M3-P03` · OUT-02, SC-02/06/11 | Overview, toolbar dan pager dari sumber; hubungkan ke P02. Tidak mengubah editor/Settings. | M3-P01 + M3-P02 (`interface prerequisite`); UI daftar M2 ↔ API discovery. | Pertahankan row/aksi M2, preview Delta dan token scrim M2.1. Fixture: tidak berlaku; data uji hanya di test DB. | Playwright Chromium desktop/mobile untuk semua view, kombinasi search/filter/sort, error range, popup/Escape, jumlah/pager, screenshot sumber setara; handoff UI discovery ke P04. |
| `M3-P04` · DEL-01, SC-02/05/06/11 | Gate penemuan dan rekonsiliasi hasil. Tidak mengklaim Settings atau lintas perangkat. | M3-P03 (`verification prerequisite`); browser/backend/DB. | Pertahankan hasil M2 untuk query default. Fixture: tidak berlaku. | Lint/format, uji API/DB dan Playwright matriks desktop/mobile, beda sengaja tercatat; handoff M3 ke penerimaan akhir. |

Graf: `M2-P01/M2-P05/M2.1 closeout → M3-P01`; `D-07 confirmed → M3-P01` (decision input); `M3-P01 + persetujuan skema/ERD/query → M3-P02`; `M3-P01/M3-P02 → M3-P03`; `M3-P03 → M3-P04`. Tidak ada fixture produksi atau adapter pengganti. Risiko utama adalah perbedaan hari lokal perangkat yang tidak tercermin dalam query, sort tidak deterministik, dan hitungan yang berbeda dari hasil; gate P01 dan pembuktian kombinasi mencegah drift.
