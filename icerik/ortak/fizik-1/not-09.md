# Dönme Kinematiği

Şimdiye kadar cisimleri tek bir nokta gibi düşündük. Tekerlek, kasnak, pervane ya da dönen bir disk gibi **katı cisimlerde** ise her nokta
farklı hızla hareket eder ama hepsi **aynı açıyla** döner. Bu hafta dönme hareketini açısal büyüklüklerle tanımlayacak, doğrusal
hareketle birebir benzerliğini kullanacak ve dönmenin "kütlesi" olan **eylemsizlik momentini** öğreneceğiz.

## 1. Açısal konum, hız ve ivme

- **Açısal konum θ** (radyan): s = r θ (s: yay uzunluğu). 1 tur = 2π rad = 360°. {{neden: -}}
- **Açısal hız ω = dθ/dt** (rad/s). Frekansla ilişkisi: **ω = 2πf = 2π/T**. {{neden: -}}
- **Açısal ivme α = dω/dt** (rad/s²).

> 💡 Dakikadaki devir (rpm) → rad/s: **ω = rpm · 2π/60**. Örneğin 3000 rpm = 100π ≈ 314 rad/s.

Katı cismin **her noktası aynı ω ve α'ya** sahiptir; doğrusal hız ve ivme ise eksenden uzaklığa göre değişir.

## 2. Sabit açısal ivmeli dönme

Doğrusal hareketle tam benzerlik:

| Doğrusal | Dönme |
|---|---|
| v = v₀ + at | ω = ω₀ + αt |
| x = v₀t + ½at² | θ = ω₀t + ½αt² |
| v² = v₀² + 2aΔx | ω² = ω₀² + 2αΔθ |
| x = ½(v₀ + v)t | θ = ½(ω₀ + ω)t |

### Örnek

Bir çark durgun hâlden 2 rad/s² ile 5 s hızlanıyor:

- ω = 2 · 5 = **10 rad/s** {{neden: Sabit açısal ivme bağıntısında α ile t değerlerini çarp}}
- θ = ½ · 2 · 25 = **25 rad** ⇒ 25/(2π) ≈ **3,98 tur** {{neden: Sabit açısal ivmeli konum denkleminde α ve t değerlerini yerine koy ¦ Radyanı tur sayısına çevirmek için bir turun radyan değerine böl}}

### Örnek: yavaşlayan disk

600 rpm (20π rad/s) dönen disk 10 s'de duruyor: α = −20π/10 = **−2π rad/s²**, θ = ½ · 20π · 10 = 100π rad = **50 tur**.

## 3. Açısal ve doğrusal büyüklükler

Eksenden r uzaklıktaki bir nokta için:

- **Yay uzunluğu:** s = rθ {{neden: -}}
- **Teğetsel hız:** v = rω {{neden: -}}
- **Teğetsel ivme:** aₜ = rα {{neden: -}}
- **Merkezcil ivme:** a_r = v²/r = **ω²r** {{neden: Merkezcil ivme formülünde teğetsel hız yerine açısal hız ifadesini yaz}}
- Toplam ivme: a = √(aₜ² + a_r²)

### Örnek

r = 0,5 m'lik tekerlek ω = 8 rad/s, α = 4 rad/s²: v = 4 m/s, aₜ = 2 m/s², a_r = 32 m/s².

> ⚠️ Bu bağıntılarda açılar **radyan** cinsinden olmalıdır. Derece ya da tur kullanırsan sonuç yanlış çıkar.

## 4. Eylemsizlik momenti

Dönmeye karşı direncin ölçüsüdür; doğrusal hareketteki kütlenin karşılığıdır:

**I = Σ mᵢ rᵢ²** (noktasal kütleler) ya da **I = ∫ r² dm** (sürekli cisimler)

- Birimi kg·m².
- Yalnızca kütleye değil, kütlenin **eksenden nasıl dağıldığına** bağlıdır: kütle eksenden uzaklaştıkça I büyür.
- Aynı cismin farklı eksenlere göre eylemsizlik momentleri farklıdır.

### Sık kullanılan eylemsizlik momentleri

| Cisim | Eksen | I |
|---|---|---|
| İnce halka / ince silindirik kabuk | merkezden, simetri ekseni | MR² |
| Dolu disk / dolu silindir | merkezden, simetri ekseni | ½MR² |
| Dolu küre | merkezden | (2/5)MR² |
| İnce küresel kabuk | merkezden | (2/3)MR² |
| İnce çubuk (L) | merkezden, dik | (1/12)ML² |
| İnce çubuk (L) | uçtan, dik | (1/3)ML² |

### Örnek: noktasal kütleler

2 kg ve 3 kg kütleler, hafif bir çubuğun eksenden 0,5 m ve 1 m uzağında: I = 2 · 0,25 + 3 · 1 = **3,5 kg·m²**.

## 5. Paralel eksen teoremi

Kütle merkezinden geçen eksene paralel, d uzaklıktaki eksene göre:

**I = I_km + M d²** {{neden: -}}

Örnek: L uzunluklu çubuk, uç ekseni: I = (1/12)ML² + M(L/2)² = **(1/3)ML²** ✓ {{neden: Paralel eksen teoreminde kütle merkezi eylemsizlik momentini ve uç mesafesini yerine koy}}

## 6. Dönme kinetik enerjisi

**K_dönme = ½ I ω²**

Yuvarlanan cisimde toplam: K = ½Mv² + ½Iω² (gelecek hafta).

### Örnek

I = 0,2 kg·m², ω = 10 rad/s ⇒ K = ½ · 0,2 · 100 = **10 J**. {{neden:  ¦ Dönme kinetik enerjisi formülünde I ve ω değerlerini yerine koy}}

### Örnek: düşen çubuk

L = 1,2 m'lik çubuk bir ucundan menteşeli, yatay konumdan bırakılıyor (g = 10 m/s²). Kütle merkezi L/2 = 0,6 m alçalır:

Mg(L/2) = ½ · (1/3)ML² · ω² ⇒ ω² = 3g/L = 25 ⇒ **ω = 5 rad/s** (düşey konumda) {{neden: Enerji korunumuyla kütle merkezinin potansiyel enerjisini dönme kinetik enerjisine eşitle ¦ Ortak çarpanları sadeleştirip ω² terimini yalnız bırak ve verilenleri yerine koy ¦ İki tarafın karekökünü alarak açısal hızı bul}}

## Sınavda nasıl çıkar?

- rpm, tur, derece verilen her büyüklüğü önce **radyan** ve **rad/s**'ye çevir.
- Sabit açısal ivmeli dönme: doğrusal hareket denklemlerini θ, ω, α ile kullan.
- Bir noktanın hızı/ivmesi: v = rω, aₜ = rα, a_r = ω²r.
- Eylemsizlik momenti: noktasal kütlelerde Σmr²; tablo değerleri + paralel eksen teoremi.
- Dönme enerjisi ½Iω²; enerji korunumu sorularında potansiyel enerjiyle birleştir.
