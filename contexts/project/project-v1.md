# Project Context — Aplikasi To-Do List

## Context

Proyek ini meminta aplikasi to-do list yang dapat digunakan secara responsif melalui perangkat mobile. Pengguna perlu mencatat agenda, mengetahui tugas untuk hari tertentu, membedakan pekerjaan yang masih perlu dikerjakan dari yang selesai, dan menghapus catatan tugas.

Hasil yang dituju adalah satu alur pengelolaan tugas dari penulisan sampai penyelesaian atau penghapusan. Informasi nama dan jabatan pengguna serta hari dan tanggal tampil dalam pengalaman tersebut. Tingkat prioritas membantu pengguna membedakan urgensi tugas.

## Stakeholders and Governance

Pengguna aplikasi menulis tugas, memilih prioritas, memeriksa daftar tugas, menandai pekerjaan selesai, dan menghapus satu tugas atau seluruh daftar. Nama dan jabatan pengguna ditampilkan pada profil.

## Visi Produk

Pengguna membuka aplikasi pada perangkat mobile, melihat identitas dan waktu, lalu menulis agenda dan memilih prioritasnya. Setelah disimpan, tugas muncul dalam daftar pekerjaan yang perlu dikerjakan beserta hari dan tanggal awal. Pengguna dapat melihat pekerjaan untuk hari tertentu, menandai pekerjaan yang selesai sehingga tercoret dan tercantum pada daftar Done, atau menghapus tugas yang tidak diperlukan. Aplikasi menyediakan tindakan untuk menghapus seluruh daftar tugas yang telah dibuat.

## Definisi Domain

### Profil pengguna

Profil mewakili informasi pengguna yang ditampilkan aplikasi, yaitu nama dan jabatan. Tugas yang dicatat merupakan pekerjaan pengguna aplikasi.

### Tugas

Satu tugas mewakili satu agenda yang ditulis pengguna. Informasi yang dinyatakan untuk tugas adalah isi pekerjaan, tingkat prioritas Low, Medium, atau High, hari dan tanggal yang tampil ketika tugas ditambahkan, serta status belum selesai atau selesai. Tugas yang selesai merupakan bagian dari daftar Done; tugas yang belum selesai berada pada daftar To Do.

## Business Workflows

### Alur Utama

1. Pengguna membuka aplikasi dan melihat profil serta informasi hari dan tanggal.
2. Pengguna menulis tugas, memilih prioritas, lalu menekan Submit.
3. Aplikasi menampilkan tugas pada To Do dengan hari dan tanggal saat Submit dilakukan.
4. Pengguna melihat daftar pekerjaan untuk hari tertentu.
5. Setelah pekerjaan selesai, pengguna mencentang tugas. Tugas tercoret dan tampil pada Done.
6. Pengguna dapat menghapus satu tugas atau seluruh daftar tugas yang telah dibuat.

### Mencatat dan melihat tugas

Proses dimulai saat pengguna menulis agenda pada area teks dan memilih salah satu dari tiga tingkat prioritas. Submit menambahkan Tugas ke To Do; hari dan tanggal awal yang ditampilkan adalah waktu saat Submit. Daftar To Do memperlihatkan pekerjaan yang akan atau sedang dikerjakan. Pengguna dapat melihat tugas yang perlu dikerjakan pada hari tertentu.

```mermaid
flowchart LR
  A[Pengguna menulis tugas] --> B[Pilih prioritas]
  B --> C[Submit]
  C --> D[To Do dengan hari dan tanggal saat ini]
  D --> E[Lihat pekerjaan untuk hari tertentu]
```

### Menyelesaikan tugas

Proses dimulai dari Tugas pada To Do. Saat pengguna mencentang kotak di sampingnya, pekerjaan ditampilkan tercoret dan masuk ke daftar Done. Daftar Done memuat pekerjaan yang telah diselesaikan.

```mermaid
flowchart LR
  A[Tugas pada To Do] --> B[Pengguna mencentang]
  B --> C[Tugas tercoret]
  C --> D[Tampil pada Done]
```

### Menghapus tugas

Pengguna dapat menghapus satu Tugas melalui tombol Delete pada tugas tersebut. Tombol Delete All menghapus seluruh daftar tugas yang telah dibuat. Proses berakhir ketika tugas yang dipilih, atau seluruh daftar, tidak lagi tampil.

```mermaid
flowchart LR
  A[Daftar tugas] --> B{Pilihan pengguna}
  B -->|Delete| C[Hapus satu tugas]
  B -->|Delete All| D[Hapus seluruh daftar]
  C --> E[Daftar diperbarui]
  D --> E
```

## Success and Acceptance

Hasil serah proyek adalah aplikasi to-do list responsif untuk penggunaan mobile yang memuat profil nama dan jabatan, informasi hari dan tanggal, area penulisan tugas, pilihan prioritas, Submit, To Do, Done, checkbox, Delete, dan Delete All.

Hasil dapat diperiksa melalui pengalaman pengguna: tugas yang ditulis dan dikirim tampil pada To Do dengan prioritas dan tanggal awal; pekerjaan untuk hari tertentu dapat dilihat; tugas yang dicentang tercoret dan tampil pada Done; satu tugas dapat dihapus; dan Delete All mengosongkan daftar tugas yang telah dibuat. Pemeriksaan juga mencakup penggunaan fungsi tersebut pada tampilan mobile.
