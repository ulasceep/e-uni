import Link from "next/link";
import type { Metadata } from "next";
import AltMenu, { DERS_MENUSU } from "@/components/AltMenu";
import Ikon from "@/components/Ikon";
import { tumDersler } from "@/lib/depo";
import { erisimVarMi, profilGerekli, tlYaz } from "@/lib/uyelik";
import { type CanliDers, canliFiyatKurus, hocaGetir, katildigimDersler, tarihSaat, yaklasanCanliDersler } from "@/lib/canliDers";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Canlı dersler · e-üni" };

function DersSatiri({ d, dersAdi, kayitli }: { d: CanliDers; dersAdi: string; kayitli: boolean }) {
  const bitti = new Date(d.baslangic).getTime() + d.sureDk * 60_000 < Date.now();
  const kalan = d.kapasite - d.katilimci;
  return (
    <li>
      <Link href={`/canli/${d.id}`} className="kart flex flex-col gap-3 transition hover:border-mavi-200 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <p className="text-sm text-slate-500">{dersAdi}</p>
          <p className="mt-0.5 font-bold">{d.baslik}</p>
          <p className="mt-1 text-sm text-slate-600">{d.hocaAdi} · {d.hocaKurum}</p>
        </div>
        <div className="shrink-0 text-sm sm:text-right">
          <p className="font-semibold tabular-nums">{tarihSaat(d.baslangic)}</p>
          <p className="mt-0.5 text-slate-500">
            {d.durum === "iptal" ? "İptal edildi" : bitti ? "Bitti" : kayitli ? "Kayıtlısın" : kalan > 0 ? `${d.sureDk} dk · ${kalan} yer kaldı` : "Kontenjan doldu"}
          </p>
        </div>
      </Link>
    </li>
  );
}

export default async function CanliDerslerSayfasi() {
  const oturum = await profilGerekli("/canli");
  const [yaklasan, kayitlarim, fiyat, dersler, hoca] = await Promise.all([
    yaklasanCanliDersler(oturum.profil.bolumId), katildigimDersler(oturum.kullaniciId), canliFiyatKurus(), tumDersler(), hocaGetir(oturum.kullaniciId),
  ]);
  const dersAdi = new Map(dersler.map((d) => [d.id, d.ad]));
  const kayitliIdler = new Set(kayitlarim.map((d) => d.id));
  const uye = erisimVarMi(oturum);

  return (
    <div className="kapsayici py-12">
      <AltMenu ogeler={DERS_MENUSU} aktif="/canli">
        <h1 className="baslik text-4xl">Canlı dersler</h1>
        <p className="mt-2 max-w-2xl text-slate-600">
          Bölümünün derslerini akademisyenlerden canlı dinle, sorularını o an sor.
          {fiyat > 0 && <> Her ders {tlYaz(fiyat)}.</>}
        </p>
        {!uye && (
          <p className="mt-4 max-w-2xl rounded-2xl bg-mavi-100 px-4 py-3 text-sm text-mavi-700">
            Canlı derslere paketi olan öğrenciler kaydolabilir. <Link href="/uyelik" className="font-bold underline">Paketlere göz at</Link>
          </p>
        )}

        {kayitlarim.length > 0 && (
          <section className="mt-8">
            <h2 className="text-lg font-bold">Kaydolduğun dersler</h2>
            <ul className="mt-3 space-y-3">
              {kayitlarim.map((d) => <DersSatiri key={d.id} d={d} dersAdi={dersAdi.get(d.dersId) ?? ""} kayitli />)}
            </ul>
          </section>
        )}

        <section className="mt-8">
          <h2 className="text-lg font-bold">Yaklaşan dersler</h2>
          {yaklasan.filter((d) => !kayitliIdler.has(d.id)).length ? (
            <ul className="mt-3 space-y-3">
              {yaklasan.filter((d) => !kayitliIdler.has(d.id)).map((d) => <DersSatiri key={d.id} d={d} dersAdi={dersAdi.get(d.dersId) ?? ""} kayitli={false} />)}
            </ul>
          ) : (
            <div className="kart mt-3 text-center">
              <Ikon ad="video" boyut={28} className="mx-auto text-slate-400" />
              <p className="mt-2 font-semibold">Bölümün için planlanmış canlı ders yok</p>
              <p className="mt-1 text-sm text-slate-600">Yeni ders açıldığında burada görünecek.</p>
            </div>
          )}
        </section>

        <p className="mt-10 text-sm text-slate-500">
          {hoca?.durum === "onayli"
            ? <Link href="/hoca" className="font-semibold text-mavi-600 underline">Hoca paneline git</Link>
            : <>Akademisyen misin? <Link href="/hoca" className="font-semibold text-mavi-600 underline">Canlı ders vermek için başvur</Link></>}
        </p>
      </AltMenu>
    </div>
  );
}
