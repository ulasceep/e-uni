import type { Metadata } from "next";
import { tumBolumler, tumDersler } from "@/lib/depo";
import { adminGerekli, tlYaz } from "@/lib/uyelik";
import { HOCA_PAY_ORANI, canliFiyatKurus, hocaHakedisleri, iadeBekleyenler, tarihSaat, tumHocalar, yonetimCanliDersler } from "@/lib/canliDers";
import CanliYonetimi from "./CanliYonetimi";
import DersIptalButonu from "./DersIptalButonu";
import IadeButonu from "./IadeButonu";
import HocaOdemeButonu from "./HocaOdemeButonu";

export const metadata: Metadata = { title: "Canlı dersler · Yönetim · e-üni", robots: { index: false } };
export const dynamic = "force-dynamic";

const ayAdi = (ay: string) => new Date(`${ay}-15T12:00:00Z`).toLocaleDateString("tr-TR", { month: "long", year: "numeric" });

export default async function CanliYonetimSayfasi() {
  await adminGerekli();
  const hocalar = await tumHocalar().catch(() => null);
  if (!hocalar) return <p className="kart text-sm text-pembe-koyu">Tablo bulunamadı. Supabase SQL Editor&apos;da <b>22-guncelleme-canli-ders.sql</b> dosyasını çalıştırın.</p>;
  const [fiyat, dersler, hakedis, iadeler, bolumler, katalog] = await Promise.all([
    canliFiyatKurus(), yonetimCanliDersler(), hocaHakedisleri(), iadeBekleyenler(), tumBolumler(), tumDersler(),
  ]);
  const bolumAdi = new Map(bolumler.map((b) => [b.id, b.ad]));
  const dersAdi = new Map(katalog.map((d) => [d.id, d.ad]));
  const simdi = Date.now();
  const buAy = new Date().toLocaleDateString("sv-SE", { timeZone: "Europe/Istanbul" }).slice(0, 7);
  const bekleyenToplam = hakedis.reduce((t, h) => t + h.kalanKurus, 0);

  return (
    <div className="space-y-6">
      <CanliYonetimi
        fiyatTl={fiyat / 100}
        payOrani={HOCA_PAY_ORANI}
        hocalar={hocalar.map((h) => ({
          id: h.kullaniciId, ad: `${h.unvan} ${h.ad} ${h.soyad}`.trim(), eposta: h.eposta, kurum: h.kurum, kurumEposta: h.kurumEposta,
          bolum: bolumAdi.get(h.bolumId) ?? h.bolumId, yokProfil: h.yokProfil, ozgecmis: h.ozgecmis, durum: h.durum, not: h.yonetimNotu ?? "",
          tarih: new Date(h.basvuru).toLocaleDateString("tr-TR", { timeZone: "Europe/Istanbul", day: "numeric", month: "long" }),
        }))}
      />

      <section className="kart overflow-x-auto">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold">Hoca hakedişleri</h2>
            <p className="mt-1 text-sm text-slate-600">Ders tarihine göre ay ay; iptal edilen dersler ve iade edilen ödemeler hariç. Hocaya ödemeyi bankadan yap, sonra &quot;Ödendi&quot;ye bas.</p>
          </div>
          {bekleyenToplam > 0 && <p className="rounded-2xl bg-limon px-3 py-2 text-sm text-limon-koyu">Ödenmeyi bekleyen: <b className="tabular-nums">{tlYaz(bekleyenToplam)}</b></p>}
        </div>
        {hakedis.length ? (
          <table className="mt-4 w-full min-w-[760px] text-left text-sm">
            <thead className="text-slate-500"><tr><th className="py-2 font-medium">Ay</th><th className="font-medium">Hoca</th><th className="text-right font-medium">Ders</th><th className="text-right font-medium">Katılım</th><th className="text-right font-medium">Gelir</th><th className="text-right font-medium">Hocaya</th><th className="text-right font-medium">Ödenen</th><th className="pl-3 text-right font-medium">Durum</th></tr></thead>
            <tbody>
              {hakedis.map((h) => (
                <tr key={h.ay + h.hocaId} className="border-t border-mavi-100 align-top">
                  <td className="py-2">{ayAdi(h.ay)}{h.ay === buAy && <span className="block text-xs text-slate-500">Ay sürüyor</span>}</td><td>{h.hocaAdi}</td>
                  <td className="text-right tabular-nums">{h.ders}</td><td className="text-right tabular-nums">{h.katilim}</td>
                  <td className="text-right tabular-nums">{tlYaz(h.gelirKurus)}</td><td className="text-right font-semibold tabular-nums">{tlYaz(h.payKurus)}</td>
                  <td className="text-right tabular-nums">{h.odenenKurus ? tlYaz(h.odenenKurus) : "—"}</td>
                  <td className="pl-3 text-right">
                    {h.kalanKurus > 0
                      ? <><span className="mb-1 block whitespace-nowrap text-xs text-slate-500">Kalan {tlYaz(h.kalanKurus)}</span><HocaOdemeButonu hocaId={h.hocaId} ay={h.ay} kalan={tlYaz(h.kalanKurus)} hocaAdi={h.hocaAdi} /></>
                      : <span className="etiket bg-nane text-nane-koyu">Ödendi{h.sonOdeme && ` · ${new Date(h.sonOdeme).toLocaleDateString("tr-TR", { timeZone: "Europe/Istanbul", day: "numeric", month: "short" })}`}</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : <p className="mt-3 text-sm text-slate-500">Henüz ücretli katılım yok.</p>}
      </section>

      {iadeler.length > 0 && (
        <section className="kart overflow-x-auto">
          <h2 className="text-lg font-bold">İade bekleyenler</h2>
          <p className="mt-1 text-sm text-slate-600">İptal edilen derslere ya da aynı derse iki kez ödeme yapan öğrenciler. İadeyi PayTR panelinden sipariş numarasıyla yap, sonra &quot;İade edildi&quot;ye bas: kayıt listeden çıkar ve gelirden düşülür.</p>
          <table className="mt-4 w-full min-w-[640px] text-left text-sm">
            <thead className="text-slate-500"><tr><th className="py-2 font-medium">Öğrenci</th><th className="font-medium">Ders</th><th className="font-medium">Sipariş no</th><th className="text-right font-medium">Tutar</th><th /></tr></thead>
            <tbody>
              {iadeler.map((i, n) => (
                <tr key={n} className="border-t border-mavi-100">
                  <td className="py-2">{i.ogrenci}<span className="block text-xs text-slate-500">{i.eposta}</span></td><td>{i.ders}<span className="block text-xs text-slate-500">{i.neden}</span></td>
                  <td className="font-mono text-xs">{i.siparisNo ?? "—"}</td><td className="text-right tabular-nums">{tlYaz(i.tutarKurus)}</td>
                  <td className="pl-3 text-right">{i.siparisNo && <IadeButonu siparisNo={i.siparisNo} />}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      <section className="kart overflow-x-auto">
        <h2 className="text-lg font-bold">Dersler</h2>
        {dersler.length ? (
          <table className="mt-4 w-full min-w-[720px] text-left text-sm">
            <thead className="text-slate-500"><tr><th className="py-2 font-medium">Tarih</th><th className="font-medium">Ders</th><th className="font-medium">Hoca</th><th className="font-medium">Durum</th><th className="text-right font-medium">Katılım</th><th className="text-right font-medium">Gelir</th></tr></thead>
            <tbody>
              {dersler.map((d) => {
                const bitti = new Date(d.baslangic).getTime() + d.sureDk * 60_000 < simdi;
                return (
                  <tr key={d.id} className="border-t border-mavi-100 align-top">
                    <td className="py-2">{tarihSaat(d.baslangic)}</td>
                    <td><a href={`/canli/${d.id}`} className="font-semibold hover:underline">{d.baslik}</a><span className="block text-xs text-slate-500">{dersAdi.get(d.dersId)} · {bolumAdi.get(d.bolumId)}</span></td>
                    <td>{d.hocaAdi}</td>
                    <td>{d.durum === "iptal" ? "İptal" : bitti ? "Bitti" : "Yayında"}{d.durum === "yayinda" && new Date(d.baslangic).getTime() > simdi && <span className="block"><DersIptalButonu id={d.id} baslik={d.baslik} /></span>}</td>
                    <td className="text-right tabular-nums">{d.katilimci} / {d.kapasite}</td>
                    <td className="text-right tabular-nums">{tlYaz(d.gelirKurus)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        ) : <p className="mt-3 text-sm text-slate-500">Henüz canlı ders açılmadı.</p>}
      </section>
    </div>
  );
}
