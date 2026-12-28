# 5. Hafta: Yığın (Stack) ve Uygulamaları

## kolay

? coktan
Yığın veri yapısı hangi ilkeyle çalışır?
- FIFO (ilk giren ilk çıkar)
- Öncelik sırası
* LIFO (son giren ilk çıkar)
- Rastgele erişim
- Sıralı erişim
> Ekleme ve çıkarma aynı uçtan (tepeden) yapılır.

? coktan
Boş bir yığına sırasıyla push 5, push 3, pop, push 7, push 2, pop, push 9 uygulanırsa yığında (alttan üste) neler kalır?
- 5 3 7
- 9 7 5
- 5 3 7 2 9
* 5 7 9
- 7 9
> pop'lar 3 ve 2'yi çıkarır.

? coktan
Boş yığından pop yapılmaya çalışılması durumuna ne denir?
- Overflow
- Deadlock
- Segment
- Collision
* Underflow
> Alt taşma; pop'tan önce boşluk kontrol edilmelidir.

? coktan
Dizi tabanlı yığında push, pop ve peek işlemlerinin karmaşıklığı nedir?
* Hepsi O(1)
- push O(1), pop O(n)
- Hepsi O(n)
- push O(n), pop O(1)
- Hepsi O(log n)
> Yalnızca tepe indisi değişir.

? coktan
`A + B * C` infix ifadesinin postfix karşılığı nedir?
- A B + C *
* A B C * +
- + A * B C
- A + B C *
- A B C + *
> Çarpma önce yapıldığı için B C * önce yazılır.

? coktan
Aşağıdakilerden hangisi yığının tipik bir uygulaması DEĞİLDİR?
- Fonksiyon çağrı yığını
- Geri al (undo)
* Yazıcı kuyruğunda belgeleri geliş sırasıyla yazdırmak
- Parantez dengesi kontrolü
- Postfix ifade değerlendirme
> Geliş sırasıyla işleme FIFO'dur; kuyruk kullanılır.

? dy
Postfix gösterimde işlem önceliğini belirtmek için parantez gerekmez.
= doğru
> İşlem sırası simgelerin sırasıyla belirlenir.

? dy
Tek yönlü bağlı liste tabanlı yığında tepe olarak listenin sonu kullanılırsa push ve pop O(1) olur.
= yanlış
> Tek yönlü listede sondan silme O(n)'dir; tepe olarak baş kullanılmalıdır.

? klasik
Dizi tabanlı yığını C'de (struct, baslat, bos, push, pop) gerçekleyiniz; overflow ve underflow kontrollerini ekleyiniz.
=
```c
typedef struct {
    int veri[MAX];
    int tepe;
} Yigin;
void baslat(Yigin *y) {
    y->tepe = -1;
}
int bos(Yigin *y) {
    return y->tepe == -1;
}
void push(Yigin *y, int x) {
    if (y->tepe == MAX - 1) {
        puts("Overflow");
        return;
    }
    y->veri[++y->tepe] = x;
}
int pop(Yigin *y) {
    if (bos(y)) {
        puts("Underflow");
        return -1;
    }
    return y->veri[y->tepe--];
}
```
Puanlama: struct ve başlatma 2, push 3, pop 3, kontroller 2.
> ++tepe (önce artır) ve tepe−− (sonra azalt) sırası önemlidir.

? klasik
Yığın ADT'sinin işlemlerini ve karmaşıklıklarını yazınız; LIFO ilkesini günlük hayattan bir örnekle açıklayınız.
= push (tepeye ekle), pop (tepeden çıkar), peek/top (tepeyi oku), bos_mu; hepsi O(1). LIFO: son eklenen ilk çıkar; üst üste konan tabaklarda en üstteki ilk alınır. Puanlama: işlemler 4, karmaşıklık 2, örnek 4.
> Tarayıcıdaki geri düğmesi de LIFO'dur.

? klasik
Bağlı liste tabanlı yığının push ve pop fonksiyonlarını yazınız; tepenin neden listenin başı seçildiğini açıklayınız.
=
```c
void push(Dugum **t, int x) {
    Dugum *d = yeni(x);
    d->sonraki = *t;
    *t = d;
}
int pop(Dugum **t) {
    if (!*t)
        return -1;
    Dugum *d = *t;
    int x = d->veri;
    *t = d->sonraki;
    free(d);
    return x;
}
```
Başa ekleme ve baştan silme O(1)'dir; sona ekleme/sondan silme tek yönlü listede O(n) olurdu. Puanlama: push 3, pop (boş kontrolü ve free) 4, açıklama 3.
> Bu gerçeklemede boyut sınırı yoktur.

