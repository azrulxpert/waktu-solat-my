WAKTU SOLAT MY V2.3 RAMADAN EXPERIENCE — PREVIEW 2
16 Disember 2026 | Dibangunkan oleh: Azrul - ProxpertDesign (MY)

Punca: ramEnabled tiada dalam HTML Preview 1; modul JavaScript berhenti pada
toggle.checked. Preview 2 menambah suis sebenar, menyediakan fallback sekiranya
suis tiada, dan meletakkan kad terus di bawah kad waktu solat seterusnya.
Imsak esok tidak ditunjukkan pada malam akhir Ramadan berdasarkan kalendar aktif.
Tarikh Ramadan/Syawal kekal anggaran seperti konfigurasi asal.

PEMASANGAN (dev-v22 sahaja)
1. Ekstrak ZIP.
2. Pastikan branch dev-v22 dipilih. Gantikan index.html, sw.js,
   ramadan-calendar.json dan README.txt. Aset lain tidak berubah.
3. Commit ke dev-v22, tunggu Cloudflare Pages Preview deployment berjaya.
4. Buka URL preview sebenar (bukan URL main). Refresh ketika online.
5. Semak label V2.3 · Preview 2 dalam menu Lagi/Tetapan.
   Kad Ramadan muncul di Utama sebelum jadual waktu solat.
6. Jangan clear site data, uninstall PWA, padam Local Storage atau merge main.

UAT PENGESAHAN
1. Kad Menuju Ramadan 1448H muncul di Utama, di bawah kad utama.
2. Lagi > Tetapan > Ramadan: Paparkan kad Ramadan OFF/ON berfungsi.
3. Refresh selepas OFF dan selepas ON; pilihan kekal.
4. Tukar menu: kad hanya muncul di Utama; semak mod cerah/gelap.
5. PWA: selepas memuat secara online, buka semula offline; kad dan rekod kekal.

QA: 11 skrip serta sw.js lulus semakan sintaks; 19 ujian dalam simulasi DOM,
masa, storan dan rangkaian lulus. Chromium tempatan tidak dapat dilancarkan;
ujian pelayar/peranti, Service Worker sebenar dan API sebenar belum dilakukan.
Kalendar 2027-02-08 dan 2027-03-10 kekal tarikh jangkaan (belum ditentusahkan).
Tiada backend atau dependency baharu. Lesen audio masih perlu disahkan.

Rollback preview: pulihkan fail asal V2.2.2 daripada Golden Master.
Jangan padam site data. Cache shell v23-02 berubah untuk pengemaskinian;
algoritma Offline Engine, cache muzik dan kunci storan pengguna tidak diubah.
Tiada perubahan atau deployment ke main dibuat.
