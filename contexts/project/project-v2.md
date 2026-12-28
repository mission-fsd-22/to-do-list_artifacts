# Project Context — Daily To-Do List

## Context

Proyek ini meminta aplikasi to-do list responsif untuk penggunaan mobile. Pengguna perlu mencatat agenda, melihat pekerjaan berdasarkan waktu dan status, menyelesaikannya, serta menghapus tugas. Kebutuhan awal juga meminta aplikasi mengenali pengguna, menampilkan nama dan jabatan, serta memperlihatkan hari dan tanggal.

Pengalaman Daily memperluas alur tersebut menjadi ruang kerja pribadi dengan akun, tanggal mulai dan tenggat tugas, pencarian, pengurutan, dan penanda tugas terlambat. Pengguna dapat mengikuti pekerjaan yang masih perlu dikerjakan, yang sudah selesai, dan yang telah melewati tenggat.

## Stakeholders and Governance

Pengguna mendaftarkan akun sendiri dengan nama, email, jabatan, dan kata sandi, lalu masuk untuk mengelola tugasnya. Setelah masuk, pengguna dapat memperbarui nama dan jabatan profil, membuat dan mengubah tugas, menandai penyelesaian, melihat daftar, menghapus tugas, serta keluar dari akun.

Daftar dan tindakan terhadap tugas dibatasi pada tugas milik pengguna yang sedang masuk. Profil dan data tugas pengguna lain tidak menjadi bagian dari ruang kerja yang sedang dibuka.

## Visi Produk

Daily adalah ruang kerja tugas pribadi yang dapat digunakan pada perangkat mobile. Pengguna membuat akun atau masuk, lalu melihat profil dan tanggal saat ini di ruang kerjanya. Pengguna membuat tugas dengan judul, prioritas, dan tanggal kerja; dapat menambahkan rincian, meninjau tugas menurut tanggal, prioritas, atau status, kemudian menandainya selesai. Tugas selesai tampak tercoret dan tersedia dalam daftar pekerjaan selesai. Tugas belum selesai yang tenggatnya lewat dapat ditemukan sebagai Overdue. Pengguna dapat mengubah atau menghapus tugasnya, menghapus seluruh tugasnya, mengatur profil, dan keluar.

## Definisi Domain

### Akun dan profil pengguna

Satu akun mewakili satu pengguna ruang kerja. Akun memuat email untuk masuk, nama, jabatan, dan kredensial akun. Nama dan jabatan tampil pada profil. Satu pengguna memiliki kumpulan tugasnya sendiri.

### Tugas

Satu tugas mewakili satu pekerjaan milik pengguna. Informasi utamanya adalah judul, rincian pekerjaan, tingkat prioritas Low, Medium, atau High, tanggal mulai, tenggat, dan status To Do atau Done. Tanggal pembuatan dan perubahan membedakan riwayat pencatatan dari tanggal kerja. Tugas yang selesai juga memiliki waktu penyelesaian.

## Business Workflows

### Alur Utama

1. Pengguna baru mendaftarkan akun, lalu masuk; pengguna yang sudah memiliki akun langsung masuk.
2. Ruang kerja menampilkan nama, jabatan, serta hari dan tanggal saat ini.
3. Pengguna membuat tugas dengan judul dan prioritas. Tanggal mulai awal mengikuti tanggal saat pembuatan; pengguna dapat mengatur tanggal mulai dan tenggat, serta mengisi rincian tugas.
4. Pengguna meninjau tugasnya melalui daftar, pencarian, dan filter waktu, prioritas, atau status. Tugas yang melewati tenggat tersedia pada Overdue.
5. Pengguna menyelesaikan tugas dengan checkbox atau pengaturan status. Tugas selesai tercoret dan dapat dilihat pada daftar pekerjaan selesai.
6. Pengguna dapat mengubah tugas, menghapus satu tugas, atau menghapus seluruh tugasnya. Pengguna juga dapat mengatur profil dan keluar.

### Mengakses ruang kerja

Alur dimulai dari halaman sambutan. Pengguna dapat memilih daftar atau masuk. Pendaftaran meminta nama, email, jabatan, kata sandi, dan konfirmasinya; email yang telah dipakai tidak dapat didaftarkan lagi. Setelah pendaftaran, pengguna masuk dengan email dan kata sandi. Masuk berhasil membuka ruang kerja miliknya; keluar menutup akses ke ruang kerja tersebut pada sesi yang sedang digunakan.

```mermaid
flowchart LR
  A[Halaman sambutan] --> B{Sudah memiliki akun?}
  B -->|Belum| C[Daftar]
  C --> D[Masuk]
  B -->|Sudah| D
  D --> E{Kredensial cocok?}
  E -->|Ya| F[Ruang kerja pengguna]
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

Daftar hanya memuat Tugas pengguna yang sedang masuk. Pengguna dapat membuka tampilan Today, Upcoming, To Do, Completed, dan Overdue. Today memuat tugas To Do dengan tanggal mulai atau tenggat hari ini. Upcoming memuat tugas To Do dengan tanggal mulai atau tenggat mendatang. Overdue memuat tugas To Do yang memiliki tenggat sebelum hari ini; tugas tanpa tenggat tidak masuk daftar ini.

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

Pengguna mencentang Tugas pada daftar atau mengubah statusnya menjadi Done. Tugas tersebut tercoret dan tersedia pada tampilan Completed sebagai pekerjaan selesai. Pengguna dapat mengembalikannya menjadi To Do; dalam hal itu tugas kembali menjadi pekerjaan yang belum selesai.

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

Pengguna dapat mengubah nama dan jabatan profil di Settings. Halaman yang sama menyediakan pilihan tampilan terang atau gelap, ekspor data pengguna dalam JSON, serta tindakan keluar.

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
| Ruang kerja | My Tasks | Membuat, meninjau, menyelesaikan, mengubah, dan menghapus Tugas | Pengguna yang masuk | Pengalaman Daily |
| Pengaturan | Settings | Mengubah profil, tampilan, ekspor data, Delete All, dan keluar | Pengguna yang masuk | Pengalaman Daily |

## Success and Acceptance

Hasil serah proyek adalah aplikasi Daily yang responsif pada perangkat mobile, dengan alur akun dan profil, pengelolaan tugas pribadi, prioritas, tanggal mulai dan tenggat, tampilan status dan waktu termasuk Overdue, serta tindakan menghapus satu atau seluruh tugas pengguna.

Hasil dapat diperiksa dengan membuat dua akun, memastikan masing-masing hanya melihat tugasnya, membuat dan mengubah tugas dengan tanggal serta prioritas, melihat tugas melalui filter hari dan status, menyelesaikan serta membuka kembali tugas, dan menguji penghapusan satu tugas maupun seluruh tugas pada akun aktif. Pemeriksaan juga mencakup tampilan dan penggunaan alur utama pada layar mobile.
