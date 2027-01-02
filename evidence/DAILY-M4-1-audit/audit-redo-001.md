# M4.1 — audit ulang kepemilikan dan sentralisasi kode

- Status: audit baca saja, tanpa perubahan aplikasi, skema, atau query. Kode yang diaudit adalah commit `411fa099eef129d9b40b977c81850f062d8c60cb` dengan worktree bersih. Baseline M3.1 adalah `9dce8dcf1726275c0c3c783d69e0d4ea7d2a2d6f`.
- Otoritas: [closeout M4](../../checkpoints/DAILY-M4/close-001.md), [ticket set M4](../../tickets/M4-settings/README.md), [Project v4](../../contexts/project/project-v4.md), [Stack v4](../../contexts/stack/stack-v4.md), `AGENTS.md` kode, dan sumber UI `requirements/UI/daily-workspace-quill-v12.html` (SHA-256 `FFAE583386983A9EC0784A55ADF6490032C354D430FD8740D5C8AEE0915383F4`). Audit awal tetap tersimpan di [audit-report.md](audit-report.md); dokumen ini tidak mengubah bukti historis itu.
- Gerbang data: pengguna mengonfirmasi skema/ERD yang ada dan rancangan query C-01 tanpa perubahan struktur dalam percakapan audit ulang ini. Konfirmasi itu hanya berlaku untuk cakupan tersebut; perubahan material harus ditampilkan dan dikonfirmasi lagi.

## Metode dan hasil mesin

Metode Stack v4 dijalankan ulang: `rg --files src`, `git diff --name-only 9dce8dcf1726275c0c3c783d69e0d4ea7d2a2d6f..411fa099eef129d9b40b977c81850f062d8c60cb -- src package.json package-lock.json playwright.config.js eslint.config.js`, lalu `node .atlas/evidence/DAILY-M3-1-audit/discover.mjs C:\Workspace\to-do-list`. [Output penuh baru](discovery-redo-001.json) memuat 29 unit (21 JS, 4 CSS, 1 HTML, 3 SQL), delapan jendela klon empat baris dan dua warna CSS berulang. Diff M4 berisi 11 file produksi yang tercatat dalam [ringkasan awal](discovery-summary.json). Pemeriksaan manual menelusuri definisi, caller satu hop, query, state render, token CSS, dan sumber UI. `rg` tidak menemukan `localStorage`/`sessionStorage` produksi; satu `fetch` berada dalam `ui/json-transport.js`.

Angka klon bukan keputusan refactor: jendela rollback melintasi domain akun/task, daftar format Delta melintasi server/browser, panel CSS serupa karena memakai token yang sama, dan editor/list mengimpor owner rich-content yang sudah ada. Audit statis tidak dapat membuktikan perilaku browser/DB. Bukti M4 terdahulu adalah 36/36 Chromium serta gate DB/API/lint/format pada commit yang sama; audit ulang ini tidak menjalankan ulang gate perilaku karena tidak mengubah runtime.

## Skema, ERD dan query yang dikonfirmasi

**Ada:** `accounts(id BIGINT UNSIGNED PK, email_normalized VARCHAR(320) UNIQUE, name VARCHAR(160), job_title VARCHAR(160), password_hash VARCHAR(255), theme ENUM('light','dark') NOT NULL DEFAULT 'light', created_at/updated_at TIMESTAMP(3))`; `sessions(id BIGINT UNSIGNED PK, token_hash BINARY(32) UNIQUE, account_id BIGINT UNSIGNED FK, expires_at/revoked_at/created_at TIMESTAMP(3), INDEX(account_id), INDEX(expires_at))`; `tasks(id BIGINT UNSIGNED PK, account_id/modified_by_account_id BIGINT UNSIGNED FK, title VARCHAR(255), priority/status ENUM, start_date/due_date DATE NULL, content JSON, created_at/updated_at TIMESTAMP(3), completed_at TIMESTAMP(3) NULL, INDEX(account_id,updated_at,id))`; `schema_migrations(version VARCHAR(100) PK, applied_at TIMESTAMP(3))`.

```mermaid
erDiagram
  accounts ||--o{ sessions : owns
  accounts ||--o{ tasks : owns
  accounts ||--o{ tasks : last_modified_by
```

**Usulan struktur:** tidak ada. **Query C-01:** GET profil tetap `sessions` valid berdasarkan `token_hash` yang join ke `accounts`; PATCH profil/tema tetap `UPDATE accounts ... WHERE id = ?` dengan ID dari sesi, lalu membaca row akun yang sama dalam transaksi. Hanya mapper row profil dan, bila terbukti membantu saat implementasi, proyeksi kolom yang setara dapat dibagi dalam repository akun. Parameter tetap terikat; tidak ada identifier dari browser. `DELETE FROM tasks WHERE account_id = ?` dan semua query discovery tetap seperti M4.

## Keputusan audit ulang

