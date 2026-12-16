WAKTU SOLAT MY V2.3
RAMADAN SIGNATURE EXPERIENCE — OFFICIAL PRODUCTION RELEASE
16 Disember 2026 | Dibangunkan oleh: Azrul - ProxpertDesign (MY)

STATUS: Golden Master Preview 3 diterima oleh pemilik; UAT 5/5 lulus.
Feature Freeze aktif. Pakej release disediakan; belum dideploy.
Produksi kekal V2.2.2 sehingga merge dan smoke test oleh pemilik.

RELEASE NOTES
- Kad Ramadan premium: panorama realistik, angka kira detik, Amiri,
  perubahan suasana mengikut jam Malaysia, panel maklumat, suis tetapan.
- Panorama WebP di dalam index.html; tiada muat turun gambar luaran baharu.
- Fasa sebelum/dalam Ramadan, 10 hari terakhir dan Syawal kekal.
- Tarikh 8 Februari 2027 / 10 Mac 2027 kekal jangkaan, bukan tarikh rasmi.
- Hanya dua label Preview 3 dibuang dan cache shell dinaikkan v23-04.
- 11 skrip aplikasi dan 5 fail lain seiras Golden Master.
- Tiada backend, dependency, perubahan rekod, fungsi, sensor atau reka bentuk.

DEPLOYMENT MANUAL
1. Simpan SHA commit main dan ID/URL deployment produksi Cloudflare semasa,
   serta snapshot main sebagai rollback. Jangan ubah tetapan Cloudflare.
2. Ekstrak ZIP. Pilih branch dev-v22 dalam GitHub, bukan main.
3. Ganti index.html, sw.js, README.txt; pastikan ramadan-calendar.json turut
   tersedia (muat naik jika belum ada). Fail manifest, MP3 dan dua PNG ikon
   adalah seiras baseline; tidak perlu upload semula jika sama.
4. Commit dev-v22. Tunggu Cloudflare Preview Success, buka URL Preview,
   refresh online dan semak V2.3 tanpa label Preview 3.
5. Buat PR dari dev-v22 ke main. Semak Files changed; patut meliputi
   index.html, sw.js, ramadan-calendar.json dan dokumentasi README.txt
   berbanding V2.2.2. Hentikan jika ada perubahan lain yang tidak dijangka.
6. Selepas semakan akhir dan kelulusan sendiri, merge PR ke main.
   Tunggu Production Deployment Success; buka:
   https://waktu-solat-my.pages.dev/
7. Jalankan smoke test ringkas di bawah. Jangan padam site data, buang PWA,
   reset Local Storage atau memadam rekod pengguna untuk kemas kini.
   Jika masih memaparkan versi lama, buka semula secara online atau refresh.

SMOKE TEST PRODUKSI (6)
[ ] LIVE: V2.3 tanpa label Preview. Kad Ramadan, navigasi, light/dark kemas.
[ ] Kira detik/label jangkaan Ramadan dan maklumat interaktif; suis OFF/ON
    serta pilihan selepas refresh berfungsi.
[ ] Waktu solat, pertukaran zon (termasuk NGS), kira detik dan rujukan betul.
[ ] Kiblat, Tasbih, Hadis/Doa, kegemaran, Smart Azan dan muzik kekal.
[ ] Rekod lama kekal; PWA online kemudian offline memaparkan panorama
    dan kad Ramadan selepas cache. Uji pada iPhone dan Android.
[ ] Refresh online semula tanpa ralat kritikal; versi dan rekod masih betul.
Jika semua lulus, rekod versi sebagai PRODUCTION STABLE.

ROLLBACK
Jika ada isu kritikal, simpan catatan versi/masa/ralat. Rollback deployment
Cloudflare kepada deployment V2.2.2 yang disimpan. Revert PR pada GitHub
main agar sumber turut kembali sepadan (jangan force push). Pastikan
deployment seterusnya tidak menghidupkan semula V2.3 tanpa kelulusan.
Buka semula PWA secara online untuk memperoleh shell lama. Jangan clear
site data. Data Ramadan baru boleh kekal dormant jika rollback; fungsi
dan kunci V2.2.2 tidak diubah. Peranti offline tidak akan menerima rollback
sehingga boleh berhubung dengan rangkaian.

AUDIT & SYARAT RELEASE
11 skrip HTML dan SW lulus sintaks. 26 semakan simulasi Ramadan release +
10 simulasi SW lulus; 1 ujian kawalan negatif ralat Preview 1 juga lulus.
UAT 5/5 oleh pemilik pada Preview 3. Browser/Cloudflare/API sebenar release
belum diuji oleh pembangun; smoke test pemilik masih diperlukan.
Lesen MP3 asal belum disahkan dalam audit, tiada perubahan pada aset.
Pastikan kebenaran penggunaan/pengedaran audio disahkan oleh pemilik
sebelum release umum. Tiada deployment dibuat secara automatik.
