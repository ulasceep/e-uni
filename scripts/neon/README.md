# İçerik üretim hattı (Antigravity: Gemini Neon + Claude)

Ders notlarını ve soruları yapay zekâya yazdırıp denetletir, biçim kontrolünden geçeni siteye yükler.

## Her hafta için akış
1. **Yazar** not-NN.md (konu anlatımı) ve hafta-NN.md (kolay/orta/zor + ≥20 klasik soru) yazar.
2. **Bağımsız denetçi** (başka model) tıbbi/bilimsel doğruluğu, şıkları, açıklamaları denetler ve düzeltir.
   Ardından `neden.mjs` tahtadaki her işlem adımına "ne yapıldı, neden" satırını ekler (zorunlu; formüllere dokunmaz).
3. `npm run icerik:kontrol` + klasik ≥ 20 kontrolü. Hata varsa denetçi düzeltir (en fazla 3 deneme).
4. Geçerse commit + push. 14. hafta tamamlanınca ders.json'daki `kismi` kaldırılır.

Modeller: **Neon yazar, Opus denetler.** Denetimden geçmeyen hafta asla yüklenmez; yazılmış ama denetlenememiş taslak
saklanır ve bir sonraki turda yeniden yazdırılmadan yalnızca denetlenir. Gereken modelin kotası dolunca kuyruk durur
(çıkış kodu 3); aynı komutla yeniden başlatılır.
Yeni bir dersin ilk haftasında önce 14 haftalık müfredat (ders.json) yazılır.

## Gerekenler
- Antigravity CLI (`~/.local/bin/agy`), Google hesabıyla giriş yapılmış.
- Ağda `antigravity.google` erişimi.

## Kullanım
```bash
bash scripts/neon/kuyruk.sh scripts/neon/bolumler/hemsirelik 4     # 4 paralel işçi, 95 dk'lık tur
bash scripts/neon/durum.sh                                         # ilerleme + kota
touch .neon/DUR                                                    # durdur (süren haftalar biter)
bash scripts/neon/hafta.sh scripts/neon/bolumler/hemsirelik scripts/neon/bolumler/hemsirelik/dersler/anatomi.json 9   # tek hafta
```
Kuyruk yalnızca eksik haftaları alır; yarıda kalırsa aynı komutla kaldığı yerden devam eder.
İki kota da biterse kendini durdurur. Yüklemeden sonra Yönetim → İçerik → "İçeriği eşitle".

## Yeni bölüm eklemek
`scripts/neon/bolumler/<bolum>/` altına:
- `ad.txt`: bölüm adı (commit mesajı ve denetçi için)
- `YAZIM.md`: o bölüme göre yazım kılavuzu
- `dersler/*.json`: her ders için `{ad, kod, yy, akts, haftalar[14], ciktilar, dersler, klasor}`

Çalışma dosyaları ve günlükler `.neon/` altındadır (depoya girmez).

## Betikleri güncellerken
Çalışan işler betiği satır satır okur. Bir betiği yerinde düzenlemek (aynı dosyaya yazmak) çalışan işleri bozar.
Her zaman yeni dosyaya yazıp `mv` ile değiştirin: `cp hafta.sh h.yeni && (düzenle h.yeni) && mv h.yeni hafta.sh`.
