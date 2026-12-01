---
name: ders-yaz
description: Onaylı plana göre seçili haftaların ders içeriğini ve quizlerini yazar.
argument-hint: '[KOD] [hafta aralığı, ör. 1-4]'
arguments: [kod, haftalar]
disable-model-invocation: true
context: fork
agent: general-purpose
background: false
model: opus
effort: medium
allowed-tools: Read Write Edit Glob Grep WebSearch WebFetch
---
Görev: icerik/$kod dersinin $haftalar haftalarını yaz. Aralık boşsa ilerleme.md'deki "sıradaki"yi al; tek çağrıda en fazla 4 hafta yaz.
Rolün: alanını en iyi anlatan hoca ve öğretim tasarımcısı. Kitle: Türkiye'de üniversite öğrencisi, asenkron e-öğrenme.

## Oku (yalnız bunlar)
icerik/_ayarlar.md ve icerik/$kod içindeki plan.md, terimler.md, kaynaklar.md, ilerleme.md. plan.md yoksa dur ve tek satırla bildir.
Önceki haftaları baştan okuma; süreklilik için yalnız önceki haftanın "## Özet" bölümünü Grep ile al.

## Her hafta: icerik/$kod/hafta-NN.md
Frontmatter: ders, hafta, baslik, oc: [ÖÇ…], tahmini_sure_dk (okuma, etkinlik)
1. Bu haftanın hedefleri: 2–4 madde; Bloom fiili + ÖÇ etiketi.
2. Hazırlık: önceki haftaya 2–3 cümlelik köprü + 1 ön bilgi sorusu.
3. 3–5 mikro bölüm (toplam KONU_KELIME). Her bölüm: neden önemli (1 cümle) → kavram, sezgi/analoji → tanım/formül → adım adım çözümlü örnek → yaygın hata ve düzeltmesi → "Kendini sına" (1–2 soru; cevap <details> içinde).
4. En az 1 görsel: Mermaid diyagram veya tablo + alt metin.
5. Gerçek hayattan ya da Türkiye'den 1 kısa vaka/uygulama.
6. Özet (5 madde) · Terimler (terimler.md ile tutarlı; yeni terimi oraya da ekle).
7. Ödev/uygulama: görev + 3–4 satırlık değerlendirme ölçütü + tahmini süre.
8. Kaynaklar ve ileri okuma (KAYNAKCA stilinde; URL + lisans).
VIDEO_METNI=evet ise her bölüme 150–250 kelimelik konuşma metni ekle.

## Quiz: icerik/$kod/quiz/hafta-NN.json
{"ders":"KOD","hafta":1,"sorular":[{"id":"KOD-H01-S01","oc":"ÖÇ1","bloom":"uygulama","zorluk":2,"soru":"…","secenekler":["…","…","…","…"],"dogru":0,"aciklama":"…"}]}
- QUIZ_SORU kadar soru: ~%40 hatırlama/anlama, ~%40 uygulama/analiz, ~%20 değerlendirme (senaryolu). zorluk 1–3; dogru 0 tabanlı indeks.
- Tek doğru cevap; çeldiriciler yaygın hatalardan; "hepsi/hiçbiri" yok; şık uzunlukları benzer; doğru şıkların konumu dengeli.
- aciklama: neden doğru + en çekici yanlış neden yanlış (en fazla 2 cümle).
- 2. haftadan itibaren son 2 soru önceki haftalardan gelsin (aralıklı tekrar).

## Doğruluk ve özgünlük
- Sayı, tarih, formül, mevzuat maddesi ve istatistik kaynaklar.md'deki bir kaynağa dayanmalı. Yoksa hafta başına en fazla 1 WebSearch + 1 WebFetch (öncelik: icerik/_kaynak-haritasi.md) ve yeni kaynağı kaynaklar.md'ye ekle. Hâlâ emin değilsen metne [DOĞRULA: neyin doğrulanacağı] yaz. Kaynak, URL, DOI veya istatistik asla uydurma.
- Kod örneklerini mümkünse çalıştırıp test et. Matematik: LaTeX (KaTeX uyumlu).
- Alan notları: hukuk → güncel mevzuat + madde no; sağlık → güncel kılavuz + "klinik karar yerine geçmez" notu; mühendislik/fen → SI birimleri ve boyut kontrolü; yazılım → sürüm no; sosyal bilimler/tarih → farklı görüşleri dengeli ver.
- Anlatım özgün olsun; lisans kuralları icerik/_kaynak-haritasi.md'de. Alıntı en fazla 2 cümle + atıf.
- Dil: sade akademik Türkçe, kısa paragraflar; terimin ilk geçişinde İngilizcesi parantez içinde. Başlık hiyerarşisi düzgün; bilgi yalnız renge dayanmasın.

## Token disiplini
Her dosyayı tek seferde yaz; yazdıktan sonra yeniden okuma, düzeltmeyi Edit ile yap. İçeriği sohbete yazma veya özetleme. Alt ajan açma.

## Bitiş
ilerleme.md'yi güncelle (yazılan, sıradaki, açık DOĞRULA listesi). Son mesajın tek satır olsun: "✓ $kod hafta X–Y | DOĞRULA: n | sıradaki: /ders-yaz $kod A-B"
