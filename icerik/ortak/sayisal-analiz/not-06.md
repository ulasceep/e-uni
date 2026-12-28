# Lineer Denklem Sistemleri I: Gauss Eliminasyonu

Mühendislikte sayısal hesapların çok büyük bölümü eninde sonunda bir **lineer denklem sistemi** çözmeye dayanır: bir
kafes sistemdeki çubuk kuvvetleri, bir elektrik devresindeki düğüm gerilimleri, bir reaktör ağındaki derişimler,
sonlu farklar ya da sonlu elemanlarla ayrıklaştırılmış bir ısı iletim problemi… Bu hafta n denklem ve n bilinmeyenden
oluşan sistemleri **doğrudan (direct)** yöntemlerle, yani sonlu sayıda adımda kesin (yuvarlama hatası dışında) sonuç
veren yöntemlerle çözeceğiz. Temel araç **Gauss eliminasyonu**dur.

## 1. Matris gösterimi

n bilinmeyenli bir lineer sistem

a₁₁x₁ + a₁₂x₂ + … + a₁ₙxₙ = b₁
⋮
aₙ₁x₁ + aₙ₂x₂ + … + aₙₙxₙ = bₙ

kısaca **Ax = b** biçiminde yazılır. A katsayı matrisi (n×n), x bilinmeyenler vektörü, b sağ taraf vektörüdür.
Çözüm üzerinde çalışırken A'ya b sütunu eklenerek **genişletilmiş (augmented) matris** [A | b] oluşturulur.

Tek çözüm olması için A'nın **tekil olmaması** (det A ≠ 0) gerekir. det A = 0 ise sistemin ya hiç çözümü yoktur ya da
sonsuz çözümü vardır. det A sıfıra "çok yakınsa" sistem **kötü koşullu**dur (7. hafta).

## 2. Küçük sistemler: grafik yöntem ve Cramer kuralı

İki bilinmeyenli bir sistemde her denklem bir doğrudur; çözüm kesişim noktasıdır. Doğrular paralelse çözüm yok,
çakışıksa sonsuz çözüm vardır, neredeyse paralelse sistem kötü koşulludur: kesişim noktası katsayılardaki küçük
değişimlere çok duyarlıdır.

**Cramer kuralı**: xᵢ = det Aᵢ / det A; Aᵢ, A'nın i. sütunu b ile değiştirilerek elde edilir.

