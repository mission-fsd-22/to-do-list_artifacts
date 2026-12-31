# DAILY-M7-04 — dokumen error HTTP

- State: `awaiting_review` (GO-001 at code commit `76740491304fbce268f98402eb9cfd5f1394dd04`); revisi 2 (`AM-M7-04-01`); batch M7-P04; sumber perencanaan `6fa015827d2ee87e5791ffb1ef4a94aab5bcf645`.
- Authority: [M7](../../contexts/implementation/milestones/M7-delivery.md), [M6 closeout](../../checkpoints/DAILY-M6/close-001.md), D-16, AGENTS.md. Dependencies: M6. Successor: 03 melalui H-M7-04.
- Activation: `active-in-this-ticket`. Reuse: R-M7-03 `keep-local` untuk halaman error; gunakan token/style Daily yang sudah ada bila semantiknya cocok. Legacy: forbidden. SQL: not-applicable. Empty state: not-applicable.

## Outcome dan scope

Respons **permintaan dokumen** untuk status 404 dan 500 memiliki satu registry `status → judul/pesan` dan halaman HTML yang jelas, aman, dan dapat dibaca pada desktop/mobile. 404 untuk route dokumen tak dikenal, 500 untuk kegagalan dokumen internal; pilih teks dan escape statis di registry. `src/app.js` adalah komposisi Express; pemilik baru yang terfokus boleh berupa `src/http/document-view.js` dan stylesheet halaman. `C:\Workspace\videobelajar\server\document-view.mjs` hanya referensi pola registry, bukan dependency runtime. API, `/health`, aset dan error JSON yang ada tetap berkontrak sama. Status API di luar scope. Jangan memantulkan URL/error detail pengguna ke HTML. Tidak ada halaman error padanan di HTML sumber; ini tambahan delivery yang dicatat, bukan klaim source-faithfulness palsu.

## Entrypoint, endpoint, handoff dan use path

GET/HEAD dokumen dari browser (path tak tepercaya) → route Express di `createApp` → registry status dan render HTML → respons 404/500 `text/html` dengan CSP M6 → browser. Error API tetap JSON. H-M7-04 menyerahkan status, judul/pesan, owner route dan bukti terfokus ke 03. Kegagalan render sendiri tidak boleh menciptakan loop respons. Jalur lama JSON untuk dokumen dilepas; jalur JSON API tetap. Tidak ada persistensi.

## Acceptance dan Review Contract

| AC / RC | PASS iff; authority | Bukti minimum / batas regresi |
| --- | --- | --- |
| AC-01 / RC-04-01 | Dokumen 404 dan 500 memakai registry yang sama, status/jenis konten benar, judul dan pesan statis terbaca, tanpa refleksi path/detail error; M7-P04, SR-M7-03. | Uji HTTP dua status dan input path mencurigakan; satu hasil status→copy. API JSON 404/invalid JSON tetap berformat lama. |
| AC-02 / RC-04-02 | Halaman error pada desktop/mobile sesuai token dan hierarki Daily yang relevan, terbaca tanpa overflow; tidak ada padanan HTML sumber; M7-P04/AGENTS. | Chromium satu viewport desktop dan satu mobile untuk halaman yang sama, capture baru dan catatan beda sumber. Tidak perlu matriks tema atau layar tugas. |
| AC-03 / RC-04-03 | CSP enforced pada respons dokumen dan asset/error tidak membuka inline script/style atau merusak route sah; D-16/M6. | Header CSP pada 404/500 dan smoke satu halaman sah. |
| AC-04 / RC-04-04 | `npm run lint` dan `npm run format:check` lulus pada konfigurasi repo untuk file kode berubah; D-10. | Dua command, exit code dan SHA; tidak mengganti dengan test fungsional. |

Review rows hanya menguji jalur yang diubah. `npm test` terfokus boleh dipakai untuk RC-04-01/02; suite penuh diwariskan ke 03. GO mencatat `route → render → HTTP/browser`; CK memeriksa output pada commit yang sama. Tidak ada DB fixture. Hard stop: jika status atau format API harus berubah, keputusan perencanaan baru sebelum implementasi.

## AM-M7-04-01 — registry status dokumen diperluas

- Keputusan pengguna: “masukkan status yang lain”, lalu konfirmasi “Ya, semua status; jadikan respons dokumen bila status itu terjadi” setelah diberitahu batas scope awal. Ini mengotorisasi revisi scope dan implementasi lanjut pada ticket yang sama.
- Revisi `Outcome` dan `RC-04-01`: registry mencakup seluruh status eksplisit dalam `C:\Workspace\videobelajar\server\document-view.mjs`, dengan judul/pesan statis dari referensi itu. Status dipilih oleh jalur dokumen yang benar-benar terjadi. 404 untuk route dokumen tak dikenal dan 500 untuk kegagalan dokumen internal tetap wajib dibuktikan lewat HTTP nyata. Status tambahan dibuktikan lewat pemetaan serta handler terfokus; ticket ini tidak membuat endpoint atau kondisi kegagalan baru untuk memaksakan status tersebut. Teks registry di-escape saat render. `RC-04-01` menerima hanya jika setiap status terdaftar menghasilkan status HTTP dan copy yang sesuai ketika dipilih handler, di samping bukti 404/500 semula.
- `RC-04-02` sampai `RC-04-04` tetap. Status API, `/health`, aset, skema/query, sesi, dan kondisi kegagalan produk tidak berubah. Tidak ada fallback JSON baru. Handoff H-M7-04 kepada 03 kini mencakup registry lengkap dan batas pemilihan status ini; predecessor M6 dan successor 03 tidak berubah.
