import { goster, siteAyarlari } from "@/lib/siteAyarlari";
import YasalMetin from "@/components/YasalMetin";

export const dynamic = "force-dynamic";
export const metadata = { title: "KVKK Aydınlatma Metni · e-üni" };

const bolumlerOlustur = (a: Awaited<ReturnType<typeof siteAyarlari>>): [string, string[]][] => [
  ["Veri sorumlusu", [`e-üni ("Platform") işletmecisi ${goster(a.unvan, "Şirket unvanı")} (${goster(a.adres, "adres")}${a.mersis ? `, MERSİS ${a.mersis}` : ""}), 6698 sayılı Kişisel Verilerin Korunması Kanunu ("KVKK") kapsamında veri sorumlusudur.`]],
  ["İşlenen kişisel veriler", [
    "Kimlik: ad, soyad, doğum yılı, T.C. Kimlik Numarası; yabancı uyruklu öğrencilerde yabancı kimlik numarası ve doğum tarihi.",
    "İletişim: e-posta adresi; ödeme sırasında telefon ve fatura adresi.",
    "Sipariş: satın aldığın paket, tutar, ödeme sonucu, onayladığın sözleşme metni ve onay zamanı. Kart bilgilerin bize ulaşmaz.",
    "Açılış listesi: listeye katıldıysan e-posta adresin, üniversiten ve bölümün.",
    "Eğitim: üniversite, bölüm, sınıf.",
    "Ziyaret: açılan sayfa, geldiğin site, cihaz türü ve IP adresinden türetilip her gün değişen, kimliğini göstermeyen bir iz.",
    "Bildirimler: telefon ya da tarayıcı bildirimlerini açarsan cihazının bildirim adresi.",
    "Davet ve canlı ders: seni davet eden ya da davet ettiğin üye; kaydolduğun canlı dersler.",
    "Asistan: kişisel asistana yazdığın mesajlar.",
    "Akademisyen başvurusu: ad, unvan, kurum, kurum e-postası, akademik profil bağlantısı, özgeçmiş ve hakediş bilgileri.",
    "Kullanım: çözülen sınavlar, cevaplar ve sonuçlar; sınav takvimi ve çalışma planı; ders notunda “Takıldım” dediğin adımlar.",
    "Yüklediğin içerik: e-üni Asistan'a yüklediğin notlar, PDF'ler ve fotoğraflar ile Kampüs'te paylaştığın gönderi, cevap ve puanlar.",
    "İşlem güvenliği: oturum bilgileri, IP adresi, oturum açılan cihazın tarayıcı/işletim sistemi bilgisi (aynı anda en fazla 2 cihaz kuralı için).",
    "Pazarlama: siteye hangi kampanya bağlantısından geldiğin (ör. reklam adı); yalnızca istatistik amacıyla, çerez kullanılmadan kaydedilir.",
    "İletişim izni: duyuru e-postalarına izin verdiysen izin tarihi. İzni istediğin zaman Hesabım'dan ya da e-postadaki bağlantıdan geri alabilirsin.",
    "Anketler: bekleme listesi ve örnek ders anketleri kimliğinle ilişkilendirilmeden, üye memnuniyet anketi hesabınla ilişkili olarak saklanır; ürünü geliştirmek ve toplu istatistik çıkarmak için kullanılır.",
    "Çözüm kontrolü: yüklediğin çözüm fotoğrafı yapay zeka ile okunur ve saklanmaz; yalnızca okunan metin ve değerlendirme hesabınla ilişkili olarak tutulur. Fotoğrafta adının ya da numaranın görünmemesine dikkat et.",
    "Hocanın sınav tarzı: girdiğin soru sayıları ve ağırlıklı haftalar. Aynı okuldan en az 3 öğrenci girdiyse yalnızca ortalaması, kimin girdiği belirtilmeden diğer öğrencilere gösterilir.",
    "Soru kalitesi: sınav cevapların, soruların zorluğunu ve hatalı soruları bulmak için toplu olarak ölçülür.",
    "Sınav notun: takvimine eklediğin sınavın notunu girersen, not tahmininin isabetini ölçmek için saklanır. Girmek zorunlu değildir.",
    "İçerik bildirimi: hata ya da telif bildirirken yazdığın ad ve e-posta, yalnızca bildirimini sonuçlandırmak için kullanılır.",
    "Okul e-postası: doğrulama yaparsan adresin kendisi değil, yalnızca okulunun alan adı (ör. ogr.universite.edu.tr) ve geri çevrilemez şifreli izi saklanır.",
  ]],
  ["İşleme amaçları", [
    "Kimliğin doğrulanması ve her kişiye tek hesap açılmasının sağlanması,",
    "Üyelik sözleşmesinin kurulması ve ifası, ödemelerin alınması,",
    "Kişiye özel test, sınav ve ilerleme hizmetlerinin sunulması,",
    "Yüklediğin notlardan özet, ezber kartı ve örnek sınav hazırlanması,",
    "Kampüs'te öğrenciler arası paylaşımın sağlanması ve kurallara aykırı içeriğin denetlenmesi,",
    "Yasal yükümlülüklerin yerine getirilmesi ve bilgi güvenliğinin sağlanması.",
  ]],
  ["T.C. Kimlik Numarası", [
    "T.C. Kimlik Numaran (ya da yabancı kimlik numaran), ad, soyad ve doğum yılınla (yabancı uyruklularda doğum tarihinle) birlikte yalnızca ilk üyelik satın alımında doğrulama amacıyla Nüfus ve Vatandaşlık İşleri Genel Müdürlüğü'nün (NVİ) kimlik doğrulama servisine iletilir. Doğum günü ve ayı saklanmaz.",
    "Numaranın kendisi sistemimizde saklanmaz; yalnızca aynı kimliğin ikinci bir hesapta kullanılmasını önlemek için gizli anahtarla üretilen bir özeti (HMAC) tutulur.",
  ]],
  ["Kampüs paylaşımları", [
    "Kampüs'te paylaştıkların yalnızca aynı üniversitedeki üyelere, adının ilk hâli ve soyadının baş harfiyle (ör. “Mehmet D.”) gösterilir; tam adın, e-postan ve diğer bilgilerin gösterilmez.",
    "Paylaştığın fotoğraflardaki konum ve cihaz bilgileri (EXIF) yükleme sırasında otomatik olarak silinir; fotoğraflar yalnızca aynı üniversitedeki üyelere gösterilir.",
    "Paylaşımlarını istediğin zaman silebilirsin; hesabını sildiğinde tüm paylaşımların da silinir.",
  ]],
  ["Aktarım", [
    "Veriler; barındırma ve veritabanı hizmeti (Vercel, Supabase), ödeme hizmeti (PayTR), kimlik doğrulama için NVİ ve Türkiye'deki bağlantı sunucumuz, e-posta gönderim hizmeti (Resend), yapay zeka hizmeti (Anthropic) ve bildirimi açtıysan tarayıcının bildirim hizmeti ile amaçla sınırlı olarak paylaşılır.",
    "Yapay zeka hizmetine yalnızca işlenmesi gereken içerik (sınav cevapların, çözüm fotoğrafların, e-üni Asistan'a yüklediğin notlar, asistana yazdığın mesajlar ve ders başarı özetin) gönderilir; kimlik bilgilerin gönderilmez.",
    "Ders videosunu açtığında video, YouTube ya da Vimeo'dan yüklenir ve bu hizmetler IP adresini görür.",
    "Barındırma, veritabanı, e-posta, yapay zeka, bildirim ve video hizmeti sağlayıcılarının sunucuları yurt dışındadır; bu veriler KVKK m.9 kapsamında yurt dışına aktarılır.",
  ]],
  ["Saklama süreleri", [
    "Hesabın, sınavların, notların, paylaşımların ve mesajların: hesabın açık olduğu sürece. Hesabını sildiğinde silinir.",
    "Sipariş ve fatura kayıtları: hesabını silsen bile vergi, ticaret ve tüketici mevzuatının öngördüğü süre boyunca.",
    "Ziyaret kayıtları: 1 yıl.",
    "Açılış listesi: listeden çıktığında hemen, açılış haberi gönderildikten sonra en geç 90 gün içinde silinir.",
    "İçerik bildirimlerindeki ad ve e-posta: bildirim sonuçlandıktan sonra en geç 1 yıl içinde silinir.",
  ]],
  ["Çerezler", ["Yalnızca sitenin çalışması için gereken çerezler (oturum, görünüm ve açılış öncesi ekip girişi) kullanılır; reklam ya da takip çerezi yoktur."]],
  ["Hukuki sebep", ["KVKK m.5/2-c (sözleşmenin kurulması/ifası), m.5/2-ç (hukuki yükümlülük), m.5/2-f (meşru menfaat) ve gerekli hâllerde açık rızan."]],
  ["Hakların", [`KVKK m.11 uyarınca verilerinin işlenip işlenmediğini öğrenme, düzeltilmesini veya silinmesini isteme, itiraz etme ve zararın giderilmesini talep etme haklarına sahipsin. Başvuruların için: ${goster(a.eposta, "iletişim e-postası")}${a.kep ? ` ya da KEP: ${a.kep}` : ""}.`]],
];

export default async function KvkkSayfasi() {
  return <YasalMetin baslik="KVKK Aydınlatma Metni" bolumler={bolumlerOlustur(await siteAyarlari())} />;
}
