# DAILY-M4-02 — Settings responsif, tema dan Delete All UI

- State: `awaiting_review` after [GO-001](../../checkpoints/DAILY-M4-02/go-001.md) on code commit `411fa099eef129d9b40b977c81850f062d8c60cb`; batch 2; milestone M4-P02; baseline kode `9dce8dcf1726275c0c3c783d69e0d4ea7d2a2d6f` di `https://github.com/mission-fsd-22/to-do-list`.
- Authority: [M4](../../contexts/implementation/milestones/M4-settings.md), [UI/set](README.md#ui-sumber--pemilik--kriteria--bukti), Project v4, D-01/02/08/10, prototipe dan `AGENTS.md` kode. Dependencies: 01 H-M4-01 accepted; shell M1, task UI M2/M3, M2.1/M3.1 seams. Successor: 03 gate; M5 acceptance.
- Activation: `active-in-this-ticket`. Reuse: RD-M4-02/03/04/05/06. Legacy: `forbidden` untuk `localStorage` tema/data akun atau UI Settings kedua. SQL: `not-applicable` (hanya panggil H-M4-01). Empty: ES-M4-02.

## Outcome dan exact scope

Tambahkan panel Settings sesuai bagian sumber pada shell yang sudah ada: Profile name/job/email, Save profile, Account/logout, Appearance/theme, Data/Delete all tasks. Owner komposisi shell/nav/profile: `src/ui/daily.js`; interaksi/API sesi: `src/ui/account-client.js`; refresh/reset daftar: `src/ui/task-client.js`; pemilik token: `src/ui/daily.css`; modul Settings boleh dibuat bila satu owner jelas. Gunakan H-M4-01 dan `requestJson`. Tidak membuat export/import, editor/daftar baru, database query, atau browser storage otoritatif.

## Entrypoint dan endpoint

Entrypoint: profil terverifikasi dari GET `/api/profile` pada bootstrap/login `account-client.js`; klik Settings pada nav shell, input nama/jabatan, toggle theme, Delete All dan Keluar. Input form browser tak tepercaya, UI mengecek kosong dan menampilkan server error; server 01 tetap otoritas. Endpoint: Settings aktif dengan heading dan panel; New task tersembunyi; profil sidebar diperbarui setelah response sukses; body/theme tokens berubah setelah response sukses; Delete All sukses memuat ulang list/count kosong, batal tidak memanggil API; logout memakai route sesi M1 dan menghapus state akun. Failure 400/401/503 tidak menampilkan hasil berhasil. Theme light default sebelum profil terverifikasi, lalu mengikuti field `theme` server; sesudah logout tidak membocorkan tema/profil akun sebelumnya ke akun berikutnya.

## Handoff, expected use-path dan true path

`H-M4-02`: Settings mengonsumsi `{id,email,name,jobTitle,theme}` H-M4-01, memanggil mutasi via `requestJson`, menyampaikan profil baru ke `daily.js` dan refresh ke task workspace; error/401 kembali ke pemilik account session. `UP-M4-02`: login/bootstrap → `account-client.js` → `daily.js` shell/Settings → `requestJson` → API 01 → token CSS dan profil/task UI → pengguna. Aktivasi dibuktikan Playwright bersesi dengan API nyata. True path satu shell/nav untuk My Tasks dan Settings; tidak menyalin data server ke `localStorage` atau membuat state tema kedua yang bertahan setelah akun berganti. Handoff ke 03 adalah UI/data terintegrasi dan bukti visual current-code.

## UI readiness, first use dan invariants

Visual contract `UI-M4-01..04` pada set: sumber `#settings`, `#username`, `#job`, `#accountEmail`, `#saveProfile`, `#theme`, `#clear`, `#logout`, `body.dark`, `#nav/#heading/#new`, breakpoint 700px dan drawer. Hierarki Profile → Account → Appearance → Data, panel `.panel`, teks kontrol sumber dan status fokus mengikuti sumber. Form berisi profil server, validasi nama/jabatan kosong, sukses/gagal; email hanya tampil, tidak diedit. My Tasks/Settings berbagi shell/nav/token, dengan varian nav aktif dan New task hanya pada My Tasks. Token light/dark meliputi shell, Settings, cards/list/filter, editor, badge/readability, dialog dan scrim; gaya tambahan memakai role yang sama. `#export` sengaja tidak ada karena Project v4 tidak mewajibkannya. Jika native `confirm` diganti dialog aplikasi untuk Delete All, catat perbedaannya dan buktikan cancel/confirm, fokus dan overlay desktop/mobile.

`ES-M4-02`: akun tanpa task melihat Settings dan panel profil lengkap; Delete All confirm pada akun kosong sukses lalu My Tasks tetap menampilkan empty state M2/M3. Akun berisi TODO/DONE setelah confirm menampilkan count/list kosong tanpa stale row; akun lain tetap berisi. Cancel mempertahankan rows dan filter. Reload dan login akun yang sama mengambil profil/tema MySQL; pindah akun tidak membawa tema/profil/daftar sebelumnya. `local-calendar.js` tetap owner hari lokal dan `task-discovery-fields.js` tetap owner descriptor server.

SecurityReadiness: SR-M4-04 `preserve-seam` profil/tema/data hanya dari API bersesi, tanpa `localStorage`; SR-M4-05 `preserve-seam` 401 reset seluruh state, kegagalan mutation tidak optimistic success, dialog membatasi tindakan destruktif. SR-M4-01/02/03 dipenuhi pada 01 dan dikonsumsi di sini; jangan salin validasi otoritatif ke UI. D-04 LAN/TLS tetap M5. Frontend awareness established visual language: cek hierarchy, state, tema, interaksi/fokus dan responsive terhadap baseline sumber; tidak membuat pola baru.

## Acceptance criteria dan Review Contract

| AC / RC | Authority/type; PASS iff | Harness, observasi, evidence; forbidden substitute dan regresi |
| --- | --- | --- |
| AC-01 / RC-01 | UI-M4-01/02, D-02: nav My Tasks/Settings, heading, panel, profil/email, New task visibility dan drawer sesuai sumber pada desktop/mobile | Playwright Chromium 1440px/390px, login data nyata, screenshot pair dan keyboard/drawer; evidence viewport/data/diff. Render statis saja dilarang; shell M1 regresi. |
| AC-02 / RC-02 | UI-M4-01, Project v4: nama/jabatan valid tersimpan dan sidebar/header menampilkan hasil; kosong/error tidak tampil sukses; reload/login kembali sama | Playwright dengan H-M4-01, valid/invalid/503, reload dan screenshot; evidence API + UI. Mock-only dilarang; profil M1 regresi. |
| AC-03 / RC-03 | UI-M4-03/D-08: toggle light/dark melalui API, tersimpan setelah reload/login, token konsisten pada Settings, shell, list/filter/editor/dialog desktop/mobile | Playwright kedua tema, empty/filled, dialog/fokus, screenshot dibanding sumber; evidence per viewport dan deliberate diff. CSS-only tanpa API dilarang; M2/M3 UI regresi. |
| AC-04 / RC-04 | UI-M4-04/Project v4: Delete All cancel tidak mutasi, confirm menghapus TODO/DONE akun aktif dan menampilkan empty state; gagal tetap menampilkan error; akun B utuh | Playwright dua akun + DB/API evidence dari 01, empty/filled/cancel/confirm/503, dialog/fokus; evidence UI + rows. Hapus lokal saja dilarang; task list/discovery regresi. |
| AC-05 / RC-05 | UI-M4-04/M1: Keluar menutup sesi dan membersihkan profil, tema, daftar; akun berikutnya mengambil datanya sendiri | Playwright signout/login B, back/reload dan 401; evidence UI/API. Hanya menyembunyikan panel dilarang; auth M1 regresi. |
| AC-06 / RC-06 | D-10: lint/format dan Chromium scoped pada file berubah lulus | `npm run lint`, `npm run format:check`, `npm test` atau focused Playwright plus repo check; GO logs. Screenshot tanpa alur dilarang; baseline D-10. |

Setiap RC `PASS iff` perilaku dan bukti pada barisnya terpenuhi pada commit ticket. GO mencatat source selector → owner → AC/RC → evidence, termasuk beda `#export` dan pilihan dialog; baseline sumber dapat dirujuk dari committed evidence, capture aplikasi harus baru. CK membandingkan DOM/state/responsif dan actual use path.

## Hard stop

Jika API 01 berbeda material dari H-M4-01 atau theme/account boundary berubah, hentikan integrasi dan perbaiki owner/kontrak dahulu. Settings tidak mengubah skema/query yang disetujui. Tidak mengklaim uji perangkat kedua M5.