? klasik
Aşağıdaki infix ifadeleri postfix'e çeviriniz: (a) (A + B) * C (b) A * (B + C) / D (c) (A + B) * (C − D)
= (a) A B + C * (b) A B C + * D / (c) A B + C D − *. Puanlama: (a) 3, (b) 4, (c) 3.
> Parantez içi önce işlenir; aynı öncelikte soldan sağa.

? klasik
Postfix ifadeleri yığınla değerlendiriniz: (a) 2 3 4 * + (b) 6 2 / 3 * (c) 2 3 + 4 *
= (a) 3 · 4 = 12, 2 + 12 = 14. (b) 6 / 2 = 3, 3 · 3 = 9. (c) 2 + 3 = 5, 5 · 4 = 20. Puanlama: her şık 3, yöntem 1. {{neden: Önce yığındaki son iki sayıyı çarp, sonra topla ¦ Önce bölme işlemini yap, sonucu sıradaki sayıyla çarp ¦ Önce toplama işlemini yap, sonucu sıradaki sayıyla çarp}}
> Operatör geldiğinde iki değer çekilir, sonuç geri itilir.

? klasik
{[()]} ve ([)] ifadelerinin parantez dengesini yığın kullanarak adım adım kontrol ediniz.
= {[()]}: push {, push [, push (, ) → pop ( eşleşir, ] → pop [ eşleşir, } → pop { eşleşir; yığın boş ⇒ dengeli. ([)]: push (, push [, ) → pop [ ama ( beklenir ⇒ dengesiz. Puanlama: ilk ifade 5, ikinci ifade 5.
> Yalnızca parantez sayısını eşitlemek yetmez; türleri ve iç içelik sırası da önemlidir.

## orta

? coktan
`A + B * C − D` ifadesinin postfix karşılığı nedir?
- A B C D * + −
- A B + C * D −
- A B C * D − +
* A B C * + D −
- + A − * B C D
> + ve − aynı önceliktedir, soldan sağa: (A + B·C) − D.

? coktan
`5 1 2 + 4 * + 3 −` postfix ifadesinin değeri nedir?
- 12
- 17
- 20
- 9
* 14
> 1 + 2 = 3; 3 · 4 = 12; 5 + 12 = 17; 17 − 3 = 14. {{neden: Yığının tepesindeki son iki sayıyı topla ¦ Elde edilen toplamı sıradaki sayıyla çarp ¦ Çarpım sonucunu alttaki sayıyla topla ¦ Elde edilen toplamdan sıradaki sayıyı çıkar}}

? coktan
`(A + B) * C` ifadesinin prefix karşılığı nedir?
* * + A B C
- + A B * C
- A B + C *
- * A + B C
- + * A B C
> Operatör işlenenlerinden önce yazılır.

? coktan
Postfix değerlendirmede `8 2 −` için doğru işlem hangisidir?
- 2 − 8 = −6
* 8 − 2 = 6
- 8 + 2 = 10
- 2 / 8
- Hata
> İlk pop edilen (2) sağ işlenen, ikinci pop edilen (8) sol işlenendir.

? coktan
`(()` ifadesi parantez kontrolünde neden dengesizdir?
- Kapanış eşleşmediği için
- Yığın başta boş olduğu için
* Sonda yığında açık bir ( kaldığı için
- İfadede harf olmadığı için
- Dengelidir
> Tarama bitince yığın boş olmalıdır.

? coktan
Infix → postfix dönüşümünde `(` simgesi geldiğinde ne yapılır?
- Çıktıya yazılır
- Yok sayılır
- Yığın boşaltılır
* Yığına push edilir
- Tepedeki operatör pop edilir
> ( bir sınır işaretidir; ) gelene kadar yığında bekler.

? dy
`A − B + C` ifadesinin postfix karşılığı `A B C + −`'dir.
= yanlış
> − ve + aynı öncelikte ve soldan birleşir: (A − B) + C ⇒ A B − C +.

? dy
Özyinelemeli bir fonksiyonun çok derin çağrılması, çağrı yığınının taşmasına (stack overflow) yol açabilir.
= doğru
> Her çağrı yığında bir çerçeve kaplar.

? klasik
`A + B * C − D` ifadesini Shunting-yard algoritmasıyla postfix'e çeviriniz; her adımda yığını ve çıktıyı gösteriniz.
= A → çıktı A. + → yığın [+]. B → AB. * → (* önceliği + dan büyük) yığın [+ *]. C → ABC. − → * ve + pop (öncelikleri ≥) → ABC*+, yığın [−]. D → ABC*+D. Son: − pop → A B C * + D −. Puanlama: adımlar 7, sonuç 3.
> Aynı öncelikteki sola birleşen operatörde tepedeki önce pop edilir.

? klasik
Postfix ifadeyi değerlendiren algoritmayı sözde kod veya C ile yazınız ve `5 1 2 + 4 * + 3 −` ifadesini adım adım değerlendiriniz.
= Her simge için: sayıysa push; operatörse b = pop, a = pop, push(a op b); sonda pop. Adımlar: [5] [5 1] [5 1 2] + → [5 3] [5 3 4] * → [5 12] + → [17] [17 3] − → [14]. Sonuç 14. Puanlama: algoritma 4, adımlar 5, sonuç 1.
> Geçerli bir postfix ifadede sonunda yığında tek değer kalır.

? klasik
Parantez dengesini ( ), [ ], { } için kontrol eden fonksiyonu C ile yazınız (yığın olarak char dizisi kullanabilirsiniz).
=
```c
int dengeli(const char *s) {
    char y[100];
    int t = -1;
    for (int i = 0; s[i]; i++) {
        char c = s[i];
        if (c == '(' || c == '[' || c == '{')
            y[++t] = c;
        else if (c == ')' || c == ']' || c == '}') {
            if (t < 0)
                return 0;
            char a = y[t--];
            if ((c == ')' && a != '(') || (c == ']' && a != '[') ||
                (c == '}' && a != '{'))
                return 0;
        }
    }
    return t == -1;
}
```
Puanlama: push 2, boş yığın kontrolü 2, eşleşme kontrolü 4, son kontrol 2.
> Diğer karakterler (harf, operatör) yok sayılır.

? klasik
Aşağıdaki infix ifadelerin prefix karşılıklarını yazınız: (a) A + B * C (b) A * (B + C) / D (c) (A + B) * (C − D)
= (a) + A * B C (b) / * A + B C D (c) * + A B − C D. Puanlama: (a) 3, (b) 4, (c) 3.
> (b)'de * ve / aynı öncelikte soldan birleşir: (A · (B + C)) / D, bu yüzden en dıştaki operatör /'dir.

? klasik
Bir string'i yığın kullanarak ters çeviren fonksiyonu yazınız; karmaşıklığını belirtiniz.
= Her karakter push edilir, sonra yığın boşalana kadar pop edilip yeni diziye yazılır: for (i = 0; s[i]; i++) push(s[i]); i = 0; while (!bos) r[i++] = pop(); r[i] = '\0'. "abc" → "cba". Karmaşıklık O(n) zaman, O(n) ek bellek. Puanlama: push döngüsü 3, pop döngüsü 3, null 1, karmaşıklık 3.
> LIFO doğası gereği yığın sırayı tersine çevirir.

? klasik
Ondalık bir sayıyı ikili tabana çevirmek için yığının nasıl kullanılacağını açıklayınız ve 13'ü dönüştürünüz.
= Sayı 0 olana kadar sayı % 2 push edilir, sayı /= 2. Sonra yığın boşalana kadar pop edilip yazdırılır. 13: kalanlar 1, 0, 1, 1 sırayla push; pop sırası 1, 1, 0, 1 ⇒ 1101. Puanlama: algoritma 5, adımlar 3, sonuç 2.
> Kalanlar en düşük bitten başlayarak üretildiği için ters sırada yazılmaları gerekir.

## zor

? coktan
`A ^ B ^ C` ifadesinin (^ sağdan birleşir) postfix karşılığı nedir?
- A B ^ C ^
- ^ ^ A B C
- A ^ B C ^
- A B C ^ ^ ^
* A B C ^ ^
> A ^ (B ^ C) olduğundan önce B C ^ yazılır.

? coktan
`A + B * (C ^ D − E)` ifadesinin postfix karşılığı nedir?
* A B C D ^ E − * +
- A B C D E − ^ * +
- A B + C D ^ E − *
- A B C D E ^ − * +
- A B C ^ D E − * +
> Parantez içi önce: C D ^ E − (^, −'den önceliklidir); sonra B ile *, en son A ile +.

? coktan
`9 3 1 − /` postfix ifadesinin değeri nedir?
- 2
* 4.5 (tam sayı bölmesinde 4)
- 3
- 6
- 1
> 3 − 1 = 2; 9 / 2 = 4,5 (int ile 4).

? coktan
Dizi tabanlı yığında push işleminde `y->veri[y->tepe++] = x;` yazılırsa (tepe başta −1) ne olur?
- Doğru çalışır
- Yığın her zaman boş görünür
* İlk push veri[−1]'e yazar; sınır dışı erişim olur
- pop doğru çalışır
- Derleme hatası
> Önce artırılıp sonra yazılmalıdır: veri[++tepe] = x.

? coktan
Tek bir dizide iki yığın verimli biçimde nasıl tutulur?
- Diziyi ikiye bölüp her yığına yarısını vermek (en iyisi)
- İki yığını iç içe yazmak
- Mümkün değildir
* Birini dizinin başından, diğerini sonundan büyütmek; tepeler karşılaşınca dolu sayılır
- Her elemana etiket koymak
> Böylece toplam alan esnek biçimde paylaşılır.

? coktan
Bir labirentte çıkışı bulmak için "geri izleme" (backtracking) yapılırken hangi yapı doğal olarak kullanılır?
- Kuyruk
- Hash tablosu
- Heap
- Sıralı dizi
* Yığın
> Çıkmaz sokakta en son seçilen noktaya geri dönülür (LIFO); DFS'in temeli.

? dy
İki yığın kullanılarak bir kuyruk (FIFO) gerçeklenebilir.
= doğru
> Elemanlar bir yığına push edilir; çıkarılacağı zaman ikinci yığın boşsa birincidekiler ona aktarılıp oradan pop edilir (amortize O(1)).

? klasik
`A + B * (C ^ D − E)` ifadesini Shunting-yard algoritmasıyla postfix'e çeviriniz; her adımda yığını gösteriniz.
= A → A. + → [+]. B → AB. * → [+ *]. ( → [+ * (]. C → ABC. ^ → [+ * ( ^]. D → ABCD. − → ^ pop (öncelik büyük) → ABCD^, push − → [+ * ( −]. E → ABCD^E. ) → − pop → ABCD^E−, ( atılır → [+ *]. Son: * ve + pop → A B C D ^ E − * +. Puanlama: adımlar 7, sonuç 3.
> Parantez içindeki operatörler, parantez kapanırken çıktıya aktarılır.

? klasik
İki yığın kullanarak bir kuyruğu (enqueue, dequeue) gerçekleyen algoritmayı açıklayınız ve 1, 2, 3 eklenip iki kez çıkarıldığında yığınların durumunu gösteriniz. İşlemlerin amortize karmaşıklığını belirtiniz.
= enqueue(x): G'ye push. dequeue(): Ç boşsa G'deki tüm elemanları pop edip Ç'ye push et; sonra Ç'den pop. 1, 2, 3 eklenir: G = [1 2 3] (3 tepede). İlk dequeue: Ç boş → aktarım: Ç = [3 2 1] (1 tepede), pop → 1. İkinci dequeue: Ç'den pop → 2; Ç = [3]. Her eleman en fazla bir kez aktarılır ⇒ amortize O(1). Puanlama: algoritma 4, durumlar 4, karmaşıklık 2.
> Aktarım yalnızca Ç boşken yapılmalıdır; aksi hâlde sıra bozulur.

? klasik
En küçük elemanı O(1)'de döndürebilen bir yığın (min-stack) tasarlayınız: push, pop ve getMin işlemlerinin hepsi O(1) olsun. 5, 3, 7, 2 push edilip iki pop yapıldığında getMin değerlerini veriniz.
= İkinci bir yardımcı yığın her push'ta min(x, yardımcı.tepe) değerini tutar; pop'ta iki yığından da çıkarılır; getMin = yardımcı.tepe. Push 5: min 5; 3: min 3; 7: min 3; 2: min 2. getMin = 2. pop (2) → getMin 3. pop (7) → getMin 3. Puanlama: tasarım 5, durum takibi 4, karmaşıklık 1.
> Ek bellek O(n)'dir; her eleman için o andaki en küçük değer saklanır.

? klasik
Postfix ifadeyi tam sayı yığınıyla değerlendiren C fonksiyonunu yazınız (simgeler boşlukla ayrılmış, tek basamaklı sayılar ve + − * / operatörleri). "8 2 - 3 /" için sonucu veriniz.
=
```c
int degerlendir(const char *s) {
    int y[100], t = -1;
    for (int i = 0; s[i]; i++) {
        char c = s[i];
        if (c == ' ')
            continue;
        if (isdigit(c))
            y[++t] = c - '0';
        else {
            int b = y[t--], a = y[t--];
            y[++t] = c == '+' ? a + b : c == '-' ? a - b : c == '*' ? a * b : a / b;
        }
    }
    return y[t];
}
```
"8 2 - 3 /": 8 − 2 = 6; 6 / 3 = 2. Puanlama: sayı push 2, operatör işleme (sıra a, b) 5, dönüş 1, sonuç 2.
> Önce b sonra a pop edilir; a op b hesaplanır.

? klasik
Çağrı yığını (call stack) nedir? fakt(3) özyinelemeli çağrısında yığının en derin anındaki durumunu ve yığın taşmasının (stack overflow) nedenini açıklayınız.
= Program çalışırken her fonksiyon çağrısı için parametre, yerel değişken ve dönüş adresini içeren bir çerçeve çağrı yığınına push edilir; fonksiyon bitince pop edilir. fakt(3) → fakt(2) → fakt(1): en derin anda yığında (alttan üste) main, fakt(3), fakt(2), fakt(1) çerçeveleri vardır. Temel durumu olmayan veya çok derin özyinelemede çerçeveler yığın için ayrılan belleği aşar ⇒ stack overflow. Puanlama: tanım 4, durum 3, taşma 3.
> Programlama dillerinin özyinelemeyi yığınla gerçekleştirmesi LIFO'nun en önemli uygulamasıdır.

? klasik
Bir metin düzenleyicide "geri al" (undo) ve "yinele" (redo) özelliklerini iki yığınla nasıl gerçekleyeceğinizi açıklayınız. Yeni bir işlem yapıldığında redo yığınına ne olur?
= Her işlem undo yığınına push edilir. Undo: undo'dan pop edilen işlem geri alınır ve redo yığınına push edilir. Redo: redo'dan pop edilen işlem yeniden uygulanır ve undo'ya push edilir. Kullanıcı yeni bir işlem yaptığında redo yığını temizlenir (eski "gelecek" artık geçersizdir). Puanlama: undo 3, redo 3, yeni işlemde temizleme 3, genel 1.
> Tarayıcıdaki geri/ileri düğmeleri de aynı iki yığın mantığıyla çalışır.

## kolay

? klasik
Boş bir yığına sırasıyla push(4), push(8), pop(), push(1), peek(), push(6), pop(), pop() uygulanıyor. Her pop/peek işleminin döndürdüğü değeri ve sonunda yığının içeriğini yazınız.
= push 4 → [4]; push 8 → [4 8]; pop → 8, [4]; push 1 → [4 1]; peek → 1 (değişmez); push 6 → [4 1 6]; pop → 6; pop → 1; son: [4]. Puanlama: dönen değerler 6, son durum 4.
> peek yığını değiştirmez; yalnızca tepeyi okur.

## orta

? klasik
`(A + B) * C − D / E` infix ifadesini postfix'e çeviriniz; ardından A = 2, B = 3, C = 4, D = 8, E = 2 için postfix ifadeyi yığınla değerlendiriniz.
= Postfix: A B + C * D E / −. Değerlendirme: 2 3 + → 5; 5 4 * → 20; 8 2 / → 4; 20 4 − → 16. Puanlama: dönüşüm 5, değerlendirme adımları 4, sonuç 1.
> Dönüşüm ve değerlendirme birlikte, derleyicilerin ifade işlemesinin özüdür.
