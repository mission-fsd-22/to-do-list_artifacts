# DAILY-M2-04-01 — stabilkan tes breakpoint shell

- State: `approved` (CK PASS); batch `3R`; trace: D-02, D-10, M2-P05 RC-04, dan keputusan penambahan `PD-M2-01` pada [indeks set](README.md).
- Repository kode: `https://github.com/mission-fsd-22/to-do-list`, baseline `afd7436ced2aae5e2876313303c70e07f60246ad`. Sumber temuan: [gate attempt 05](../../evidence/DAILY-M2-05-go-001/gate-report.md) pada commit artefak `76525bf0a0150dccb0bbc1a0a40fa558e2904af2`.
- Otoritas: permintaan pengguna membuat ticket ini; [M1-02 AC-02](../M1-account-workspace/DAILY-M1-02.md) untuk shell/breakpoint, [M1-04 AC-03](../M1-account-workspace/DAILY-M1-04.md) untuk konsumsi shell oleh sesi, [M2-05 AC-04](DAILY-M2-05.md) untuk gate repeatable; [D-02/D-10](../../contexts/implementation/decisions.md) dan `AGENTS.md` kode.
- Dependensi: DAILY-M2-04 CK-001 `PASS` dan baseline kode/evidence di atas. Tidak bergantung pada DAILY-M2-05 `PASS` karena ticket ini memperbaiki blocker gate itu. Successor: pengulangan DAILY-M2-05 setelah ticket ini CK `PASS`.
- Aktivasi: `not-applicable` — perbaikan harness Playwright, tanpa kemampuan runtime baru. Legacy: `forbidden` untuk jalur fixture yang berpacu dengan bootstrap. SQL: `not-applicable`; tidak mengubah migrasi, query, data produksi, atau fixture DB. Empty-state data: `not-applicable`; signed-out Welcome adalah state browser yang tetap diperiksa.

## Outcome dan batas kerja

Tes `tests/ui.spec.js` untuk transisi shell 701→700→701 px memberi hasil stabil saat dijalankan bersama suite Chromium. Temuan saat gate: run pertama `npm test` gagal 1/20 karena `#sidebar` tersembunyi dan `inert` ketika test mengharapkan workspace; run ulang terisolasi dan run penuh berikutnya lulus. Diagnosis awal adalah fixture visual `createDailyUI(...).setState(workspace)` dapat ditimpa respons asinkron `/api/profile` dari `account-client.js`; akar sebab harus diverifikasi saat GO, bukan diasumsikan pasti.

Pemilik implementasi ticket ini adalah harness `tests/ui.spec.js` beserta setup test yang langsung melayaninya. `src/ui/daily.js` dan `daily.css` adalah kontrak shell M1-02; `account-client.js` adalah konsumen sesi M1-04. Jika investigasi menunjukkan cacat produk, perubahan kontrak shell/sesi, atau kebutuhan mengubah runtime, hentikan ticket dan kembalikan keputusan ke planning/owner terkait. Jangan mengubah source prototype, visual shell, login, task API, skema, atau cakupan M3/M4 untuk membuat tes lulus.

## Entrypoint, endpoint, handoff, dan use path

- Entrypoint: `npm test` → Playwright Chromium `tests/ui.spec.js` dengan viewport 701 dan 700 px, `page.goto(base)` dan fixture profil visual `{name, jobTitle}`. Fixture itu hanya untuk pengujian tampilan, bukan identitas terverifikasi atau data produksi. Respons `/api/profile` pada server test dapat asinkron; test harus mengendalikan atau menunggu batas kesiapan yang relevan tanpa mengganti makna asersi.
- Endpoint: asersi DOM/CSS untuk sidebar desktop, tombol menu mobile, `inert`, drawer/focus dan screenshot 701/700; run yang lulus atau gagal harus mencerminkan perilaku yang diperiksa, bukan urutan callback yang kebetulan. Kegagalan nyata pada shell tetap menghasilkan kegagalan test.
- `H-04-01`: checkpoint dan log Chromium ticket ini → operator gate DAILY-M2-05. Input handoff adalah commit kode, perintah, jumlah pengulangan, hasil, screenshot breakpoint, dan penjelasan cara fixture dipisahkan dari bootstrap produksi. Gate 05 sendiri mengulang seluruh perintah dan tangkapan layar pada commit finalnya; ticket ini tidak mengeluarkan PASS gate.
- Expected use path `UP-04-01` (test-only): `npm test` → Playwright `tests/ui.spec.js` → halaman test pada server lokal → fixture shell M1 atau login nyata sesuai tes → observasi sidebar/menu/drawer pada breakpoint → hasil suite untuk gate 05. Tidak ada entrypoint produksi baru.
- True path: satu setup deterministik untuk visual shell dan satu bootstrap sesi produksi yang tetap diuji oleh kasus live terpisah. Hapus/isolasi jalur fixture lama yang menulis state pada DOM yang masih dapat ditulis ulang bootstrap; jangan mempertahankan fallback fixture yang menutupi kegagalan.

