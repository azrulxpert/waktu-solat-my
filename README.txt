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

Patch 2: Qibla Precision Engine. Rajah arah setempat offline, pautan peta lokasi dan Kiblebulma online, sudut manual. Tiada model deklinasi automatik; sensor tidak diketahui ketepatannya tidak hijau. Uji kedua-dua peranti sebelum produksi.

Patch 2 — Qibla Precision Engine (Preview)
Kompas: rujukan utara tidak diketahui menggunakan rajah statik. Keutamaan aliran sensor mutlak Android. Orientasi potret mendatar sahaja. Sudut dan peta skematik tanpa sensor; pautan OSM dan Kiblebulma memerlukan internet. Tiada model deklinasi automatik. Ujian fizikal belum disahkan.

Patch 2.1: initialize q3mode, use currentLocation, preserve hidden alternate panels.
