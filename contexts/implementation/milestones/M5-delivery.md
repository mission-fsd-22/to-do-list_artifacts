# M5 — penerimaan produk dan akses perangkat kedua

Repository kode: `https://github.com/mission-fsd-22/to-do-list`; commit rekonsiliasi: `7e511fc6b3c062bcab434b1cd126508446bb634d`.

Status: `planned`; jalur jaringan `blocked` oleh D-04 sampai keputusan lingkungan nyata. Trace: DEL-01, OUT-01–04, REQ-01–09/12, SC-01–06/09–12. Dasar: [Project v4](../../project/project-v4.md), [Stack v4](../../stack/stack-v4.md), [M2.1 closeout](../../../checkpoints/DAILY-M2-1/close-001.md), [keputusan](../decisions.md), [verifikasi](../verification.md).

## Outcome dan gate

Produk Daily lengkap terbukti pada akun dan tugas nyata: dua akun terpisah, alur tugas dan Settings, semua cara menemukan pekerjaan, responsif, persistensi, serta masuk dari perangkat kedua melalui HTTPS yang dipercaya. M5 tidak menambah fitur baru, ekspor JSON atau migrasi demo tanpa keputusan cakupan. Gate penutupan mengikuti Project Context: kondisi yang gagal diperbaiki atau secara eksplisit diterima/ditunda oleh peminta dengan bukti; jangan mengubah checkpoint M1 yang sudah merekam RC-05 blocked.

Entry: M2-P05, M2.1 closeout, M3-P04 dan M4-P03 lulus untuk scope masing-masing. M5 memeriksa preservasi empat owner M2.1 pada aplikasi terintegrasi: transport JSON akun/tugas, rincian Delta browser, transisi `completed_at` pada operasi status, dan scrim pada drawer/editor/dialog. Sebelum akses LAN, D-04 memerlukan pilihan host/alamat, terminasi TLS/sertifikat yang dipercaya perangkat uji, cookie Secure dan pengujian sesi; Node lini 24 LTS serta advisory paket aktual diperiksa. Jalur backup/restore MySQL dan prosedur kegagalan server harus cukup konkret untuk serah aplikasi lokal; target waktu pemulihan belum ditetapkan sumber dan tidak boleh direka.

Exit: rekam uji end-to-end Chromium dan backend/DB pada data dua akun, screenshot desktop/mobile source-faithful untuk area sesuai ticket, uji nyata perangkat kedua setelah HTTPS, kegagalan simpan, dan bukti backup/restore. Bila akses perangkat kedua belum tersedia, M5 tetap belum memenuhi SC-09 kecuali peminta secara eksplisit menunda kekurangan itu berdasarkan bukti. Handoff: aplikasi dan petunjuk operasi lokal, ledger perbedaan/defisiensi, keputusan penerimaan.

## Execution-planning map — kandidat, bukan ticket

| Paket dan trace | Outcome, batas, exclusions | Dependensi dan interface | Preservasi / fixture | Bukti dan handoff; trigger |
| --- | --- | --- | --- | --- |
| `M5-P01` · OUT-04, SC-09 | Jalur LAN HTTPS tepercaya, secure cookie, host dan pemeriksaan sesi lintas perangkat siap. Tidak mengubah fitur tugas/UI. | M1-P05 (`preservation/replacement`), D-04 (`decision gate`); browser perangkat kedua ↔ TLS ↔ Express ↔ MySQL. | Pertahankan localhost M1 dan sesi; tidak membuka HTTP LAN. Fixture: tidak berlaku. | Bukti dua perangkat nyata, sertifikat tepercaya, cookie Secure, login/logout, data sama setelah masuk; handoff jalur aman ke P03. Trigger: host/sertifikat belum dipilih. |
| `M5-P02` · DEL-01, SC-09 | Petunjuk menjalankan, backup/restore dan penanganan DB/server gagal yang dapat dibuktikan. Tidak menetapkan SLA baru. | M2-P05 + M2.1 closeout + M4-P03 (`interface prerequisite`); runtime Node/MySQL dan data akun/tugas. | Pertahankan migrasi dan data tersimpan; fixture: tidak berlaku. | Latihan backup→restore pada lingkungan uji, startup/migrasi, health/error, versi/advisory aktual; handoff operasi ke P03. |
| `M5-P03` · DEL-01, SC-01–06/09–12 | Uji penerimaan menyeluruh dan ledger beda sumber/defisiensi; tidak mengimplementasi fitur baru diam-diam. | M2-P05 + M2.1 closeout + M3-P04 + M4-P03 + M5-P01 + M5-P02 (`verification prerequisite`); UI/API/DB/perangkat. | Pertahankan seluruh alur yang telah lulus dan empat owner M2.1; fixture: hanya data uji terisolasi, tidak perlu adapter produksi. | Dua akun serentak, tugas/Delta/checklist/Done/search/filter/sort/delete/tema/profil, lint/format, screenshot desktop/mobile, perangkat kedua, kegagalan DB; handoff bukti ke gate penerimaan. |

Graf: `M1-P05 → M5-P01`; `D-04 → M5-P01` (decision gate); `M2-P05 → M2.1 closeout → M5-P02/M5-P03`; `M4-P03 → M5-P02`; `M3-P04/M4-P03/M5-P01/M5-P02 → M5-P03`. P01 dan P02 paralel aman setelah prasyarat masing-masing. Tidak ada fixture produksi. Risiko: infrastruktur LAN yang belum diketahui, sertifikat tidak dipercaya, data tidak pulih, atau perbedaan visual sesudah integrasi; gate terkait harus gagal terang-terangan dan mengarahkan rework/keputusan penundaan.
