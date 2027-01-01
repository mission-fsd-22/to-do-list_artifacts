# DAILY-M7 — keputusan advisori Quill

- Keputusan: **ditutup untuk penerimaan M7 pada penggunaan Daily saat ini**. Ini adalah penilaian keterterapan dan penerimaan risiko, bukan perbaikan paket atau klaim `npm audit` bersih.
- Kode yang dinilai: `https://github.com/mission-fsd-22/to-do-list` commit `a34e7e7a59df67e35455b68841aa63aeed050aba`.
- Temuan dependensi: Quill `2.0.3`, GHSA-v3m3-f69x-jf25 / CVE-2025-15056, XSS pada ekspor HTML. Pemeriksaan M7-02 mencatat satu temuan `npm audit` tingkat rendah. [Advisori](https://github.com/advisories/GHSA-v3m3-f69x-jf25) belum mencantumkan versi patch resmi.

## Dasar keputusan

Pada commit yang dinilai, editor menyimpan Delta melalui `quill.getContents()` dan menampilkan detail melalui `quill.setContents()`. Tidak ada pemanggilan ekspor HTML Quill. `src/task/contract.js` membatasi Delta yang disimpan ke teks, format yang diizinkan, dan embed divider; daftar tugas menampilkan cuplikan melalui `textContent`. Template HTML editor berisi markup tetap, sedangkan nilai tugas dinamis masuk melalui properti DOM atau Quill Delta.

[DAILY-M6-02 CK-001](../../feedback/DAILY-M6-02-ck-001.md) mencatat peninjauan sink HTML dan judul tugas bermuatan markup yang tetap tampil sebagai teks. [DAILY-M6-06 CK-001](../../feedback/DAILY-M6-06-ck-001.md) menyatakan `PASS` untuk CSP enforced, skrip inline/luar origin yang diblokir, nol pelanggaran pada alur sah, dan uji teks tugas bermuatan markup yang tidak membuat elemen gambar. [DAILY-M7-03 CK-001](../../feedback/DAILY-M7-03-ck-001.md) menerima handoff tersebut dan mencatat advisori Quill sebagai gap operasional yang diterima peminta.

Hasilnya: jalur ekspor HTML yang dijelaskan advisori tidak digunakan dalam alur Daily yang dinilai. Bukti CSP dan sink mendukung alur aplikasi yang diuji; bukti tersebut bukan pembuktian bahwa seluruh kemungkinan XSS mustahil atau bahwa kerentanan pada paket Quill sudah diperbaiki.

## Kondisi pembukaan kembali

Buka kembali penilaian ini bila Daily menambah ekspor HTML Quill, memasukkan HTML hasil Quill ke halaman, mengubah format/embed yang diterima, mengubah jalur render atau kebijakan CSP, atau saat patch resmi Quill tersedia untuk dievaluasi. `npm audit` boleh tetap melaporkan `2.0.3` selama paketnya belum diperbaiki; jangan menandainya sebagai hasil audit bersih.
