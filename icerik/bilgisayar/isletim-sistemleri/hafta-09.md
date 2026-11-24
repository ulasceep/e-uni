# 9. Hafta: Deadlock (Kilitlenme)

## kolay

? coktan
Deadlock nedir?
- Bir prosesin sonsuz döngüye girmesi
* Bir küme prosesin her birinin, kümedeki başka bir prosesin tuttuğu kaynağı sonsuza kadar beklemesi
- CPU nun aşırı yüklenmesi
- Belleğin dolması
- Bir prosesin sonlanması
> Hiçbiri ilerleyemez.

? coktan
Hangisi deadlock için gerekli dört koşuldan biri DEĞİLDİR?
- Karşılıklı dışlama
- Tut ve bekle (hold and wait)
- Kesintisizlik (no preemption)
- Döngüsel bekleme
* Kaynakların sonsuz sayıda olması
> Dört koşul aynı anda sağlanırsa deadlock oluşabilir.

? coktan
Kaynak tahsis grafında P → R kenarı ne anlama gelir?
* P prosesi R kaynağını istiyor (talep kenarı)
- R kaynağı P ye tahsis edilmiş
- P, R yi serbest bıraktı
- P ve R aynıdır
- P, R yi hiç kullanmayacak
> R → P ise tahsis (atama) kenarıdır.

? coktan
Her kaynak türünün tek örneği varsa kaynak tahsis grafında döngü olması ne gösterir?
- Deadlock olabilir ama kesin değil
* Deadlock vardır
- Deadlock yoktur
- Sistem güvenlidir
- Hiçbir şey göstermez
> Birden çok örnekli kaynaklarda döngü deadlock için gerekli ama yeterli değildir.

? coktan
Tüm kaynaklara global bir numara verip proseslerin kaynakları yalnızca artan sırada istemesini zorunlu kılmak hangi koşulu engeller?
- Karşılıklı dışlama
- Tut ve bekle
- Kesintisizlik
* Döngüsel bekleme
- Hiçbiri
> Döngü için sıranın bir yerde azalması gerekirdi.

? dy
Güvenli (safe) bir durumdaki sistemde deadlock yoktur.
= doğru
> Güvenli durumda tüm proseslerin tamamlanabileceği bir sıra vardır.

? dy
Güvensiz (unsafe) bir durum her zaman deadlock demektir.
= yanlış
> Güvensiz durum deadlock a yol açabilir ama proseslerin gerçek istekleri maksimumdan az olursa deadlock olmayabilir.

? klasik
Deadlock için gerekli dört koşulu açıklayınız ve her birini bozmak için bir önleme (prevention) yöntemi veriniz; yöntemlerin pratikteki sakıncalarını belirtiniz.
= Karşılıklı dışlama: kaynak aynı anda tek prosese verilir. Bozma: paylaşılabilir kaynaklar (salt okunur dosyalar) veya spooling; çoğu kaynak (yazıcı, kilit) için mümkün değil. Tut ve bekle: proses bir kaynağı tutarken başkasını bekler. Bozma: tüm kaynakları başta birlikte istemek veya istemeden önce tuttuklarını bırakmak; sakınca: düşük kaynak kullanımı, açlık. Kesintisizlik: kaynak zorla alınamaz. Bozma: bekleyen prosesin kaynaklarını geri almak; yalnızca durumu kaydedilebilen kaynaklar (CPU, bellek) için uygundur. Döngüsel bekleme: P0 → P1 → … → P0 bekleme zinciri. Bozma: kaynaklara sıra numarası verip artan sırada isteme; sakınca: programcı disiplini gerektirir. Puanlama: dört koşul ve önleme yöntemi (4 × 2), sakıncalar (2).
> Pratikte en yaygın yöntem kilitlerde sıralama kuralıdır.

## orta

? coktan
Tek kaynak türü (toplam 12 birim): P0 (maks 10, tahsisli 5), P1 (maks 4, tahsisli 2), P2 (maks 9, tahsisli 2). Hangisi güvenli sıradır?
- P0, P1, P2
* P1, P0, P2
- P2, P1, P0
- P1, P2, P0
- P0, P2, P1
> Boş 3. P1 ihtiyaç 2 → biter, boş 5; P0 ihtiyaç 5 → biter, boş 10; P2 ihtiyaç 7 → biter.

