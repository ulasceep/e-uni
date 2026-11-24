# 14. Hafta: NP-Tamlık ve Final Tekrarı

## kolay

? coktan
P sınıfı hangi problemleri içerir?
* Deterministik olarak polinom zamanda çözülebilen karar problemlerini
- Yalnızca üstel zamanda çözülen problemleri
- Hiç çözülemeyen problemleri
- Yalnızca sıralama problemlerini
- Olasılıklı algoritmalar gerektiren problemleri
> Örnek: en kısa yol, sıralama, MST.

? coktan
NP sınıfının tanımı hangisidir?
- Polinom zamanda çözülemeyen problemler
* Bir "evet" cevabının sertifikası polinom zamanda doğrulanabilen karar problemleri
- Hiç çözülemeyen problemler
- Yalnızca NP-tam problemler
- Üstel zamanlı problemler
> NP "non-deterministic polynomial" demektir; "polinom olmayan" değildir.

? coktan
Bir problemin NP-tam olması için ne gerekir?
- Yalnızca NP de olması
- Yalnızca NP-zor olması
* Hem NP de olması hem de NP deki her problemin ona polinom zamanda indirgenebilmesi (NP-zor olması)
- Üstel zamanda çözülmesi
- Karar problemi olmaması
> NP-zor bir problemin NP de olması gerekmez.

? coktan
NP-tam olduğu ispatlanan ilk problem hangisidir?
- Gezgin satıcı problemi
* SAT (Boole formülü sağlanabilirliği) — Cook-Levin teoremi
- Sırt çantası
- Graf boyama
- Hamilton döngüsü
> 1971 de Cook ve Levin tarafından bağımsız olarak ispatlandı.

? coktan
Aşağıdaki problemlerden hangisi P sınıfındadır?
- 3-SAT
- Hamilton döngüsü
* İki parçalı graf testi (graf 2-renklendirilebilir mi?)
- Graf 3-renklendirme
- Köşe örtüsü (karar sürümü)
> BFS ile Θ(V + E); 3-renklendirme ise NP-tamdır.

? dy
P ⊆ NP dir.
= doğru
> Polinom zamanda çözülebilen problemin sertifikası doğrudan çözülerek doğrulanabilir.

? dy
P = NP olduğu ispatlanmıştır.
= yanlış
> Bilgisayar biliminin en önemli açık problemlerinden biridir.

? klasik
P, NP, NP-tam ve NP-zor sınıflarını tanımlayınız; aralarındaki ilişkiyi (P ≠ NP varsayımıyla) açıklayınız ve her biri için bir örnek veriniz.
= P: polinom zamanda çözülebilen karar problemleri (ör. en kısa yol, MST). NP: evet sertifikası polinom zamanda doğrulanabilen problemler (P nin tümünü içerir; ör. SAT). NP-zor: NP deki her problemin polinom zamanda indirgenebildiği problemler; NP de olmak zorunda değildir (ör. durma problemi, TSP optimizasyon sürümü). NP-tam: hem NP de hem NP-zor (ör. 3-SAT, köşe örtüsü, Hamilton döngüsü). P ≠ NP ise P ve NP-tam ayrık kümelerdir; NP-tam ⊆ NP; NP-tam = NP ∩ NP-zor. Herhangi bir NP-tam problem polinom zamanda çözülürse P = NP olur. Puanlama: dört tanım (4 × 1,5 = 6), ilişki (2), örnekler (2).
> Ladner teoremi: P ≠ NP ise NP de ne P de ne de NP-tam olan problemler vardır.

## orta

? coktan
A problemini B problemine polinom zamanda indirgemek (A ≤ₚ B) ne gösterir?
- A, B den zordur
* B en az A kadar zordur; B polinom zamanda çözülürse A da çözülür
- A ve B aynı problemdir
- B, P dedir
- A, NP de değildir
> Yeni bir problemin NP-zor olduğunu göstermek için bilinen NP-tam bir problem ona indirgenir.

? coktan
Bir X probleminin NP-tam olduğunu ispatlamak için hangi iki adım gerekir?
- X i SAT a indirgemek ve X in P de olduğunu göstermek
* X in NP de olduğunu göstermek ve bilinen bir NP-tam problemi X e indirgemek
- X için üstel bir algoritma bulmak
- X i P deki bir probleme indirgemek
- X in sertifikasız olduğunu göstermek
> İndirgeme yönü kritik: bilinen zor problemden yeni probleme.

? coktan
Bir G = (V, E) grafında S kümesi bir bağımsız küme ise V − S nedir?
- Bir klik
* Bir köşe örtüsü
- Bir kapsayan ağaç
- Bir eşleme
- Bir bağımsız küme
> Her kenarın en az bir ucu V − S dedir; bu yüzden bağımsız küme ve köşe örtüsü birbirine indirgenir.

? coktan
Köşe örtüsü için "bir kenar seç, iki ucunu da al, bu uçlara değen kenarları sil" algoritmasının yaklaşım oranı nedir?
- 1
* 2
- log n
- 3/2
- n
> Seçilen kenarlar bir eşleme oluşturur; optimal örtü her eşleme kenarından en az bir uç içermelidir.

? coktan
Metrik (üçgen eşitsizliğini sağlayan) TSP için MST tabanlı algoritmanın yaklaşım oranı nedir?
- 1
* 2
- 3/2
- log n
- Sabit oran yoktur
> Tur ≤ 2·MST ≤ 2·OPT. Christofides algoritması 3/2 oranı verir.

? dy
2-SAT polinom zamanda çözülebilirken 3-SAT NP-tamdır.
= doğru
> 2-SAT, ima grafında SCC lerle Θ(n + m) sürede çözülür.

