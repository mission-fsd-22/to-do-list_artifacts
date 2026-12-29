# M4 — Settings dan pengelolaan data akun

Repository kode: `https://github.com/mission-fsd-22/to-do-list`; commit rekonsiliasi: `7e511fc6b3c062bcab434b1cd126508446bb634d`.

Status: `planned`; D-08 dan gate data masih terbuka. Trace: OUT-03/OUT-04, REQ-01/05/09/12, SC-04/05/09/12. Dasar: [Project v4](../../project/project-v4.md), [Stack v4](../../stack/stack-v4.md), [M2.1 closeout](../../../checkpoints/DAILY-M2-1/close-001.md), [keputusan](../decisions.md), [verifikasi](../verification.md).

## Outcome dan gate

Pengguna mengubah nama dan jabatan, memilih tema terang/gelap, menghapus seluruh tugas miliknya setelah konfirmasi, dan keluar dari Settings. Profil tersedia lagi setelah masuk; keberlanjutan pilihan tema mengikuti D-08. Delete All berlaku untuk To Do dan Done akun aktif saja. M4 dapat dibuat setelah kontrak tugas M2 stabil, tanpa menunggu filter M3; penerimaan akhir tetap memerlukan keduanya.

Entry: M2-P05 dan M2.1 closeout lulus, sesi/profil M1 dan tugas M2 tersedia. Settings mengonsumsi `src/ui/json-transport.js` melalui klien akun/tugas yang relevan serta token scrim bersama `daily.css` untuk drawer/dialog; kebijakan error, sesi dan state UI tetap milik tiap klien/halaman. Putuskan D-08 sebelum ticket tema: apakah preferensi tampilan harus tersedia lagi setelah masuk dari perangkat lain. Jika ya, simpan sebagai data akun di MySQL; `localStorage` demo tidak menjadi otoritas data lintas perangkat. Sebelum ticket final untuk profil, tema tersimpan, atau Delete All, tampilkan skema/ERD yang berlaku, perubahan yang diusulkan dan query terkait lalu tunggu konfirmasi eksplisit sesuai `AGENTS.md`. Kontrak konfirmasi dan error diselaraskan dengan sumber, sementara dialog browser `confirm` dapat diganti mekanisme aplikasi hanya jika beda UI dicatat dan diuji.

Exit: Playwright Chromium desktop/mobile membuktikan navigasi Settings, validasi profil, pembaruan header/sidebar, tema serta persistensinya sesuai D-08, Delete All dengan batal/konfirmasi dan empty state, serta keluar. Uji API/DB membuktikan akun B tidak berubah, kegagalan simpan/hapus tidak ditampilkan berhasil. Jika gagal, rework paket penyebab; M5 tidak mengklaim acceptance penuh.

## UI sumber → pemilik → penerimaan → bukti

| Sumber HTML/CSS/JS | Pemilik konseptual | Kriteria dan bukti |
| --- | --- | --- |
| `#settings`, `#username`, `#job`, `#accountEmail`, `#saveProfile`; `render`/`saveProfile` | Settings M4-P02 | Form, email, validasi, profil tersimpan dan pantulan nama/jabatan sesuai sumber; screenshot desktop/mobile. |
| `#theme`, kelas `dark`, token CSS `--*` | Settings + tema bersama M4-P02 | Seluruh shell/Settings dan kemudian daftar/editor memakai token terang/gelap konsisten; Playwright kedua tema pada desktop/mobile. |
| `#clear`, konfirmasi Delete All, `#logout` | Settings M4-P02; API M4-P01; sesi M1 | Konfirmasi batal/terima, semua status akun aktif terhapus, akun lain tidak; keluar menutup sesi; alur/screenshot. |

Shell/nav milik M1; M4 menambah varian Settings aktif dan menyembunyikan New task sesuai sumber. Daftar dan editor milik M2/M3 mengonsumsi token tema bersama. `#export` sengaja tidak masuk karena Project v4 menyatakan ekspor JSON tidak wajib; beda sumber ini dicatat pada bukti.

Handoff M2.1: M4-P02 menggunakan transport JSON bersama tanpa menyalin request helper; pilihan tema memperluas token visual yang sudah memiliki satu nilai scrim di `daily.css`, sehingga drawer/editor/dialog hapus tetap konsisten pada kedua tema. M4-P03 memeriksa ulang jalur akun/tugas dan overlay pada commit terintegrasi, termasuk kegagalan API dan cakupan Delete All; bukti M2.1 hanya membuktikan seam sebelumnya.

## Execution-planning map — kandidat, bukan ticket

| Paket dan trace | Outcome, batas, exclusions | Dependensi dan interface | Preservasi / fixture | Bukti dan handoff; trigger |
| --- | --- | --- | --- | --- |
| `M4-P01` · OUT-03/04, SC-04/05/09/12 | Profil dan Delete All akun aktif tersimpan dengan otorisasi; preferensi tema mengikuti keputusan D-08. Tidak membuat UI, export, atau import. | M1-P03 + M2-P02 + M2.1 closeout (`interface prerequisite`), D-08 dan konfirmasi skema/ERD/query (`decision gate`); sesi ↔ akun/profil/preferensi bila disetujui/tugas MySQL. | Pertahankan endpoint profil baca dan sesi M1; tugas M2 akun lain utuh dan transport JSON M2.1. Fixture: tidak berlaku. | Uji API/DB validasi profil, tema menurut D-08, delete semua status hanya akun aktif, gagal DB dan permintaan asing; handoff ke P02. |
| `M4-P02` · OUT-03/04, SC-04/09/12 | Settings dari sumber, tema dan Delete All terhubung ke P01, serta keluar memakai sesi M1. Tidak menambah export/import. | M4-P01 (`interface prerequisite`); Settings ↔ API, shell M1, token gaya M2/M3. | Pertahankan profil/nav M1, aksi tugas M2, transport JSON dan token scrim M2.1; fixture: tidak berlaku. | Playwright desktop/mobile profil/tema/delete-all batal/terima/keluar, keadaan setelah reload/masuk sesuai D-08, screenshot kedua tema; handoff ke P03. |
| `M4-P03` · DEL-01, SC-04/05/09/12 | Gate Settings dan data akun. Tidak mengklaim jaringan perangkat kedua. | M4-P02 (`verification prerequisite`); UI/API/DB. | Pertahankan task flows M2 dan jika tersedia M3. Fixture: tidak berlaku. | Lint/format, uji dua akun, Playwright responsif, visual source diff dan beda export; handoff ke M5. |

Graf: `M1-P03/M2-P02/M2.1 closeout → M4-P01`; `D-08 + persetujuan skema/ERD/query → M4-P01` (decision gate); `M4-P01 → M4-P02 → M4-P03`. M3 dan M4 paralel aman setelah gate masing-masing; dampak token tema pada UI M3 diverifikasi ulang di M5. Tidak ada fixture produksi. Risiko utama Delete All salah cakupan dan preferensi tema yang tidak mengikuti keputusan D-08; uji DB dua akun dan sesi baru menjadi gate.
