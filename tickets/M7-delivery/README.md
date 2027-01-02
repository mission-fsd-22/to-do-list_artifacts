# DAILY-M7 — delivery dan penerimaan

- Status: `achieved` menurut [M7 closeout](../../checkpoints/DAILY-M7/close-001.md), revisi set 3 (`DAILY-M7-04` AM-M7-04-01; `DAILY-M7-03` AM-M7-03-01); sumber kode perencanaan `6fa015827d2ee87e5791ffb1ef4a94aab5bcf645`, commit integrasi diterima `a34e7e7a59df67e35455b68841aa63aeed050aba`. Semua lima ticket `approved` dengan CK akhir `PASS`.
- Authority: [Project v4](../../contexts/project/project-v4.md), [Stack v5](../../contexts/stack/stack-v5.md), [Implementation v26](../../contexts/implementation/index.md), [M7](../../contexts/implementation/milestones/M7-delivery.md), [D-04/D-07/D-08/D-10/D-11/D-15/D-16/D-17](../../contexts/implementation/decisions.md), [M5](../../checkpoints/DAILY-M5/close-001.md) dan [M6](../../checkpoints/DAILY-M6/close-001.md) closeout, `AGENTS.md`, `requirements/UI/daily-workspace-quill-v12.html`.
- Quality authority: D-10 dan konfigurasi repo (`npm run lint`, `npm run format:check`, `npm test`, `npm run test:db`). Tidak ada ticket setup tooling. Lint dan format adalah dua hasil terpisah untuk ticket kode yang mengubah file cakupannya; dokumentasi saja tidak perlu menjalankannya.

## Registry dan alasan pemecahan

| Ticket | Outcome/pemilik tunggal | State | Dependensi langsung | Urutan |
| --- | --- | --- | --- | --- |
| [DAILY-M7-04](DAILY-M7-04.md) | Route dokumen error, registry status referensi dan halaman | approved · revisi 2 | M6 closeout | 1; paralel aman dengan 01/05 |
| [DAILY-M7-05](DAILY-M7-05.md) | UUID awal untuk akun, sesi, tugas dan seluruh konsumennya | approved | D-17, M6 closeout | 2; paralel aman dengan 01/04 |
| [DAILY-M7-01](DAILY-M7-01.md) | Jalur HTTP IPv4 LAN dan sesi perangkat kedua | approved | D-04, M1-P05 | paralel aman dengan 04/05; perubahan file bersama diserialkan |
| [DAILY-M7-02](DAILY-M7-02.md) | Petunjuk operasi dan latihan backup/restore UUID | approved | 05, M2.1/M4.1 closeout | 3; paralel dengan 01 |
| [DAILY-M7-03](DAILY-M7-03.md) | Gate penerimaan terintegrasi, ledger defisiensi dan koreksi assertion UUID terbatas (AM-M7-03-01) | approved · revisi 2 · CK-001 PASS | 01, 02, 04, 05, M5/M6 closeout | 4 |

04 dipisah karena kontrak respons dokumen; 05 karena migrasi/identitas; 01 karena transport perangkat; 02 karena prosedur pemulihan pada skema final; 03 karena keputusan penerimaan. Masing-masing punya hasil dan kegagalan berbeda. Tambahan biaya validasi dibatasi ke satu bukti jalur pemilik dan regresi langsung; 03 mengonsumsi bukti itu dan hanya mengulang sampel integrasi pada revisi akhir. Tidak ada ticket tersendiri untuk test/evidence atau repair hipotetis. GO/CK/CFC/HMN mengikuti Review Contract per ticket.

## Skema, ERD dan query — D-17 sudah dikonfirmasi

**Ada sekarang pada commit sumber:** `accounts(id BIGINT UNSIGNED AUTO_INCREMENT PK, email_normalized VARCHAR(320) UNIQUE, name/job_title VARCHAR(160), password_hash VARCHAR(255), created_at/updated_at TIMESTAMP(3), theme ENUM('light','dark'))`; `sessions(id BIGINT UNSIGNED AUTO_INCREMENT PK, token_hash BINARY(32) UNIQUE, account_id BIGINT UNSIGNED FK, expires_at/created_at TIMESTAMP(3), revoked_at TIMESTAMP(3) NULL)`; `tasks(id BIGINT UNSIGNED AUTO_INCREMENT PK, account_id/modified_by_account_id BIGINT UNSIGNED FK, title VARCHAR(255), priority ENUM('LOW','MEDIUM','HIGH'), status ENUM('TODO','DONE'), start_date/due_date DATE NULL, content JSON, created_at/updated_at TIMESTAMP(3), completed_at TIMESTAMP(3) NULL, INDEX(account_id,updated_at,id))`; `schema_migrations(version VARCHAR(100) PK, applied_at TIMESTAMP(3))`.

