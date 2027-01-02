# Project Context — Daily To-Do List

## Context

Proyek ini meminta aplikasi to-do list dengan antarmuka yang menyesuaikan ukuran layar. Pengguna perlu mencatat agenda, melihat pekerjaan berdasarkan waktu dan status, menyelesaikannya, serta menghapus tugas. Kebutuhan awal juga meminta aplikasi mengenali pengguna, menampilkan nama dan jabatan, serta memperlihatkan hari dan tanggal.

Pengalaman Daily memperluas alur tersebut menjadi ruang kerja pribadi dengan akun, tanggal mulai dan tenggat tugas, pencarian, pengurutan, dan penanda tugas terlambat. Pengguna dapat mengikuti pekerjaan yang masih perlu dikerjakan, yang sudah selesai, dan yang telah melewati tenggat.

Aplikasi menggunakan HTML, CSS, dan JavaScript tanpa layanan database eksternal. Data akun, profil, dan tugas perlu tersimpan agar pengguna dapat mengaksesnya kembali pada penggunaan berikutnya, termasuk ketika masuk dari perangkat lain. Beberapa pengguna dapat memakai aplikasi dan mengubah tugas pada akun masing-masing secara bersamaan; penyuntingan dalam satu akun dilakukan oleh satu pengguna pada satu waktu.

## Stakeholders and Governance

Pengguna mendaftarkan akun sendiri dengan nama, email, jabatan, dan kata sandi, lalu masuk untuk mengelola tugasnya. Setelah masuk, pengguna dapat memperbarui nama dan jabatan profil, membuat dan mengubah tugas, menandai penyelesaian, melihat daftar, menghapus tugas, serta keluar dari akun.

Daftar dan tindakan terhadap tugas dibatasi pada tugas milik pengguna yang sedang masuk. Profil dan data tugas pengguna lain tidak menjadi bagian dari ruang kerja yang sedang dibuka. Pemisahan tersebut berlaku pada pengalaman di dalam aplikasi. Aktivitas satu pengguna tidak menghalangi pengguna lain bekerja pada akun mereka masing-masing.

Peminta proyek memutuskan penerimaan hasil dan dapat menerima atau menunda kekurangan yang masih berada dalam cakupan proyek setelah meninjau buktinya.

## Visi Produk

Daily adalah ruang kerja tugas pribadi dengan antarmuka yang menyesuaikan ukuran layar. Pengguna membuat akun atau masuk, lalu melihat profil dan tanggal saat ini di ruang kerjanya. Pengguna membuat tugas dengan judul, prioritas, tanggal kerja, dan rincian berformat. Tugas dapat ditemukan lewat pencarian, filter, dan pengurutan, kemudian ditandai selesai. Tugas selesai berstatus Done, tampak tercoret, dan dapat ditemukan pada daftar pekerjaan selesai. Tugas belum selesai yang tenggatnya lewat dapat ditemukan sebagai Overdue. Pengguna dapat mengubah atau menghapus tugasnya, menghapus seluruh tugasnya, mengatur profil dan tema tampilan, lalu keluar. Saat kembali masuk, data pengguna dan tugas yang telah disimpan tersedia lagi, termasuk dari perangkat lain.

## Definisi Domain

### Akun dan profil pengguna

Satu akun mewakili satu pengguna ruang kerja dan memiliki ID unik. Akun memuat email untuk masuk, nama, jabatan, dan kredensial akun. Nama dan jabatan tampil pada profil. Satu pengguna memiliki kumpulan tugasnya sendiri. Data akun, profil, dan tugas tetap tersedia ketika pengguna kembali masuk.

### Tugas

Satu tugas mewakili satu pekerjaan milik pengguna. Informasi utamanya adalah judul, rincian pekerjaan, tingkat prioritas Low, Medium, atau High, tanggal mulai, tenggat, dan status To Do atau Done. Tanggal pembuatan dan perubahan membedakan riwayat pencatatan dari tanggal kerja. Tugas yang selesai juga memiliki waktu penyelesaian.

## Business Workflows

### Alur Utama

