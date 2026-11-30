import { aktifPaketler } from "@/lib/paketler";
import { tlYaz } from "@/lib/uyelik";
import { eksikAyarlar, goster, siteAyarlari } from "@/lib/siteAyarlari";

export const dynamic = "force-dynamic";

export const metadata = { title: "Mesafeli Satış Sözleşmesi · e-üni" };

export default async function Sozlesme() {
  const [paketler, a, eksik] = await Promise.all([aktifPaketler().catch(() => []), siteAyarlari(), eksikAyarlar()]);
  return (
    <div className="kapsayici max-w-3xl py-12">
      <h1 className="baslik text-4xl">Mesafeli Satış Sözleşmesi</h1>
      {eksik.length > 0 && <p className="mt-3 rounded-2xl bg-limon px-4 py-2.5 text-sm text-limon-koyu">Satıcı bilgileri henüz tamamlanmadı (Yönetim → Ayarlar).</p>}
      <div className="mt-8 space-y-6 text-slate-700">
        <section><h2 className="baslik text-xl">1. Taraflar</h2><p className="mt-2">Satıcı: {goster(a.unvan, "Şirket unvanı")}, {goster(a.adres, "adres")}, {goster(a.vergiDairesi, "vergi dairesi")} V.D. {goster(a.vergiNo, "vergi no")}{a.mersis ? `, MERSİS ${a.mersis}` : ""}, e-posta: {goster(a.eposta, "e-posta")}, telefon: {goster(a.telefon, "telefon")}{a.kep ? `, KEP: ${a.kep}` : ""}. Alıcı: Platforma üye olan ve ödeme yapan kişi.</p></section>
        <section><h2 className="baslik text-xl">2. Konu</h2><p className="mt-2">Alıcının seçtiği bölüme ait dijital eğitim içeriklerine (müfredat, örnek sınavlar, yapay zeka destekli değerlendirme ve notlar) süreli erişim hizmetidir.</p></section>
        <section><h2 className="baslik text-xl">3. Ücret ve süre</h2>
          <ul className="mt-2 list-disc pl-5">
            {paketler.map((p) => <li key={p.id}>{p.ad}: {tlYaz(p.fiyatKurus)} (KDV dahil), {p.gun} gün</li>)}
          </ul>
          <p className="mt-2">Süre ödemenin onaylandığı andan (aktif üyelik varsa onun bitişinden) itibaren başlar. Üyelik otomatik yenilenmez.</p>
        </section>
        <section><h2 className="baslik text-xl">4. Cayma hakkı</h2><p className="mt-2">Mesafeli Sözleşmeler Yönetmeliği m.15/1-ğ uyarınca, elektronik ortamda anında ifa edilen hizmetlerde ve tüketiciye anında teslim edilen gayri maddi mallarda, alıcının onayıyla ifaya başlandığında cayma hakkı kullanılamaz.</p></section>
        <section><h2 className="baslik text-xl">5. İade politikası</h2><p className="mt-2 whitespace-pre-line">{a.iade}</p></section>
        <section><h2 className="baslik text-xl">6. Kullanım koşulları</h2><p className="mt-2">Hesap kişiseldir, başkasıyla paylaşılamaz; aynı anda en fazla 2 cihazda oturum açık kalabilir. Bölüm seçimi değiştirilemez. Dönemlik (yıllıktan kısa) paketler öğrencinin üyelik başladıktan sonra seçip onayladığı, paketin ders sınırı kadar dersin (dönemlik paket en fazla 8, Yaz Okulu paketi en fazla 4 ders) içeriğini açar; Yaz Okulu paketi yalnızca yaz aylarında (Haziran-Ağustos) satılır; İngilizce Hazırlık paketi bölüm derslerinden ayrıdır, bölüm derslerini açmaz ve içerikleri kademeli olarak eklenir; onaylanan ders seçimi paket süresince değiştirilemez. Yıllık paket bölümün tüm derslerini açar. Yapay zeka içerikleri hata içerebilir; resmi ders kaynaklarının yerine geçmez.</p></section>
        <section><h2 className="baslik text-xl">7. Uyuşmazlık</h2><p className="mt-2">Uyuşmazlıklarda Tüketici Hakem Heyetleri ve Tüketici Mahkemeleri yetkilidir.</p></section>
      </div>
    </div>
  );
}
