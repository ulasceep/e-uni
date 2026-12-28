import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Ikon from "@/components/Ikon";
import { Uyari } from "@/components/FormKutusu";
import { dersGetir } from "@/lib/depo";
import { kimlikVarMi } from "@/lib/kimlik";
import { paytrHazirMi } from "@/lib/paytr";
import { adminMi, erisimVarMi, profilGerekli, tlYaz } from "@/lib/uyelik";
import { BAGLANTI_ONCE_DK, baglantiAcikMi, canliDersGetir, canliFiyatKurus, katildiMi, kayitEngeli, tarihSaat } from "@/lib/canliDers";
import OdemeFormu from "@/app/odeme/OdemeFormu";
import { siteAyarlari } from "@/lib/siteAyarlari";
import { onBilgilendirme } from "@/lib/sozlesme";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Canlı ders · e-üni", robots: { index: false } };

export default async function CanliDersSayfasi({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const oturum = await profilGerekli(`/canli/${id}`);
  const d = await canliDersGetir(id);
  const hocaMi = d?.hocaId === oturum.kullaniciId;
  if (!d) notFound();
  const [ders, kayitli, fiyat] = await Promise.all([dersGetir(d.dersId), katildiMi(d.id, oturum.kullaniciId), canliFiyatKurus()]);
  // Kayıtlı öğrenci, hoca sonradan durdurulsa da dersin sayfasını (iptal/iade bilgisini) görür
  if (!adminMi(oturum) && !hocaMi && !kayitli && (!d.hocaOnayli || d.bolumId !== oturum.profil.bolumId)) notFound();

  const gorebilir = kayitli || hocaMi || adminMi(oturum);
  const engel = gorebilir ? null : await kayitEngeli(oturum, d);
  const bas = new Date(d.baslangic).getTime();
  const bitti = bas + d.sureDk * 60_000 < Date.now();
  const acik = baglantiAcikMi(d);

  return (
    <div className="kapsayici max-w-5xl py-12">
      <Link href="/canli" className="text-sm font-semibold text-mavi-600 hover:underline">← Canlı dersler</Link>
      <p className="mt-4 text-sm text-slate-500">{ders?.ad ?? ""}</p>
      <h1 className="baslik text-3xl sm:text-4xl">{d.baslik}</h1>
      <p className="mt-2 text-slate-600">{d.hocaAdi} · {d.hocaKurum}</p>

      <div className="mt-8 grid gap-6 md:grid-cols-[minmax(0,1fr)_300px]">
        <div className="space-y-6">
          {d.aciklama && (
            <section className="kart">
              <h2 className="font-bold">Bu derste</h2>
              <p className="mt-2 whitespace-pre-line text-slate-700">{d.aciklama}</p>
            </section>
          )}
          <section className="kart">
            <h2 className="font-bold">Hoca</h2>
            <p className="mt-2 font-semibold">{d.hocaAdi}</p>
            <p className="text-sm text-slate-500">{d.hocaKurum}</p>
            <p className="mt-3 whitespace-pre-line text-sm text-slate-700">{d.hocaOzgecmis}</p>
          </section>

          {gorebilir ? (
            <section className="kart">
              <h2 className="font-bold">{hocaMi ? "Senin dersin" : kayitli ? "Kayıtlısın" : "Yönetici görünümü"}</h2>
              {d.durum === "iptal" ? (
                <p className="mt-2 text-sm text-slate-600">Bu ders iptal edildi. Ödediğin ücret iade edilecek.</p>
              ) : bitti ? (
                <p className="mt-2 text-sm text-slate-600">Ders bitti.</p>
              ) : acik ? (
                <>
                  <p className="mt-2 text-sm text-slate-600">Ders bağlantısı açıldı.</p>
                  <a href={d.baglanti} target="_blank" rel="noopener noreferrer" className="btn-ana mt-4">
                    <Ikon ad="video" boyut={18} />Derse katıl
                  </a>
                </>
              ) : (
                <p className="mt-2 text-sm text-slate-600">
                  Ders bağlantısı, ders başlamadan {BAGLANTI_ONCE_DK} dakika önce burada açılır. Zil menüsünden de hatırlatılacaksın.
                </p>
              )}
            </section>
          ) : engel ? (
            <section className="kart">
              <h2 className="font-bold">Kayıt</h2>
              <p className="mt-2 text-sm text-slate-600">{engel}</p>
              {!erisimVarMi(oturum) && <Link href="/uyelik" className="btn-ana mt-4">Paketlere göz at</Link>}
            </section>
          ) : (
            <section>
              <h2 className="mb-3 text-lg font-bold">Derse kaydol</h2>
              <OdemeFormu canli={d.id} hazir={paytrHazirMi()} kimlikGerekli={!(await kimlikVarMi(oturum.kullaniciId))}
                ad={oturum.profil.ad} soyad={oturum.profil.soyad} fiyatKurus={fiyat}
                onBilgi={onBilgilendirme(await siteAyarlari(), { urun: `Canlı ders: ${d.baslik}`, sure: `${tarihSaat(d.baslangic)}, ${d.sureDk} dakika`, canli: true })} />
            </section>
          )}
        </div>

        <aside className="kart order-first h-fit md:order-none">
          <dl className="space-y-3 text-sm">
            <div><dt className="text-slate-500">Tarih</dt><dd className="font-semibold">{tarihSaat(d.baslangic)}</dd></div>
            <div><dt className="text-slate-500">Süre</dt><dd className="font-semibold">{d.sureDk} dakika</dd></div>
            <div><dt className="text-slate-500">Kontenjan</dt><dd className="font-semibold tabular-nums">{d.katilimci} / {d.kapasite}</dd></div>
            {!gorebilir && fiyat > 0 && <div><dt className="text-slate-500">Ücret</dt><dd className="text-2xl font-bold">{tlYaz(fiyat)}</dd><p className="text-xs text-slate-500">KDV dahil</p></div>}
          </dl>
          {!gorebilir && !bitti && (
            <div className="mt-4"><Uyari tur="bilgi">Ders başlamadan önce vazgeçersen (bize yazman yeterli) ya da ders iptal edilirse ücretin iade edilir.</Uyari></div>
          )}
        </aside>
      </div>
    </div>
  );
}
