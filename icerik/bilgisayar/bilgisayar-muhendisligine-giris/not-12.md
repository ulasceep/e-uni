# Bilgi Güvenliğine Giriş

Parolanız ne kadar güçlü? Bir web sitesine girerken adres çubuğundaki kilit simgesi neyi garanti eder? "Hesabınız askıya alındı, hemen
tıklayın" e-postası neden tehlikelidir? Bu hafta güvenliğin temel hedeflerini (**CIA üçlüsü**), tehdit türlerini, **simetrik ve asimetrik
şifrelemeyi**, **özet (hash)** fonksiyonlarını, parola güvenliğini sayısal olarak (**parola uzayı**) ve kimlik doğrulama yöntemlerini öğreniyoruz.

## 1. CIA üçlüsü

| Hedef | Anlamı | İhlal örneği | Önlem |
|---|---|---|---|
| **Gizlilik** (Confidentiality) | Yalnızca yetkililer okuyabilir | Veri sızıntısı, dinleme | Şifreleme, erişim denetimi |
| **Bütünlük** (Integrity) | Veri izinsiz değiştirilemez | Not sisteminde notun değiştirilmesi | Hash, dijital imza |
| **Erişilebilirlik** (Availability) | Yetkililer gerektiğinde erişebilir | DDoS saldırısı, fidye yazılımı | Yedekleme, yedekli sunucular |

Ek kavramlar: **kimlik doğrulama** (kim olduğunu kanıtlama), **yetkilendirme** (neye erişebileceği), **inkâr edilemezlik**.

## 2. Tehditler

