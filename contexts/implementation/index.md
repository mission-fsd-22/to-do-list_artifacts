# Implementation Context — Daily

- ID: `DAILY-IC`; revisi: `v17`; format: `implementation-context-creation@v1`; status: `needs-review` sampai ukuran/kontras final pada data valid, presentasi route delete, label reopen dan perilaku route M5, cakupan M6, serta dependensinya terhadap M7 ditetapkan. Pengguna telah memilih [preview list](milestones/M5-task-cards-routes.md#confirmed-visual-reference-for-the-list-route) dan [new/view/edit](milestones/M5-task-cards-routes.md#confirmed-visual-reference-for-task-routes) sebagai arah visual untuk implementasi nanti; ini bukan bukti implementasi. [Matriks P01](milestones/M5-task-cards-routes.md#p01-card-fit-review-before-ticket-generation) menetapkan pengukuran kartu pada data batas dan empat lebar layar. Satu modal konfirmasi bersama diminta untuk keluar dari form kotor dan hapus tugas; P03B memilikinya dan P03C mengonsumsinya. Checkbox seleksi di kiri baris atas; badge rata kanan berurutan Overdue (bila berlaku), To Do/Done, lalu Low/Medium/High. Toolbar Check all, Uncheck all, Delete, Done dan tombol Done pada route detail melengkapi kontrak M5; checkbox sendiri tidak mengubah status. D-12 tetap confirmed untuk cakupan sebelumnya; D-13 sudah confirmed untuk bulk Done dalam batas yang ditampilkan.
- Klasifikasi sekarang: `hybrid` — akun/sesi, MySQL, shell M1, siklus tugas M2, discovery M3 dan Settings M4 adalah batas nyata localhost; jaringan perangkat kedua belum selesai.
- Kesiapan ticket: M2, M2.1, M3, M3.1, M4 dan M4.1 `achieved`; [M5 draft](milestones/M5-task-cards-routes.md) `not-ready` untuk ticket sampai matriks fit/kontras P01 dan detail route yang diusulkan ditinjau. Checkout kode bersih pada commit `703343e3e552ed944153b86adeb163430e388c3b`; lihat [batas komponen M5](m5-component-boundary.md). D-12 dan D-13 sudah dikonfirmasi untuk cakupan masing-masing. [Preview list route](../../card-preview/m5-list-route-mobile-light.png) dan [12 preview task route](../../card-preview/m5-task-routes-preview.md) adalah arah visual yang dikonfirmasi. M6 belum ditentukan. D-04, jaringan, backup/restore dan delivery dimiliki M7, bukan M5; lihat [readiness dan bukti](verification.md).
- Repository kode: `https://github.com/mission-fsd-22/to-do-list`; commit sumber tetap commit terintegrasi M4.1 `703343e3e552ed944153b86adeb163430e388c3b`. Perubahan UI yang belum dikomit di checkout kode tidak masuk baseline revisi penomoran ini. Baseline rekonsiliasi M3.1: `9dce8dcf1726275c0c3c783d69e0d4ea7d2a2d6f`; audit awal M2.1 terikat `1ce6543e850039f25a804cb5d5e99bf90859b2ad`. Dasar produk/stack: [Project v4](../project/project-v4.md), [rekam Project](../project/supporting-project-v4.md), [Stack v4](../stack/stack-v4.md), [rekam Stack](../stack/supporting-stack-v4.md). Baseline historis Implementation Context v2 terikat commit `3808dcbed881e5029e764fca60479b4723c9b9dd`; SHA-256 prototipe `FFAE583386983A9EC0784A55ADF6490032C354D430FD8740D5C8AEE0915383F4`.

## Read first

Untuk M5, baca [Project v4](../project/project-v4.md), [Stack v4](../stack/stack-v4.md), [M5 draft](milestones/M5-task-cards-routes.md), [M4.1 closeout](../../checkpoints/DAILY-M4-1/close-001.md), [D-11](decisions.md#d-11), [D-12](decisions.md#d-12), [D-13](decisions.md#d-13), dan [verifikasi](verification.md). [M7](milestones/M7-delivery.md) menerima handoff M5 setelah gate-nya lulus. Untuk pekerjaan M7, baca juga D-04/D-07/D-08. Audit M2.1/M3.1 sudah selesai; buka artefak historisnya hanya untuk jejak owner atau regresi terkait.

## Eksekusi saat ini

M1 selesai untuk localhost; gate RC-05 lintas perangkat pada checkpoint M1 tetap `BLOCKED` dan ditunda oleh keputusan penutupan, bukan terbukti. M2, M2.1, M3, M3.1, M4 dan M4.1 selesai pada closeout masing-masing; [M4.1](../../checkpoints/DAILY-M4-1/close-001.md) adalah commit terintegrasi terbaru. M5-P01 adalah paket perencanaan berikutnya: [tampilan list route yang dipilih](milestones/M5-task-cards-routes.md#confirmed-visual-reference-for-the-list-route) harus diuji terhadap sumber, data valid, dan ukuran layar sebelum ticket. D-12 mengizinkan baca/status-tunggal dan selected Delete pada batas tercatat; D-13 mengizinkan selected Done. P03A menyediakan mutasi server, P03B route/form dan modal bersama, P03C mengaktifkan aksi hapus/seleksi. M6 tetap belum didefinisikan. M7-P01 tetap menunggu D-04; M7-P03 menerima gate UI M5 bila M5 disetujui dan dicapai.

## Registry milestone

| ID | Status | Detail | Dependensi langsung | Kapan dibaca |
| --- | --- | --- | --- | --- |
| M1 — akun dan shell | achieved (localhost); lintas perangkat deferred | [M1](milestones/M1-account-workspace.md) | Tidak ada | Preservasi sesi/shell untuk M2 dan M4; jaringan M7 |
| M2 — siklus tugas | achieved | [M2](milestones/M2-task-lifecycle.md) | M1 | Kontrak tugas dan daftar dasar untuk M3/M4 |
| M2.1 — sentralisasi terarah | achieved | [M2.1](milestones/M2.1-code-centralization.md) · [closeout](../../checkpoints/DAILY-M2-1/close-001.md) | M2 closeout | Rekonsiliasi seam ketika dikonsumsi downstream |
| M3 — penemuan tugas | achieved | [M3](milestones/M3-task-discovery.md) · [closeout](../../checkpoints/DAILY-M3/close-001.md) | M2, M2.1 seam yang dikonsumsi | Handoff discovery untuk M7; parent M3.1 |
| M3.1 — sentralisasi terarah | achieved | [M3.1](milestones/M3.1-code-centralization.md) · [closeout](../../checkpoints/DAILY-M3-1/close-001.md) · [audit](../../evidence/DAILY-M3-1-audit/audit-report.md) · [audit CK](../../evidence/DAILY-M3-1-audit/ck-process-review.md) | M3 closeout | Handoff owner kalender dan descriptor untuk M4/M7 bila dikonsumsi |
| M4 — Settings | achieved | [M4](milestones/M4-settings.md) · [closeout](../../checkpoints/DAILY-M4/close-001.md) | M1, M2, M2.1; preservasi M3/M3.1 bila UI/data tugas dikonsumsi | Handoff Settings, tema, Delete All dan account isolation ke M7 |
| M4.1 — sentralisasi terarah | achieved | [M4.1](milestones/M4.1-code-centralization.md) · [closeout](../../checkpoints/DAILY-M4-1/close-001.md) · [ticket set](../../tickets/M4.1-code-centralization/README.md) | M4 closeout, audit ulang, konfirmasi skema/ERD/query C-01 | Owner final profil/transaksi akun, hasil Settings, dan token danger diserahkan ke M7; D-04 tetap terbuka |
| M5 — compact cards dan task routes | planned / needs-review | [M5 draft](milestones/M5-task-cards-routes.md) | M4.1 closeout; D-11; D-12 confirmed; D-13 confirmed | Card summary, list/new/view/edit/delete routes, selection actions dan Done; baca sebelum ticket M5 atau integrasi M7 |
| M7 — penerimaan dan perangkat kedua | planned; D-04 blocked; resequencing setelah M5/M6 | [M7](milestones/M7-delivery.md) | M1, M2, M2.1, M3, M3.1, M4, M4.1; M5/M6 TBD | Operasi LAN dan gate produk akhir |

Graf keadaan sekarang: `M1 → M2 → M2.1 → M3 → M3.1 → M4 → M4.1` sudah achieved; rencana M5 yang belum disetujui adalah `M4.1 → M5-P01 → {M5-P02, M5-P03A}; M5-P02 → M5-P03B; {M5-P02, M5-P03A, M5-P03B} → M5-P03C → M5-P04 → M7-P03`. M6 belum punya scope/edge. M7 mengonsumsi owner terintegrasi M4.1 dan tetap memerlukan handoff jaringan M1/D-04; hubungan M6 dengan M7 harus direkonsiliasi sebelum ticket M7. D-07 dan D-08 sudah confirmed; D-04 tetap deferred/blocking M7. Paket dan edge rinci ada pada tiap dokumen milestone; tidak ada fixture produksi yang menunggu migrasi.

## Registry keputusan

| ID | Status | Rekam | Dampak |
| --- | --- | --- | --- |
| D-01 | confirmed | [identitas/data](decisions.md#d-01) | M2–M4.1 dan M7; M5/M6 dinilai saat dibuat |
| D-02 | confirmed | [batas UI](decisions.md#d-02) | M2–M4 UI dan M7 visual |
| D-03 | confirmed | [pemeriksaan M1](decisions.md#d-03) | M1; diteruskan D-10 |
| D-04 | deferred/blocking M7-P01 | [jaringan aman](decisions.md#d-04) | M7-P01/P03, SC-09 |
| D-05 | deferred | [data demo](decisions.md#d-05) | Transisi bila data nyata ditemukan |
| D-06 | confirmed/proposed detail | [kontrak tugas](decisions.md#d-06) | M2, M3, M4 |
| D-07 | confirmed | [hari kalender](decisions.md#d-07) | M3-P01–P04, M7 |
| D-08 | confirmed | [tema](decisions.md#d-08) | M4, M7 |
| D-09 | proposed | [Quill](decisions.md#d-09) | M2, M7 |
| D-10 | confirmed | [quality](decisions.md#d-10) | Semua paket kode M2–M4.1 dan M7; M5/M6 dinilai saat dibuat |
| D-11 | confirmed visual direction and shared confirmation; proposed final fit and delete/runtime details | [M5 card and route contract](decisions.md#d-11) | M5-P01–P04, M7-P03 |
| D-12 | confirmed | [M5 schema/ERD/query boundary](decisions.md#d-12) | M5-P03A/P03B/P03C within approved scope |
| D-13 | confirmed for bounded bulk Done; no schema change | [bulk Done query boundary](decisions.md#d-13) | M5-P03A/P03C within approved scope |

## Rute perubahan

Perubahan paket/interface: perbarui dokumen milestone, graf lokal dan registry ini. Perubahan keputusan: perbarui [keputusan](decisions.md), [arsitektur](architecture.md), [verifikasi](verification.md), milestone terdampak dan kesiapan ticket. Perubahan Project/Stack Context, prototipe, atau kontrak sesi/data hidup: nilai `stale`/`revisiting` sebelum ticket downstream. Kegagalan gate mengarah ke rework, penundaan eksplisit, atau revisi milestone; jangan memperluas ticket yang sudah dibekukan diam-diam.
