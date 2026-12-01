# İçerik Ayarları (istediğin zaman düzenle)
DIL: Türkçe (sade akademik dil, TDK yazımı)
PLATFORM: asenkron çevrimiçi e-üniversite
TICARI: evet            # evet → NC (ticari olmayan) lisanslı içerik uyarlanmaz/çevrilmez; emin değilsen evet kalsın
VARSAYILAN_DUZEY: lisans
HAFTA: 14
AKTS_SAAT: 30           # 1 AKTS = 25–30 saat öğrenci iş yükü
KONU_KELIME: 2000-3500  # haftalık konu anlatımı
QUIZ_SORU: 10
VIDEO_METNI: hayır      # evet → her bölüme 150–250 kelimelik video metni (token artar)
KAYNAKCA: APA 7
CIKTI: icerik/KOD/hafta-NN.md + icerik/KOD/quiz/hafta-NN.json

FORMAT_ESLEME:
- Kaynak şema: supabase/migrations/20261123000000_baslangic.sql (sorular, mufredatlar); yükleyici: scripts/icerik/yukle.mjs (npm run icerik:kontrol)
- Sitenin okuduğu format: icerik/<bölüm>/<ders>/ders.json (mufredat) + not-NN.md (konu anlatımı) + hafta-NN.md ("? coktan|dy|klasik" soru metni)
- plan.md haftalık tablo → ders.json mufredat[{hafta, baslik, altKonular, ogrenmeHedefleri}]
- skill hafta-NN.md (konu) → sitede not-NN.md (aynı ad hafta-NN.md soru dosyası olduğundan çakışır; yeniden adlandır)
- quiz.sorular[].soru → sorular.metin · secenekler → siklar (sitede 5 şık, skill 4) · dogru (0 tabanlı) → dogru
- quiz.zorluk 1/2/3 → sorular.zorluk kolay/orta/zor · tip: coktan (dy ve klasik skill'de yok)
- quiz.aciklama → sorular.aciklama · id → sorular.id (yükleyici ders_id + sıra ile üretir) · oc/bloom → karşılığı yok
