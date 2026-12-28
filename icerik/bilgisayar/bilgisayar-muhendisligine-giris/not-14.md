# Mühendislik Etiği ve Meslek Hayatı (+ Final Tekrarı)

Bir bilgisayar mühendisinin yazdığı kod bir hastanenin cihazını, bir bankanın hesaplarını ya da milyonlarca kişinin kişisel verisini
yönetebilir. Teknik yetkinlik kadar **sorumluluk** da önemlidir. Bu hafta mühendislik etiği ilkelerini, fikri mülkiyet ve yazılım
**lisanslarını**, **kişisel verilerin korunmasını (KVKK)**, takım çalışması ve **proje yönetimini** (kritik yol) işliyor; son bölümde
dönemin tamamı için bir **final tekrarı** yapıyoruz.

## 1. Mühendislik etiği

Meslek kuruluşlarının (ör. ACM, IEEE) etik kodlarında öne çıkan ilkeler:
1. **Kamu yararı ve güvenliği** her şeyin önündedir.
2. **Dürüstlük**: yetkinliğin dışındaki işleri üstlenmemek, sonuçları çarpıtmamak, hataları gizlememek.
3. **Gizlilik ve mahremiyete saygı**.
4. **Fikri mülkiyete saygı**: lisanslara uymak, emeği kaynak göstermeden kullanmamak.
5. **Ayrımcılık yapmamak**, adil ve kapsayıcı sistemler tasarlamak.
6. **Yetkinliği sürdürmek**: sürekli öğrenmek.
7. **Çıkar çatışmasını** bildirmek.

**Etik ikilem çözümü için adımlar**: olguları belirle → paydaşları (kullanıcı, işveren, toplum) belirle → seçenekleri sırala →
her seçeneği ilkelere ve sonuçlarına göre değerlendir → karar ver ve gerekçelendir → (gerekirse) uygun kanaldan bildir.

Örnek: yöneticiniz, bilinen bir güvenlik açığını düzeltmeden ürünü teslim etmenizi istiyor. Kamu güvenliği ilkesi gereği risk yazılı
olarak raporlanmalı, kullanıcıya zarar verecek bir açık gizlenmemelidir.

## 2. Fikri mülkiyet, lisanslar ve açık kaynak

- **Telif hakkı**: yazılım (kaynak kod) eser olarak korunur; kopyalama/dağıtım izin gerektirir.
- **Patent**: buluş korunur (yazılımda tartışmalı). **Ticari marka**: ad ve logo. **Ticari sır**: gizli tutulan bilgi.
- **Lisans**: yazılımın kullanım koşullarını belirleyen sözleşme.

| Lisans | Tür | Temel koşul |
|---|---|---|
| **MIT, BSD** | İzin verici (permissive) | Telif bildirimini koru; kapalı kaynaklı ürüne dahil edilebilir |
| **Apache 2.0** | İzin verici | MIT'e ek olarak patent hakkı verir, değişiklikleri belirtmek gerekir |
| **GPL** | Copyleft (güçlü) | Türetilmiş yazılım **dağıtılırsa** kaynak kodu da GPL ile açılmalıdır |
| **LGPL** | Zayıf copyleft | Kütüphane olarak bağlanınca uygulama kapalı kalabilir |
| **AGPL** | Copyleft (en güçlü) | GPL gibidir; yazılım yalnızca ağ üzerinden hizmet olarak sunulsa bile değiştirilmiş kaynak kod kullanıcılara açılır |
| **Tescilli** | Kapalı | Kullanım sözleşmesi (EULA) ile sınırlı haklar |
| **Creative Commons** | İçerik (metin, görsel) | BY (atıf), SA (aynı lisans), NC (ticari olmayan), ND (değiştirme yok) |

> ⚠️ "İnternette bulunan kod serbesttir" yanlış bir varsayımdır. Lisansı olmayan kodun tüm hakları sahibine aittir.

## 3. Kişisel verilerin korunması (KVKK)

6698 sayılı **Kişisel Verilerin Korunması Kanunu**. **Kişisel veri**: kimliği belirli veya belirlenebilir kişiye ilişkin her bilgi
(ad, TC kimlik no, e-posta, IP adresi, konum). **Özel nitelikli veri**: sağlık, biyometrik, din, siyasi görüş vb. (daha sıkı koruma).

**Temel ilkeler**: hukuka ve dürüstlük kurallarına uygunluk; doğru ve güncel olma; **belirli, açık ve meşru amaç**; amaçla bağlantılı,
**sınırlı ve ölçülü** olma (veri en aza indirme); gerekli süre kadar saklama.

