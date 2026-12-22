# Newton'un Hareket Yasaları

Kinematik hareketi tanımladı; **dinamik** ise hareketin **nedenini** açıklar. Bu hafta kuvvet ve kütle kavramlarını netleştirecek,
Newton'un üç yasasını öğrenecek ve her dinamik sorusunun ilk adımı olan **serbest cisim diyagramını** çizmeyi alışkanlık haline getireceğiz.
Dönemin geri kalanındaki her konu (sürtünme, enerji, dönme) bu üç yasanın üzerine kuruludur.

## 1. Kuvvet ve kütle

- **Kuvvet**, bir cismin hareket durumunu değiştirme eğilimidir; vektördür, birimi **newton** (N = kg·m/s²).
- **Kütle**, cismin hız değişimine gösterdiği dirençtir (eylemsizlik ölçüsü); skalerdir, birimi kg.
- **Net kuvvet**, cisme etki eden tüm kuvvetlerin **vektörel toplamıdır**: ΣF.

Mekanikte sık karşılaşılan kuvvetler: ağırlık (W), normal kuvvet (N), ip gerilmesi (T), sürtünme (f), yay kuvveti (F = −kx).

## 2. Newton'un birinci yasası (eylemsizlik)

**Net kuvvet sıfırsa cisim duruyorsa durur, hareket ediyorsa sabit hızla doğrusal hareketine devam eder.**

- "Hareket için kuvvet gerekir" düşüncesi **yanlıştır**: sabit hızlı hareket için net kuvvet gerekmez.
- Bu yasanın geçerli olduğu referans sistemlerine **eylemsiz (inertial) sistemler** denir.

> ⚠️ Sabit hızla giden bir araçta motor kuvveti yine vardır ama sürtünme ve hava direnciyle **dengelenir**: net kuvvet sıfırdır.

## 3. Newton'un ikinci yasası

**ΣF = m a** {{neden: -}}

- İvme net kuvvetle **aynı yöndedir**.
- Bileşenlerle: ΣFₓ = m aₓ, ΣFᵧ = m aᵧ.

### Örnek

5 kg'lık bir kutuya yatay 20 N kuvvet uygulanıyor, sürtünme yok: a = 20/5 = **4 m/s²**.

### Örnek: iki kuvvet

2 kg'lık cisme +x yönünde 10 N, −x yönünde 4 N etki ediyor: ΣF = 6 N ⇒ a = **3 m/s²** (+x). {{neden: Zıt yönlü kuvvetleri çıkararak net kuvveti bul ¦ Newton'un ikinci yasasıyla net kuvveti kütleye böl}}

## 4. Ağırlık ve normal kuvvet

- **Ağırlık:** W = m g, yer çekiminin cisme uyguladığı kuvvettir, her zaman **aşağı** doğrudur.
- **Normal kuvvet (N):** Yüzeyin cisme uyguladığı, yüzeye **dik** tepki kuvvetidir.

> ⚠️ **N her zaman mg değildir.** Eğik düzlemde N = mg cos θ; cisme aşağı doğru ek kuvvet uygulanırsa N artar, yukarı çekilirse azalır.

### Örnek: asansör

70 kg'lık bir kişi, yukarı 2 m/s² ivmeyle hızlanan asansördeki tartıda duruyor (g = 10 m/s²):

N − mg = ma ⇒ N = m(g + a) = 70 · 12 = **840 N** (tartı kişiyi daha ağır gösterir) {{neden: Yukarı ivmelenen asansörde düşey kuvvetlere Newton'un ikinci yasasını uygula ¦ Ağırlığı karşıya atıp m parantezine al ve verilenleri yerine koy}}

| Asansörün durumu | Tartının gösterdiği |
|---|---|
| Sabit hız ya da duruyor | mg |
| Yukarı ivmeli (yukarı hızlanan / aşağı yavaşlayan) | m(g + a) |
| Aşağı ivmeli (aşağı hızlanan / yukarı yavaşlayan) | m(g − a) |
| Serbest düşüş (a = g) | 0 (ağırlıksızlık) |

## 5. Newton'un üçüncü yasası

**A cismi B'ye bir kuvvet uyguluyorsa, B de A'ya eşit büyüklükte ve zıt yönde bir kuvvet uygular.**

- Etki–tepki kuvvetleri **farklı cisimlere** etki eder; bu yüzden **birbirini dengelemez**.
- Örnek: Dünya seni mg ile aşağı çeker, sen de Dünya'yı mg ile yukarı çekersin.

> ⚠️ Masadaki kitapta ağırlık (mg) ve normal kuvvet (N) eşit ve zıttır ama **etki–tepki çifti değildir**: ikisi de aynı cisme (kitaba) etki eder.
> Ağırlığın tepkisi kitabın Dünya'yı çekmesidir; normal kuvvetin tepkisi kitabın masaya bastırmasıdır.

## 6. Serbest cisim diyagramı (SCD)

Her dinamik problemi şu adımlarla çözülür:

1. İncelenecek **cismi seç** ve onu tek başına çiz.
2. Cisme etki eden **tüm kuvvetleri** oklarla göster (ağırlık, normal, gerilme, sürtünme, uygulanan kuvvet). Cismin başka cisimlere uyguladığı kuvvetleri **çizme**.
3. Uygun **eksen** seç (eğik düzlemde eğime paralel/dik eksenler işi kolaylaştırır).
4. Her eksen için **ΣF = ma** yaz.
5. Denklemleri çöz.

### Örnek: iple bağlı iki kutu

Sürtünmesiz yatay düzlemde m₁ = 2 kg ve m₂ = 3 kg kutular iple bağlı; m₂'ye 20 N kuvvet uygulanıyor.

- Sistem için: a = F/(m₁ + m₂) = 20/5 = **4 m/s²**
- Yalnızca m₁ için: T = m₁ a = **8 N**

> 💡 İvmeyi bulmak için sistemi **tek cisim** gibi düşün (iç kuvvetler sadeleşir); ip gerilmesini bulmak için **tek bir cismin** SCD'sini çiz.

## Sınavda nasıl çıkar?

- Her soruda önce SCD çiz; kuvvetleri eksik ya da fazla yazmak en büyük puan kaybıdır.
- Asansör/tartı sorusu: N − mg = ma (yukarı pozitif).
- Bağlı cisimler: sistemden ivme, tek cisimden gerilme.
- Üçüncü yasa sorusu: etki–tepki çiftinin **farklı cisimlere** etki ettiğini unutma.
- Birinci yasa kavram sorusu: sabit hız ⇔ net kuvvet sıfır.
