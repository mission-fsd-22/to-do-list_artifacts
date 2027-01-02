# DAILY-M7-01 — akses HTTP pada LAN

- State: `approved` (CK-002 PASS at code commit `47199c2f26c797774ba77704772a12a99eedfd31`); batch M7-P01; sumber kode `6fa015827d2ee87e5791ffb1ef4a94aab5bcf645`.
- Authority: [D-04](../../contexts/implementation/decisions.md#d-04), [Stack v5](../../contexts/stack/stack-v5.md), M1-P05, M7, D-10. Dependency: M1-P05/D-04. H-M7-01 → 03.
- Activation: `active-in-this-ticket`. Reuse: R-M7-04 `reuse-existing` config/server dan R-M7-02 request guards. Legacy loopback-only restriction: forbidden; localhost tetap berfungsi. SQL: not-applicable, query tidak diubah. Empty state: perangkat kedua akun baru melihat daftar kosong sesudah login/registrasi, tanpa data demo.

## Scope dan jalur

`npm start` → `readConfig` (`DAILY_BIND_HOST`, `DAILY_PORT`, `DAILY_COOKIE_SECURE`) → `server.js` bind ke IPv4 laptop/LAN → browser perangkat kedua pada `http://<IPv4-laptop>:<port>` → sesi Express/MySQL yang ada. Terima konfigurasi bind LAN yang eksplisit, pertahankan default loopback untuk penggunaan lokal dan validasi host/port. Pada HTTP, cookie tidak memakai `Secure`, namun tetap `HttpOnly`/`SameSite`; Origin guard, expiry, logout dan pembatasan akun tetap. Petunjuk firewall hanya untuk LAN tepercaya, tanpa membuka port publik. P01 mengubah konfigurasi transport dan memberi langkah akses; dokumen operasi lengkap dan backup dimiliki 02. Jangan menambah TLS, sertifikat, reverse proxy, endpoint atau UI baru.

## Entrypoint, endpoint, handoff

Input environment lokal berasal dari operator, sedangkan HTTP/cookie berasal dari browser tidak tepercaya. Config invalid gagal startup dengan pesan jelas; bind gagal tidak mengklaim listening. Endpoint adalah halaman/login dan data akun yang sama melalui IPv4 laptop pada perangkat kedua nyata; H-M7-01 membawa alamat, config, langkah firewall terbatas dan bukti sesi ke 03. Server lama yang menolak semua host LAN diganti pada jalur yang sama, tanpa server paralel.

## Acceptance dan Review Contract

| AC / RC | PASS iff; authority | Bukti minimum / regresi langsung |
| --- | --- | --- |
| AC-01 / RC-01-01 | `npm start` melayani IPv4 LAN yang dipilih, bind/config invalid gagal jujur, localhost tetap dapat dipakai; D-04. | Log bind dan satu request nyata dari perangkat kedua; satu negative config. |
| AC-02 / RC-01-02 | Perangkat kedua login, reload, melihat profil/tugas tersimpan, logout mengakhiri sesi; cookie HTTP tanpa Secure namun HttpOnly/SameSite dan Origin/owner guard tetap; D-04/SR-M7-01. | Catatan perangkat/OS/browser, alamat LAN, header cookie tanpa token rahasia, tindakan dan hasil; API unauthorized/foreign-owner terfokus. Emulator/localhost tidak mengganti bukti perangkat kedua. |
| AC-03 / RC-01-03 | Langkah bind/firewall menyatakan LAN tepercaya dan tidak membuka akses internet; D-04. | Potongan instruksi dan observasi akses; tanpa scan internet yang tak perlu. |
| AC-04 / RC-01-04 | `npm run lint` dan `npm run format:check` lulus terpisah pada file kode berubah; D-10. | Exit code/config/SHA. |

Chromium dipakai untuk alur browser yang tersentuh; screenshot source-faithful baru hanya bila presentasi berubah. Bukti perangkat kedua adalah observasi manual nyata, bukan matriks screenshot. Tidak ada DB fixture atau suite penuh wajib di sini. GO mencatat jalur aktual dan CK memeriksa hasil. Jika perangkat tidak tersedia atau LAN gagal, AC-01/02 belum terbukti dan ticket tidak boleh dinyatakan lulus; 03 juga tetap terbuka.
