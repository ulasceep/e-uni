export const metadata = { title: "KVKK Aydınlatma Metni · e-üni" };

const bolumler: [string, string[]][] = [
  ["Veri sorumlusu", ["e-üni (\"Platform\"), 6698 sayılı Kişisel Verilerin Korunması Kanunu (\"KVKK\") kapsamında veri sorumlusudur. [Şirket unvanı, adresi ve MERSİS numarası buraya eklenecektir.]"]],
  ["İşlenen kişisel veriler", [
    "Kimlik: ad, soyad, doğum yılı, T.C. Kimlik Numarası.",
    "İletişim: e-posta adresi; ödeme sırasında telefon ve fatura adresi.",
    "Eğitim: üniversite, bölüm, sınıf.",
    "Kullanım: çözülen sınavlar, cevaplar ve sonuçlar; sınav takvimi ve çalışma planı.",
    "Yüklediğin içerik: e-üni Asistan'a yüklediğin notlar, PDF'ler ve fotoğraflar ile Kampüs'te paylaştığın gönderi, cevap ve puanlar.",
    "İşlem güvenliği: oturum bilgileri, IP adresi.",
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
    "T.C. Kimlik Numaran, ad, soyad ve doğum yılınla birlikte yalnızca kayıt sırasında doğrulama amacıyla Nüfus ve Vatandaşlık İşleri Genel Müdürlüğü'nün (NVİ) kimlik doğrulama servisine iletilir.",
    "Numaranın kendisi sistemimizde saklanmaz; yalnızca aynı kişinin ikinci hesap açmasını önlemek için geri döndürülemez şekilde şifrelenmiş bir özeti (HMAC) tutulur.",
  ]],
  ["Kampüs paylaşımları", [
    "Kampüs'te paylaştıkların yalnızca aynı üniversitedeki üyelere, adının ilk hâli ve soyadının baş harfiyle (ör. “Mehmet D.”) gösterilir; tam adın, e-postan ve diğer bilgilerin gösterilmez.",
    "Paylaşımlarını istediğin zaman silebilirsin; hesabını sildiğinde tüm paylaşımların da silinir.",
  ]],
  ["Aktarım", [
    "Veriler; barındırma ve veritabanı hizmeti (Vercel, Supabase), ödeme hizmeti (PayTR), kimlik doğrulama için NVİ ve yapay zeka hizmeti (Anthropic) ile amaçla sınırlı olarak paylaşılır.",
    "Yapay zeka hizmetine yalnızca işlenmesi gereken içerik (sınav cevapların ya da e-üni Asistan'a yüklediğin notlar) gönderilir; kimlik bilgilerin gönderilmez.",
    "Barındırma, veritabanı ve yapay zeka hizmet sağlayıcılarının sunucuları yurt dışındadır. Bu aktarım KVKK m.9 kapsamında [standart sözleşme / açık rıza — hukukçu ile belirlenecek] dayanağıyla yapılır.",
  ]],
  ["Hukuki sebep", ["KVKK m.5/2-c (sözleşmenin kurulması/ifası), m.5/2-ç (hukuki yükümlülük), m.5/2-f (meşru menfaat) ve gerekli hâllerde açık rızan."]],
  ["Hakların", ["KVKK m.11 uyarınca verilerinin işlenip işlenmediğini öğrenme, düzeltilmesini veya silinmesini isteme, itiraz etme ve zararın giderilmesini talep etme haklarına sahipsin. Başvuruların için: [iletişim e-postası]."]],
];

export default function KvkkSayfasi() {
  return (
    <div className="kapsayici max-w-3xl py-12">
      <h1 className="baslik text-4xl">KVKK Aydınlatma Metni</h1>
      <p className="mt-3 rounded-2xl bg-limon px-4 py-2.5 text-sm text-limon-koyu">Bu metin bir taslaktır; yayına almadan önce bir hukukçuya kontrol ettirilmeli ve köşeli parantezli alanlar doldurulmalıdır.</p>
      {bolumler.map(([b, p]) => (
        <section key={b} className="mt-8">
          <h2 className="baslik text-xl">{b}</h2>
          {p.length > 1 ? <ul className="mt-2 list-disc space-y-1 pl-5 text-slate-700">{p.map((x) => <li key={x}>{x}</li>)}</ul> : <p className="mt-2 text-slate-700">{p[0]}</p>}
        </section>
      ))}
    </div>
  );
}