? coktan
Tek kaynak türü (toplam 12 birim): P0 (maks 10, tahsisli 5), P1 (maks 4, tahsisli 2), P2 (maks 9, tahsisli 2). P2 bir birim daha isterse Banker algoritması ne yapar?
- İsteği hemen karşılar, durum güvenli kalır
* İsteği erteler; karşılansa durum güvensiz olur
- P2 yi sonlandırır
- P0 ın kaynaklarını alır
- Deadlock ilan eder
> P2 3 olursa boş 2 kalır: yalnız P1 bitebilir (boş 4); ne P0 (5) ne P2 (6) bitebilir.

? coktan
Banker algoritmasında Need (ihtiyaç) matrisi nasıl hesaplanır?
* Need = Max − Allocation
- Need = Available − Allocation
- Need = Max + Allocation
- Need = Allocation − Max
- Need = Available
> Prosesin tamamlanmak için daha isteyebileceği en fazla kaynak.

? coktan
Banker algoritmasının güvenlik testinin karmaşıklığı nedir? (n proses, m kaynak türü)
- O(n + m)
* O(m·n²)
- O(n log n)
- O(2ⁿ)
- O(m)
> Her turda en fazla n proses, her biri m karşılaştırma ile kontrol edilir; n tur.

? coktan
Deadlock tespit edildikten sonra kurtarma yöntemi olarak hangisi kullanılır?
- Karşılıklı dışlamayı kaldırmak
* Deadlock taki prosesleri sonlandırmak veya bazı kaynakları kesip geri almak (rollback)
- Belleği artırmak
- CPU frekansını yükseltmek
- Zaman dilimini küçültmek
> Kurban seçiminde öncelik, harcanan süre ve tutulan kaynaklar dikkate alınır.

? dy
Banker algoritması, proseslerin maksimum kaynak ihtiyaçlarının önceden bildirilmesini gerektirir.
= doğru
> Bu, pratikte kullanımını sınırlar.

? dy
Çoğu genel amaçlı işletim sistemi (Linux, Windows) deadlock kaçınma için Banker algoritmasını kullanır.
= yanlış
> Genellikle deadlock problemi göz ardı edilir (devekuşu yaklaşımı); sorumluluk uygulamaya bırakılır.

? klasik
5 proses ve üç kaynak türü (A = 10, B = 5, C = 7) vardır. Allocation: P0 (0,1,0), P1 (2,0,0), P2 (3,0,2), P3 (2,1,1), P4 (0,0,2). Max: P0 (7,5,3), P1 (3,2,2), P2 (9,0,2), P3 (2,2,2), P4 (4,3,3). Available: (3,3,2). (a) Need matrisini bulunuz. (b) Sistemin güvenli olup olmadığını gösteriniz. (c) P1 in (1,0,2) isteği karşılanabilir mi?
= (a) Need: P0 (7,4,3), P1 (1,2,2), P2 (6,0,0), P3 (0,1,1), P4 (4,3,1). (b) Work = (3,3,2). P1: (1,2,2) ≤ Work → Work = (5,3,2). P3: (0,1,1) ≤ → (7,4,3). P4: (4,3,1) ≤ → (7,4,5). P2: (6,0,0) ≤ → (10,4,7). P0: (7,4,3) ≤ → (10,5,7). Güvenli sıra <P1, P3, P4, P2, P0> (başka geçerli sıralar da vardır, ör. <P1, P3, P0, P2, P4>). (c) İstek (1,0,2) ≤ Need P1 (1,2,2) ve ≤ Available (3,3,2). Geçici olarak: Available = (2,3,0), Alloc P1 = (3,0,2), Need P1 = (0,2,0). Güvenlik: P1 (0,2,0) ≤ (2,3,0) → (5,3,2); P3 → (7,4,3); P4 → (7,4,5); P0 → (7,5,5); P2 → (10,5,7). Güvenli; istek karşılanır. Puanlama: (a) 2, (b) 4, (c) 4.
> İstek karşılandıktan sonra P0 ın (0,2,0) isteği ise kaynak mevcut olsa da güvensiz duruma yol açtığından ertelenir.

## zor