**Usulan yang telah disetujui pengguna dalam D-17, belum diimplementasi:** ganti keenam kolom ID/FK (`accounts.id`, `sessions.id/account_id`, `tasks.id/account_id/modified_by_account_id`) menjadi `CHAR(36) CHARACTER SET ascii COLLATE ascii_bin`; ID PK bukan `AUTO_INCREMENT`. Kolom lain, indeks, `schema_migrations.version`, relasi dan kardinalitas tetap. Edit migrasi awal `001_accounts.sql`/`002_tasks.sql` saja; DB yang telah menerapkan migrasi lama harus dibuat ulang, tanpa migrasi konversi data.

```mermaid
erDiagram
  accounts {
    CHAR36 id PK
  }
  sessions {
    CHAR36 id PK
    CHAR36 account_id FK
  }
  tasks {
    CHAR36 id PK
    CHAR36 account_id FK
    CHAR36 modified_by_account_id FK
  }
  accounts ||--o{ sessions : owns
  accounts ||--o{ tasks : owns
  accounts ||--o{ tasks : last_modified_by
```

05 menyesuaikan INSERT ID/generator, join sesi→akun, semua `WHERE ...id` dan `account_id`, baca/ubah/hapus tugas tunggal maupun ID terpilih, serta fixture; filter/sort/count/paging dan otorisasi tetap bermakna sama, hanya tipe ID dan ikatan parameter berubah. 02 melakukan dump/restore pada struktur UUID akhir dan memeriksa `schema_migrations`; **tidak mengubah struktur atau query aplikasi**. 03 hanya memverifikasi query yang diwarisi; **tidak mengubah struktur atau query**. 01/04 tidak menyentuh DB/query. Persetujuan D-17 berlaku untuk desain persis ini; perubahan material memerlukan skema/ERD/query revisi dan konfirmasi eksplisit baru sebelum ticket/kode terkait dilanjutkan.

## Handoff dan expected use path

| ID | Jalur produksi/observasi dan hasil | Aktivasi |
| --- | --- | --- |
| H-M7-04 / UP-M7-04 | Express document request → registry status → HTML error aman + CSP → browser; 03 menerima owner/hasil | active-in-this-ticket |
| H-M7-05 / UP-M7-05 | migrator + account/task/session routes → UUID di MySQL/API/URL → browser, 02/03 | active-in-this-ticket |
| H-M7-01 / UP-M7-01 | `npm start` → bind IPv4 LAN → HTTP/cookie sesi → browser perangkat kedua; 03 menerima alamat/prosedur/bukti | active-in-this-ticket |
| H-M7-02 / UP-M7-02 | operator → petunjuk startup/dump/restore → DB UUID pulih/health → 03 menerima prosedur dan bukti | active-in-this-ticket untuk prosedur operasional; dokumen tidak menambah endpoint |
| H-M7-03 / UP-M7-03 | aplikasi terintegrasi + bukti 01/02/04/05 → alur pengguna/UI/API/DB/operasi → ledger dan keputusan penerimaan | not-applicable: gate bukti, tanpa kapabilitas produksi baru |

Handoff ID tetap menunjuk kontrak pemilik pada masing-masing ticket. 02 tidak mengulang migrasi 05; 03 tidak mengambil alih implementasi pendahulu. Jalur ID numerik, pembatas localhost lama untuk P01, dan respons JSON pada route dokumen P04 tidak disimpan sebagai fallback; API JSON tetap dipertahankan.

## Reuse decision dan readiness

