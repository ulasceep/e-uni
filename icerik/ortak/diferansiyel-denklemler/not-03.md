# Homojen Denklemler

Bazı birinci mertebe denklemler doğrudan ayrılamaz ama sağ taraf yalnızca **y/x oranına** bağlıdır. Bu denklemler **y = vx** dönüşümüyle
ayrılabilir hâle gelir. Bu hafta homojen fonksiyon kavramını, dönüşüm yöntemini, homojene indirgenebilen (doğrusal kesirli)
denklemleri ve uygulamalarını işliyoruz.

> ⚠️ Buradaki "homojen" kavramı, doğrusal denklemlerdeki "homojen" (sağ taraf sıfır) kavramından **farklıdır**.

## 1. Homojen fonksiyon

f(x, y), her t için **f(tx, ty) = tⁿ f(x, y)** sağlıyorsa **n. dereceden homojendir**.
- x² + xy + y² ⇒ t²(x² + xy + y²) ⇒ derece 2.
- x³ + xy² ⇒ derece 3. √(x² + y²) ⇒ derece 1. (x + y)/(x − y) ⇒ derece 0.
- x² + y ⇒ homojen değil.

## 2. Homojen diferansiyel denklem

M(x, y)dx + N(x, y)dy = 0 denkleminde **M ve N aynı dereceden homojense** denklem homojendir. Eşdeğer: **y' = F(y/x)**
(sağ taraf 0. dereceden homojen).

## 3. Çözüm yöntemi: y = vx

y = vx ⇒ **y' = v + xv'**. Denklem: v + xv' = F(v) ⇒ **dv/(F(v) − v) = dx/x** (ayrılabilir). Çözüldükten sonra **v = y/x** konur.

**Örnek 1**: y' = (x + y)/x = 1 + y/x. v + xv' = 1 + v ⇒ xv' = 1 ⇒ v = ln|x| + C ⇒ **y = x ln|x| + Cx**.
(y(1) = 2 ⇒ C = 2 ⇒ y = x(ln x + 2).)

**Örnek 2**: y' = (x² + y²)/(xy) = 1/v + v. xv' = 1/v ⇒ v dv = dx/x ⇒ v²/2 = ln|x| + C ⇒ **y² = 2x² ln|x| + Cx²**.

**Örnek 3**: (x² + y²)dx − 2xy dy = 0 ⇒ y' = (x² + y²)/(2xy) = (1 + v²)/(2v).
xv' = (1 + v²)/(2v) − v = (1 − v²)/(2v) ⇒ 2v dv/(1 − v²) = dx/x ⇒ −ln|1 − v²| = ln|x| + C ⇒ (1 − v²)x = K ⇒
**x² − y² = Kx**.

**Örnek 4**: y' = y/x + tan(y/x). xv' = tan v ⇒ cot v dv = dx/x ⇒ ln|sin v| = ln|x| + C ⇒ **sin(y/x) = Cx**.

**Örnek 5**: y' = y/x + e^{−y/x}. xv' = e^{−v} ⇒ eᵛ dv = dx/x ⇒ **e^{y/x} = ln|x| + C**.

**Örnek 6**: y' = (y − x)/(y + x) = (v − 1)/(v + 1).
xv' = (v − 1)/(v + 1) − v = −(1 + v²)/(v + 1) ⇒ (v + 1)dv/(1 + v²) = −dx/x ⇒ (1/2)ln(1 + v²) + arctan v = −ln|x| + C ⇒
**(1/2)ln(x² + y²) + arctan(y/x) = C**.

**Örnek 7** (BDP): y' = (y² + 2xy)/x², y(1) = 1. y' = v² + 2v ⇒ xv' = v² + v ⇒ dv/(v(v + 1)) = dx/x ⇒
ln|v/(v + 1)| = ln|x| + C ⇒ v/(v + 1) = Kx. y(1) = 1 ⇒ v = 1 ⇒ K = 1/2 ⇒ v = x/(2 − x) ⇒ **y = x²/(2 − x)**.

> 💡 Bazen x = uy dönüşümü (dx/dy biçiminde) integralleri kolaylaştırır.

## 4. Homojene indirgenebilen denklemler (doğrusal kesirli)

**y' = (a₁x + b₁y + c₁)/(a₂x + b₂y + c₂)**.

**(a) Doğrular kesişiyorsa** (a₁b₂ − a₂b₁ ≠ 0): kesişim noktası (h, k) bulunur; **x = X + h, y = Y + k** ötelemesiyle sabitler yok olur
ve homojen denklem elde edilir: dY/dX = (a₁X + b₁Y)/(a₂X + b₂Y).

**Örnek 8**: y' = (x + y − 3)/(x − y − 1). x + y = 3, x − y = 1 ⇒ h = 2, k = 1.
dY/dX = (X + Y)/(X − Y) ⇒ v + Xv' = (1 + v)/(1 − v) ⇒ Xv' = (1 + v²)/(1 − v) ⇒ (1 − v)dv/(1 + v²) = dX/X ⇒
arctan v − (1/2)ln(1 + v²) = ln|X| + C ⇒ **arctan((y − 1)/(x − 2)) = ln√((x − 2)² + (y − 1)²) + C**.

**(b) Doğrular paralelse** (a₁b₂ − a₂b₁ = 0): **u = a₁x + b₁y** dönüşümü ⇒ ayrılabilir (2. hafta).

## 5. Bir uygulama

**Örnek 9**: y' = (y + √(x² + y²))/x (x > 0). xv' = √(1 + v²) ⇒ dv/√(1 + v²) = dx/x ⇒ ln(v + √(1 + v²)) = ln x + C ⇒
v + √(1 + v²) = Kx ⇒ **y + √(x² + y²) = Kx²**. (Işığı tek noktaya yansıtan ayna eğrisi — parabol — bu denklemden çıkar.)

## Sınavda nasıl çıkar?

- Bir fonksiyonun homojen olup olmadığını ve derecesini belirleme.
- Homojen denklemi y = vx ile çözme; BDP.
- Doğrusal kesirli denklemi öteleme veya u = ax + by ile çözme.
- Sonucu x ve y cinsinden geri yazma.
