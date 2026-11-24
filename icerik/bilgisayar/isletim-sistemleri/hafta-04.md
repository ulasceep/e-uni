# 4. Hafta: CPU Zamanlama I

## kolay

? coktan
Dönüş süresi (turnaround time) nasıl tanımlanır?
- Prosesin CPU da geçirdiği süre
* Prosesin tamamlanma zamanı ile varış zamanı arasındaki fark
- Hazır kuyruğunda bekleme süresi
- İlk yanıta kadar geçen süre
- Bağlam değiştirme süresi
> Bekleme süresi = dönüş süresi − CPU süresi (G/Ç yoksa).

? coktan
FCFS (ilk gelen ilk hizmet alır) zamanlamasının özelliği nedir?
* Kesintisizdir; prosesler geliş sırasıyla tamamlanana kadar çalışır
- Her zaman en kısa işi seçer
- Zaman dilimi kullanır
- Önceliğe göre seçer
- Kesintilidir
> Basit bir FIFO kuyruğuyla uygulanır.

? coktan
Hepsi 0 anında gelen P1 (24 ms), P2 (3 ms), P3 (3 ms) proseslerinin FCFS ile (P1, P2, P3 sırası) ortalama bekleme süresi nedir?
- 3 ms
* 17 ms
- 10 ms
- 27 ms
- 13 ms
> Bekleme: 0, 24, 27 → 51 / 3 = 17.

? coktan
Konvoy etkisi (convoy effect) nedir?
- Kısa işlerin uzun işleri geciktirmesi
* Uzun bir CPU işinin arkasındaki kısa işlerin uzun süre beklemesi
- Proseslerin kilitlenmesi
- Bellek yetersizliği
- Disk kafasının sürekli hareket etmesi
> FCFS te sık görülür.

? coktan
Ortalama bekleme süresini (tüm işler aynı anda hazırsa) en aza indiren algoritma hangisidir?
- FCFS
* SJF (en kısa iş önce)
- Round Robin
- Rastgele
- En uzun iş önce
> Kısa işleri öne almak toplam beklemeyi azaltır; optimal olduğu ispatlanmıştır.

? dy
SJF nin pratikte uygulanmasındaki temel zorluk sonraki CPU patlama (burst) süresinin önceden bilinmemesidir.
= doğru
> Genellikle üstel ortalama ile tahmin edilir.

? dy
Kesintisiz (non-preemptive) zamanlamada çalışan proses, daha öncelikli bir proses geldiğinde hemen CPU yu bırakır.
= yanlış
> Kesintisiz zamanlamada proses ancak bitince veya bloke olunca CPU yu bırakır.

? klasik
Hepsi 0 anında gelen P1 (6), P2 (8), P3 (7), P4 (3) prosesleri için SJF (kesintisiz) Gantt şemasını çiziniz; her prosesin bekleme ve dönüş süresini ve ortalamalarını hesaplayınız.
= Sıra: P4 (0–3), P1 (3–9), P3 (9–16), P2 (16–24). Bekleme: P1 3, P2 16, P3 9, P4 0 → ortalama 28 / 4 = 7. Dönüş: P1 9, P2 24, P3 16, P4 3 → ortalama 52 / 4 = 13. Puanlama: Gantt şeması (4), bekleme süreleri (3), dönüş süreleri (3).
> Aynı prosesler FCFS ile (P1, P2, P3, P4) ortalama 10,25 bekleme verirdi.

## orta

? coktan
Varış ve CPU süreleri P1 (0, 8), P2 (1, 4), P3 (2, 9), P4 (3, 5) olan prosesler için SRTF (kesintili SJF) ortalama bekleme süresi nedir?
- 7,75
* 6,5
- 8,75
- 5,5
- 7
> Gantt: P1 0–1, P2 1–5, P4 5–10, P1 10–17, P3 17–26. Bekleme: P1 9, P2 0, P3 15, P4 2.

? coktan
Aynı prosesler (P1 (0, 8), P2 (1, 4), P3 (2, 9), P4 (3, 5)) kesintisiz SJF ile zamanlanırsa ortalama bekleme süresi nedir?
* 7,75
- 6,5
- 8,75
- 7
- 9
> P1 0–8 (yalnız o var), sonra P2 8–12, P4 12–17, P3 17–26. Bekleme: 0, 7, 15, 9 → 31 / 4.

? coktan
Öncelik zamanlamasında açlık (starvation) sorununun çözümü nedir?
- Öncelikleri rastgele atamak
* Yaşlandırma (aging): bekledikçe prosesin önceliğini artırmak
- Düşük öncelikli prosesleri silmek
- FCFS e geçmek
- Zaman dilimini büyütmek
> Uzun bekleyen proses sonunda en yüksek önceliğe ulaşır.

? coktan
Sonraki CPU patlamasının üstel ortalama ile tahmini τₙ₊₁ = α·tₙ + (1 − α)·τₙ dir. α = 0,5, τ₀ = 10, t₀ = 6 ise τ₁ nedir?
- 6
* 8
- 10
- 7
- 16
> 0,5·6 + 0,5·10 = 8.

? coktan
Yanıt süresi (response time) hangi tür sistemler için en önemli ölçüttür?
- Toplu iş (batch) sistemleri
* Etkileşimli (interaktif) sistemler
- Yedekleme sunucuları
- Derleme sunucuları
- Gömülü zamanlayıcılar
> Kullanıcı isteğine ilk tepkinin hızlı olması beklenir.

