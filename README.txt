WAKTU SOLAT MY V2.2.1 — OFFICIAL PRODUCTION RELEASE
Islamic Ambient Edition | 9 Disember 2026
Golden Master: RC1.2, diterima pemilik projek. Feature Freeze aktif.
Dibangunkan oleh: Azrul - ProxpertDesign (MY)
Percuma, tanpa akaun, tanpa iklan.

RELEASE NOTES
Precision Sensor Engine (iOS WebKit, Android quaternion/matriks, smoothing), Dual-State Indicator, Google Qibla Finder, muzik latar, Smart Azan, Tasbih, Doa, Hadis, panorama, PWA dan offline dikekalkan. Hijau hanya bermaksud penjajaran stabil; amber ketepatan kekal jika belum disahkan. Kompas bukan instrumen ukur rasmi. Smart Azan ialah nada peringatan ketika aplikasi aktif, bukan laungan azan atau jaminan notifikasi latar. Audio bergantung pada kebenaran pelayar. Offline bergantung pada jadual/cache tersedia. Imsak dikira 10 minit sebelum Subuh.
Perubahan rasmi: label V2.2 kepada V2.2.1 pada paparan dan label RC1 pada diagnostik dibuang; README dikemas kini. Tiada perubahan logik.
UAT dilaporkan pengguna: Patch 2.5A 16/16; RC1 15/18; RC1.1 6/6; RC1.2 3/3. Sedikit sisihan kompas dilaporkan; punca tidak disahkan.

SYARAT SEBELUM RELEASE AWAM
Sahkan lesen ambient.mp3 untuk pengedaran web/PWA dan simpan bukti. Lesen tidak disertakan dalam baseline. Jika tidak dibenarkan, tangguhkan release dan dapatkan kelulusan perubahan audio. Tiada deployment dibuat oleh pembantu.

DEPLOYMENT
1. Simpan SHA main semasa dan ID deployment produksi Cloudflare; simpan SHA dev-v22 yang lulus. Pastikan branch production Cloudflare ialah main.
2. Ekstrak ZIP rasmi; gantikan kesemua tujuh fail di root dev-v22 dalam satu commit. Jangan padam fail konfigurasi lain. Semak diff PR dan pastikan tiada perubahan tidak berkaitan.
3. Tunggu preview berjaya; buka online dan semak versi, navigasi, rekod. Selepas lesen disahkan, buka PR dev-v22 -> main, semak tujuh fail sepadan ZIP rasmi, merge sendiri. Jika branch divergen, gunakan branch release dari main dengan tujuh fail rasmi dan PR berasingan.
4. Tunggu deployment production berjaya; buka https://waktu-solat-my.pages.dev/ online, refresh dan jalankan smoke test. Jangan clear site data atau uninstall PWA. Rekod preview dan production berasingan mengikut origin; tidak dipindahkan oleh merge. Backup sedia ada meliputi tasbih, doa kegemaran dan azan, bukan semua tetapan. Simpan salinan penting sebelum naik taraf.

ROLLBACK
Jika regresi kritikal, rollback Cloudflare kepada deployment production sebelum release, dan revert commit/merge release di GitHub main supaya sumber dan deployment sepadan. Buka production online, refresh selepas worker dikemas kini. Jangan padam LocalStorage atau cache audio. Jika rollback ke versi lama, fungsi baharu mungkin tidak tersedia; rekod baharu tidak semestinya boleh dibaca versi lama. Sahkan rekod dan offline selepas rollback. Jangan restore backup tanpa memahami ia boleh menggantikan rekod.

SMOKE TEST PRODUCTION
[ ] 1. URL produksi online, versi V2.2.1, navigasi dan tema.
[ ] 2. Zon, waktu solat dan kira detik; semak jadual rujukan.
[ ] 3. Kiblat iPhone/HONOR: arah rujukan fizikal, hijau penjajaran, amber ketepatan, pautan Google.
[ ] 4. Muzik, ujian peringatan Smart Azan dan jeda/sambung; peringatan sebenar telah lulus UAT preview.
[ ] 5. Rekod lama tasbih/doa, tetapan dan PWA kekal; offline selepas online.
[ ] 6. Refresh semula online; tiada ralat kritikal, rekod kekal.
Production Stable hanya selepas smoke test produksi disahkan.
