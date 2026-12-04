Waktu Solat MY V2.2 - Fasa 2A.1 Preview
Baseline: Fasa 2A ZIP. Upload ke dev-v22 sahaja.
Ikon Kaabah, apple-touch-icon PNG, timeout AbortController, dark mode, ikon PNG anti-aliased dan maskable.
Offline Engine V2.1.1 dan LocalStorage dikekalkan. Ikon/manifest lama mungkin kekal dalam cache PWA sedia ada; uji pada pemasangan preview baharu.
Sensor kompas sebenar: Fasa 2B.
Azrul - ProxpertDesign (MY)

Fasa 2A.2: modern dial; direct coordinate rendering for direction marker. Offline Engine unchanged.

Fasa 2B: live compass opt-in; iOS permission, absolute Android events, portrait flat only. North reference user-confirmed; optional manual declination. Green requires fresh GPS <=100m, reported sensor accuracy <=5 degrees, alignment <=3 degrees for 700ms. Android may not report accuracy: gold estimate only. No automatic magnetic model. Offline engine unchanged. Physical UAT pending.

V2.2 Fasa 2B.1 - Smart Alignment UX
Fixed target, live residual angle, gold/amber/green status and explicit quality reasons. Static fallback remains. No automatic magnetic declination. Device UAT required.

Fasa 2B.2: diagnostik sensor, eksport/import JSON tasbih (ganti, bukan merge). LocalStorage wsmy_tasbih_v21 kekal. Gunakan origin tetap. Backup lama perlu dieksport dari origin lama; patch tidak boleh membaca origin lain.

Fasa 2B.3: Adaptive Alignment. Green = compass alignment only, not verified qibla accuracy. Known north reference, <=3 degrees raw and filtered, stable >=700ms, reported accuracy <=5 degrees if available. Unknown accuracy and location quality remain warnings; known poor accuracy blocks green. Amber <=10 degrees. No automatic declination. Use same preview origin. Offline engine and tasbih unchanged. Physical UAT pending.


Fasa 2B.4 — Dual-State Adaptive Alignment
Hijau hanya penjajaran sasaran paparan, bukan pengesahan kiblat. Rujukan utara dan GPS dilaporkan berasingan; ketepatan sensor rendah masih menyekat hijau. Toleransi 3 darjah, kestabilan 700 ms. Amaran kekal. Gunakan alias preview sama. sw.js tidak diubah.


Fasa 3A: 30 entri dalam 10 kategori; Arab, Rumi, maksud Melayu olahan, rujukan. Dua entri menggunakan lafaz perlindungan sama untuk konteks berlainan. Petikan dilabel. Semakan agama/editorial sebelum produksi disarankan. Buka online sekali pada alias dev-v22 untuk cache HTML terkini; kemudian uji offline. Carian, kegemaran dan poster ditangguh ke 3B. sw.js tidak berubah.

Phase 3B: search, local favourites, share, Canvas PNG, embedded Amiri (license in HTML). SW unchanged. Test on same preview origin.


V2.2 Phase 3B.1: Shared premium Canvas poster studio for Hadis and Doa; three themes and sizes, Amiri, adaptive layout, PNG download/share. Offline engine unchanged. Device UAT required.

Fasa 3C.1: Local prayer reminders in Settings. Foreground only; no actual azan recording or Web Push yet. Audio tone requires session activation. Existing service worker unchanged.
