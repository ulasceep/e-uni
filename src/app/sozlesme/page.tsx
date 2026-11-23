import { aktifPaketler } from "@/lib/paketler";
import { tlYaz } from "@/lib/uyelik";

export const dynamic = "force-dynamic";

export const metadata = { title: "Mesafeli Satış Sözleşmesi · e-üni" };

export default async function Sozlesme() {
  const paketler = await aktifPaketler().catch(() => []);
  return (
    <div className="kapsayici max-w-3xl py-12">
      <h1 className="baslik text-4xl">Mesafeli Satış Sözleşmesi</h1>
      <p className="mt-3 rounded-2xl bg-limon px-4 py-2.5 text-sm text-limon-koyu">Bu metin bir taslaktır; yayına almadan önce bir hukukçuya kontrol ettirilmeli ve köşeli parantezli alanlar doldurulmalıdır.</p>
      <div className="mt-8 space-y-6 text-slate-700">
        <section><h2 className="baslik text-xl">1. Taraflar</h2><p className="mt-2">Satıcı: [Şirket unvanı, adres, vergi dairesi/no, e-posta, telefon]. Alıcı: Platforma üye olan ve ödeme yapan kişi.</p></section>
        <section><h2 className="baslik text-xl">2. Konu</h2><p className="mt-2">Alıcının seçtiği bölüme ait dijital eğitim içeriklerine (müfredat, örnek sınavlar, yapay zeka destekli değerlendirme ve notlar) süreli erişim hizmetidir.</p></section>
        <section><h2 className="baslik text-xl">3. Ücret ve süre</h2>
          <ul className="mt-2 list-disc pl-5">
            {paketler.map((p) => <li key={p.id}>{p.ad}: {tlYaz(p.fiyatKurus)} (KDV dahil), {p.gun} gün</li>)}
          </ul>
          <p className="mt-2">Süre ödemenin onaylandığı andan (aktif üyelik varsa onun bitişinden) itibaren başlar. Üyelik otomatik yenilenmez.</p>
        </section>
        <section><h2 className="baslik text-xl">4. Cayma hakkı</h2><p className="mt-2">Mesafeli Sözleşmeler Yönetmeliği m.15/1-ğ uyarınca, elektronik ortamda anında ifa edilen hizmetlerde ve tüketiciye anında teslim edilen gayri maddi mallarda, alıcının onayıyla ifaya başlandığında cayma hakkı kullanılamaz. [İade politikası buraya eklenecektir.]</p></section>
        <section><h2 className="baslik text-xl">5. Kullanım koşulları</h2><p className="mt-2">Hesap kişiseldir, başkasıyla paylaşılamaz. Bölüm seçimi değiştirilemez. Yapay zeka içerikleri hata içerebilir; resmi ders kaynaklarının yerine geçmez.</p></section>
        <section><h2 className="baslik text-xl">6. Uyuşmazlık</h2><p className="mt-2">Uyuşmazlıklarda Tüketici Hakem Heyetleri ve Tüketici Mahkemeleri yetkilidir.</p></section>
      </div>
    </div>
  );
}