| ID | Keputusan | Bukti, pemilik dan batas |
| --- | --- | --- |
| C-01 | **Persempit kandidat awal.** Berbagi mapper hasil query profil layak; berbagi proyeksi SQL opsional. | `account-repository.js:51–65` dan `68–99` membentuk DTO `{id,email,name,jobTitle,theme}` dari row. GET memakai alias `a`, update tidak. Kedua query harus mempertahankan predikat sesi/akun masing-masing. `createAccount:14–20` membentuk DTO dari input tersanitasi dan default `light`, sehingga tidak perlu dipaksa melewati mapper row atau query baru. Owner tetap repository akun; `app.js` dan `account-client.js` hanya konsumen. |
| C-02 | **Kandidat kecil, lokal akun.** | `createAccount:2–33` dan `updateProfile:68–99` mengulang begin/commit/rollback/destroy/release. Helper transaksi internal dapat mengurangi drift bila kontrak error dan pelepasan koneksi identik dipertahankan. Jangan memakai wrapper task: `task-repository.js` mengatur timezone UTC, snapshot dan status task. Tidak ada alasan membuat paket DB umum. |
| C-03 | **Kandidat kecil, style role.** | `daily.css:67,257–262` mengulang `#b34d4d` untuk `.danger` dan tombol Delete All; dark override keduanya `#ef9999`. Token danger light/dark di owner `daily.css` dapat menghapus duplikasi dengan nilai render sama. `#30332e` adalah dua role berbeda (`--text` light, `--surface` dark), sehingga bukan satu token baru. |
| C-08 | **Temuan baru: kontrak state lintas owner berbasis teks.** | `account-client.js:27–35,143–174` menghasilkan `"Profile saved."`/`"All tasks deleted."`; `daily.js:115–121,158–164` membandingkan teks persis untuk warna dan reset form. Mengubah terjemahan/copy dapat mengubah perilaku. Jika ada pekerjaan M4.1, tetapkan jenis hasil eksplisit pada kontrak `setState` antara klien akun dan shell, sementara teks tampilan tetap sesuai scope UI. Owner state permintaan tetap `account-client.js`; owner render tetap `daily.js`. Verifikasi sukses, validasi, kegagalan API, dan gagal refresh pada desktop/mobile kedua tema. |
| C-04/05/06 | **Pertahankan lokal.** | Bootstrap/mutasi Settings/login/logout punya kebijakan sesi/pending/error berbeda; validator `account-contract.js` dan `auth.js` punya bentuk hasil dan trust boundary berbeda; transaksi akun/task punya semantik berbeda. Kemiripan sintaks bukan kontrak bersama. |
| C-07 | **Pakai owner yang sudah ada.** | `json-transport.js`, `local-calendar.js`, `task-discovery-fields.js`, `task-rich-content.js`, scrim token dan shell `daily.js` masih menjadi owner tunggal. Tidak perlu pekerjaan M4.1 untuk mengulang M2.1/M3.1. |

C-08 adalah celah dalam audit awal. Tidak ada kegagalan pengguna yang teramati dari celah ini; ini risiko perubahan kode dan alasan untuk menetapkan kontrak state eksplisit bila refactor dikerjakan. C-01 tidak memerlukan query tambahan untuk profil yang baru didaftarkan. C-02/03 berbiaya kecil dan sebaiknya hanya masuk ticket jika ada nilai pemeliharaan yang jelas; jumlah salinan saja tidak cukup.

## Jejak UI dan gate pekerjaan lanjutan

| Sumber dan state | Owner | Kriteria dan bukti bila kandidat diimplementasikan |
| --- | --- | --- |
| `#settings`, `#username`, `#job`, `#accountEmail`, `#saveProfile`; kosong, berisi, validasi, sukses, gagal | `daily.js` render; `account-client.js` request; `account-repository.js` profil | DTO dan teks tetap sesuai M4; state sukses/error tidak bergantung pada literal pesan. API/MySQL dua akun, Chromium desktop 1440×900 dan mobile 390×844, light/dark. |
| `#theme`, `body.dark`, `.danger`, `#clear`; light/dark | `daily.css` token; `daily.js` tema | Warna danger yang tampak tetap sama di Settings, auth/task/filter/editor error dan dialog; screenshot per state yang terdampak dan perbandingan ke sumber. |
| `#clear`, `#tasks`, `#logout`; cancel/confirm, kosong/berisi, 401/503 | `daily.js`, `account-client.js`, `task-client.js`; API task | Cancel tanpa DELETE, Delete All hanya akun aktif, gagal tidak terlihat sukses, logout/reset menghapus profil/tema/list. Bukti live API/DB dan Chromium relevan. |

Baseline HTML adalah referensi, tidak diubah. `#export` tetap di luar scope Project v4; D-04 LAN/TLS/perangkat kedua milik M5. Audit ini tidak membuat ticket M4.1 atau mengaktifkan refactor. Jika ticket disusun, pilih kandidat secara eksplisit, ikat source → owner → acceptance → bukti, dan lakukan gate terintegrasi proporsional pada commit implementasi baru.
