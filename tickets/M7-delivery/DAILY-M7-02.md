# DAILY-M7-02 — operasi dan pemulihan MySQL

- State: `awaiting_review`; batch M7-P02; sumber kode awal `6fa015827d2ee87e5791ffb1ef4a94aab5bcf645`; implementasi `6ced8e6e115f8c1d31637b67b0e23b42c4c71701` pada [GO-001](../../checkpoints/DAILY-M7-02/go-001.md).
- Authority: M7, [D-17](../../contexts/implementation/decisions.md#d-17--uuid-ids-for-m7), Stack v5, M2.1/M4.1 closeout. Dependency: 05 dan owner operasi sebelumnya. H-M7-02 → 03.
- Activation: `active-in-this-ticket` untuk prosedur operator yang dilatih, tanpa endpoint aplikasi baru. Reuse: migrator/health/fixture existing. Legacy: forbidden. SQL: tidak mengubah skema/query aplikasi; dump/restore adalah operasi data uji disposable. Empty state: DB baru bermigrasi tanpa akun/tugas, health ready; DB hilang/gagal harus gagal jujur.

## Scope dan batas data

Petunjuk lokal untuk prasyarat Node 24/MySQL, konfigurasi, `npm start`, health, kegagalan server/DB dan backup→restore pada skema UUID akhir. Tidak ada SLA pemulihan, fitur ekspor produk, seed produksi atau migrasi konversi. **Skema berlaku sesudah 05:** `accounts.id`, `sessions.id/account_id`, `tasks.id/account_id/modified_by_account_id` UUID `CHAR(36) ascii_bin`, PK/FK/kardinalitas sesuai [ERD set](README.md#skema-erd-dan-query--d-17-sudah-dikonfirmasi); `schema_migrations.version VARCHAR(100)` tetap. Tidak ada perubahan struktur. Query aplikasi tetap seperti 05; prosedur dump menyalin tabel/record dan restore mengembalikannya pada DB uji terpisah. Jangan menimpa DB pengguna saat latihan.

## Entrypoint, endpoint dan handoff

Operator mengikuti dokumen → migrator/backup tool MySQL standar → dump uji → restore pada DB disposable terpisah → `npm start`/`/health` dan login/read akun/tugas UUID berhasil. Input path/credential berasal dari operator lokal; rahasia tidak masuk artefak, log, repo atau contoh literal. H-M7-02 menyerahkan perintah yang teruji, prasyarat, batas kegagalan dan catatan recovery ke 03. Bila DB tidak tersedia, startup/migrasi atau health menyampaikan kegagalan dan tidak mengklaim data tersimpan.

## Acceptance dan Review Contract

| AC / RC | PASS iff; authority | Bukti minimum / regresi langsung |
| --- | --- | --- |
| AC-01 / RC-02-01 | Petunjuk bisa menjalankan aplikasi pada skema UUID baru dan menjelaskan konfigurasi/health/error DB/server secara benar; M7. | Satu latihan startup kosong dan satu kegagalan DB/health; catatan perintah/hasil tanpa rahasia. |
| AC-02 / RC-02-02 | Backup→restore pada DB uji terpisah mengembalikan akun, sesi yang relevan, tugas/Delta/tema dan relasi UUID; D-17/M7/SR-M7-04. | Satu fixture disposable dua akun dan tugas, dump/restore, perbandingan hitungan serta satu login/read terfokus; cleanup. Bukan test seluruh UI. |
| AC-03 / RC-02-03 | Versi Node/MySQL/paket terpasang dan advisory aktual dicatat pada saat pengerjaan; Stack v5. | Perintah versi dan sumber advisory bertanggal; temuan ditangani atau dicatat sebagai gap, tanpa klaim versi lama. |

Dokumen saja tidak memicu lint/format. Jika kode berubah untuk memperbaiki jalur operasi yang terungkap, AC/RC tambahan D-10 lint dan format pada file berubah serta regresi langsung wajib dicatat sebelum GO. Tidak ada test seed migration. 03 menerima prosedur dan hasil latihan, tidak mengulang dump/restore kecuali bukti menunjukkan gap.
