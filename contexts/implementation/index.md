# Implementation Context — Daily

- ID: `DAILY-IC`; revisi: `v4`; format: `implementation-context-creation@v1`; status: `ready` untuk peta implementasi lanjutan.
- Klasifikasi sekarang: `hybrid` — akun/sesi, MySQL, shell M1, siklus tugas M2 dan discovery M3 adalah batas nyata localhost; Settings dan jaringan perangkat kedua belum selesai.
- Kesiapan ticket: M2, M2.1, M3 dan M3.1 `achieved`; [closeout M3](../../checkpoints/DAILY-M3/close-001.md) mencatat gate terintegrasi. M4–M5 tetap mengikuti keputusan dan dependency masing-masing. Lihat [readiness dan bukti](verification.md).
- Repository kode: `https://github.com/mission-fsd-22/to-do-list`; commit rekonsiliasi setelah M2.1: `7e511fc6b3c062bcab434b1cd126508446bb634d` (worktree kode bersih). Audit awal M2.1 terikat `1ce6543e850039f25a804cb5d5e99bf90859b2ad`. Dasar produk/stack: [Project v4](../project/project-v4.md), [rekam Project](../project/supporting-project-v4.md), [Stack v4](../stack/stack-v4.md), [rekam Stack](../stack/supporting-stack-v4.md). Baseline historis Implementation Context v2 terikat commit `3808dcbed881e5029e764fca60479b4723c9b9dd`; SHA-256 prototipe `FFAE583386983A9EC0784A55ADF6490032C354D430FD8740D5C8AEE0915383F4`.

## Read first

Untuk audit/refactor M2.1, baca [M2.1](milestones/M2.1-code-centralization.md), handoff [M2](milestones/M2-task-lifecycle.md), [metode Stack v4](../stack/stack-v4.md#metode-audit-sentralisasi-kode-pasca-milestone), [keputusan](decisions.md) D-01/D-02/D-06/D-09/D-10, dan [verifikasi](verification.md). Untuk milestone lain, buka baris registry dan dependensi langsungnya saja.

## Eksekusi saat ini

M1 selesai untuk localhost; gate RC-05 lintas perangkat pada checkpoint M1 tetap `BLOCKED` dan ditunda oleh keputusan penutupan, bukan terbukti. M2 selesai pada [closeout](../../checkpoints/DAILY-M2/close-001.md), M2.1 pada [closeout](../../checkpoints/DAILY-M2-1/close-001.md), dan M3 pada [closeout](../../checkpoints/DAILY-M3/close-001.md). M4-P01 menunggu D-08 dan gerbang skema/ERD untuk pekerjaan datanya; M5-P01 menunggu D-04. M3.1 selesai pada [closeout](../../checkpoints/DAILY-M3-1/close-001.md); status M3 tetap terpisah.

## Registry milestone

| ID | Status | Detail | Dependensi langsung | Kapan dibaca |
| --- | --- | --- | --- | --- |
| M1 — akun dan shell | achieved (localhost); lintas perangkat deferred | [M1](milestones/M1-account-workspace.md) | Tidak ada | Preservasi sesi/shell untuk M2 dan M4; jaringan M5 |
| M2 — siklus tugas | achieved | [M2](milestones/M2-task-lifecycle.md) | M1 | Kontrak tugas dan daftar dasar untuk M3/M4 |
| M2.1 — sentralisasi terarah | achieved | [M2.1](milestones/M2.1-code-centralization.md) · [closeout](../../checkpoints/DAILY-M2-1/close-001.md) | M2 closeout | Rekonsiliasi seam ketika dikonsumsi downstream |
| M3 — penemuan tugas | achieved | [M3](milestones/M3-task-discovery.md) · [closeout](../../checkpoints/DAILY-M3/close-001.md) | M2, M2.1 seam yang dikonsumsi | Handoff discovery untuk M5; parent M3.1 |
| M3.1 — sentralisasi terarah | achieved | [M3.1](milestones/M3.1-code-centralization.md) · [closeout](../../checkpoints/DAILY-M3-1/close-001.md) · [audit](../../evidence/DAILY-M3-1-audit/audit-report.md) · [audit CK](../../evidence/DAILY-M3-1-audit/ck-process-review.md) | M3 closeout | Handoff owner kalender dan descriptor untuk M4/M5 bila dikonsumsi |
| M4 — Settings | planned; D-08 dan gate data terbuka | [M4](milestones/M4-settings.md) | M1, M2, M2.1 seam yang dikonsumsi | Setelah kontrak tugas dan keputusan tema; paralel dengan M3 |
| M5 — penerimaan dan perangkat kedua | planned; D-04 blocked | [M5](milestones/M5-delivery.md) | M1, M2, M2.1 seam yang dikonsumsi, M3, M4 | Operasi LAN dan gate produk akhir |

Graf produk: `M1 → M2 → {M3, M4} → M5`; `M1 → M5` untuk handoff jaringan D-04. Child maintenance `M2 → M2.1` sudah achieved dan menyediakan owner yang dikonsumsi M3/M4/M5; ia tidak retroaktif mengubah ticket M2. M3.1 adalah maintenance child M3 yang sudah achieved; owner kalender dan descriptor dipertahankan pada handoff. M3 sudah achieved dengan D-07 dan bukti gate terintegrasi; D-08/D-04 tetap terbuka. Paket dan edge rinci ada pada tiap dokumen milestone; tidak ada fixture produksi yang menunggu migrasi. Fixture visual M2-P03 diganti M2-P04, sedangkan fixture visual M1-P02 sudah diganti M1-P04.

## Registry keputusan

| ID | Status | Rekam | Dampak |
| --- | --- | --- | --- |
| D-01 | confirmed | [identitas/data](decisions.md#d-01) | M2–M5, semua operasi pemilik |
| D-02 | confirmed | [batas UI](decisions.md#d-02) | M2–M4 UI dan M5 visual |
| D-03 | confirmed | [pemeriksaan M1](decisions.md#d-03) | M1; diteruskan D-10 |
| D-04 | deferred/blocking M5-P01 | [jaringan aman](decisions.md#d-04) | M5-P01/P03, SC-09 |
| D-05 | deferred | [data demo](decisions.md#d-05) | Transisi bila data nyata ditemukan |
| D-06 | confirmed/proposed detail | [kontrak tugas](decisions.md#d-06) | M2, M3, M4 |
| D-07 | confirmed | [hari kalender](decisions.md#d-07) | M3-P01–P04, M5 |
| D-08 | proposed | [tema](decisions.md#d-08) | M4, M5 |
| D-09 | proposed | [Quill](decisions.md#d-09) | M2, M5 |
| D-10 | confirmed | [quality](decisions.md#d-10) | Semua paket kode M2–M5 |

## Rute perubahan

Perubahan paket/interface: perbarui dokumen milestone, graf lokal dan registry ini. Perubahan keputusan: perbarui [keputusan](decisions.md), [arsitektur](architecture.md), [verifikasi](verification.md), milestone terdampak dan kesiapan ticket. Perubahan Project/Stack Context, prototipe, atau kontrak sesi/data hidup: nilai `stale`/`revisiting` sebelum ticket downstream. Kegagalan gate mengarah ke rework, penundaan eksplisit, atau revisi milestone; jangan memperluas ticket yang sudah dibekukan diam-diam.