- **Veri sorumlusu**: verinin işlenme amacını ve yöntemini belirleyen kişi/kurum. **Veri işleyen**: onun adına işleyen.
- **Aydınlatma yükümlülüğü**: kimin, hangi amaçla, kime aktarılacağını bildirmek. **Açık rıza**: belirli konuya ilişkin, bilgilendirilmiş, özgür iradeyle.
- İlgili kişinin hakları: verisinin işlenip işlenmediğini öğrenme, düzeltme, silinmesini isteme.
- Teknik önlemler: şifreleme, erişim yetkilendirme, kayıt (log) tutma, anonimleştirme. AB'deki karşılığı **GDPR**.

**Tasarımda gizlilik (privacy by design)**: gizlilik sonradan değil, sistem tasarlanırken düşünülür (ör. yalnızca gereken alanları toplamak).

## 4. Takım çalışması ve proje yönetimi

- **Yazılım geliştirme süreçleri**: **şelale** (gereksinim → tasarım → kodlama → test → bakım; sıralı, değişikliğe kapalı) ve **çevik
  (Agile/Scrum)** (kısa yinelemeler/sprintler, sürekli geri bildirim, günlük toplantı).
- **Sürüm kontrolü (Git)**: değişiklik geçmişi, dallar, birleştirme, kod incelemesi.
- **İletişim kanalları**: n kişilik takımda n(n − 1)/2 ikili kanal (8 kişi ⇒ 28). Takım büyüdükçe iletişim yükü karesel artar.
- **Kritik yol yöntemi (CPM)**: görevlerin süreleri ve öncelik ilişkileriyle projenin en kısa süresi bulunur; kritik yoldaki görevler
  gecikirse proje gecikir, diğerlerinin **bolluğu (slack)** vardır.

Örnek: A(3), B(2; A'dan sonra), C(4; A'dan sonra), D(2; B ve C'den sonra), E(1; D'den sonra), F(5; A'dan sonra).
En erken bitişler: A 3, B 5, C 7, D 9, E 10, F 8 ⇒ proje **10 gün**, kritik yol **A–C–D–E**; B'nin bolluğu 2, F'nin bolluğu 2 gün.

## 5. Final tekrarı: dönemin özeti

| Hafta | Konu | Mutlaka bil |
|---|---|---|
| 1–2 | Mühendislik alanları, tarihçe | Nesiller (vakum tüp → transistör → entegre devre → mikroişlemci), Moore yasası |
| 3 | Donanım | von Neumann, getir-çöz-yürüt, CPU zamanı = IC · CPI / f, AMAT, Amdahl |
| 4 | Sayı sistemleri | Taban dönüşümleri, ⌈log₂ N⌉ bit, KB ↔ KiB, indirme süresi |
| 5 | Verinin temsili | 2'ye tümleyen, taşma, IEEE 754, UTF-8, görüntü/ses boyutu |
| 6 | Mantık | Kapılar, De Morgan, sadeleştirme, toplayıcılar |
| 7 | İşletim sistemleri | FCFS/SJF/SRTF/RR bekleme süreleri, sayfalama |
| 8 | Algoritmalar | Sözde kod izleme, ikili arama, sıralama, Big-O |
| 9 | Programlama dilleri | Derleyici–yorumlayıcı, paradigmalar, kod çıktısı, hata türleri |
| 10 | Ağlar | OSI/TCP-IP, TCP–UDP, alt ağ, gecikme |
| 11 | Veritabanları | PK/FK, SQL, GROUP BY, JOIN |
| 12 | Güvenlik | CIA, şifreleme, imza, hash, parola uzayı |
| 13 | Yapay zekâ | Öğrenme türleri, karışıklık matrisi ölçütleri |
| 14 | Etik ve meslek | Lisanslar, KVKK, kritik yol |

**Hızlı formül kartı**: n bit ⇒ 2ⁿ değer · 2'ye tümleyen aralığı −2ⁿ⁻¹ … 2ⁿ⁻¹ − 1 · host = 2^(32 − n) − 2 · iletim = L/R, yayılma = d/v ·
bekleme = dönüş − süre · parola uzayı Kᴸ · kesinlik TP/(TP + FP), duyarlılık TP/(TP + FN) · n(n − 1)/2 (bağlantı, anahtar, kanal).

## Sınavda nasıl çıkar?

- Etik ikilem vakasını ilkelere göre değerlendirme.
- Lisans seçimi ve uyumluluk (GPL kodu kapalı ürüne eklenebilir mi?).
- KVKK ilkeleri, kişisel veri / özel nitelikli veri ayrımı, açık rıza.
- Kritik yol ve bolluk hesabı; şelale–çevik karşılaştırması.
- Finalde: önceki haftaların hesap sorularının karması.