- **Virüs**: başka bir programa yapışıp onunla çalışır. **Solucan (worm)**: kendi kendine ağda yayılır.
- **Truva atı**: yararlı görünüp zararlı iş yapar. **Fidye yazılımı**: dosyaları şifreleyip fidye ister.
- **Casus yazılım**, **tuş kaydedici**, **arka kapı**, **botnet** (ele geçirilmiş bilgisayar ağı; DDoS'ta kullanılır).
- **Sosyal mühendislik**: insanı kandırma. **Oltalama (phishing)**: sahte e-posta/site ile parola çalma; hedefli olanı "spear phishing".
- **Ortadaki adam (MITM)**: iletişimin arasına girip dinleme/değiştirme (güvensiz Wi-Fi).
- **SQL enjeksiyonu**: girdiye SQL kodu ekleme (11. hafta).

## 3. Şifreleme

**Düz metin** + **anahtar** → (şifreleme) → **şifreli metin**. Güvenlik algoritmanın gizliliğine değil **anahtarın gizliliğine** dayanmalıdır
(Kerckhoffs ilkesi).

**Klasik örnekler**:
- **Sezar**: her harf k kaydırılır. k = 3: MERHABA → PHUKDED (26 harfli İngiliz alfabesi). Yalnızca 25 anahtar ⇒ kaba kuvvetle anında kırılır; harf sıklığı analizi de işe yarar.
- **Vigenère**: anahtar kelimeyle değişen kaydırma. ATTACK + KEY → KXRKGI.
- **XOR**: şifreli = düz ⊕ anahtar; çözme yine ⊕ anahtar (x ⊕ k ⊕ k = x).

**Simetrik şifreleme**: aynı anahtarla şifreleme ve çözme (AES, DES). Hızlıdır; sorun **anahtar dağıtımıdır**.
n kişinin ikişerli gizli haberleşmesi için **n(n − 1)/2** anahtar (100 kişi ⇒ 4950).

**Asimetrik (açık anahtarlı) şifreleme**: her kişinin bir **açık** ve bir **gizli** anahtarı vardır (RSA, ECC).
- Gizlilik: alıcının **açık** anahtarıyla şifrele, yalnızca alıcı **gizli** anahtarıyla çözer.
- **Dijital imza**: gönderen kendi **gizli** anahtarıyla imzalar, herkes **açık** anahtarla doğrular ⇒ bütünlük + kimlik + inkâr edilemezlik.
- n kişi için toplam 2n anahtar. Yavaştır ⇒ pratikte (TLS) asimetrik yöntemle simetrik oturum anahtarı paylaşılır (**karma sistem**).

**Küçük RSA örneği**: p = 5, q = 11 ⇒ n = 55, φ = 40. e = 3, d = 27 (3 · 27 = 81 ≡ 1 mod 40). m = 7:
şifreli c = 7³ mod 55 = 343 mod 55 = **13**; çözme 13²⁷ mod 55 = **7**. (Gerçekte n 2048 bit ve üzeridir.) {{neden:  ¦ İki asalı çarparak n'yi, birer eksiklerini çarparak Euler totient değerini elde et ¦ φ ile aralarında asal e ve bunun mod φ tersi d'yi seç ¦ Mesajın e'nci kuvvetinin mod n kalanını alarak şifrele ¦ Şifreli metnin d'nci kuvvetinin mod n kalanıyla mesajı geri elde et}}

**Anahtar uzunluğu**: 56 bit DES, saniyede 10¹² denemeyle 2⁵⁶/10¹² ≈ 20 saatte kırılır; AES-128 için ≈ 10¹⁹ yıl.

## 4. Özet (hash) fonksiyonları ve parolalar

Hash: her uzunluktaki veriden **sabit uzunlukta** özet üretir (SHA-256 ⇒ 256 bit). Özellikler: **tek yönlü** (özetten veri bulunamaz),
**çakışmaya dayanıklı**, küçük değişiklik özeti tamamen değiştirir (çığ etkisi: "abc" ve "abd" özetleri tamamen farklı).
Kullanım: dosya bütünlüğü kontrolü, parola saklama, dijital imza.

**Parola saklama**: düz metin asla! **tuz (salt)** + yavaş özet fonksiyonu (bcrypt, Argon2). Tuz, aynı parolaların farklı özet
üretmesini sağlar ve hazır tabloları (gökkuşağı tabloları) işe yaramaz kılar.

**Parola uzayı** = Kᴸ (K: karakter kümesi büyüklüğü, L: uzunluk). Ortalama kırma süresi ≈ uzay / (2 · deneme hızı).

| Parola türü | Uzay | Saniyede 10¹⁰ denemeyle (en kötü) |
|---|---|---|
| 4 rakam PIN | 10⁴ | anında |
| 8 küçük harf | 26⁸ ≈ 2,1 · 10¹¹ | ~21 s |
| 8 karakter (95 yazdırılabilir) | 95⁸ ≈ 6,6 · 10¹⁵ | ~7,7 gün |
| 12 karakter harf+rakam (62) | 62¹² ≈ 3,2 · 10²¹ | ~10.000 yıl |

Entropi = L · log₂ K bit (95⁸ ⇒ ≈ 52,6 bit). **Uzunluk, karmaşıklıktan daha etkilidir.**

## 5. Kimlik doğrulama ve güvenli kullanım

Faktörler: **bildiğin** (parola, PIN), **sahip olduğun** (telefon, güvenlik anahtarı), **olduğun** (parmak izi, yüz).
**Çok faktörlü doğrulama (MFA)**: farklı türden en az iki faktör.

**HTTPS**: sertifika ile sunucunun kimliği doğrulanır, trafik şifrelenir; sitenin dürüst olduğunu değil, bağlantının şifreli ve doğru
alan adına olduğunu garanti eder. Güvenli kullanım: güncellemeler, parola yöneticisi, her sitede farklı parola, bağlantıları adres
çubuğunu kontrol ederek açma, **3-2-1 yedekleme** (3 kopya, 2 farklı ortam, 1'i başka yerde).

## Sınavda nasıl çıkar?

- CIA üçlüsü ve örnek olayları sınıflandırma; zararlı yazılım türleri.
- Sezar/Vigenère/XOR şifreleme-çözme; simetrik–asimetrik karşılaştırma, anahtar sayısı.
- Dijital imzada hangi anahtarın kullanıldığı; küçük RSA hesabı.
- Hash özellikleri, tuzlama; parola uzayı ve kırma süresi hesabı.
