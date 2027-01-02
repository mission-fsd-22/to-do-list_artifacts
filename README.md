# To-Do List Artifacts

Repositori ini menyimpan konteks proyek Daily, rencana implementasi, tiket, checkpoint, hasil review, dan bukti verifikasi untuk [repositori kode To-Do List](https://github.com/mission-fsd-22/to-do-list).

Versi saat ini: **V.A.1.0.0** — lihat [catatan rilis](RELEASE_NOTES.md). Ringkasan ini mengacu pada artefak yang diterima pada M7.

## Mulai menemukan konteks

1. Buka [indeks konteks](contexts/index.md) untuk melihat revisi Project, Stack, dan Implementation Context yang aktif beserta commit kode sumbernya. Revisi sebelumnya tetap tersedia sebagai riwayat.
2. Baca [Project Context](contexts/project/index.md) untuk tujuan produk, pengguna, alur, dan kriteria penerimaan.
3. Baca [Stack Context](contexts/stack/index.md) untuk pilihan teknologi, batasan, dan skenario validasi.
4. Baca [Implementation Context](contexts/implementation/index.md) untuk arsitektur, keputusan, peta milestone, dan urutan dokumen yang perlu dibaca sebelum melanjutkan pekerjaan.

## Menelusuri pekerjaan dan buktinya

| Jika ingin mengetahui… | Mulai dari |
| --- | --- |
| Cakupan dan urutan pekerjaan dalam sebuah milestone | [Ticket set](tickets/) dan README pada folder milestone terkait |
| Tiket tertentu berdasarkan ID | [Locator tiket](tickets/by-id/), lalu ikuti tautan ke tiket efektif dan ticket set |
| Status penyelesaian milestone atau hasil pelaksanaan tiket | [Checkpoint](checkpoints/), terutama `DAILY-M*/close-001.md` dan `DAILY-M*-*/go-001.md` |
| Hasil review terhadap pelaksanaan tiket | [Feedback](feedback/) (`*-ck-*.md`) |
| Tangkapan layar, observasi browser, dan keluaran pengujian | [Evidence](evidence/); ikuti tautan dari checkpoint atau feedback terkait |

Sebagai contoh, mulai dari [locator DAILY-M7-03](tickets/by-id/DAILY-M7-03.md), lalu baca [ticket set M7](tickets/M7-delivery/README.md), [checkpoint pelaksanaan](checkpoints/DAILY-M7-03/go-001.md), [hasil review](feedback/DAILY-M7-03-ck-001.md), dan [ledger bukti](evidence/DAILY-M7-03-go-001/ledger.md). Untuk ringkasan hasil M7, lihat [checkpoint penutupan M7](checkpoints/DAILY-M7/close-001.md).

## Mencocokkan dengan kode

Setiap konteks, tiket, dan bukti dapat merujuk ke commit kode yang berbeda sesuai tahap pekerjaannya. Periksa commit sumber yang tertulis pada dokumen sebelum memakai kesimpulannya untuk kondisi kode saat ini. [Indeks konteks](contexts/index.md) menunjukkan dokumen aktif, sedangkan checkpoint penutupan menunjukkan commit yang diterima untuk tiap milestone.