1. Pengguna baru mendaftarkan akun, lalu masuk; pengguna yang sudah memiliki akun langsung masuk. Data yang telah disimpan tersedia kembali setelah masuk.
2. Ruang kerja menampilkan nama, jabatan, serta hari dan tanggal saat ini.
3. Pengguna membuat tugas dengan judul dan prioritas. Tanggal mulai awal mengikuti tanggal saat pembuatan; pengguna dapat mengatur tanggal mulai dan tenggat, serta mengisi rincian tugas.
4. Pengguna meninjau tugasnya melalui daftar, pencarian, dan filter waktu, prioritas, atau status. Tugas yang melewati tenggat tersedia pada Overdue.
5. Pengguna menyelesaikan tugas dengan checkbox atau pengaturan status. Status tugas menjadi Done, judulnya tercoret, dan tugas dapat ditemukan pada daftar pekerjaan selesai.
6. Pengguna dapat mengubah tugas, menghapus satu tugas, atau menghapus seluruh tugasnya. Pengguna juga dapat mengatur profil dan keluar.

### Mengakses ruang kerja

Alur dimulai dari halaman sambutan. Pengguna dapat memilih daftar atau masuk. Pendaftaran meminta nama, email, jabatan, kata sandi, dan konfirmasinya; email yang telah dipakai tidak dapat didaftarkan lagi. Setelah pendaftaran, pengguna masuk dengan email dan kata sandi. Masuk berhasil membuka ruang kerja miliknya beserta data yang telah tersimpan; keluar menutup akses ke ruang kerja pada sesi yang sedang digunakan.

```mermaid
flowchart LR
  A[Halaman sambutan] --> B{Sudah memiliki akun?}
  B -->|Belum| C[Daftar]
  C --> D[Masuk]
  B -->|Sudah| D
  D --> E{Kredensial cocok?}
  E -->|Ya| F[Profil dan tugas tersimpan]
  E -->|Tidak| G[Pesan kesalahan]
```

### Mencatat dan mengubah tugas

Pengguna membuka formulir tugas untuk membuat atau mengubah Tugas miliknya. Judul dan prioritas harus diisi. Tanggal mulai awal diisi dengan hari pembuatan, sedangkan tenggat dapat dibiarkan kosong. Jika keduanya terisi, tenggat tidak boleh mendahului tanggal mulai. Rincian tugas dapat memuat teks berformat dan checklist. Saat disimpan, tugas baru muncul pada daftar; perubahan pada tugas yang ada memperbarui isi dan waktu perubahannya.

```mermaid
flowchart LR
  A[Buka formulir tugas] --> B[Isi judul, prioritas, tanggal, dan rincian]
  B --> C{Data valid?}
  C -->|Tidak| D[Tampilkan kesalahan]
  C -->|Ya| E[Simpan tugas milik pengguna]
  E --> F[Daftar tugas diperbarui]
```

### Meninjau pekerjaan

Daftar hanya memuat Tugas pengguna yang sedang masuk. Pengguna dapat membuka tampilan Today, Upcoming, To Do, Completed, dan Overdue. Completed menampilkan tugas berstatus Done. Today memuat tugas To Do dengan tanggal mulai atau tenggat hari ini. Upcoming memuat tugas To Do dengan tanggal mulai atau tenggat mendatang. Overdue memuat tugas To Do yang memiliki tenggat sebelum hari ini; tugas tanpa tenggat tidak masuk daftar ini.

Pengguna juga dapat mencari berdasarkan judul, membatasi daftar dengan prioritas dan rentang salah satu tanggal tugas, lalu mengurutkan hasil. Dengan demikian, pekerjaan untuk hari tertentu dapat ditemukan lewat filter tanggal, sementara status pekerjaan tetap terlihat.

```mermaid
flowchart LR
  A[Tugas milik pengguna] --> B[Pilih tampilan atau filter]
  B --> C{Status dan tanggal cocok?}
  C -->|Ya| D[Tampilkan hasil]
  C -->|Tidak| E[Tidak masuk hasil]
  D --> F[Buka atau ubah tugas]
```

### Menyelesaikan tugas

