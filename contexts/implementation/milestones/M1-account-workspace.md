# M1 — akun nyata dan kerangka My Tasks kosong

Status: `complete` untuk scope localhost; akses lintas perangkat `deferred`. Proyek: [Project v4](../../project/project-v4.md); stack: [Stack v3](../../stack/stack-v3.md); keputusan: [D-01–D-05](../decisions.md); verifikasi: [kontrak bukti](../verification.md).

## Tujuan, batas, dan gate

M1 memajukan OUT-04, REQ-01/REQ-06/REQ-12 dan SC-05/SC-09: pengguna dapat membuat akun, masuk, melihat identitasnya pada kerangka Daily yang responsif, lalu keluar; state akun tersedia pada sesi berikutnya. Ini membentuk identitas tepercaya dan UI tempat fitur tugas kelak dipasang. Tanpa M1, tugas pribadi dan data lintas perangkat belum punya pemilik yang dapat dibuktikan.

Entry: Project/Stack v4/v3 aktif, prototipe sumber terjaga, repo greenfield, MySQL lokal dan akses pengembangan tersedia. Jika lingkungan MySQL belum tersedia, P01 dapat menyiapkan pemeriksaan dan kontrak tetapi P03/P04 tidak dapat lulus. Tidak ada predecessor milestone.

Scope M1: backend dan database minimum untuk akun, profil, sesi; halaman sambutan/daftar/masuk; kerangka My Tasks kosong dengan nama, jabatan, hari/tanggal dan navigasi responsif; keluar; pengujian keamanan dan visual bagian tersebut. Exclusions: pembuatan/daftar/filter/editor/status/hapus tugas; Settings, tema dan export JSON; migrasi data demo. My Tasks kosong tidak boleh menampilkan tombol atau kontrol tugas yang pura-pura berfungsi. Jika shell memerlukan placeholder, kriteria visual membatasi placeholder pada empty state yang setia pada sumber dan perbedaannya dicatat.

Urutan: P01 dan P02 tidak saling menunggu. P03 memerlukan lingkungan dan kontrak data P01. P04 menghubungkan UI P02 dengan sesi/profil P03. P05 memeriksa hasil P04 dan memperbaiki kegagalan gate. Penelitian sesi/kredensial dan HTTPS harus selesai sebelum membuka akses LAN. Tanggal hari ini pada M1 mengikuti tampilan lokal browser prototipe; aturan lintas perangkat untuk Today/Overdue ditentukan sebelum milestone tugas berbasis waktu.

Exit gate: bukti [verifikasi](../verification.md) membuktikan daftar/masuk/keluar, sesi, pemisahan dua akun, profil dan tanggal, layar desktop/mobile, serta simpan DB yang bertahan. Jika M1 dinilai hanya pada localhost, bukti perangkat kedua tetap menjadi gap eksplisit dan status pencapaian lintas perangkat tidak diklaim. Jika gate gagal, rework paket penyebab atau refresh M1 sebelum melanjutkan ketergantungan. Handoff: kontrak identitas/pemilik data, shell, dan lingkungan uji untuk siklus tugas berikutnya.

## Keputusan penutupan M1

Pada 2026-12-29, berdasarkan persetujuan eksplisit pengguna, gate lintas perangkat D-04 ditetapkan `deferred` dan bukan penghalang penutupan scope localhost M1. DAILY-M1-01 sampai DAILY-M1-05 berstatus approved dan seluruh CK review berstatus PASS. Bukti DAILY-M1-05 tetap menyatakan RC-05 `BLOCKED` dan hasil gate penuh saat checkpoint `needs-review`; keputusan ini mempersempit klaim penutupan milestone menjadi scope localhost yang sudah dibuktikan, tanpa mengubah atau menimpa checkpoint maupun hasil review ticket.

Penutupan M1 berlaku untuk akun, sesi, profil, dan shell responsif yang diuji pada localhost. M1 tidak mengklaim akses LAN atau lintas perangkat. Sebelum akses perangkat kedua, D-04 harus diselesaikan dengan keputusan TLS/sertifikat, secure cookie, dan bukti end-to-end dari perangkat nyata pada pekerjaan lanjutan.

## Pemetaan sumber UI ke pemilik dan penerimaan