Örnek: 3x₁ + 2x₂ = 18, −x₁ + 2x₂ = 2. det A = 3·2 − 2·(−1) = 8. x₁ = (18·2 − 2·2)/8 = 32/8 = **4**,
x₂ = (3·2 − 18·(−1))/8 = 24/8 = **3**. {{neden:  ¦ Katsayılar matrisinin determinantını al ¦ Sütunları sağ tarafla değiştirip Cramer kuralıyla x₁ ve x₂'yi yaz}}

Cramer kuralı 2-3 bilinmeyen için pratiktir, ancak determinantları kofaktör açılımıyla hesaplamanın maliyeti n! ile
büyür; n = 20 için bile kullanılamaz. Büyük sistemler için Gauss eliminasyonu gerekir.

## 3. Gauss eliminasyonu

Yöntem iki aşamadan oluşur:

1. **İleri eliminasyon**: Satır işlemleriyle A, **üst üçgen** matrise dönüştürülür.
2. **Geri yerine koyma**: Son denklemden başlayarak bilinmeyenler sırayla bulunur.

İzin verilen satır işlemleri (çözümü değiştirmez): bir satırı sıfırdan farklı bir sayıyla çarpmak, bir satırın katını
başka satırdan çıkarmak, iki satırın yerini değiştirmek.

### İleri eliminasyon

k. adımda (k = 1, …, n − 1) **pivot** aₖₖ'dir. k'nin altındaki her i satırı için **çarpan**

**mᵢₖ = aᵢₖ / aₖₖ** {{neden: Eliminasyon çarpanı için ilgili elemanı pivot elemana böl}}

hesaplanır ve i. satırdan mᵢₖ × (k. satır) çıkarılır: aᵢⱼ ← aᵢⱼ − mᵢₖaₖⱼ, bᵢ ← bᵢ − mᵢₖbₖ. Böylece k. sütunda pivotun
altı sıfırlanır.

### Geri yerine koyma

xₙ = bₙ/aₙₙ; i = n − 1, …, 1 için **xᵢ = (bᵢ − Σⱼ₌ᵢ₊₁ⁿ aᵢⱼxⱼ)/aᵢᵢ** {{neden: Son sağ tarafı köşegen elemanına bölerek xₙ değerini çek ¦ Bulunan bilinmeyenleri üst satırlara yerleştirip sırayla geri çöz}}

### Çözümlü örnek 1

2x₁ + x₂ − x₃ = 8
−3x₁ − x₂ + 2x₃ = −11
−2x₁ + x₂ + 2x₃ = −3 {{neden: -}}

Genişletilmiş matris:

| | x₁ | x₂ | x₃ | b |
|---|---|---|---|---|
| S1 | 2 | 1 | −1 | 8 |
| S2 | −3 | −1 | 2 | −11 |
| S3 | −2 | 1 | 2 | −3 |

**Adım 1** (pivot a₁₁ = 2): m₂₁ = −3/2 = −1,5; m₃₁ = −2/2 = −1. {{neden: İkinci satırın ilk elemanını pivota bölerek çarpanı belirle ¦ Üçüncü satırın ilk elemanını pivota bölerek çarpanı belirle}}

- S2 ← S2 − (−1,5)S1 = [0; 0,5; 0,5 | 1] {{neden: -}}
- S3 ← S3 − (−1)S1 = [0; 2; 1 | 5] {{neden: -}}

**Adım 2** (pivot a₂₂ = 0,5): m₃₂ = 2/0,5 = 4.

- S3 ← S3 − 4·S2 = [0; 0; −1 | 1] {{neden: -}}

Üst üçgen sistem:

| | x₁ | x₂ | x₃ | b |
|---|---|---|---|---|
| S1 | 2 | 1 | −1 | 8 |
| S2 | 0 | 0,5 | 0,5 | 1 |
| S3 | 0 | 0 | −1 | 1 |

Geri yerine koyma: x₃ = 1/(−1) = **−1**; x₂ = (1 − 0,5·(−1))/0,5 = **3**; x₁ = (8 − 1·3 − (−1)·(−1))/2 = (8 − 3 − 1)/2 = **2**. {{neden: Üçüncü denklemden x₃ değerini doğrudan çek ¦ Bulunan x₃ değerini ikinci denklemde yerine koyup x₂ değerini çöz ¦ Bulunan x₂ ve x₃ değerlerini ilk denklemde yerine koy}}

Kontrol: 2·2 + 3 − (−1) = 8 ✓; üçüncü denklem: −4 + 3 + 2·(−1) = −3 ✓. {{neden: Bulunan çözümü ilk denklemde yerine koyarak doğrula ¦ Bulunan çözümü üçüncü denklemde yerine koyarak doğrula}}

### Çözümlü örnek 2 (ondalıklı katsayılar)

3x₁ − 0,1x₂ − 0,2x₃ = 7,85
0,1x₁ + 7x₂ − 0,3x₃ = −19,3
0,3x₁ − 0,2x₂ + 10x₃ = 71,4 {{neden: -}}

m₂₁ = 0,1/3 = 0,0333333; m₃₁ = 0,3/3 = 0,1. Eliminasyondan sonra: {{neden: İkinci satırın ilk katsayısını pivota bölerek m₂₁ çarpanını bul ¦ Üçüncü satırın ilk katsayısını pivota bölerek m₃₁ çarpanını bul}}

- S2: [0; 7,003333; −0,293333 | −19,561667]
- S3: [0; −0,19; 10,02 | 70,615]

m₃₂ = −0,19/7,003333 = −0,0271300. S3: [0; 0; 10,012042 | 70,084293]. {{neden: Güncellenmiş üçüncü satırdaki x₂ katsayısını yeni pivota böl ¦ İkinci satırı m₃₂ ile çarpıp üçüncü satırdan çıkararak x₂ terimini sıfırla}}

Geri yerine koyma: x₃ = 70,084293/10,012042 = **7,000**; x₂ = (−19,561667 + 0,293333·7)/7,003333 = **−2,500**;
x₁ = (7,85 + 0,1·(−2,5) + 0,2·7)/3 = **3,000**. Çözüm (3; −2,5; 7). {{neden: Üçüncü denklemden x₃ değerini doğrudan çek ¦ Bulunan x₃ değerini ikinci denklemde yerine koyup x₂ değerini çöz ¦ Bulunan x₂ ve x₃ değerlerini ilk denklemde yerine koy}}

## 4. İşlem sayısı

Büyük n için Gauss eliminasyonunun yaklaşık maliyeti:

- İleri eliminasyon: **≈ 2n³/3** kayan nokta işlemi (flop)
- Geri yerine koyma: **≈ n²** flop

| n | İleri eliminasyon (≈ 2n³/3) | Geri yerine koyma (≈ n²) |
|---|---|---|
| 10 | 667 | 100 |
| 100 | 6,67×10⁵ | 10⁴ |
| 1000 | 6,67×10⁸ | 10⁶ |

Maliyetin neredeyse tamamı eliminasyondadır ve n³ ile büyür: n iki katına çıkarsa süre yaklaşık 8 katına çıkar. Bu
gözlem 7. haftada LU ayrıştırmasını motive edecektir: aynı A ile farklı b'ler için eliminasyonu tekrarlamamak.

## 5. Gauss eliminasyonunun tuzakları

### Sıfır pivot

Pivot sıfırsa çarpan tanımsızdır. Örnek:

2x₂ + x₃ = 5; x₁ + x₂ + x₃ = 6; 2x₁ + x₂ + 3x₃ = 13 {{neden: -}}

a₁₁ = 0 olduğundan doğrudan başlanamaz. Satırların yeri değiştirilir (pivotlama). En büyük |aᵢ₁| = 2 olan 3. satır üste
alınırsa eliminasyon sorunsuz ilerler ve çözüm x = (7/3; 4/3; 7/3) bulunur.

### Küçük pivot ve yuvarlama hatası

Pivot sıfır değil ama çok küçükse çarpanlar çok büyür ve yuvarlama hataları büyütülür. Örnek:

0,0003x₁ + 3,0000x₂ = 2,0001
1,0000x₁ + 1,0000x₂ = 1,0000 {{neden: -}}

Gerçek çözüm x₁ = 1/3, x₂ = 2/3. Pivotlamadan eliminasyon yapılırsa m₂₁ = 1/0,0003 ≈ 3333 olur ve x₂ = 2/3 bulunur;
ancak x₁ = (2,0001 − 3x₂)/0,0003 formülünde yakın iki sayı çıkarılır. x₂ farklı anlamlı basamak sayılarına yuvarlanarak
yerine konursa: {{neden:  ¦ Küçük pivota bölme çok büyük eliminasyon çarpanı üretir}}

| x₂ (anlamlı basamak) | x₁ = (2,0001 − 3x₂)/0,0003 | x₁ bağıl hatası |
|---|---|---|
| 0,667 (3) | −3,00 | %1000 |
| 0,6667 (4) | 0,0000 | %100 |
| 0,66667 (5) | 0,30000 | %10 |
| 0,666667 (6) | 0,330000 | %1 |
| 0,6666667 (7) | 0,3330000 | %0,1 |

Denklemlerin sırası değiştirilirse (büyük katsayı pivot olur) x₁ = 1 − x₂ hesaplanır ve 3 basamakla bile x₁ = 0,333
bulunur. **Küçük pivot hatayı büyütür; büyük pivot hatayı bastırır.**

## 6. Kısmi pivotlama

**Kısmi pivotlama**: k. adımda, k. sütunun k. satır ve altındaki elemanlarından **mutlak değerce en büyüğü** bulunur ve
o satır k. satırla yer değiştirir. Böylece tüm çarpanlar |mᵢₖ| ≤ 1 olur ve yuvarlama hatası büyümez. Pratik yazılımların
tamamı kısmi pivotlama kullanır.

Örnek 1'i kısmi pivotlamayla çözelim: 1. sütunda en büyük |aᵢ₁| = 3 (S2). S1 ile S2 yer değiştirir. m = −2/3 ve 2/3
ile eliminasyon sonrası 2. sütunda alt kısım [1/3; 5/3] olur; 5/3 daha büyük olduğundan satırlar yine değiştirilir.
Sonuç yine (2, 3, −1)'dir, ama ara çarpanların hepsi 1'den küçüktür.

**Tam pivotlama**: Hem satır hem sütun değiştirilerek kalan alt matrisin en büyük elemanı pivot yapılır. Daha kararlıdır
ama arama maliyeti yüksektir ve sütun değişimi bilinmeyenlerin sırasını değiştirdiğinden takip gerektirir. Pratikte
kısmi pivotlama yeterli kabul edilir.

### Ölçekleme

Denklemlerden biri diğerlerinden çok büyük katsayılarla yazılmışsa (örneğin birim farkından), pivot seçimi yanıltıcı
olabilir. **Ölçekli kısmi pivotlamada** her satırın en büyük mutlak katsayısı sᵢ bulunur ve pivot seçiminde |aᵢₖ|/sᵢ oranı
karşılaştırılır. Ölçekleme yalnızca pivot seçimi için kullanılır; asıl hesap orijinal katsayılarla yapılır (ölçeklemenin
kendisi de yuvarlama hatası getirebilir).

## 7. Determinant hesabı

Gauss eliminasyonu determinantı neredeyse bedavaya verir: satır çıkarma işlemleri determinantı değiştirmez, üçgen
matrisin determinantı köşegen elemanlarının çarpımıdır. Satır değişimi işareti değiştirir:

**det A = (−1)ᵖ · a₁₁·a₂₂·…·aₙₙ** (eliminasyon sonrası köşegen; p: satır değişimi sayısı)

Örnek 1: det A = 2·0,5·(−1) = **−1** (satır değişimi yok). Pivotlamalı çözümde köşegen −3, 5/3, 1/5 ve iki satır değişimi
vardır: (−1)²·(−3)(5/3)(1/5) = −1. Aynı sonuç.

## 8. Gauss-Jordan yöntemi ve matris tersi

**Gauss-Jordan** yönteminde her adımda pivot satırı pivota bölünerek 1 yapılır ve pivotun hem **altı hem üstü** sıfırlanır.
Sonuçta A birim matrise dönüşür ve sağ taraf doğrudan çözümü verir; geri yerine koymaya gerek kalmaz. İşlem sayısı ≈ n³
olup Gauss eliminasyonundan (≈ 2n³/3) yaklaşık %50 fazladır. Bu yüzden tek bir sistem için tercih edilmez, ancak
**matris tersi** hesabında kullanışlıdır: [A | I] genişletilmiş matrisine Gauss-Jordan uygulanır ve sonuçta [I | A⁻¹]
elde edilir.

**Örnek.** A = [[4, 7], [2, 6]]. {{neden: -}}

| | | | | |
|---|---|---|---|---|
| Başlangıç | 4 | 7 | 1 | 0 |
| | 2 | 6 | 0 | 1 |
| S1 ← S1/4 | 1 | 1,75 | 0,25 | 0 |
| S2 ← S2 − 2S1 | 0 | 2,5 | −0,5 | 1 |
| S2 ← S2/2,5 | 0 | 1 | −0,2 | 0,4 |
| S1 ← S1 − 1,75S2 | 1 | 0 | 0,6 | −0,7 |

A⁻¹ = [[0,6; −0,7], [−0,2; 0,4]]. Kontrol: 2×2 için A⁻¹ = (1/det A)[[d, −b], [−c, a]] = (1/10)[[6, −7], [−2, 4]] ✓. {{neden: Gauss-Jordan eliminasyonu sonrası sağ blokta elde edilen ters matris ¦ Klasik ters matris formülüyle sonucu doğrula}}

Uyarı: Ax = b sistemini x = A⁻¹b ile çözmek, Gauss eliminasyonundan **daha pahalı ve daha az doğrudur**. Ters matris
ancak kendisine gerçekten ihtiyaç olduğunda hesaplanmalıdır (örneğin A⁻¹'in elemanlarının fiziksel bir anlamı varsa ya da
koşul sayısı hesaplanacaksa).

## 9. Kısmi pivotlamalı Gauss eliminasyonu: sözde kod

```
fonksiyon gauss(A, b, n):
    # ileri eliminasyon
    k = 1 … n-1 için:
        p = k; buyuk = |A[k][k]|
        i = k+1 … n için:
            eğer |A[i][k]| > buyuk ise: buyuk = |A[i][k]|; p = i
        eğer p ≠ k ise: A'nın ve b'nin k. ve p. satırlarını değiştir
        i = k+1 … n için:
            m = A[i][k] / A[k][k]
            j = k … n için: A[i][j] = A[i][j] - m*A[k][j]
            b[i] = b[i] - m*b[k]
    # geri yerine koyma
    x[n] = b[n] / A[n][n]
    i = n-1 … 1 için:
        toplam = b[i]
        j = i+1 … n için: toplam = toplam - A[i][j]*x[j]
        x[i] = toplam / A[i][i]
    döndür x
```

Programda dikkat edilecek iki nokta vardır. (1) Satır değişimi yapılırken b vektörünün de aynı satırları
değiştirilmelidir; aksi halde yanlış sistem çözülür. (2) Pivot seçildikten sonra hâlâ |A[k][k]| çok küçükse (ör. 10⁻¹²'den
küçük) matris tekil ya da tekile çok yakındır; program bunu kullanıcıya bildirmelidir.

### Mühendislik örneği: devre analizi

Üç göz akımı I₁, I₂, I₃ olan bir dirençli devrede Kirchhoff gerilim yasası her göz için bir denklem verir. Dirençler
ve kaynaklar yerine konunca örneğin

4I₁ − 2I₂ + I₃ = 11; −2I₁ + 4I₂ − 2I₃ = −16; I₁ − 2I₂ + 4I₃ = 17 {{neden: -}}

sistemi elde edilir. m₂₁ = −0,5, m₃₁ = 0,25 ile birinci adım, m₃₂ = −0,5 ile ikinci adım yapılırsa üst üçgen köşegen
4, 3, 3 olur ve geri yerine koymayla I₃ = 3, I₂ = −2, I₁ = 1 A bulunur. Negatif işaret, ikinci göz akımının varsayılan
yönün tersine aktığını gösterir. Katsayı matrisi simetrik ve köşegen elemanları baskındır; bu yapıdaki sistemler
pivotlamaya gerek kalmadan kararlı biçimde çözülür ve 7. haftada göreceğimiz Cholesky ayrıştırması ile daha da ucuza
çözülebilir. det A = 4·3·3 = 36'dır.

## 10. Kötü koşullu sistemlere ilk bakış

x₁ + x₂ = 2, x₁ + 1,0001x₂ = 2,0001 sisteminin çözümü (1, 1)'dir. Sağ taraf yalnızca 0,0001 değişip 2,0002 olursa çözüm
**(0, 2)** olur. Sağ taraftaki %0,005'lik değişim çözümü tamamen değiştirmiştir. Geometrik olarak iki doğru neredeyse
paraleldir; det A = 0,0001 çok küçüktür. Bu tür sistemlerde iyi bir algoritma bile girdi belirsizliğinin büyük çıktı
hatasına dönüşmesini engelleyemez. Bir sistemin koşulunu ölçmek için 7. haftada koşul sayısını göreceğiz.

Kötü koşulun bir göstergesi de **artığın (residual)** yanıltıcı biçimde küçük olmasıdır: r = b − Ax̃ küçükken x̃ gerçek
çözümden çok uzak olabilir.

## Özet

- Ax = b; det A ≠ 0 ise tek çözüm. Cramer kuralı yalnızca çok küçük sistemlerde pratiktir. {{neden: -}}
- **Gauss eliminasyonu**: mᵢₖ = aᵢₖ/aₖₖ ile ileri eliminasyon (≈ 2n³/3 flop) ve geri yerine koyma (≈ n² flop).
- **Sıfır ya da küçük pivot** hatayı büyütür; **kısmi pivotlama** her adımda sütundaki en büyük mutlak değerli elemanı
  pivot yapar, |mᵢₖ| ≤ 1 sağlar. Ölçekli pivotlama farklı büyüklükteki denklemler için kullanılır.
- **det A** = (−1)ᵖ × (üçgen matrisin köşegen çarpımı).
- **Gauss-Jordan**: pivotun altı ve üstü sıfırlanır (≈ n³ flop); [A | I] → [I | A⁻¹] ile ters matris.
- det A ≈ 0 ve neredeyse paralel doğrular kötü koşul işaretidir; küçük artık çözümün doğru olduğunu garanti etmez.

## Sınavda nasıl çıkar?

- 3×3 sistemi Gauss eliminasyonuyla (çarpanları göstererek) çözme; kısmi pivotlama ile tekrarlama.
- Eliminasyon sonrası köşegenden determinant hesabı.
- Gauss-Jordan ile 2×2 ya da 3×3 matris tersi.
- Pivotlamanın gerekçesi, işlem sayısı ve kötü koşul üzerine kavram soruları.
