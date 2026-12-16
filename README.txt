WAKTU SOLAT MY V2.3 — RAMADAN SIGNATURE EXPERIENCE (PREVIEW 3)
16 Disember 2026 | Dibangunkan oleh: Azrul - ProxpertDesign (MY)

STABLE BASELINE: V2.3 Preview 2 (UAT pemilik 5/5).
Perubahan: hanya visual dan logik persembahan Ramadan. Dua panorama masjid
realistik dijana AI, dimampatkan WebP dan dibenamkan dalam index.html;
tiada URL gambar luaran. Waktu Malaysia: 05:00–06:59 fajar, 07:00–16:59
siang, 17:00–19:59 senja, 20:00–04:59 malam. Fajar/malam ialah rawatan
warna panorama senja, bukan cuaca atau langit sebenar. Gerakan pan halus,
reduced motion, angka hari besar, masa kecil, panel maklumat interaktif.
Fasa sebelum Ramadan, 7 hari terakhir, dalam Ramadan / 10 hari terakhir,
Syawal dan selepas Syawal kekal dikendalikan oleh kalendar.
Tarikh Ramadan/Syawal tetap anggaran sehingga pengisytiharan rasmi.
Tiada backend, dependency atau kunci storan baharu.

PEMASANGAN (dev-v22 sahaja)
1. Ekstrak ZIP ke folder baharu.
2. GitHub: pilih dev-v22 (jangan main). Ganti index.html dan sw.js.
   ramadan-calendar.json, manifest.webmanifest, ambient.mp3 dan dua PNG ikon
   adalah seiras Preview 2; tidak perlu dimuat naik semula jika sudah ada.
   README.txt boleh diganti sebagai dokumentasi release.
3. Commit ke dev-v22, tunggu Cloudflare Pages Preview deployment berjaya.
4. Buka URL preview; refresh online. Semak V2.3 · Preview 3 dalam Lagi/Tetapan.
5. Buka Utama dan semak kad di bawah kad utama. Jangan clear site data.
6. Jangan merge main sebelum UAT dan kelulusan.

UAT PENGESAHAN (5)
1. Kad muncul, panorama premium, angka jelas, tulisan Amiri, tiada overlap
   di iPhone/Android dan desktop; pilihan tema cerah/gelap kemas.
2. Maklumat Ramadan boleh dibuka/tutup, label tarikh anggaran jelas.
3. Suis Tetapan OFF/ON dan pilihan kekal selepas refresh, navigasi betul.
4. Selepas muat online, offline masih memaparkan panorama dan kira detik.
5. Waktu solat, kiblat, Smart Azan, tasbih, doa, muzik dan rekod lama kekal.
Prapapar visual HTML disediakan berasingan, tidak termasuk ZIP produksi;
jangan deploy fail simulator. Masa contoh tidak rasmi.

QA: 11 skrip + SW lulus semakan sintaks; 26 semakan simulasi (25 Preview 3
dan 1 reproduksi ralat lama). 10 skrip bukan Ramadan, 5 fail perlindungan
dan baki HTML/CSS seiras baseline; 2 WebP sah. Cache shell v23-03 sahaja
berubah pada SW. Chromium gagal dilancarkan; belum disahkan melalui
pelayar/peranti sebenar, API langsung atau Service Worker sebenar.
Lesen audio sedia ada masih perlu disahkan sebelum release rasmi.

ROLLBACK: pulihkan index.html dan sw.js Preview 2 di dev-v22; tunggu deploy
dan refresh online tanpa padam rekod. Main kekal V2.2.2 Production Stable.
Tiada deployment ke main dilakukan.
