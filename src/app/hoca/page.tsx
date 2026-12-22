import type { Metadata } from "next";
import Link from "next/link";
import Ikon from "@/components/Ikon";
import { bolumDersleri, bolumGetir, tumBolumler } from "@/lib/depo";
import { profilGerekli, tlYaz } from "@/lib/uyelik";
import { siteAyarlari } from "@/lib/siteAyarlari";
import { HOCA_PAY_ORANI, UNVANLAR, canliFiyatKurus, hocaDersleri, hocaGetir, hocaHakedisleri, tarihSaat } from "@/lib/canliDers";
import HocaBasvuruFormu from "./HocaBasvuruFormu";
import HocaPaneli, { type HocaDersi } from "./HocaPaneli";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Hoca paneli · e-üni", robots: { index: false } };

export default async function HocaSayfasi() {
  const oturum = await profilGerekli("/hoca");
  const hoca = await hocaGetir(oturum.kullaniciId);

  if (hoca?.durum === "onayli") {
    const [dersler, liste, bolum, hakedis] = await Promise.all([bolumDersleri(hoca.bolumId), hocaDersleri(hoca.kullaniciId), bolumGetir(hoca.bolumId), hocaHakedisleri(hoca.kullaniciId).catch(() => [])]);
    const dersAdi = new Map(dersler.map((d) => [d.id, d.ad]));
    const simdi = Date.now();
    const satirlar: HocaDersi[] = liste.map((d) => {
      const bas = new Date(d.baslangic).getTime();
      return {
        id: d.id, baslik: d.baslik, dersAdi: dersAdi.get(d.dersId) ?? "", tarih: tarihSaat(d.baslangic), sureDk: d.sureDk, kapasite: d.kapasite,
        katilimci: d.katilimci, baglanti: d.baglanti, durum: d.durum, pay: tlYaz(d.payKurus),
        asama: bas > simdi ? "yaklasan" : bas + d.sureDk * 60_000 > simdi ? "suruyor" : "bitti",
      };
    });
    const toplamPay = hakedis.reduce((t, h) => t + h.payKurus, 0);
    const odenen = hakedis.reduce((t, h) => t + h.odenenKurus, 0);
    const ayAdi = (ay: string) => new Date(`${ay}-15T12:00:00Z`).toLocaleDateString("tr-TR", { month: "long", year: "numeric" });
    return (
      <div className="kapsayici max-w-4xl py-12">
        <h1 className="baslik text-4xl">Hoca paneli</h1>
        <p className="mt-2 text-slate-600">{hoca.unvan} {hoca.ad} {hoca.soyad} · {bolum?.ad}</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="kart"><p className="text-sm text-slate-500">Toplam payın</p><p className="mt-1 text-2xl font-bold tabular-nums">{tlYaz(toplamPay)}</p><p className="text-xs text-slate-500">Ders ücretinin %{HOCA_PAY_ORANI}&apos;i · iptal ve iadeler hariç</p></div>
          <div className="kart"><p className="text-sm text-slate-500">Sana ödenen</p><p className="mt-1 text-2xl font-bold tabular-nums">{tlYaz(odenen)}</p><p className="text-xs text-slate-500">Banka havalesiyle</p></div>
          <div className="kart"><p className="text-sm text-slate-500">Ödenmeyi bekleyen</p><p className="mt-1 text-2xl font-bold tabular-nums">{tlYaz(Math.max(0, toplamPay - odenen))}</p><p className="text-xs text-slate-500">Ödemeler ay sonunda yapılır</p></div>
        </div>
        {hakedis.length > 0 && (
          <section className="kart mt-4 overflow-x-auto">
            <h2 className="text-lg font-bold">Aylık hakediş</h2>
            <table className="mt-3 w-full min-w-[480px] text-left text-sm">
              <thead className="text-slate-500"><tr><th className="py-2 font-medium">Ay</th><th className="text-right font-medium">Ders</th><th className="text-right font-medium">Katılım</th><th className="text-right font-medium">Payın</th><th className="pl-3 text-right font-medium">Durum</th></tr></thead>
              <tbody>
                {hakedis.map((h) => (
                  <tr key={h.ay} className="border-t border-mavi-100">
                    <td className="py-2">{ayAdi(h.ay)}</td><td className="text-right tabular-nums">{h.ders}</td><td className="text-right tabular-nums">{h.katilim}</td>
                    <td className="text-right font-semibold tabular-nums">{tlYaz(h.payKurus)}</td>
                    <td className="pl-3 text-right">{h.kalanKurus > 0
                      ? <span className="etiket bg-limon text-limon-koyu">{h.odenenKurus > 0 ? `${tlYaz(h.kalanKurus)} bekliyor` : "Bekliyor"}</span>
                      : <span className="etiket bg-nane text-nane-koyu">Ödendi</span>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        )}
        <Link href="/hoca/icerik" className="kart mt-8 flex flex-wrap items-center gap-4 p-5 transition-colors hover:border-mavi-300">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-mavi-50 text-mavi-600"><Ikon ad="onay" boyut={24} /></span>
          <span className="min-w-0 flex-1">
            <span className="block font-bold text-mavi-900">Ders notlarını kontrol et</span>
            <span className="block text-sm text-slate-600">Bölümünün notlarını oku; doğruysa onayla, hata varsa düzeltme iste.</span>
          </span>
          <span className="btn-cerceve shrink-0 py-2 text-sm">Notlara git →</span>
        </Link>
        <div className="mt-8"><HocaPaneli dersler={dersler.map((d) => ({ id: d.id, ad: d.ad }))} liste={satirlar} /></div>
      </div>
    );
  }

  const fiyat = await canliFiyatKurus();
  return (
    <div className="kapsayici max-w-3xl py-12">
      <h1 className="baslik text-4xl">e-üni&apos;de canlı ders ver</h1>
      <p className="mt-2 text-slate-600">Bölümündeki öğrencilere kendi belirlediğin saatte canlı ders anlat.</p>
      <ul className="mt-6 space-y-2 text-sm text-slate-700">
        <li className="flex gap-2"><Ikon ad="onay" boyut={18} className="mt-0.5 shrink-0 text-mavi-600" />Yalnızca akademisyenler ders verebilir; başvurunu YÖK Akademik profilinden doğruluyoruz.</li>
        <li className="flex gap-2"><Ikon ad="onay" boyut={18} className="mt-0.5 shrink-0 text-mavi-600" />Ders ücretinin %{HOCA_PAY_ORANI}&apos;i senin{fiyat > 0 ? ` (ders başı ${tlYaz(fiyat)}, öğrenci başına ${tlYaz(Math.floor((fiyat * HOCA_PAY_ORANI) / 100))})` : ""}. Ödeme takvimi ve gereken belgeler onaydan sonra seninle konuşulur.</li>
        <li className="flex gap-2"><Ikon ad="onay" boyut={18} className="mt-0.5 shrink-0 text-mavi-600" />Dersi kendi Zoom, Google Meet ya da Teams bağlantınla verirsin; bağlantıyı yalnızca kaydolan öğrenciler görür.</li>
      </ul>

      <div className="mt-8">
        {hoca?.durum === "bekliyor" ? (
          <div className="kart">
            <Ikon ad="kumsaati" boyut={28} className="text-mavi-600" />
            <p className="mt-2 text-lg font-bold">Başvurun inceleniyor</p>
            <p className="mt-1 text-sm text-slate-600">{hoca.unvan} · {hoca.kurum}. Onaylanınca bu sayfa hoca paneline dönüşür.</p>
          </div>
        ) : hoca?.durum === "durduruldu" ? (
          <div className="kart">
            <p className="text-lg font-bold">Hoca hesabın durduruldu</p>
            {hoca.yonetimNotu && <p className="mt-1 text-sm text-slate-600">{hoca.yonetimNotu}</p>}
            {(await siteAyarlari()).eposta && <p className="mt-2 text-sm text-slate-600">Bilgi için {(await siteAyarlari()).eposta} adresine yazabilirsin.</p>}
          </div>
        ) : (
          <>
            {hoca?.durum === "reddedildi" && (
              <p className="mb-4 rounded-2xl bg-pembe px-4 py-3 text-sm text-pembe-koyu">
                Önceki başvurun onaylanmadı{hoca.yonetimNotu ? `: ${hoca.yonetimNotu}` : "."} Bilgilerini düzeltip yeniden gönderebilirsin.
              </p>
            )}
            <HocaBasvuruFormu unvanlar={UNVANLAR} bolumler={(await tumBolumler()).map((b) => ({ id: b.id, ad: b.ad })).sort((a, b) => a.ad.localeCompare(b.ad, "tr"))}
              ilk={hoca ? { unvan: hoca.unvan, kurum: hoca.kurum, bolumId: hoca.bolumId, kurumEposta: hoca.kurumEposta, yokProfil: hoca.yokProfil, ozgecmis: hoca.ozgecmis }
                : { unvan: "", kurum: oturum.profil.universite, bolumId: oturum.profil.bolumId, kurumEposta: "", yokProfil: "", ozgecmis: "" }} />
          </>
        )}
      </div>
    </div>
  );
}