## Reuse, keamanan, dan sumber UI

- `RD-04-01` (`ui-region`, `reuse-existing`): shell M1-02 pada `daily.js`/`daily.css` tetap satu pemilik; test visual memakai kontrak state-nya, tes live M1-04 memakai sesi nyata. Dua varian pengujian berbeda pada sumber identitas, jadi jangan menyatukan fixture visual dengan autentikasi produksi.
- `RD-04-02` (`state-workflow`, `keep-local`): setup fixture visual hanya milik `ui.spec.js`; bootstrap `/api/profile` milik `account-client.js`. Tidak perlu helper produksi atau abstraksi baru untuk test.
- SecurityReadiness `SR-04-01`: `minimal-relevance`; tidak ada perubahan identitas, otorisasi, cookie, data, atau UI produksi. `preserve-seam`: fixture profil test tidak boleh menjadi identitas browser produksi; tes live auth/session tetap lulus. Rujukan OWASP ASVS authentication/session dan NIST AC/IA hanya lensa preservasi, bukan kontrol baru.
- Binding `UI-04-01`: source `requirements/UI/daily-workspace-quill-v12.html` line 36 `aside/#nav/main header` dan CSS lines 31–33 serta JS drawer lines 50–53 → pemilik `daily.js`/`daily.css` M1-02, konsumen `account-client.js` M1-04, harness `tests/ui.spec.js` → AC-01/02 di bawah → screenshot 701/700 dan log Chromium. State yang relevan: signed-out Welcome, signed-in shell dengan profil fixture, drawer mobile terbuka/tertutup dan fokus. Breakpoint 700 px; desktop 701 px. Tidak ada perubahan desain atau tema.

## Acceptance criteria dan Review Contract

| AC / RC | PASS iff | Harness, observasi, dan pengganti yang dilarang |
| --- | --- | --- |
| AC-01 / RC-01 | Fixture breakpoint tidak lagi dapat ditimpa bootstrap sesi yang belum selesai, sementara tes tetap gagal bila shell benar-benar melanggar aturan 700/701 px. | Inspeksi jalur `tests/ui.spec.js` dan `account-client.js`, tes Chromium 701→700→701 mengasersi sidebar/menu/`inert`/drawer/fokus dan menangkap screenshot pada kedua ukuran. Menambah delay tetap, retry otomatis, melemahkan asersi, atau hanya memperpanjang timeout bukan bukti. |
| AC-02 / RC-02 | Tes breakpoint stabil saat pengulangan dan suite penuh, dengan state signed-out dan live auth/session tetap benar. | `npx playwright test tests/ui.spec.js --project=chromium --grep 'shell changes at the 700px breakpoint' --repeat-each=10` dan `npm test` dua run penuh pada commit yang sama, masing-masing exit 0; log per run, browser desktop/mobile auth/drawer dan screenshot 701/700. Satu run lulus setelah kegagalan tidak cukup. |
| AC-03 / RC-03 | Perubahan terbatas pada harness/setup yang diperlukan; shell produksi, sesi, task flow, dan penyimpanan tetap sesuai predecessor. | Diff review; `npm run lint`, `npm run format:check`, dan `npm run test:db` dicatat terpisah dari run Chromium. Hasil tes tidak boleh bersandar pada akun demo/localStorage. |
| AC-04 / RC-04 | Handoff menyebut penyebab yang terverifikasi, jalur test setelah perbaikan, hasil pengulangan, dan batas gate 05 yang masih harus diperiksa. | Checkpoint mengikat commit kode dan log/screenshot; tidak mengklaim ticket M2-05, M3/M4 atau LAN telah PASS. |

## Hard stop

Temuan cacat runtime, kebutuhan mengubah otorisasi/sesi, atau kegagalan yang tidak dapat dijelaskan oleh harness keluar dari scope test-only ini. Kembalikan ke planning untuk owner dan kriteria baru; jangan memperbaiki ticket M1-02/M1-04 yang sudah CK `PASS` secara diam-diam. Tidak ada persetujuan skema/ERD baru yang diminta karena ticket ini tidak menyentuh database atau query.

Bukti visual baru untuk shell implementasi pada commit perbaikan wajib; source prototype yang tetap identik dapat dirujuk dari bukti M1-02/M2-04 yang committed dengan commit artefak, path, dan blob SHA. Jika harness menghasilkan kedua jenis capture, arahkan output run ke direktori sementara dan promosikan hanya capture baru yang wajib. Catat viewport, state, owner, AC, dan perbedaan yang disengaja pada checkpoint.