Pengguna mencentang Tugas pada daftar atau mengubah statusnya menjadi Done. Judul tugas tersebut tercoret, dan tugas dapat ditemukan pada tampilan Completed sebagai pekerjaan selesai. Pengguna dapat mengembalikannya menjadi To Do; dalam hal itu tugas kembali menjadi pekerjaan yang belum selesai.

```mermaid
flowchart LR
  A[Tugas To Do] --> B[Centang atau ubah status]
  B --> C[Tugas Done dan tercoret]
  C --> D[Tampilan Completed]
  D --> E{Dibuka kembali?}
  E -->|Ya| A
```

### Menghapus tugas dan mengelola profil

Delete menghapus satu Tugas yang dipilih setelah konfirmasi. Delete All pada Settings menghapus seluruh tugas milik pengguna yang sedang masuk, termasuk yang berstatus To Do dan Done, setelah konfirmasi. Tugas pengguna lain tidak ikut terhapus.

Pengguna dapat mengubah nama dan jabatan profil di Settings. Halaman yang sama menyediakan pilihan tampilan terang atau gelap serta tindakan keluar.

```mermaid
flowchart LR
  A[Pengguna membuka tugas atau Settings] --> B{Tindakan}
  B -->|Delete| C[Konfirmasi hapus satu tugas]
  B -->|Delete All| D[Konfirmasi hapus seluruh tugas pengguna]
  B -->|Profil| E[Simpan nama dan jabatan]
  C --> F[Daftar diperbarui]
  D --> F
  E --> G[Profil diperbarui]
```

### Arah Modul dan Menu

| Kelompok | Tujuan menu | Pekerjaan dan objek | Pengguna utama | Cakupan |
| --- | --- | --- | --- | --- |
| Ruang kerja | My Tasks | Membuat, meninjau, menyelesaikan, mengubah, dan menghapus Tugas; melihat tugas berstatus Done | Pengguna yang masuk | Pengalaman Daily |
| Pengaturan | Settings | Mengubah profil dan tampilan, Delete All, dan keluar | Pengguna yang masuk | Pengalaman Daily |

## Success and Acceptance

Hasil serah proyek adalah aplikasi Daily berbasis HTML, CSS, dan JavaScript dengan antarmuka responsif yang menyimpan data akun, profil, dan tugas agar tersedia kembali bagi pengguna. Aplikasi memuat pengelolaan tugas pribadi, rincian tugas berformat dan checklist, prioritas, tanggal mulai dan tenggat, status Done dan daftar pekerjaan selesai, tampilan waktu termasuk Overdue, pencarian, filter, pengurutan, pilihan tema terang atau gelap, serta tindakan menghapus satu atau seluruh tugas pengguna.

Hasil dapat diperiksa dengan membuat dua akun dan memastikan masing-masing pengguna hanya melihat tugasnya di dalam aplikasi. Kedua pengguna dapat mengubah tugas pada akun masing-masing secara bersamaan tanpa kehilangan perubahan pengguna lain. Setelah sesi ditutup, pengguna masuk kembali dan melihat profil serta tugas yang telah disimpan; pemeriksaan yang sama dilakukan dari perangkat lain.

Pemeriksaan tugas mencakup penyimpanan judul, rincian berformat dan checklist, tanggal, serta prioritas; pencarian, filter, dan pengurutan daftar; perubahan status menjadi Done hingga judul tercoret pada daftar pekerjaan selesai; pembukaan kembali tugas; dan penghapusan satu tugas maupun seluruh tugas pada akun aktif. Perubahan tema terang atau gelap harus terlihat pada antarmuka, dan alur utama diperiksa pada beberapa ukuran layar.

Peninjauan hasil menggunakan bukti dari pemeriksaan tersebut. Kegagalan pada fungsi yang termasuk cakupan proyek dicatat bersama kondisi yang gagal dan buktinya, lalu diperbaiki atau secara eksplisit diterima atau ditunda oleh peminta proyek. Peninjauan ditutup ketika kondisi yang disepakati terpenuhi dan setiap kekurangan dalam cakupan yang masih tersisa telah diputuskan. Permintaan fitur baru ditangani sebagai keputusan cakupan terpisah.
