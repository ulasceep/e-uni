# 4. Hafta: Yığın (Stack)

## kolay

? coktan
Yığın veri yapısı hangi prensiple çalışır?
- FIFO (ilk giren ilk çıkar)
* LIFO (son giren ilk çıkar)
- Öncelik sırası
- Rastgele erişim
- Sıralı arama
> Yığında en son eklenen eleman ilk çıkarılır.

? coktan
Boş bir yığına sırasıyla 1, 2, 3 eklenip (push) iki kez pop yapılırsa tepede hangi eleman kalır?
* 1
- 2
- 3
- Yığın boştur
- Tanımsız
> İki pop önce 3 ü sonra 2 yi çıkarır; tepede 1 kalır.

? coktan
Yığının tepesindeki elemanı çıkarmadan okuyan işlem hangisidir?
- push
- pop
* peek (top)
- enqueue
- dequeue
> peek/top yalnızca okur; yığını değiştirmez.

? coktan
Aşağıdakilerden hangisi yığının tipik kullanım alanıdır?
- Yazıcı iş sırası
* Fonksiyon çağrılarının yönetimi
- Bankada müşteri sırası
- BFS ile graf gezme
- Ağ paketlerinin geliş sırasıyla işlenmesi
> Fonksiyon çağrıları ve dönüşleri LIFO düzenindedir; çağrı yığını (call stack) bu yüzden yığındır.

? coktan
Dizi ile gerçeklenen bir yığında push ve pop işlemlerinin karmaşıklığı nedir? (kapasite yeterli)
* İkisi de O(1)
- push O(1), pop O(n)
- push O(n), pop O(1)
- İkisi de O(n)
- İkisi de O(log n)
> Her iki işlem de yalnızca tepe indeksini günceller.

? dy
Boş bir yığına pop uygulamak "yığın taşması" (stack overflow) hatasıdır.
= yanlış
> Boş yığından çıkarma "underflow" (alttan taşma) dır; overflow dolu yığına ekleme yapmaktır.

? dy
Bir metindeki karakterleri sırayla yığına koyup sonra hepsini çıkarmak metni ters çevirir.
= doğru
> LIFO düzeni sayesinde ilk giren karakter en son çıkar.

? klasik
Bir dizi kullanarak yığın veri yapısını gerçekleyiniz: push, pop ve isEmpty işlemlerini ve taşma kontrollerini açıklayınız.
= Bir dizi (kapasite K) ve top = −1 tutulur. isEmpty: top == −1. push(x): top == K − 1 ise taşma (overflow) hatası; değilse top++ ve dizi[top] = x. pop: isEmpty ise alttan taşma (underflow) hatası; değilse x = dizi[top], top−− ve x döndürülür. Tüm işlemler O(1). Puanlama: push/pop doğru (6), taşma kontrolleri (2), isEmpty ve karmaşıklık (2).
> top başlangıcının −1 veya 0 seçilmesi tutarlı olduğu sürece doğrudur.

## orta

? coktan
"3 4 + 2 *" postfix ifadesinin değeri nedir?
- 10
- 11
* 14
- 24
- 9
> 3 + 4 = 7, ardından 7 × 2 = 14.

? coktan
"A + B * C" infix ifadesinin postfix karşılığı nedir?
- A B + C *
* A B C * +
- + A * B C
- A B * C +
- A + B C *
> Çarpmanın önceliği yüksek olduğundan önce B*C → B C *, sonra A ile toplanır: A B C * +.

? coktan
"(A + B) * (C − D)" infix ifadesinin postfix karşılığı nedir?
- A B C D + − *
* A B + C D − *
- A B + * C D −
- + A B − C D *
- A B C + D − *
> Parantezler önce işlenir: A B +, C D −, sonra çarpma: A B + C D − *.

? coktan
1, 2, 3, 4 sayıları bu sırayla bir yığına eklenecektir; eklemeler arasında istenildiği zaman pop yapılabilir. Aşağıdaki çıkış sıralarından hangisi ELDE EDİLEMEZ?
- 1 2 3 4
- 4 3 2 1
- 2 1 4 3
* 3 1 4 2
- 1 3 2 4
> 3 çıktığında yığında (alttan) 1, 2 vardır; 1 i çıkarmak için önce 2 nin çıkması gerekir.

? coktan
Parantez denetimi algoritmasında "( [ ) ]" ifadesi için ne olur?
- Geçerli kabul edilir
* ")" geldiğinde tepedeki "[" ile eşleşmediği için geçersizdir
- "]" geldiğinde yığın boş olduğu için geçersizdir
- Sondaki yığın boş olmadığı için geçersizdir
- Parantez sayıları eşit olduğundan geçerlidir
> Her kapanış parantezi yığının tepesindeki açılışla aynı türde olmalıdır.

