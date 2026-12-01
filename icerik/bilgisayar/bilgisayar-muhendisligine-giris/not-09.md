# Programlama Dillerine Genel Bakış

İşlemci yalnızca makine dilini (ikili komutları) anlar; insanlar ise `toplam = a + b` yazmak ister. Bu hafta dil düzeylerini, kaynak
koddan çalışan programa giden yolu (**derleyici, yorumlayıcı, bağlayıcı**), programlama **paradigmalarını**, değişken–veri tipi–kontrol
yapılarını ve **hata türlerini** inceliyoruz. Kısa kod parçalarının çıktısını izlemek sınavların vazgeçilmez sorusudur.

## 1. Dil düzeyleri

| Düzey | Örnek | Özellik |
|---|---|---|
| **Makine dili** | 10110000 01100001 | İşlemciye özgü, ikili; doğrudan çalışır |
| **Assembly** | `MOV AL, 61h` | Komutların simgesel adları; **assembler** makine diline çevirir |
| **Yüksek seviyeli** | C, Java, Python | İnsana yakın, taşınabilir; derleyici/yorumlayıcı gerekir |

Düzey yükseldikçe yazması kolaylaşır, taşınabilirlik artar; donanım üzerindeki doğrudan denetim azalır.

## 2. Kaynak koddan çalışan programa

**Derleme (C)**: kaynak (.c) → **ön işlemci** (#include, #define) → **derleyici** (assembly/nesne kodu) → **assembler** → nesne dosyası
(.o) → **bağlayıcı (linker)** kütüphanelerle birleştirir → çalıştırılabilir dosya.

| | Derleyici | Yorumlayıcı |
|---|---|---|
| Çeviri | Programın tamamı bir kez | Satır satır, her çalıştırmada |
| Hız | Çalışma hızlı | Daha yavaş |
| Hata bildirimi | Derlemede tüm sözdizimi hataları | Hatalı satıra gelince |
| Taşınabilirlik | Her platform için yeniden derleme | Yorumlayıcı olan her yerde |
| Örnek | C, C++, Go, Rust | Python, JavaScript (klasik), Bash |

**Karma**: Java kaynak → **bayt kodu** (.class) → JVM yorumlar/JIT derler. Python da önce bayt koda (.pyc) çevrilir.

## 3. Paradigmalar

| Paradigma | Fikir | Diller |
|---|---|---|
| **Yordamsal (imperative)** | Adım adım komutlar, fonksiyonlar | C, Pascal |
| **Nesne yönelimli** | Veri + davranış = nesne; sınıf, kalıtım, kapsülleme, çok biçimlilik | Java, C++, Python |
| **Fonksiyonel** | Fonksiyonlar değer; yan etkisiz, değişmez veri | Haskell, Lisp, (Python'da map/lambda) |
| **Mantıksal** | Gerçekler + kurallar, sorgu | Prolog |
| **Bildirimsel** | "Ne istendiğini" söyle, "nasıl"ı değil | SQL, HTML |

## 4. Değişken, veri tipi, kontrol yapıları

- **Değişken**: bellekte adı olan bir konum. **Statik tipli** (C, Java: tip derlemede bilinir) / **dinamik tipli** (Python: tip değere bağlı).
- Temel tipler: tam sayı (int), gerçel (float/double), karakter (char), mantıksal (bool), dizgi (string).
- **Tam sayı bölmesi**: C'de `7/2 = 3`, `7.0/2 = 3.5`; `double y = 7/2` ⇒ 3.0 (bölme önce tam sayıda yapılır).
  Python'da `7/2 = 3.5`, `7//2 = 3`, `-7//2 = -4` (aşağı yuvarlar); C'de `-7/2 = -3` (sıfıra doğru), `-7 % 3 = -1`, Python'da `-7 % 3 = 2`.
- **Artırma**: C'de `b = a++` önce atar sonra artırır; `c = ++a` önce artırır.
- **Kontrol yapıları**: sıralı, seçim (if/else, switch), tekrar (for, while, do-while).
  C'de `switch` içinde `break` yoksa sonraki durumlara **düşer (fall-through)**.
- **Kısa devre**: `f != 0 && e / f > 1` ifadesinde ilk koşul yanlışsa ikincisi hiç hesaplanmaz (sıfıra bölme engellenir).
- Python'da `y = x` liste kopyalamaz, **aynı nesneye** ikinci ad verir; kopya için `x[:]` veya `x.copy()`.

## 5. Hata türleri

| Tür | Ne zaman | Örnek |
|---|---|---|
| **Sözdizimi (syntax)** | Derleme/ayrıştırma | Eksik `;`, kapanmayan parantez |
| **Çalışma zamanı (runtime)** | Program çalışırken | Sıfıra bölme, dizi sınırı dışı, dosya yok |
| **Mantık** | Program çalışır ama yanlış sonuç | `<` yerine `<=`, yanlış formül |
| (Anlamsal/tip) | Derleme | Tanımsız değişken, tip uyuşmazlığı (C) |

Mantık hataları en zor bulunanlardır: derleyici uyarmaz; **test** ve **hata ayıklayıcı (debugger)** ile bulunur.

## Sınavda nasıl çıkar?

- Dil düzeyleri; derleyici–yorumlayıcı karşılaştırması; derleme aşamaları.
- Paradigma örnekleri ve özellikleri.
- Kısa C/Python kodlarının çıktısı (tam sayı bölmesi, ++, switch, döngüler).
- Verilen hatanın türünü belirleme ve düzeltme.