| Bagian prototipe | Pemilik konseptual M1 | Kriteria penerimaan / bukti |
| --- | --- | --- |
| `#welcome`, `#loginForm`, `#registerForm`, `#authError`; CSS `.auth-screen/.auth-card`; JS `authView` dan submit | Halaman akses akun (P02/P04) | Teks, hierarki, field, navigasi, validasi dan error desktop/mobile dibandingkan pada state setara; login dan daftar memakai backend. Label demo diganti/diabaikan sebagai beda sengaja. |
| `aside`, `#nav`, `.mobile-bar`, drawer dan `main header`; CSS breakpoint 700px; JS `openDrawer/closeDrawer` | Shell Daily (P02/P04) | Sidebar desktop, drawer mobile dengan fokus/Escape, profil dan tanggal sesuai sumber; state signed-out tidak membuka shell. |
| `#workspace`, `#tasks` empty, `#heading` | My Tasks kosong (P02/P04) | Judul dan keadaan kosong sesuai source scope; kontrol overview/filter/pager dan New task menunggu fitur tugas, tanpa interaksi palsu. Beda visual karena kontrol ditunda direkam. |
| `#settings`, `#modal`, tabel/filter/pager dan Quill | Pemilik milestone berikutnya, bergantung pada shell dan sesi M1 | Belum ada kriteria bukti M1; saat direncanakan, source → owner → acceptance → Playwright ditetapkan. |

## Execution-planning map — kandidat, bukan ticket

| Paket / trace | Outcome dan batas; exclusions | Dependensi | Interface / keadaan | Bukti penerimaan | Handoff; fixture |
| --- | --- | --- | --- | --- | --- |
| `M1-P01` · REQ-06/12, SC-09 | Runtime server, koneksi MySQL, konfigurasi lingkungan uji, lint/format/test entrypoint dan kontrak data akun/sesi siap. Tidak membuat UI atau tugas. | Tidak ada | Backend ↔ MySQL; konfigurasi rahasia dan migrasi/skema awal. Data produksi baru; tidak memindah demo. | Server dan DB berjalan; pemeriksaan konfigurasi tanpa membocorkan rahasia; perintah lint/format/test repeatable; kegagalan DB tertangani. | P03; fixture: tidak berlaku. |
| `M1-P02` · REQ-01/06 | UI sambutan/masuk/daftar dan shell My Tasks kosong responsif dari prototipe. Tidak mengimplementasi task controls/Settings. | Tidak ada (`parallel-safe` dengan P01) | Halaman auth ↔ shell; token gaya, navigasi desktop/mobile. | Perbandingan visual state statis desktop/mobile, label/field, drawer/fokus dan error lokal. | P04; fixture hanya state visual terisolasi untuk pembandingan, diganti data/backend oleh P04; invariant: struktur dan state UI. |
| `M1-P03` · REQ-06/12, SC-05/09 | Registrasi, kredensial aman, sesi, sign-out, pembacaan profil berbasis MySQL dan otorisasi. Tidak membuat task API. | P01 (`interface prerequisite`) | Browser ↔ backend ↔ DB; identitas dari sesi, email unik, hash server. | Uji backend dua akun, salah kredensial, sesi kedaluwarsa/keluar, permintaan tanpa sesi/lintas akun, gagal simpan, perubahan akun terpisah. | P04 dan kontrak pemilik data untuk milestone tugas; fixture: tidak berlaku. |
| `M1-P04` · REQ-01/06/12 | Hubungkan halaman akses dan shell ke P03; tampilkan profil/tanggal, pemulihan sesi, keluar dan empty state. Tidak menambah task atau Settings. | P02 + P03 (`interface prerequisite`) | UI ↔ endpoint akun/sesi; mengganti state visual P02 dengan data nyata. | Playwright Chromium daftar→masuk→muat ulang→keluar, dua akun melihat profil sendiri, validasi/error, desktop/mobile; data tersimpan setelah sesi. | P05; mengganti fixture state P02, mempertahankan struktur/state UI. |
| `M1-P05` · DEL-01, REQ-01/06/12 | Pemeriksaan M1 dan penutupan beda sumber, jaringan/HTTPS bila lingkungan tersedia; tidak menguji fitur task. | P04 (`verification prerequisite`) | Browser/backend/DB, snapshot UI, lingkungan LAN. | Laporan Playwright, diff visual dan beda sengaja, hasil backend/DB; bukti perangkat kedua dan HTTPS sebelum klaim lintas perangkat. | Gate M1; fixture: tidak berlaku. |

Graf dependensi persis: `P01 → P03`; `P02 → P04`; `P03 → P04`; `P04 → P05`. `P01 ∥ P02`. Fixture visual P02 → backend P04; invariant struktur dan state UI yang sama pada data sepadan. Tidak ada fixture akun demo untuk produksi.

Risiko: auth buatan sendiri memerlukan proof hash/sesi/cookie dan kontrol percobaan masuk; pengaturan HTTPS LAN belum diketahui; UI shell yang terpotong dapat berbeda dari prototipe penuh. P01/P03 dan D-04 menutup risiko keamanan sebelum akses jaringan; P05 mencatat beda UI secara eksplisit. Perubahan besar pada kontrak sesi, sumber UI, atau storage memicu refresh konteks dan graf sebelum ticket lanjutan.