| ID/kind | Keputusan dan bukti ringkas | Owner/konsumen |
| --- | --- | --- |
| R-M7-01 `identifier-schema` | `extract-shared`: account/session/task ID saat ini tersebar di migrasi, repository, route, browser dan fixture; satu kontrak UUID D-17, tetapi validasi input tetap di batas HTTP. | 05 → 02/03 dan runtime |
| R-M7-02 `integration-adapter` | `reuse-existing`: `src/ui/shared/json-transport.js`, `src/http/request-guards.js`, repository per domain dan disposable fixture M6 sudah memiliki konsumennya. | 01/05/03 mempertahankan owner |
| R-M7-03 `ui-region` | `reuse-existing`: shell/header/drawer, list/filter, editor/dialog dan Settings tetap pada owner M5/M6; 03 hanya memeriksa variasi rute. Dokumen error 04 punya hierarki dan lifecycle berbeda (`keep-local`). | 04 owner halaman error; 03 konsumen UI existing |
| R-M7-04 `configuration` | `reuse-existing`: `readConfig`/`server.js` menguasai bind/cookie; 01 mengubah jalur yang sama, tanpa server alternatif. | 01 → 03 |

Security readiness: SR-M7-01 `implement-now` batas sesi HttpOnly/SameSite/Origin/otorisasi pada HTTP LAN; SR-M7-02 `implement-now` UUID tidak boleh memperlemah pemilik akun atau membocorkan ID asing; SR-M7-03 `implement-now` dokumen error tidak memantulkan input mentah dan CSP M6 tetap; SR-M7-04 `preserve-seam` operasi DB gagal jujur dan dump tidak masuk repo; SR-M7-05 `deferred-policy` TLS/jaringan publik dan SLA pemulihan di luar keputusan M7. Ini adalah penilaian terarah atas D-04/D-16/D-17 dan jalur kode terkait, bukan audit standar baru. Frontend mode: visual Daily mapan; 04 halaman error tambahan tanpa padanan HTML, 03 hanya regresi bagian sumber yang relevan.

## UI trace dan anggaran bukti

| Sumber → owner aplikasi | Variasi yang relevan | AC/bukti pemilik |
| --- | --- | --- |
| HTML welcome/register/login → `src/ui/auth/*`, shell M6 | kosong, input/validasi/error, desktop/mobile | 03 AC-01, sampel Chromium saat gate |
| HTML My Tasks shell/sidebar/drawer/profile → `src/ui/shell/*` | desktop/mobile, tema terang/gelap, navigasi | 03 AC-01; baseline M5/M6 boleh dirujuk |
| HTML list/filter → `src/ui/tasks/list/*`, `discovery/*`; M5 card sebagai beda sengaja | kosong/berisi/filter/selected, paging | 03 AC-02, sampel Chromium |
| HTML editor/dialog → `src/ui/tasks/editor/*`, `confirmation/*`; M5 routes sebagai beda sengaja | new/view/edit, dirty/validasi/confirm | 03 AC-02, sampel Chromium |
| HTML Settings → `src/ui/settings/*` | profil/tema/Delete All | 03 AC-02, sampel Chromium |
| Tidak ada halaman error setara di HTML → 04 `src/http`/halaman dokumen | status terpilih, desktop/mobile | 04 AC-01/02 dan capture Chromium terfokus |

01 hanya memeriksa UI akun/tugas yang diperlukan untuk membuktikan perangkat kedua, bukan matriks visual. 05 memeriksa route UI yang menerima UUID, tanpa recapture seluruh tema. 02 tidak mengubah UI. 04 menangkap halaman error sendiri. 03 membandingkan sampel desktop/mobile pada data sepadan dan mengacu pada bukti historis M5/M6 untuk area tak berubah, menyebut commit artefak/path/blob bila dipakai sebagai bukti immutable. Tidak ada produk kartesius semua route × lebar × tema × state per ticket. Setiap checkpoint mencatat SHA kode, command/hasil, lingkungan/viewport untuk capture baru, `sumber → owner → AC → observasi`, dan beda sengaja. CK memeriksa bukti terfokus dan mengulang hanya jika ada gap konkret. DB fixture disposable; pengujian DB tidak dijalankan serentak terhadap schema yang sama.

Urutan historis: 04 (prioritas), 05, 01; 02 sesudah 05; 03 sesudah seluruh handoff. Handoff dan bukti perangkat kedua selesai sebagaimana dicatat di [closeout](../../checkpoints/DAILY-M7/close-001.md).

