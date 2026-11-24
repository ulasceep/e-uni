# 12. Hafta: Koleksiyonlar

## kolay

? coktan
Tekrarlanan elemanlara izin vermeyen koleksiyon arayüzü hangisidir?
- List
* Set
- Queue
- ArrayList
- Deque
> Set her elemandan yalnızca bir tane tutar.

? coktan
Anahtar-değer çiftleri saklamak için hangi yapı kullanılır?
- List
- Set
* Map
- Queue
- Stack
> Örnek: Map<String, Integer> notlar = new HashMap<>();

? coktan
Elemanlara indeksle O(1) erişim sağlayan List gerçeklemesi hangisidir?
* ArrayList
- LinkedList
- HashSet
- TreeSet
- HashMap
> ArrayList dinamik bir dizi üzerine kuruludur.

? coktan
TreeSet elemanları hangi sırada tutar?
- Ekleme sırasında
- Rastgele
* Sıralı (doğal sıraya veya verilen Comparator a göre)
- Ters ekleme sırasında
- Hash değerine göre
> TreeSet kırmızı-siyah ağaç kullanır; işlemler O(log n) dir.

? coktan
Bir listeyi gezinirken eleman silmek için güvenli yol hangisidir?
- for-each döngüsünde list.remove() çağırmak
* Iterator kullanıp iterator.remove() çağırmak (veya removeIf)
- for döngüsünde list.clear() çağırmak
- Listeyi diziye çevirmek
- Mümkün değildir
> for-each içinde liste değiştirilirse ConcurrentModificationException fırlatılır.

? dy
HashMap te aynı anahtarla ikinci kez put yapılırsa eski değer yenisiyle değişir.
= doğru
> put önceki değeri döndürür ve yerine yenisini koyar.

? dy
HashSet elemanları her zaman ekleme sırasında döndürür.
= yanlış
> HashSet sıra garantisi vermez; ekleme sırası için LinkedHashSet kullanılır.

? klasik
Bir metindeki kelimelerin kaç kez geçtiğini sayan bir metot yazınız (büyük/küçük harf duyarsız). Sonucu kelimeye göre alfabetik sırada yazdırınız.
= static Map<String, Integer> say(String metin) { Map<String, Integer> m = new TreeMap<>(); for (String k : metin.toLowerCase().split("\\s+")) { if (k.isEmpty()) continue; m.put(k, m.getOrDefault(k, 0) + 1); } return m; } TreeMap anahtarları sıralı tuttuğu için for (var e : m.entrySet()) System.out.println(e.getKey() + ": " + e.getValue()); alfabetik çıktı verir. Puanlama: Map seçimi ve sayma mantığı (5), küçük harf ve bölme (2), alfabetik sıra için TreeMap (3).
> m.merge(k, 1, Integer::sum) aynı sayma işlemini daha kısa yapar.

## orta

? coktan
Aşağıdaki kodun çıktısı nedir?
```java
Set<String> s = new HashSet<>(List.of("a", "b"));
s.add("a"); s.add("c");
System.out.println(s.size());
```
- 4
* 3
- 2
- 5
- Derleme hatası
> "a" zaten vardır; küme {a, b, c}.

? coktan
Aşağıdaki kodun çıktısı nedir?
```java
List<Integer> l = new ArrayList<>(List.of(5, 3, 8, 1));
Collections.sort(l);
l.remove(Integer.valueOf(3));
l.remove(0);
System.out.println(l);
```
- [3, 5, 8]
* [5, 8]
- [1, 5, 8]
- [5, 3, 8]
- [8]
> Sıralı: [1, 3, 5, 8]; 3 değeri silinir: [1, 5, 8]; 0. indeks silinir: [5, 8].

? coktan
LinkedList in ArrayList e göre avantajı hangi işlemdedir?
- İndeksle erişim
* Listenin başına sık ekleme/silme
- Bellek kullanımı
- Sıralama
- İkili arama
> LinkedList başa ekleme O(1), ArrayList O(n); indeksle erişimde ise ArrayList üstündür.

? coktan
Kullanıcı tanımlı bir sınıfın nesneleri HashSet te doğru çalışması için hangi metotlar override edilmelidir?
- toString ve clone
* equals ve hashCode
- compareTo ve equals
- finalize ve hashCode
- getClass ve equals
> HashSet önce hashCode ile kovayı bulur, sonra equals ile karşılaştırır.

? coktan
Aşağıdaki kodun çıktısı nedir?
```java
Map<String, Integer> m = new HashMap<>();
m.put("a", 1);
m.put("b", 2);
m.put("a", 3);
System.out.println(m.get("a") + " " + m.size() + " " + m.get("z"));
```
- 1 3 null
* 3 2 null
- 3 3 0
- 1 2 0
- Derleme hatası
> Anahtar yoksa get null döner.

? dy
Queue arayüzünde poll() boş kuyrukta null, remove() ise NoSuchElementException döndürür/fırlatır.
= doğru
> Benzer şekilde peek() null, element() istisna verir.