? dy
Postfix bir ifadeyi değerlendirirken operatör geldiğinde yığından iki eleman çıkarılır; önce çıkan sağ işlenen, sonra çıkan sol işlenendir.
= doğru
> Örneğin "8 2 −" için önce 2, sonra 8 çıkar ve 8 − 2 = 6 hesaplanır.

? dy
Bağlı liste ile gerçeklenen bir yığında push ve pop için listenin sonu kullanılmalıdır.
= yanlış
> Tek yönlü listede baş (head) kullanılır; başa ekleme ve baştan silme O(1) dir, sondan silme O(n) olur.

? klasik
"5 1 2 + 4 * + 3 −" postfix ifadesini yığın kullanarak değerlendiriniz; her adımda yığının durumunu gösteriniz.
= 5 → [5]; 1 → [5,1]; 2 → [5,1,2]; + → 1+2=3 → [5,3]; 4 → [5,3,4]; * → 3·4=12 → [5,12]; + → 5+12=17 → [17]; 3 → [17,3]; − → 17−3=14 → [14]. Sonuç 14. Puanlama: doğru yığın durumları (7), doğru sonuç (3).
> Çıkarma gibi değişmeli olmayan işlemlerde işlenen sırasına dikkat edilmelidir.

## zor

? coktan
"A * (B + C) / D − E" infix ifadesinin postfix karşılığı nedir?
- A B C + * D E − /
* A B C + * D / E −
- A B C * + D / E −
- A B + C * D / E −
- * A + B C / D − E
> Önce B C +, sonra A ile çarp: A B C + *, sonra D ile böl: … D /, en sonda E çıkar: … E −.

? coktan
n elemanın hepsi sırayla yığına eklenip aralara istenildiği kadar pop konulabiliyorsa, elde edilebilecek farklı çıkış dizisi sayısı nedir?
- n!
- 2ⁿ
* n. Catalan sayısı: C(2n, n)/(n + 1)
- n²
- 2^(n−1)
> Push/pop dizilimleri dengeli parantez dizileri ile birebir eşleşir; sayıları Catalan sayısıdır (n=3 için 5).

? coktan
Her işlemi O(1) olan ve ayrıca o anki en küçük elemanı O(1) de döndüren bir yığın (min-stack) nasıl gerçeklenir?
- Her pop da tüm yığını tarayarak
* İkinci bir yığında her seviyedeki en küçük değeri tutarak
- Yığını her push ta sıralayarak
- Bir heap ile birlikte kullanarak
- Sadece son eklenen elemanı tutarak
> Yardımcı yığın, push ta min(x, mevcut min) ekler, pop ta birlikte çıkarır; böylece tepe her zaman güncel minimumdur.

? coktan
Shunting-yard algoritmasında, okunan operatörün önceliği yığının tepesindeki operatörün önceliğinden küçük veya eşitse (sola birleşimli operatörler için) ne yapılır?
- Okunan operatör hemen çıkışa yazılır
* Tepedeki operatör yığından çıkarılıp çıkışa yazılır; koşul sağlandıkça tekrarlanır, sonra okunan operatör yığına eklenir
- Okunan operatör atlanır
- Yığın tamamen boşaltılır
- Okunan operatör yığının altına eklenir
> Önceliği yüksek veya eşit (sol birleşimli) olan önceki operatörler önce uygulanmalıdır.

? coktan
İki kuyruk kullanarak yığın gerçeklenirse, push O(1) tutulduğunda pop un karmaşıklığı ne olur?
- O(1)
- O(log n)
* O(n)
- O(n log n)
- O(n²)
> pop sırasında son eleman hariç tüm elemanlar diğer kuyruğa aktarılmalıdır.

? dy
Özyinelemeli her algoritma, açık bir yığın kullanılarak özyinelemesiz (iteratif) olarak yazılabilir.
= doğru
> Özyineleme zaten çağrı yığınını kullanır; aynı bilgileri elle bir yığında tutarak çağrılar taklit edilebilir.

? dy
"2 3 4 * +" ve "2 3 + 4 *" postfix ifadeleri aynı sonucu verir.
= yanlış
> İlki 2 + 3·4 = 14, ikincisi (2 + 3)·4 = 20 dir.

? klasik
Shunting-yard algoritması ile "A + B * C − D" infix ifadesini postfix e çeviriniz; her adımda yığın ve çıkışı gösteriniz.
= A → çıkış: A. + → yığın: [+]. B → çıkış: A B. * → * nın önceliği + dan yüksek, yığın: [+, *]. C → çıkış: A B C. − → tepedeki * (öncelik ≥) çıkar: A B C *; tepedeki + (öncelik eşit, sol birleşimli) çıkar: A B C * +; yığın: [−]. D → çıkış: A B C * + D. Son: yığındaki − çıkar: A B C * + D −. Puanlama: adımlar ve yığın durumları (6), eşit öncelikte çıkarma kuralı (2), doğru sonuç (2).
> Eşit öncelikte tepedekini çıkarmamak (A B C * D − +) sağdan birleşim gibi davranır ve yanlıştır.
