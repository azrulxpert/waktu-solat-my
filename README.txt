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