? dy
Bir problemin NP-zor olduğu gösterilirse onun için hiçbir pratik çözüm yolu yoktur.
= yanlış
> Yaklaşık algoritmalar, sezgiseller, parametreli algoritmalar ve özel durumlar için verimli çözümler kullanılabilir.

? klasik
Köşe örtüsü (vertex cover) karar probleminin NP de olduğunu gösteriniz ve bağımsız küme probleminden köşe örtüsüne bir polinom zamanlı indirgeme veriniz.
= NP de: sertifika C ⊆ V kümesidir. |C| ≤ k kontrolü ve her kenarın en az bir ucunun C de olduğunun kontrolü Θ(V + E) sürer; polinomdur. İndirgeme: bağımsız küme örneği (G, k) verildiğinde köşe örtüsü örneği (G, |V| − k) oluşturulur (Θ(1) ek iş). Doğruluk: S bağımsız küme ⇔ hiçbir kenarın iki ucu da S de değil ⇔ her kenarın en az bir ucu V − S de ⇔ V − S köşe örtüsü. Dolayısıyla G de k büyüklüğünde bağımsız küme var ⇔ |V| − k büyüklüğünde köşe örtüsü var. Bağımsız küme NP-tam olduğundan köşe örtüsü de NP-tamdır. Puanlama: NP üyeliği (3), indirgemenin kurulması (3), iki yönlü doğruluk (4).
> İndirgemede iki yönün de ispatlanması zorunludur.

## zor

? coktan
3-SAT ı bağımsız küme problemine indirgemede her cümle (clause) için ne oluşturulur?
- Tek bir düğüm
* Cümlenin 3 literali için bir üçgen; ayrıca x ve ¬x literallerinin düğümleri arasına kenar eklenir; k = cümle sayısı
- Bir kapsayan ağaç
- Bir yönlü döngü
- Bir iki parçalı graf
> Her üçgenden en fazla bir düğüm seçilebilir ve çelişen literaller birlikte seçilemez.

? coktan
0/1 sırt çantası için Θ(nW) DP algoritması olmasına rağmen problem neden NP-tamdır (P = NP sonucunu doğurmaz)?
- DP yanlıştır
* Θ(nW) süre girdi uzunluğuna (log W bit) göre üsteldir; problem zayıf NP-tamdır
- Sırt çantası NP de değildir
- W her zaman küçüktür
- DP yalnızca kesirli sürümü çözer
> Değerler küçük olduğunda sözde polinom algoritmalar pratiktir.

? coktan
Metrik olmayan genel TSP için ne bilinmektedir?
- 2 yaklaşım oranlı algoritma vardır
* P ≠ NP ise hiçbir sabit oranlı polinom yaklaşım algoritması yoktur
- Polinom zamanda optimal çözülür
- Christofides 3/2 oranı verir
- Açgözlü algoritma optimaldir
> Böyle bir algoritma Hamilton döngüsü problemini çözerdi.

? coktan
Aşağıdakilerden hangisi NP-zor olup NP de olmayan (karar sürümü bile NP de olmayan) bir problemdir?
- SAT
- Köşe örtüsü
* Durma problemi (halting problem)
- Hamilton yolu
- Alt küme toplamı
> Durma problemi karar verilemezdir; her NP problemi ona indirgenebilir.

? coktan
NP-tam problemlerle ilgili hangi ifade doğrudur?
- Bir NP-tam problem için polinom algoritma bulunursa yalnızca o problem P ye girer
* Bir NP-tam problem için polinom algoritma bulunursa tüm NP problemleri polinom zamanda çözülür
- NP-tam problemler için üstel alt sınır ispatlanmıştır
- NP-tam problemlerin hepsi graf problemidir
- NP-tam problemler birbirine indirgenemez
> Her NP problemi bu probleme polinom zamanda indirgenir.

? dy
Hamilton döngüsü problemi NP-tamdır; Euler döngüsü problemi ise polinom zamanda çözülür.
= doğru
> Euler döngüsü: bağlantılı ve tüm dereceler çift ise vardır.

? dy
Bir problemin NP-tam olduğunu göstermek için o problemi SAT a indirgemek yeterlidir.
= yanlış
> Bu yalnızca problemin NP de olduğunu gösterir; NP-zorluk için SAT ın (veya başka bir NP-tam problemin) o probleme indirgenmesi gerekir.

? klasik
Köşe örtüsü için maksimal eşleme tabanlı 2-yaklaşım algoritmasını yazınız ve yaklaşım oranının 2 olduğunu ispatlayınız. Kenarları 1-2, 2-3, 3-4, 4-5, 2-5 olan grafta algoritmayı uygulayınız (kenarlar bu sırayla incelenir).
= Algoritma: C = ∅; E' = E. E' boş değilken herhangi bir (u, v) ∈ E' seç, C = C ∪ {u, v}, u ya veya v ye değen tüm kenarları E' den sil. C yi döndür. İspat: seçilen kenarlar kümesi A bir eşlemedir (ortak ucu yok), |C| = 2|A|. Her optimal örtü A daki her kenarın en az bir ucunu içermeli ve bu uçlar farklı olmalıdır: |OPT| ≥ |A|. Dolayısıyla |C| = 2|A| ≤ 2|OPT|. Uygulama: 1-2 seçilir, C = {1, 2}; 1-2, 2-3, 2-5 silinir. Kalan 3-4, 4-5: 3-4 seçilir, C = {1, 2, 3, 4}; 4-5 silinir. Sonuç |C| = 4. Optimal örtü {2, 4} (boyut 2), oran 2. Puanlama: algoritma (3), ispat (4), uygulama (3).
> Örnekte oran tam olarak 2 ye ulaştığından sınır sıkıdır.
