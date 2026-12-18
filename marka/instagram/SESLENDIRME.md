# Reels seslendirme metinleri

Metinler videodaki sahnelere göre saniye saniye ayarlandı. Rahat bir hızla (saniyede ~2,5 kelime) okununca sahneye oturur.
**Ton:** samimi, bir üst sınıf arkadaşı gibi. "Siz" değil "sen" diye hitap et.
**Kayıt ipucu:** Telefonun ses kaydedicisiyle, sessiz bir odada, telefonu ağzından bir karış uzakta tut. Yorganlı/halılı oda yankıyı keser.

---

## 1 · Tanıtım (60 sn)
| Saniye | Metin |
|---|---|
| 0–4,6 | Vize-final dönemi geldi. Sınavlarına akıllıca hazırlan: e-üni. |
| 4,6–10,6 | Bölümünün bütün dersleri burada; sınıf ve döneme göre, konu konu. |
| 10,6–16,6 | Her haftanın konu anlatımı ve örnek çözümleri hazır. |
| 16,6–23,4 | Test çöz, puanını anında gör. Yanlışların deftere düşer, zamanı gelince yeniden sorulur. |
| 23,4–29,4 | Kişisel asistanın zayıf konularını bulur, sana özel tekrar önerir. |
| 29,4–35,4 | Sınav tarihini gir; her gün ne çalışacağın hazır. |
| 35,4–41,6 | Kampüs'te okulundaki öğrencilerle soru sor, deneyim paylaş. |
| 41,6–47,6 | Telefonunda da cebinde: otobüste konu oku, arada test çöz. |
| 47,6–53,6 | Hesaplar kimlikle doğrulanır, her girişte e-posta kodu gelir. |
| 53,6–60 | İlk hafta her derste ücretsiz. Link profilde, hemen başla. |

## 3 · Limit 30 saniyede (23 sn)
| Saniye | Metin |
|---|---|
| 0–2,6 | Finallerin favori limiti. Otuz saniyede çözelim. |
| 2,8–5 | x sıfıra giderken: e üzeri x, eksi bir, eksi x; bölü x kare. |
| 5–8 | x yerine sıfır koyunca sıfır bölü sıfır. Belirsiz. |
| 8–11,5 | L'Hôpital: payın ve paydanın türevini alıyoruz. |
| 11,5–15 | Yine sıfır bölü sıfır. Bir kez daha türev. |
| 15–19 | e üzeri x bölü iki. x sıfırken cevap: bir bölü iki. |
| 19,3–23 | Haftalık testler ve örnek final e-üni'de. Link profilde. |

## 5 · Aynı bölüm, farklı okul (23 sn)
| Saniye | Metin |
|---|---|
| 0–3,2 | İTÜ'de de OMÜ'de de Bilgisayar Mühendisliği… Dersler aynı mı? |
| 3,4–10,4 | İTÜ öğrencisi kendi planını görür: Mathematics One, Linear Algebra, Discrete Mathematics… |
| 10,7–17,8 | OMÜ öğrencisi ise kendi planını: Programlamaya Giriş, Ayrık Matematik, Veri Yapıları… |
| 18,1–23 | e-üni senin okulunun ders planını getirir. Okulunu seç, link profilde. |

## 7 · "Bu konu finalde çıkmaz" (13 sn)
| Saniye | Metin |
|---|---|
| 0,2–3,6 | Hoca son derste: "Bu konu finalde çıkmaz, rahat olun." |
| 3,6–8,6 | Final, birinci soru: zincir kuralı, kapalı türev, L'Hôpital… hepsi aynı soruda. |
| 8,9–13 | Sürpriz istemiyorsan, her konunun testi e-üni'de. |

## 9 · Durdur ve çöz (30,5 sn)
| Saniye | Metin |
|---|---|
| 0–2,5 | Durdur ve çöz! Beş türev, üçer saniye. |
| 2,6 / 7,6 / 12,6 / 17,6 / 22,6 | "Bir!" · "İki!" · "Üç!" · "Dört!" · "Son soru!" |
| her sorunun 3,5. saniyesi | "Cevap!" |
| 27,8–30,5 | Kaç tane bildin? Yoruma yaz. |

## 10 · Final sabahı (çizgi film, 33 sn)
Ton: ilk yarı hafif telaşlı, 3. soruda bir an sus, "Mete gülümsedi"den sonra rahat ve sıcak.

