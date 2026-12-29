# Implementation Context — Daily

- ID: `DAILY-IC`; revisi: `v2`; format: `implementation-context-creation@v1`; status: `ready` untuk peta implementasi lanjutan.
- Klasifikasi sekarang: `hybrid` — akun/sesi, MySQL dan shell M1 adalah batas nyata localhost; tugas, discovery, Settings dan jaringan perangkat kedua belum selesai.
- Kesiapan ticket penuh: M2–M5 `not-ready` sampai keputusan dan predecessor masing-masing selesai; M2-P01 dapat menjadi sumber ticket berikutnya. Lihat [readiness dan bukti](verification.md).
- Repository kode: `https://github.com/mission-fsd-22/to-do-list`; commit sumber: `3808dcbed881e5029e764fca60479b4723c9b9dd`. Working tree kode bersih saat inspeksi. Dasar produk/stack: [Project v4](../project/project-v4.md), [rekam Project](../project/supporting-project-v4.md), [Stack v3](../stack/stack-v3.md), [rekam Stack](../stack/supporting-stack-v3.md). Keduanya terikat commit awal `0a9e0bbfc7ec5658c2d7345b6533db9172d1a5d7`; kebutuhan dan prototipe tetap cocok pada refresh ini. SHA-256 prototipe `FFAE583386983A9EC0784A55ADF6490032C354D430FD8740D5C8AEE0915383F4`.

## Read first

Untuk pekerjaan berikutnya, baca [M2](milestones/M2-task-lifecycle.md), handoff [M1](milestones/M1-account-workspace.md), [arsitektur](architecture.md), [keputusan](decisions.md) D-01/D-02/D-06/D-09/D-10, dan [verifikasi](verification.md). Untuk milestone lain, buka baris registry dan dependensi langsungnya saja.

## Eksekusi saat ini

M1 selesai untuk localhost; gate RC-05 lintas perangkat pada checkpoint M1 tetap `BLOCKED` dan ditunda oleh keputusan penutupan, bukan terbukti. Kandidat berikutnya M2-P01; M2-P03 menunggu pemeriksaan D-09. M3-P01 menunggu D-07; M4 mengikuti kontrak tugas M2 dan dapat berjalan sejajar M3; M5-P01 menunggu D-04. Tidak ada ticket M2–M5 yang disetujui oleh dokumen ini.

## Registry milestone

| ID | Status | Detail | Dependensi langsung | Kapan dibaca |
| --- | --- | --- | --- | --- |
| M1 — akun dan shell | achieved (localhost); lintas perangkat deferred | [M1](milestones/M1-account-workspace.md) | Tidak ada | Preservasi sesi/shell untuk M2 dan M4; jaringan M5 |
| M2 — siklus tugas | planned | [M2](milestones/M2-task-lifecycle.md) | M1 | Ticket tugas dan editor |
| M3 — penemuan tugas | planned; D-07 blocked | [M3](milestones/M3-task-discovery.md) | M2 | Setelah kontrak tugas dan hari tersedia |
| M4 — Settings | planned | [M4](milestones/M4-settings.md) | M1, M2 | Setelah kontrak tugas; paralel dengan M3 |
| M5 — penerimaan dan perangkat kedua | planned; D-04 blocked | [M5](milestones/M5-delivery.md) | M1, M2, M3, M4 | Operasi LAN dan gate produk akhir |

Graf milestone: `M1 → M2 → {M3, M4} → M5`; `M1 → M5` untuk handoff jaringan D-04. M3 dan M4 paralel aman setelah M2. Paket dan edge rinci ada pada tiap dokumen milestone; tidak ada fixture produksi yang menunggu migrasi. Fixture visual M2-P03 diganti M2-P04, sedangkan fixture visual M1-P02 sudah diganti M1-P04.

## Registry keputusan

| ID | Status | Rekam | Dampak |
| --- | --- | --- | --- |
| D-01 | confirmed | [identitas/data](decisions.md#d-01) | M2–M5, semua operasi pemilik |
| D-02 | confirmed | [batas UI](decisions.md#d-02) | M2–M4 UI dan M5 visual |
| D-03 | confirmed | [pemeriksaan M1](decisions.md#d-03) | M1; diteruskan D-10 |
| D-04 | deferred/blocking M5-P01 | [jaringan aman](decisions.md#d-04) | M5-P01/P03, SC-09 |
| D-05 | deferred | [data demo](decisions.md#d-05) | Transisi bila data nyata ditemukan |
| D-06 | confirmed/proposed detail | [kontrak tugas](decisions.md#d-06) | M2, M3, M4 |
| D-07 | blocked | [hari kalender](decisions.md#d-07) | M3-P01–P04, M5 |
| D-08 | proposed | [tema](decisions.md#d-08) | M4, M5 |
| D-09 | proposed | [Quill](decisions.md#d-09) | M2, M5 |
| D-10 | confirmed | [quality](decisions.md#d-10) | Semua paket kode M2–M5 |

## Rute perubahan

Perubahan paket/interface: perbarui dokumen milestone, graf lokal dan registry ini. Perubahan keputusan: perbarui [keputusan](decisions.md), [arsitektur](architecture.md), [verifikasi](verification.md), milestone terdampak dan kesiapan ticket. Perubahan Project/Stack Context, prototipe, atau kontrak sesi/data hidup: nilai `stale`/`revisiting` sebelum ticket downstream. Kegagalan gate mengarah ke rework, penundaan eksplisit, atau revisi milestone; jangan memperluas ticket yang sudah dibekukan diam-diam.
