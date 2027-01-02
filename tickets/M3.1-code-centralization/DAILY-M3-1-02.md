# DAILY-M3-1-02 — descriptor discovery server bersama

- State: approved after [CK-001 PASS](../../feedback/DAILY-M3-1-02-ck-001.md); batch 2; milestone M3.1-P02 / audit C-02. Otoritas: [set](README.md), [M3.1](../../contexts/implementation/milestones/M3.1-code-centralization.md), D-01/06/07/10, AGENTS.md, M3 closeout.
- Dependensi: M3 closeout dan persetujuan skema/ERD/query tercatat. Penerus: 03 menerima H-02 dan bukti owner. Aktivasi: `active-in-this-ticket`. Reuse: RD-02 `extract-shared`, RD-03/04 `keep-local`. Legacy: forbidden. SQL: kode query yang ada direfaktor; tidak ada `intended-migration` atau `production-data`; fixture hanya `ephemeral-test-setup`. Empty: GET discovery akun tanpa tugas mengembalikan `tasks:[]`, hitungan/total nol dan page valid; GET default tetap `{tasks:[]}`.

## Outcome, scope dan jalur nyata

Entrypoint: Express GET `/api/tasks` di `app.js` memasok `req.url` yang tidak tepercaya ke `validateDiscoveryQuery(originalUrl)` dan `accountId` dari sesi ke `listTasks(pool,accountId,criteria)`. Validator menolak key/field/sort salah dengan `TaskValidationError`; tanpa parameter kembalikan `null` agar jalur default M2 aktif. Descriptor server H-02 memiliki key publik, kolom/ekspresi SQL tetap dari kode, jenis DATE/timestamp bila field tanggal, dan izin sort; `task-discovery.js` dan `task-repository.js` adalah konsumen. Jangan menjadikan string pengguna identifier SQL.

Endpoint: JSON discovery `{tasks,counts,total,page,pageSize}` atau default `{tasks}`, dengan status/error lama; MySQL hanya membaca tugas akun sesi. `task-repository.js` tetap owner predikat, nilai terikat, transaksi snapshot dan koneksi. UP-03 harus terbukti dari route melalui validator dan repository ke DB/JSON, termasuk GET default. H-02 bersifat internal server dan tidak mengubah API wire. Jalur tunggal baru memakai descriptor untuk allowlist dan pemetaan field; hapus `dateFields`/`sorts` dan `dateColumns`/`sortColumns` duplikat serta inferensi `endsWith('At')` yang digantikan oleh jenis descriptor. Tidak ada fallback raw field.

## Data, metode, security

Skema/ERD **sudah ada** dan **usulan nihil** tertera lengkap di [set](README.md#skema-dan-erd-yang-disetujui). Query tetap `t.account_id = ?` dari sesi, literal search ter-escape, nilai parameter terikat, DATE inklusif, timestamp batas atas eksklusif, null tidak cocok rentang, urutan null/tie, count kartu tanpa toolbar filter, total dengan filter, paging yang di-clamp, snapshot konsisten dan rollback pada gagal. Ini mempertahankan jaminan M3, tanpa migrasi/seed. DB disposable dibersihkan dan migrasi tetap 001/002.

SR-02 (`implement-now`, D-01/06; OWASP ASVS input/authorization, NIST AC/SI): allowlist kode satu owner, nilai terikat, owner dari sesi; bukti dua akun dan input jahat. SR-03 (`preserve-seam`): transaksi read/snapshot/rollback repository dan validasi URL tetap terpisah dari validator write serta DB akun. SR-04 D-04 LAN/HTTPS `deferred-policy`. Tidak ada UI markup/CSS; `task-discovery-ui.js` tetap owner state dan `task-list.js` row. Bila kode mengubah DOM, CSS atau respons, evaluasi ulang scope/bukti.

## Acceptance criteria dan Review Contract

| AC / RC | Otoritas dan syarat PASS | Harness, bukti, larangan pengganti dan regresi |
| --- | --- | --- |
| AC-01 / RC-01 | C-02: validator dan repository memakai descriptor tunggal untuk field/kolom/jenis/sort; semua identifier SQL tetap konstanta kode, salinan terpilih hilang; invalid/duplicate query ditolak seperti M3. | Inventaris definisi/caller, route/API invalid key/dateField/sort/duplicate, inspeksi SQL dan nilai bind. Unit descriptor saja gagal. |
| AC-02 / RC-02 | D-01/06/07: GET discovery mempertahankan DATE/timestamp/null, literal search, prioritas, view/count/total/pager, sort null/tie dan snapshot; dua akun terisolasi. | API + MySQL disposable dengan fixture batas hari, timestamp, null, tie, lebih dari satu halaman dan dua akun; hasil/before-after DB serta response. Mock DB gagal. |
| AC-03 / RC-03 | M2/M3: GET tanpa parameter `{tasks}` dan akun nol tugas stabil; write API, sesi dan transaksi tidak berubah; migrasi 001/002 saja dan fixture bersih. | API/DB default dan empty, diff migrasi, ledger/teardown. Screenshot bukan bukti utama query server. |
| AC-04 / RC-04 | D-10: `npm run lint`, `npm run format:check` dan API/DB terarah lulus pada commit ticket. | Log terpisah dengan commit, command, exit code dan scope; bukti lama tanpa ikatan commit gagal. |

Tidak ada kriteria visual baru: UI-02 dari set hanya mengonsumsi hasil JSON yang kontraknya dipertahankan. Jika rancangan query/struktur berubah material, hentikan dan tampilkan skema/ERD dan rancangan revisi untuk persetujuan pengguna sebelum ticket/kode diubah.
