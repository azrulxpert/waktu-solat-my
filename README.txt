WAKTU SOLAT MY V2.2.2 — ZONE DATA INTEGRITY HOTFIX (PREVIEW)
11 Disember 2026 | Dibangunkan oleh: Azrul - ProxpertDesign (MY)
Baseline: arkib Official Release V2.2.1, SHA256 63b51391a75601816ddf3652812e437ec7ff16b4d5ad50e79c48bd479afdb731; commit produksi dilaporkan 58179d1, tidak dapat disahkan terus melalui GitHub.
Perubahan: NSN01–03 -> NGS01–03; migrasi ws_zone sahaja; semakan medan zone API jika tersedia; notis Cloudflare Web Analytics; label versi. Cache NSN lama tidak dipadam atau disalin. Muat online untuk jadual NGS baharu. Lima fail lain seiras baseline. Feature Freeze aktif.
QA: 10 skrip dan SW lulus node --check; 59 kod unik, 65 kes migrasi simulasi lulus. API langsung dan peranti fizikal belum disahkan. PHG07 dan perubahan Selangor 2027 memerlukan semakan sumber rasmi; tidak ditambah dalam hotfix ini. Lesen audio masih perlu disahkan.
Deployment: simpan SHA main dan deployment produksi semasa. Upload index.html dan README.txt sahaja ke dev-v22 jika lima fail lain seiras baseline. Jika tidak, semak diff dahulu. Jangan merge main sebelum UAT dan kelulusan. Jangan clear site data. Preview dan produksi berasingan.
Rollback: rollback Cloudflare ke deployment produksi sebelumnya dan revert perubahan GitHub jika sudah merge. Tetapan NGS yang telah dimigrasi tidak dikenali oleh V2.2.1 lama; pengguna mungkin perlu memilih semula zon selepas hotfix dipulihkan. Jangan padam rekod atau cache.
UAT: 1 NGS01; 2 NGS02; 3 NGS03 (banding jadual JAKIM hari ini); 4 migrasi NSN lama; 5 zon lain; 6 rekod, kiblat, muzik, azan dan offline selepas muat online. Tiada deployment dibuat.