? coktan
Üç kaynak türlü (A, B, C) bir sistemde Available = (2,3,0) iken Need i (4,3,1) olan P4 (3,3,0) isterse Banker algoritması ne yapar?
- Hemen karşılanır
* Available yetersiz olduğu için P4 beklemelidir
- Durum güvensiz olduğu için P4 sonlandırılır
- Deadlock oluşur
- P0 ın kaynakları alınır
> 3 > 2 (A türü); güvenlik testine bile gerek yoktur.

? coktan
Her biri en fazla 2 birim isteyen 3 proses ve aynı türden R birim kaynak varsa deadlock olmaması için R en az kaç olmalıdır?
- 3
* 4
- 5
- 6
- 2
> En kötü durumda her proses 1 birim tutar (3 birim); bir birim daha varsa en az biri tamamlanıp kaynaklarını bırakır. Genel: R ≥ n(k − 1) + 1.

? coktan
Bekleme-için (wait-for) grafı hangi durumda deadlock tespitinde kullanılır?
- Kaynakların çok örnekli olduğu durumda
* Her kaynak türünün tek örneği olduğu durumda; graftaki döngü deadlock demektir
- Hiçbir durumda
- Yalnızca dağıtık sistemlerde
- Yalnızca bellek kaynakları için
> Kaynak düğümleri çıkarılarak proses → proses kenarları elde edilir.

? coktan
Livelock deadlock tan nasıl ayrılır?
* Livelock ta prosesler bloke olmaz ve sürekli durum değiştirir, ama yine de ilerleme kaydedemez
- Livelock ta prosesler bloke olur
- Livelock yalnızca tek proseste olur
- Livelock kaynak gerektirmez ve zararsızdır
- Aralarında fark yoktur
> Örneğin iki kişinin koridorda sürekli aynı yöne çekilerek birbirine yol vermeye çalışması.

? coktan
Deadlock tespit algoritmasının ne sıklıkta çalıştırılacağına karar verirken hangisi doğrudur?
- Her istekte çalıştırmak hiçbir maliyet getirmez
* Sık çalıştırmak ek yükü artırır; seyrek çalıştırmak deadlock un uzun süre fark edilmemesine ve çok proses etkilenmesine yol açar
- Hiç çalıştırılmamalıdır
- Yalnızca açılışta çalıştırılmalıdır
- Sıklık sonucu etkilemez
> Örneğin CPU kullanımı belli bir eşiğin altına düştüğünde çalıştırılabilir.

? dy
Tek örnekli kaynaklarda bir istek, kaynak tahsis grafına talep kenarı yerine atama kenarı eklendiğinde döngü oluşmuyorsa güvenle karşılanabilir.
= doğru
> Bu, iddia (claim) kenarlı kaynak tahsis grafı algoritmasının temelidir.

? dy
Tut ve bekle koşulunu bozmak için tüm kaynakları başlangıçta istemek, kaynak kullanım verimini artırır.
= yanlış
> Kaynaklar uzun süre kullanılmadan tutulduğu için verim düşer ve açlık oluşabilir.

? klasik
Dört proses ve iki kaynak türü (A, B) vardır. Allocation: P0 (1,0), P1 (2,1), P2 (1,1), P3 (1,1). Max: P0 (4,2), P1 (3,3), P2 (2,2), P3 (3,2). Available: (1,1). (a) Need matrisini bulunuz. (b) Güvenlik algoritmasını adım adım uygulayınız. (c) P3 (1,0) isterse karşılanabilir mi?
= (a) Need: P0 (3,2), P1 (1,2), P2 (1,1), P3 (2,1). (b) Work = (1,1). P0 (3,2) ✗, P1 (1,2) ✗, P2 (1,1) ✓ → Work = (2,2). P1 (1,2) ✓ → (4,3). P0 (3,2) ✓ → (5,3). P3 (2,1) ✓ → (6,4). Güvenli sıra <P2, P1, P0, P3>. (c) (1,0) ≤ Need P3 (2,1) ve ≤ Available (1,1). Geçici: Available = (0,1), Alloc P3 = (2,1), Need P3 = (1,1). Güvenlik: P0 (3,2), P1 (1,2), P2 (1,1), P3 (1,1) hiçbiri (0,1) ile karşılanamaz → güvensiz; istek ertelenir. Puanlama: (a) 2, (b) 4, (c) 4.
> İstek fiziksel olarak karşılanabilir olsa da kaçınma algoritması güvensiz duruma izin vermez.
