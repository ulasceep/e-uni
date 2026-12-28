import { goster, type SiteAyarlari } from "./siteAyarlari";
import { tlYaz } from "./uyelik";

/** Sözleşme ya da ön bilgilendirme metni değiştiğinde artırılır; her siparişle birlikte saklanır */
export const METIN_SURUMU = "2026-12-28";

export type Bolum = [baslik: string, paragraflar: string[]];

const satici = (a: SiteAyarlari) =>
  `${goster(a.unvan, "Şirket unvanı")}, ${goster(a.adres, "adres")}, ${goster(a.vergiDairesi, "vergi dairesi")} V.D. ${goster(a.vergiNo, "vergi no")}${a.mersis ? `, MERSİS ${a.mersis}` : ""}, e-posta: ${goster(a.eposta, "e-posta")}, telefon: ${goster(a.telefon, "telefon")}${a.kep ? `, KEP: ${a.kep}` : ""}`;

/** Ön bilgilendirme formu: ödeme düğmesinin hemen üstünde gösterilir (ödenecek tutar indirime göre ekranda eklenir) */
export function onBilgilendirme(a: SiteAyarlari, s: { urun: string; sure: string; canli: boolean }): Bolum[] {
  return [
    ["Satıcı", [satici(a)]],
    ["Hizmet", [s.urun]],
    ["Süre", [s.sure]],
    ["İfa", [s.canli ? "Ders, belirtilen tarih ve saatte çevrim içi yapılır; bağlantı ders sayfasında açılır." : "Üyelik ödeme onaylanınca hemen açılır, otomatik yenilenmez. Teslimat masrafı yoktur."]],
    ["Cayma hakkı", [s.canli
      ? "Ders başlamadan önce vazgeçebilirsin; ders başladığında cayma hakkın sona erer."
      : "Mesafeli Sözleşmeler Yönetmeliği m.15 uyarınca, onayınla hemen başlayan dijital hizmette cayma hakkı kullanılamaz."]],
    ["İade", [s.canli ? "Ders başlamadan önce vazgeçersen ya da ders iptal edilirse ücretin tamamı iade edilir." : a.iade]],
    ["Şikâyet ve itiraz", [`Şikâyetini ${goster(a.eposta, "e-posta")} adresine yazabilir, Tüketici Hakem Heyetlerine ve Tüketici Mahkemelerine başvurabilirsin.`]],
  ];
}

/** Mesafeli satış sözleşmesi. Sayfada güncel paketlerle, siparişte alıcının kendi bilgileriyle üretilir */
export function sozlesmeMaddeleri(a: SiteAyarlari, p: { alici: string; ucretler: string[] }): Bolum[] {
  return [
    ["1. Taraflar", [`Satıcı: ${satici(a)}. Alıcı: ${p.alici}`]],
    ["2. Konu", ["Alıcının seçtiği bölüme ait dijital eğitim içeriklerine (müfredat, örnek sınavlar, yapay zeka destekli değerlendirme ve notlar) süreli erişim hizmeti ya da alıcının kaydolduğu canlı derstir."]],
    ["3. Ücret ve süre", [...p.ucretler, "Süre ödemenin onaylandığı andan (aktif üyelik varsa onun bitişinden) itibaren başlar. Üyelik otomatik yenilenmez."]],
    ["4. Cayma hakkı", ["Mesafeli Sözleşmeler Yönetmeliği m.15/1-ğ uyarınca, elektronik ortamda anında ifa edilen hizmetlerde ve tüketiciye anında teslim edilen gayri maddi mallarda, alıcının onayıyla ifaya başlandığında cayma hakkı kullanılamaz."]],
    ["5. İade politikası", [a.iade]],
    ["6. Canlı ders", ["Canlı ders, ders sayfasında belirtilen tarih ve saatte çevrim içi yapılır; ücreti kayıttan önce aynı sayfada gösterilir. Alıcı ders başlamadan önce vazgeçerse ya da ders iptal edilirse ücretin tamamı iade edilir. Ders başladığında cayma hakkı sona erer. Canlı derste indirim kodu uygulanmaz."]],
    ["7. Kullanım koşulları", ["Hesap kişiseldir, başkasıyla paylaşılamaz; aynı anda en fazla 2 cihazda oturum açık kalabilir. Bölüm seçimi değiştirilemez. Dönemlik (yıllıktan kısa) paketler öğrencinin üyelik başladıktan sonra seçip onayladığı, paketin ders sınırı kadar dersin (dönemlik paket en fazla 8, Yaz Okulu paketi en fazla 4 ders) içeriğini açar; Yaz Okulu paketi yalnızca yaz aylarında (Haziran-Ağustos) satılır; İngilizce Hazırlık paketi bölüm derslerinden ayrıdır, bölüm derslerini açmaz ve içerikleri kademeli olarak eklenir; onaylanan ders seçimi paket süresince değiştirilemez. Yıllık paket bölümün tüm derslerini açar. Yapay zeka içerikleri hata içerebilir; resmi ders kaynaklarının yerine geçmez."]],
    ["8. Uyuşmazlık", ["Uyuşmazlıklarda Tüketici Hakem Heyetleri ve Tüketici Mahkemeleri yetkilidir."]],
  ];
}

const duz = (b: Bolum[]) => b.map(([ad, p]) => `${ad}\n${p.join("\n")}`).join("\n\n");

/** Alıcının onayladığı metnin tamamı: siparişle saklanır, makbuz e-postasıyla gönderilir */
export function siparisMetni(a: SiteAyarlari, s: { urun: string; sure: string; canli: boolean; tutarKurus: number; ad: string; eposta: string; telefon: string; adres: string }): string {
  const tutar = `${tlYaz(s.tutarKurus)} (KDV dahil)`;
  return [
    `ÖN BİLGİLENDİRME FORMU (metin sürümü ${METIN_SURUMU})`,
    duz([...onBilgilendirme(a, s), ["Ödenecek toplam tutar", [tutar]]]),
    "MESAFELİ SATIŞ SÖZLEŞMESİ",
    duz(sozlesmeMaddeleri(a, { alici: `${s.ad}, ${s.adres}, e-posta: ${s.eposta}, telefon: ${s.telefon}`, ucretler: [`${s.urun}: ${tutar}, ${s.sure}`] })),
  ].join("\n\n");
}
