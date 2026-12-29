# DAILY-M3-01 — kontrak penemuan tugas menurut hari perangkat

- State: `planned`; batch 1; milestone M3-P01; trace OUT-02/04, SC-02/06/11. Code baseline `7e511fc6b3c062bcab434b1cd126508446bb634d` di `https://github.com/mission-fsd-22/to-do-list`.
- Authority: [M3](../../contexts/implementation/milestones/M3-task-discovery.md), [D-07](../../contexts/implementation/decisions.md#d-07), [Project view](../../contexts/project/project-v4.md#meninjau-pekerjaan), [set](README.md), dan pilihan eksplisit pengguna atas tanggal lokal perangkat serta skema/ERD M3 tanpa perubahan struktur.
- Dependencies: M2/M2.1 closeout. Successors: 02 memakai H-M3-01 pada route/query; 03 memakai H-M3-01 untuk label, kriteria dan state. Activation: `not-applicable` (kontrak perencanaan, tanpa kode runtime). Reuse: RD-M3-01/04. Legacy: `forbidden`. SQL change: `not-applicable`; tidak menulis query/migrasi. Empty state: kontrak ES-M3-01 di bawah.

## Outcome dan exact scope

Bekukan satu kontrak yang dapat diuji untuk view, acuan hari lokal perangkat, filter, urutan, hitungan, pagination dan error input. Hasilnya adalah matriks kasus dan bentuk handoff ke 02/03, bukan endpoint atau UI. Skema/ERD yang disetujui tercatat di [set](README.md#kontrak-data-dan-kalender-yang-disetujui). Tidak memutuskan tema, Settings, zona akun tersimpan, LAN, atau Delete All.

## Entrypoint, endpoint, handoff dan expected use-path

Entrypoint: reviewer/implementer 02/03 membaca D-07, Project/M3, kontrak `Task JSON` M2 dan bukti sumber. Input keputusan adalah user-local calendar per perangkat; `DATE` tugas tetap tanggal kalender, `TIMESTAMP(3)` tugas tetap instan UTC. Endpoint adalah kontrak H-M3-01 dan matriks expected result yang disetujui dalam checkpoint 01; error perencanaan adalah baris yang belum dapat diberi expected result, bukan default tersembunyi. `UP-M3-01`: milestone M3 → ticket 01 → H-M3-01 → 02 route/query dan 03 browser UI. Bukti penerimaan adalah matriks dan review kontrak, bukan unit test tanpa konsumen.

H-M3-01: browser memasok `localDay` tanggal lokal `YYYY-MM-DD` pada setiap pemuatan discovery; view `All|Today|Upcoming|To Do|Completed|Overdue`; search judul, priority `LOW|MEDIUM|HIGH|empty`; `dateField` dari start/due/created/modified/completed; `from`/`to` tanggal lokal opsional; `sort` dari modified/created/start/due/completed/title/priority; order asc/desc; page positif dan pageSize 10/25/50. Untuk field timestamp, browser mengirim instan UTC awal hari lokal From dan awal hari setelah To yang dihitung dengan kalender perangkat (bukan `+24h` yang gagal pada DST). Server memvalidasi representasi dan memakai batas `[fromInstant, toExclusive)`; field DATE memakai From/To inklusif. Kriteria tidak pernah mengandung trusted account ID. Hasil discovery 02 berbentuk `{tasks: Task[], counts: {Today, Upcoming, "To Do", Completed, Overdue}, total: integer, page: integer, pageSize: 10|25|50}`; GET tanpa kriteria tetap `{tasks}` M2. Tiap Task JSON mempertahankan bentuk M2. Pengguna 03 mengonsumsi hasil ini; hasil gagal mengikuti JSON error API yang ada.

## Aturan keputusan dan matriks minimum

- `Today`: TODO dengan `start_date = localDay` atau `due_date = localDay`; `Upcoming`: TODO dengan salah satu tanggal > localDay; `To Do`: semua TODO; `Completed`: semua DONE; `Overdue`: TODO dengan `due_date < localDay`. `All` adalah semua status. View dapat beririsan bila kedua tanggal berbeda; tidak ada deduplikasi lintas kartu. `due_date NULL` tidak Overdue; kedua tanggal NULL tidak Today/Upcoming.
- Search judul case-insensitive dan memperlakukan `%`/`_` sebagai teks pengguna, bukan wildcard; priority dan rentang tanggal digabung AND setelah view. `from > to` ditolak, bukan ditafsir sebagai hasil kosong. Filter timestamp null tidak cocok; `DATE NULL` tidak cocok. Range satu sisi tetap berlaku.
- Default daftar tetap `updated_at DESC, id DESC`. Sort pilihan lain mendukung asc/desc; null selalu di akhir; priority LOW < MEDIUM < HIGH; seri berakhir dengan `id DESC`. Total pager menghitung semua hasil setelah seluruh kriteria sebelum `LIMIT`; kartu count menghitung lima view atas seluruh tugas akun tanpa toolbar filter. `pageSize` hanya 10/25/50; page dimulai 1; page yang melampaui hasil terbaru dikoreksi ke halaman terakhir efektif (minimum 1), dan respons menyatakan page efektif. Mengubah view/search/filter/sort/pageSize di UI mengembalikan page 1.
- Matriks wajib memuat: hari lokal sebelum/sesudah tengah malam pada dua zona, transisi DST untuk timestamp, start hari ini/due masa depan, start masa depan/due lewat, TODO tanpa tanggal/due null, DONE dengan due lewat, filter tanggal DATE dan TIMESTAMP pada tepi From/To, dua akun, 0/1/lebih dari 50 tugas, nilai sort sama/null, page di luar rentang, kriteria invalid. Setiap sel menyatakan view/count/total/IDs/page expected, termasuk overlap antar kartu.

## True path, metode, security dan first use

Kontrak ini menjadi satu sumber semantik bagi 02 dan 03; jangan mempertahankan penyaringan penuh di browser prototipe sebagai jalur alternatif. Sesi server tetap owner data (SR-M3-01); query parameter selalu tak tepercaya (SR-M3-02). `ES-M3-01`: akun baru tanpa tasks menghasilkan count lima view 0, daftar kosong, total 0, page efektif 1, tanpa seed/default tugas; task pertama M2 akan muncul sesuai kriteria setelah refresh. Kontrak tidak memerlukan SQL baru; test fixture kelak disposable. Metode: satu predicate semantics untuk count/list menghindari drift; P02 membuktikan snapshot pembacaan. Tidak ada kebutuhan queue atau state lintas permintaan.

## Acceptance criteria dan Review Contract

| AC / RC | Authority/type; PASS iff | Harness, observasi, evidence; forbidden substitute dan regresi |
| --- | --- | --- |
| AC-01 / RC-01 | D-07/Project, CONTRACT: matriks memberi expected result untuk semua view, irisan, tanggal kosong/Done dan dua zona perangkat, termasuk perbedaan yang disengaja antar zona. | Review tabel kasus terhadap Project/prototipe dan Task DATE/TIMESTAMP M2; checkpoint `evidence/DAILY-M3-01-*`. Klaim “lokal” tanpa contoh batas hari gagal. |
| AC-02 / RC-02 | M3/AGENTS, HANDOFF: H-M3-01 menetapkan setiap input, validasi dan error, UTC bounds untuk timestamp termasuk DST, sort/tie/null, count, paging dan Task JSON; 02/03 dapat mengujinya tanpa keputusan produk baru. | Review kontrak serta matriks filter gabungan dan paging 0/>50; pseudocode boleh mendukung, bukan mengganti expected result. Tidak mengubah skema/ERD yang disetujui. |
| AC-03 / RC-03 | M3/D-01, BOUNDARY: `accountId` hanya dari sesi; 01 tidak membuat kode, query, data produksi atau fallback `localStorage`. | Diff artefak dan tracing H-M3-01 ke 02/03; unit-only helper atau scope Settings gagal. |

Security readiness: SR-M3-01 `implement-now` untuk kontrak account scoping di 02; SR-M3-02 `implement-now` untuk kriteria tak tepercaya di 02; pada 01 keduanya adalah handoff, bukan klaim implementasi. UI readiness: binding UI-M3-01–03 pada set memberi state yang harus dirender 03, namun 01 tidak mengambil owner UI. Evidence 01 adalah kontrak reviewable, bukan screenshot. Hard stop: jika matriks memerlukan perubahan material query/skema atau satu zona akun, ulangi persetujuan/refresh D-07 sebelum 02.