? dy
SRTF, kesintisiz SJF ye göre ortalama bekleme süresini azaltabilir ama daha fazla bağlam değiştirmeye neden olur.
= doğru
> Yeni gelen kısa iş çalışanı keser.

? dy
FCFS zamanlamasında açlık (starvation) oluşabilir.
= yanlış
> Her proses sırası gelince mutlaka çalışır (sonsuz döngüdeki bir iş hariç).

? klasik
Hepsi 0 anında gelen beş proses (CPU süresi, öncelik; küçük sayı yüksek öncelik): P1 (10, 3), P2 (1, 1), P3 (2, 4), P4 (1, 5), P5 (5, 2). Kesintisiz öncelik zamanlaması için Gantt şemasını çiziniz, ortalama bekleme ve dönüş sürelerini hesaplayınız.
= Sıra: P2 (0–1), P5 (1–6), P1 (6–16), P3 (16–18), P4 (18–19). Bekleme: P1 6, P2 0, P3 16, P4 18, P5 1 → 41 / 5 = 8,2. Dönüş: P1 16, P2 1, P3 18, P4 19, P5 6 → 60 / 5 = 12. Puanlama: Gantt (4), bekleme (3), dönüş (3).
> Düşük öncelikli P4, en kısa işlerden biri olmasına rağmen en son çalışır.

## zor

? coktan
Varış ve CPU süreleri P1 (0, 7), P2 (2, 4), P3 (4, 1), P4 (5, 4) olan prosesler için SRTF ortalama dönüş süresi nedir?
* 7
- 8
- 9
- 6,5
- 10
> Gantt: P1 0–2, P2 2–4 (4 te P3 gelir; kalan süresi 1 < 2 olduğundan P2 yi keser), P3 4–5, P2 5–7, P4 7–11, P1 11–16. Dönüş: P1 16, P2 5, P3 1, P4 6 → 28 / 4 = 7.

? coktan
SJF nin ortalama bekleme süresi bakımından optimal olduğunun ispatında kullanılan fikir nedir?
- Böl ve fethet
* Değişim argümanı: kısa bir iş uzun bir işten sonra geliyorsa ikisinin yerini değiştirmek ortalama beklemeyi azaltır
- Dinamik programlama
- Olasılık hesabı
- Tümevarım gerekmez
> Uzun işin arkasında bekleyenlerin sayısı azalır.

? coktan
Çok seviyeli kuyruk zamanlamasında (geri beslemesiz) prosesler kuyruklar arasında nasıl hareket eder?
- Her zaman alt kuyruğa iner
* Hareket etmez; proses türüne göre sabit bir kuyruğa atanır
- Rastgele kuyruk değiştirir
- Her zaman üst kuyruğa çıkar
- Zaman dilimi dolunca silinir
> Geri beslemeli çok seviyeli kuyrukta (MLFQ) ise prosesler davranışlarına göre kuyruk değiştirir.

? coktan
Bir prosesin CPU patlamaları sırasıyla 6, 4, 6, 4 ölçülmüştür. α = 0,5 ve τ₀ = 10 ise dördüncü patlamadan sonraki tahmin (τ₄) nedir?
- 4
* 5
- 5,5
- 6
- 7
> τ₁ = 0,5·6 + 0,5·10 = 8, τ₂ = 0,5·4 + 0,5·8 = 6, τ₃ = 0,5·6 + 0,5·6 = 6, τ₄ = 0,5·4 + 0,5·6 = 5.

? coktan
CPU kullanımı ve verim (throughput) ile dönüş süresi arasındaki ilişki hakkında hangisi doğrudur?
- Hepsi aynı anda en iyi değerlerine ulaşır
* Bu ölçütler çoğu zaman çelişir; örneğin kısa işlere öncelik vermek ortalama dönüşü azaltırken uzun işlerin bekleme süresini artırır
- Verim yalnızca FCFS ile artar
- CPU kullanımı her zaman %100 dür
- Dönüş süresi zamanlama algoritmasından bağımsızdır
> Zamanlama algoritmasının seçimi hangi ölçütün önemli olduğuna bağlıdır.

? dy
Tüm işler aynı anda hazırsa SRTF ile kesintisiz SJF aynı çizelgeyi üretir.
= doğru
> Yeni varış olmadığı için kesinti fırsatı doğmaz.

? dy
Öncelik zamanlaması, öncelik olarak CPU patlama süresi kullanıldığında FCFS ye dönüşür.
= yanlış
> SJF ye dönüşür; FCFS öncelik olarak varış zamanının kullanılmasına karşılık gelir.

? klasik
Varış ve CPU süreleri P1 (0, 8), P2 (1, 4), P3 (2, 9), P4 (3, 5) olan prosesler için FCFS ve SRTF Gantt şemalarını çiziniz, iki algoritmanın ortalama bekleme sürelerini karşılaştırınız.
= FCFS: P1 0–8, P2 8–12, P3 12–21, P4 21–26. Bekleme: P1 0, P2 7, P3 10, P4 18 → 35 / 4 = 8,75. SRTF: P1 0–1 (P2 gelir, kalan 7 > 4 kesilir), P2 1–5, P4 5–10, P1 10–17, P3 17–26. Bekleme: P1 (17 − 0 − 8) 9, P2 0, P3 15, P4 2 → 26 / 4 = 6,5. SRTF ortalama beklemeyi 2,25 ms azaltır, ancak P1 kesildiği için ek bağlam değiştirme olur. Puanlama: FCFS Gantt ve ortalama (4), SRTF Gantt ve ortalama (5), karşılaştırma (1).
> Gerçek sistemlerde bağlam değiştirme süresi de hesaba katılmalıdır.
