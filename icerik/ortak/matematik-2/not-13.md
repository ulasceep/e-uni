# Kutupsal Koordinatlarda İki Katlı İntegral

Daire, halka, dilim veya kardioid gibi bölgelerde kartezyen sınırlar köklü ifadelerle doludur ve integral çoğu zaman çözülemez hâle
gelir. Bu hafta iki katlı integralleri **kutupsal koordinatlara** dönüştürmeyi (dA = r dr dθ), dairesel bölgelerde alan, hacim, kütle
hesaplarını ve olasılık kuramının temeli olan **Gauss integralini** öğreniyoruz.

## 1. Dönüşüm formülü

x = r cos θ, y = r sin θ, x² + y² = r². Küçük kutupsal dikdörtgenin alanı ≈ r Δr Δθ olduğundan

**∬_D f(x, y) dA = ∫_α^β ∫_{r₁(θ)}^{r₂(θ)} f(r cos θ, r sin θ) · r dr dθ** {{neden: Kutupsal dönüşümde alan elemanı Jakobiyen çarpanı r ile yazılır}}

> ⚠️ En sık yapılan hata **r çarpanını unutmaktır**. dA = r dr dθ, dr dθ değil.

**Ne zaman kullanılır?** Bölge daire/halka/dilim ise veya integrand x² + y² içeriyorsa (e^(−(x² + y²)), √(x² + y²), ln(x² + y²)).

## 2. Tipik bölgeler

| Bölge | r | θ |
|---|---|---|
| x² + y² ≤ a² | 0 ≤ r ≤ a | 0 ≤ θ ≤ 2π |
| 1 ≤ x² + y² ≤ 9, y ≥ 0 (yarım halka) | 1 ≤ r ≤ 3 | 0 ≤ θ ≤ π |
| Birinci bölgede çeyrek daire | 0 ≤ r ≤ a | 0 ≤ θ ≤ π/2 |
| x² + (y − 1)² ≤ 1 (r = 2 sin θ) | 0 ≤ r ≤ 2 sin θ | 0 ≤ θ ≤ π |
| (x − 1)² + y² ≤ 1 (r = 2 cos θ) | 0 ≤ r ≤ 2 cos θ | −π/2 ≤ θ ≤ π/2 |
| Kardioid r = 1 + cos θ içi | 0 ≤ r ≤ 1 + cos θ | 0 ≤ θ ≤ 2π |

## 3. Örnekler

- ∬_{x²+y²≤4} (x² + y²) dA = ∫₀^(2π) ∫₀² r² · r dr dθ = 2π · 4 = **8π**. {{neden: Diskte kutupsal koordinatlara geçip ayrılabilir integralleri çarp}}
- ∬_{x²+y²≤1} e^(−(x²+y²)) dA = 2π ∫₀¹ e^(−r²) r dr = **π(1 − 1/e)**. {{neden: Kutupsala geçip değişken dönüşümüyle üstel integrali değerlendir}}
- ∬_{x²+y²≤1} √(x² + y²) dA = 2π ∫₀¹ r² dr = **2π/3**. {{neden: Birim diskte kutupsal dönüşümle θ ve r integrallerini al}}
- Birinci bölgedeki 1 ≤ r ≤ 2 çeyrek halkasında ∬ x dA = ∫₀^(π/2) cos θ dθ ∫₁² r² dr = **7/3**. {{neden: x yerine kutupsal karşılığını yazıp integralleri ayır}}
- Kardioid r = 1 + cos θ'nın alanı: ∫₀^(2π) ∫₀^(1+cos θ) r dr dθ = **3π/2** (6. haftadaki formülle aynı).
- x² + (y − 1)² ≤ 1 diskinde ∬ y dA = ∫₀^π ∫₀^(2 sin θ) r sin θ · r dr dθ = **π** (alan π × ȳ = 1). {{neden: Diski kutupsalda r ve θ sınırlarıyla yazıp ardışık integral al}}

## 4. Hacimler

- z = 4 − x² − y² paraboloidi altında, z = 0 üstünde: ∫₀^(2π) ∫₀² (4 − r²) r dr dθ = **8π**.
- z = x² + y² ile z = 8 − x² − y² arası: kesişim r² = 8 − r² ⇒ r = 2; V = ∫₀^(2π) ∫₀² (8 − 2r²) r dr dθ = **16π**. {{neden: İki yüzeyi kutupsalda eşitleyerek kesişim çemberini belirle ¦ Kesişim denkleminden izdüşüm diskinin yarıçapını çöz ¦ Üst yüzeyden alt yüzeyi çıkarıp kutupsal diskte integral al}}
- z = √(x² + y²) konisinin üstü, z = 2 düzleminin altı: V = ∫₀^(2π) ∫₀² (2 − r) r dr dθ = **8π/3**. {{neden: Düzlemden koniyi çıkarıp kutupsal koordinatlarda hacim integralini al}}
- **Viviani katısı**: x² + y² + z² = 4 küresinin (x − 1)² + y² = 1 silindiri içinde kalan kısmı:
  V = 2∫_{−π/2}^{π/2} ∫₀^(2 cos θ) √(4 − r²) r dr dθ = (16/3)(π − 4/3) ≈ **9,64**. {{neden: Kutupsal sınırlarda simetri kullanıp değişken dönüşümüyle integrali al}}

## 5. Gauss integrali

I = ∫_{−∞}^{∞} e^(−x²) dx. I² = ∬_{ℝ²} e^(−(x²+y²)) dA = ∫₀^(2π) ∫₀^∞ e^(−r²) r dr dθ = 2π · (1/2) = π ⇒ **I = √π**. {{neden:  ¦ İntegralin karesini çift integral yapıp kutupsal koordinatlarda değerlendir ¦ Pozitif integralin değerini elde etmek için karekök al}}

Sonuç: standart normal dağılımın yoğunluğu (1/√(2π)) e^(−x²/2)'nin integrali 1'dir.

## 6. Kütle ve kütle merkezi

- Yarıçapı a, yoğunluğu ρ = r (merkezden uzaklık) olan diskin kütlesi: ∫₀^(2π) ∫₀^a r · r dr dθ = **2πa³/3**.
- Yarıçapı a olan homojen yarım dairenin (y ≥ 0) kütle merkezi: x̄ = 0 (simetri), **ȳ = 4a/(3π)**.

## Sınavda nasıl çıkar?

- Kartezyen integrali kutupsala çevirme (bölge + integrand + r çarpanı).
- Disk, halka, kaydırılmış daire, kardioid bölgelerinde alan ve integral.
- Paraboloit, koni, küre arası hacimler.
- Gauss integrali; kütle ve kütle merkezi.
