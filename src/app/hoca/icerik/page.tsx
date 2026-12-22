import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import Ikon from "@/components/Ikon";
import NotGosterici from "@/components/NotGosterici";
import Yol from "@/components/Yol";
import { hocaGetir } from "@/lib/canliDers";
import { bolumDersleri, icerikKimligi, mufredatGetir, mufredatliDersIdleri } from "@/lib/depo";
import { hocaOnaylari, onayGecerli } from "@/lib/haftaOnayi";
import { profilGerekli } from "@/lib/uyelik";
import OnayFormu from "./OnayFormu";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Ders notlarını kontrol et · e-üni", robots: { index: false } };

export default async function HocaIcerik({ searchParams }: { searchParams: Promise<{ ders?: string; hafta?: string }> }) {
  const oturum = await profilGerekli("/hoca/icerik");
  const hoca = await hocaGetir(oturum.kullaniciId);
  if (hoca?.durum !== "onayli") redirect("/hoca");
  const { ders: dersId, hafta: haftaMetni } = await searchParams;
  const [tumu, hazir, onaylar] = await Promise.all([bolumDersleri(hoca.bolumId), mufredatliDersIdleri(), hocaOnaylari(hoca.kullaniciId)]);
  const dersler = tumu.filter((d) => hazir.has(d.id));
  const ders = dersler.find((d) => d.id === dersId);
  const haftalar = ders ? ((await mufredatGetir(ders.id))?.haftalar ?? []).filter((h) => h.not) : [];
  const hafta = haftalar.find((h) => h.hafta === Number(haftaMetni));
  const kayit = (h: number) => onaylar.get(`${icerikKimligi(ders!.id)}:${h}`);

  return (
    <div className="kapsayici max-w-4xl py-12">
      <Yol parcalar={[{ ad: "Hoca paneli", href: "/hoca" }, { ad: "Ders notları", href: "/hoca/icerik" }, ...(ders ? [{ ad: ders.ad, href: `/hoca/icerik?ders=${ders.id}` }] : []), ...(hafta ? [{ ad: `${hafta.hafta}. hafta` }] : [])]} />
      {!ders ? (
        <>
          <h1 className="baslik mt-3 text-4xl">Ders notlarını kontrol et</h1>
          <p className="mt-2 text-slate-600">Uzmanı olduğun dersi seç. Onayladığın haftada öğrenciler “Bu notu akademisyen kontrol etti” yazısını görür.</p>
          {dersler.length === 0 ? <p className="mt-6 text-slate-600">Bölümünün hazır ders notu henüz yok.</p> : (
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {dersler.map((d) => <li key={d.id}><Link href={`/hoca/icerik?ders=${d.id}`} className="kart block p-4 font-bold transition-colors hover:border-mavi-300">{d.ad}</Link></li>)}
            </ul>
          )}
        </>
      ) : !hafta ? (
        <>
          <h1 className="baslik mt-3 text-4xl">{ders.ad}</h1>
          {haftalar.length === 0 && <p className="mt-6 text-slate-600">Bu dersin notları henüz hazır değil.</p>}
          <ul className="mt-6 space-y-2">
            {haftalar.map((h) => {
              const k = kayit(h.hafta);
              return (
                <li key={h.hafta}>
                  <Link href={`/hoca/icerik?ders=${ders.id}&hafta=${h.hafta}`} className="kart flex items-center gap-3 p-4 transition-colors hover:border-mavi-300">
                    <span className="min-w-0 flex-1 font-semibold">{h.hafta}. {h.baslik}</span>
                    {k && (onayGecerli(k, h.not!)
                      ? <span className="etiket shrink-0 bg-nane text-nane-koyu"><Ikon ad="onay" boyut={14} className="mr-1" />Onayladın</span>
                      : <span className="etiket shrink-0 bg-limon text-limon-koyu">Not değişti, yeniden bak</span>)}
                  </Link>
                </li>
              );
            })}
          </ul>
        </>
      ) : (
        <>
          <h1 className="baslik mt-3 text-3xl">{hafta.baslik}</h1>
          <article className="kart mt-6 p-6 sm:p-10"><NotGosterici md={hafta.not!} /></article>
          <OnayFormu key={hafta.hafta} dersId={ders.id} hafta={hafta.hafta} onayli={onayGecerli(kayit(hafta.hafta), hafta.not!)} adGoster={kayit(hafta.hafta)?.adGoster ?? false} ad={`${hoca.unvan} ${hoca.ad} ${hoca.soyad}, ${hoca.kurum}`} />
        </>
      )}
    </div>
  );
}