| Saniye | Sahne | Metin |
|---|---|---|
| 0–4 | Çalar saat | Bu Mete. Bugün Matematik Bir finali. |
| 4–8 | Sokakta koşu | Yedi kırk. Otobüs kalkmak üzere. Koş Mete! |
| 8–12 | Otobüs | Aklında tek bir soru var: Ya o limit çıkarsa? |
| 12–16 | Sınav salonu | Dokuz. Sınav başladı. |
| 16–20 | 3. soru | Birinci soru tamam. İkinci tamam. Ve üçüncü soru… |
| 20,7–25 | Gülümseme | Mete gülümsedi. Çünkü bu soruyu daha önce yanlış yapmıştı. |
| 25–28 | Çözüm | e-üni ona tekrar sormuştu. Bu sefer biliyordu. |
| 28–33 | Kapanış | Yanlışların deftere düşer, zamanı gelince yeniden sorulur. İlk hafta ücretsiz, link profilde. |

ElevenLabs'e tek parça yapıştırılacak metin (Dilara sesi). `<break>` etiketleri sahne aralarındaki susmalardır:

```
Bu Mete. Bugün Matematik Bir finali. <break time="1.2s" />
Yedi kırk. Otobüs kalkmak üzere. Koş Mete! <break time="1.0s" />
Aklında tek bir soru var: Ya o limit çıkarsa? <break time="1.0s" />
Dokuz. Sınav başladı. <break time="1.8s" />
Birinci soru tamam. İkinci tamam. Ve üçüncü soru... <break time="1.5s" />
Mete gülümsedi. <break time="0.4s" /> Çünkü bu soruyu daha önce yanlış yapmıştı. <break time="0.5s" />
e üni ona tekrar sormuştu. Bu sefer biliyordu. <break time="0.6s" />
Yanlışların deftere düşer, zamanı gelince yeniden sorulur. İlk hafta ücretsiz, link profilde.
```
Not: ElevenLabs'te "e-üni" yanlış okunursa "e üni" yaz (yukarıdaki gibi). "Matematik I" yerine "Matematik Bir" yazıldı.

## 11 · Sakın açma (çizgi film, 45 sn)
Ton: gizemli ve fısıltıya yakın başla; not kısmında yavaş ve sıcak; sonda sakin.
Video seslendirmeye göre yeniden ayarlanacak; aşağıdaki saniyeler yaklaşıktır.

| Saniye | Sahne | Metin |
|---|---|---|
| 0–3,3 | Kapının altı | Gece üçü on iki geçe, kapının altından bir zarf girdi. |
| 3,3–7,5 | Ulaş uyanıyor, zarf | Üstünde Ulaş'ın adı vardı. Ve iki kelime: Sakın açma. |
| 7,5–12,5 | Şüpheliler panosu | Ulaş bütün gece aynı şeyi düşündü: Kim bıraktı? |
| 12,5–17,5 | Ertesi gün | Ertesi gün zarf hiç yanından ayrılmadı. Derste bile. |
| 17,5–22,5 | Kantin | Herkesin bir tahmini vardı. Ama kimse açmasını söylemedi. |
| 22,5–25,8 | Gece, zarf açılıyor | O gece, aynı saatte, dayanamadı. |
| 25,8–35 | Not | Sakın açma dedim, yine de açtın. Ben de her şeyi son geceye bırakan biriydim. Bu odada kaldım. Matematik Bir'den de kaldım. Sen kalma. Hafta hafta çalış, yanlışlarını sakla. |
| 35–38,3 | Takvim | Ulaş'ın on dört haftası vardı. Ve artık bir planı. |
| 38,3–42,5 | e-üni | Sınav tarihini gir, her gün ne çalışacağın hazır olsun. İlk hafta ücretsiz, link profilde. |
| 42,5–45 | Bir yıl sonra | Bir yıl sonra. Gece üçü on iki geçe. |

ElevenLabs metni (Dilara):
```
Gece üçü on iki geçe, kapının altından bir zarf girdi.
Üstünde Ulaş'ın adı vardı. Ve iki kelime: Sakın açma.
Ulaş bütün gece aynı şeyi düşündü: Kim bıraktı?
Ertesi gün zarf hiç yanından ayrılmadı. Derste bile.
Herkesin bir tahmini vardı. Ama kimse açmasını söylemedi.
O gece, aynı saatte, dayanamadı.
Sakın açma dedim, yine de açtın. Ben de her şeyi son geceye bırakan biriydim. Bu odada kaldım. Matematik Bir'den de kaldım. Sen kalma. Hafta hafta çalış, yanlışlarını sakla.
Ulaş'ın on dört haftası vardı. Ve artık bir planı.
Sınav tarihini gir, her gün ne çalışacağın hazır olsun. İlk hafta ücretsiz, link profilde.
Bir yıl sonra. Gece üçü on iki geçe.
```
