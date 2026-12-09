RC1.2 — 9 Disember 2026
Buang pautan Kiblebulma; kekalkan Google Qibla Finder. Tiada perubahan JavaScript, sensor, cache atau data. Ujian fizikal iPhone masih perlu disahkan. Rollback: RC1.1.

Waktu Solat MY V2.2 — Edisi Rasmi | Panorama Islamik Dinamik
7 Disember 2026 | Baseline RC4.6 | Final UAT 25/25 (laporan pengguna)
Dibangunkan oleh: Azrul - ProxpertDesign (MY)
Percuma, tanpa iklan, tanpa akaun.

Pakej: index.html, sw.js, manifest.webmanifest, icon-192.png, icon-512.png, README.txt.
Perubahan daripada RC4.6: buang label Versi ujian dan jelaskan privasi. Tiada perubahan JavaScript, reka bentuk atau fungsi. SW dan cache asal dikekalkan.
Deploy ke preview dahulu, kemudian main selepas ujian ringkas. Jangan padam data pelayar. Lihat panduan deployment berasingan.
Peringatan hanya ketika aplikasi aktif; bukan jaminan notifikasi latar belakang. Data luar talian bergantung pada cache jadual yang tersedia. Imsak dikira 10 minit sebelum Subuh. Panorama ialah ilustrasi, bukan ukuran falak.

V2.2.1 Islamic Ambient Edition — PREVIEW sahaja.
Muzik OFF lalai, 20%, ulangan, fade 3s/2s. Audio dicache berasingan selepas pengaktifan; jeda segera 20s ketika peringatan dan apabila tersembunyi. Autoplay/volume bergantung pada pelayar. Uji pada dev-v22, jangan merge main. Sahkan lesen audio sebelum hebahan.

Patch 1: Audio & Qibla Reliability. Audio ON dan volume dipulihkan; sentuhan diperlukan selepas refresh. Loop fallback ended. Kiblat: hijau hanya apabila rujukan disahkan pengguna, GPS baharu <=100m dan ketepatan sensor dilaporkan <=5 darjah. Android tanpa ketepatan kekal anggaran. Uji pada peranti fizikal dan rujukan kiblat sah. Jangan deploy main sebelum UAT.

Patch 2.2 — Simple Qibla: baseline Patch 1, satu kompas, toleransi gerakan 25 darjah, hijau kekal bersyarat (kecondongan <=10 darjah). Diagnostik dilipat jika markup sepadan. Tiada pembetulan 45 darjah. UAT fizikal diperlukan.


PATCH 2.3 — Smart Alignment
Penjajaran stabil dipisahkan daripada kelayakan hijau. Hijau memerlukan ketepatan sensor dilaporkan <=5 darjah, rujukan utara ditetapkan, GPS baharu <=100 m, telefon rata <=10 darjah dan kestabilan 700 ms. Android tanpa ketepatan dilaporkan kekal amber. Tiada pengesahan arah fizikal. UAT peranti diperlukan. Gantikan index.html dan README.txt pada dev-v22 sahaja.


Patch 2.4A — Sensor Diagnostic & Validation
Panel diagnostik sedia ada (tertutup secara lalai) diperluas. Salin Diagnostik menggunakan clipboard atau kotak salinan manual. Tiada koordinat GPS tepat, tiada penghantaran automatik. Formula, sensor, syarat hijau dan storan tidak diubah. GPS <=100 m ialah syarat wajib, bukan maklumat sahaja. UAT: iPhone dan HONOR X9c, kompas aktif dan telefon rata; salin laporan ketika hampir sejajar dan selepas stabil. Semak refresh, muzik dan rekod. Preview sahaja.

Patch 2.5A: Android quaternion device frame, projected screen-top matrix fallback, source lock, time-based smoothing (120 ms). iOS WebKit heading retained; iOS portrait only. Accuracy gate unchanged; no green from stability alone. Test physical devices before release.


WAKTU SOLAT MY V2.2.1 RC1 — 9 Disember 2026
Baseline: Patch 2.5A (UAT pengguna 16/16). Preview sahaja; feature freeze selepas RC1.
Release notes: status kestabilan 1 saat (±2° daripada heading terkini, bukan ukuran ketepatan); syarat hijau asal kekal. Pautan Google Qibla Finder dalam panduan lanjutan, tiada koordinat dihantar oleh aplikasi. Kiblebulma kekal. Amiri inline kekal, permintaan Amiri Google Fonts dibuang. Theme-color diselaraskan. Cache shell v22-01: semua aset wajib berjaya sebelum aktivasi; cache audio berasingan kekal. Tiada JSON selepas HTML ditemui.
Deployment: simpan SHA commit dev-v22 sebelum perubahan. Ekstrak ZIP dan gantikan index.html, README.txt, sw.js, manifest.webmanifest dalam satu commit dev-v22. Tunggu Cloudflare Preview. Buka online dahulu, refresh selepas worker aktif. Jangan padam data laman. Jangan merge main sebelum kelulusan.
Rollback: revert commit RC1 pada dev-v22 dan deploy semula; buka online supaya shell lama dipasang semula. Jika perlu rollback deployment Cloudflare juga, selaraskan GitHub. Jangan clear LocalStorage atau cache audio. Rekod preview dan production berasingan. Backup dalam Tetapan meliputi tasbih, kegemaran doa dan azan, bukan semua tetapan.
QA sebenar: node --check 10 skrip + SW; 12 assertion logik sintetik; perbandingan fungsi sensor dan formula; skrip modul lain tidak berubah (kecuali label diagnostik dan tema utama); payload font sama; ID unik; HTML tamat bersih. Ujian fizikal, pelayar, cache migration, clipboard, pautan luar dan API live belum diuji. Tiada audit keselamatan menyeluruh atau jaminan ketepatan sensor.
Consolidated UAT: 1 refresh/navigasi; 2 waktu solat/zon/Hijri; 3 panorama/tema; 4 iPhone arah fizikal; 5 HONOR arah fizikal; 6 putaran/kecondongan; 7 amber apabila accuracy tidak diketahui; 8 hijau hanya apabila syarat dipenuhi (jika tidak dapat diuji, catat); 9 diagnostik dan salin; 10 pautan peta dan privasi; 11 tasbih/rekod; 12 doa/hadis/kegemaran/kongsi; 13 muzik loop/refresh; 14 azan ketika aktif dan muzik jeda/sambung; 15 PWA pemasangan/ikon; 16 offline selepas online; 17 rekod lama kekal selepas upgrade; 18 backup/restore dengan salinan selamat. Catat peranti dan kegagalan. Feature freeze: hanya pembetulan isu release.

RC1.1 — Final Batch Correction (9 Disember 2026)
Hijau menunjukkan penjajaran bacaan stabil sahaja (baki mentah/ditapis dan residual <=3°, penjajaran >=700 ms, sampel 1 saat dalam 2°). Amber berasingan menunjukkan ketepatan belum disahkan. Syarat ketepatan asal kekal. Pautan peta di bawah kompas, tanpa koordinat dalam URL. Tiada perubahan cache, sensor, Smart Azan atau rekod.
Deployment: ganti index.html dan README.txt pada dev-v22 sahaja. Rollback: revert commit RC1.1 ke RC1, buka online; jangan padam data laman.