? dy
TreeMap anahtarların hashCode metodunu kullanarak sıralama yapar.
= yanlış
> TreeMap compareTo (veya Comparator) kullanır; hashCode kullanmaz.

? klasik
İki listenin (List<String>) ortak elemanlarını tekrarsız ve sıralı olarak döndüren bir metot yazınız. Kullandığınız koleksiyonları ve karmaşıklığı açıklayınız.
= static List<String> ortak(List<String> a, List<String> b) { Set<String> s = new HashSet<>(a); Set<String> sonuc = new TreeSet<>(); for (String x : b) if (s.contains(x)) sonuc.add(x); return new ArrayList<>(sonuc); } HashSet ile üyelik kontrolü ortalama O(1); TreeSet hem tekrarı önler hem sıralar (O(log k) ekleme). Toplam yaklaşık O(n + m log k). Alternatif: s.retainAll(new HashSet<>(b)) sonra sıralamak. Puanlama: HashSet ile hızlı kontrol (3), tekrarsızlık (2), sıralama (3), karmaşıklık (2).
> İç içe döngüyle karşılaştırma O(n·m) olur.

## zor

? coktan
Aşağıdaki kodun sonucu nedir?
```java
List<Integer> l = new ArrayList<>(List.of(1, 2, 3, 4));
for (Integer x : l) if (x == 2) l.remove(x);
```
- [1, 3, 4] olur
* ConcurrentModificationException fırlatılır
- Hiçbir şey değişmez
- Derleme hatası
- [1, 2, 3, 4] ve uyarı
> Gezinme sırasında yapısal değişiklik iterator ün modCount kontrolünü bozar.

? coktan
Aşağıdaki kodun çıktısı nedir?
```java
List<Integer> l = new ArrayList<>(List.of(10, 20, 30));
l.remove(1);
System.out.println(l);
```
- [20, 30]
* [10, 30]
- [10, 20, 30]
- [10, 20]
- Derleme hatası
> remove(int) indeksle siler; değerle silmek için remove(Integer.valueOf(1)) gerekir.

? coktan
`List.of(1, 2, 3)` ile oluşturulan listeye add çağrılırsa ne olur?
- Eleman eklenir
* UnsupportedOperationException fırlatılır
- Derleme hatası
- null eklenir
- Liste kopyalanır
> List.of değiştirilemez (immutable) liste döndürür.

? coktan
HashMap in ortalama ve en kötü durum get karmaşıklığı (Java 8+, çakışan anahtarlar Comparable ise) nedir?
- O(1) ve O(n)
* O(1) ve O(log n)
- O(log n) ve O(n)
- O(n) ve O(n²)
- O(1) ve O(1)
> Bir kovada çok sayıda eleman birikirse liste dengeli ağaca dönüştürülür.

? coktan
Aşağıdaki kodun çıktısı nedir?
```java
TreeMap<Integer, String> t = new TreeMap<>(Map.of(5, "e", 1, "a", 9, "i", 3, "c"));
System.out.println(t.firstKey() + " " + t.ceilingKey(4) + " " + t.headMap(5));
```
- 1 3 {1=a, 3=c, 5=e}
* 1 5 {1=a, 3=c}
- 5 5 {1=a, 3=c}
- 1 4 {1=a, 3=c}
- 9 5 {5=e, 9=i}
> ceilingKey(4): 4 ten büyük veya eşit en küçük anahtar = 5; headMap(5): 5 ten küçük anahtarlar.

? dy
Bir HashSet e eklenmiş nesnenin hashCode a etki eden alanı sonradan değiştirilirse, nesne kümede bulunamayabilir.
= doğru
> Nesne eski hash kovasında kalır; contains yeni kovaya baktığı için false dönebilir. Anahtarlar değişmez olmalıdır.

? dy
Collections.unmodifiableList(l) ile alınan görünüm, l değiştirilse bile hiçbir zaman değişmez.
= yanlış
> Görünüm canlıdır; alttaki liste değişirse görünüm de değişir. Bağımsız kopya için List.copyOf kullanılır.

? klasik
Bir şirketteki çalışanları (ad, departman, maas) departmana göre gruplayıp her departmanın ortalama maaşını hesaplayan kodu Map kullanarak yazınız; ardından aynı işi Stream API ile tek ifadede yapınız.
= Döngü: Map<String, List<Calisan>> g = new HashMap<>(); for (Calisan c : liste) g.computeIfAbsent(c.departman, k -> new ArrayList<>()).add(c); for (var e : g.entrySet()) { double t = 0; for (Calisan c : e.getValue()) t += c.maas; System.out.println(e.getKey() + ": " + t / e.getValue().size()); } Stream: Map<String, Double> ort = liste.stream().collect(Collectors.groupingBy(c -> c.departman, Collectors.averagingDouble(c -> c.maas)));. Puanlama: gruplama (computeIfAbsent veya getOrDefault) (4), ortalama hesabı (2), Stream çözümü (4).
> computeIfAbsent anahtar yoksa listeyi oluşturup döndürür, varsa mevcut listeyi döndürür.
