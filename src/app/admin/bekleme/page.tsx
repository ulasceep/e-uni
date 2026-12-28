import type { Metadata } from "next";
import { sql } from "@/lib/db";
import { katalogBolumleri } from "@/lib/katalog";
import AcilisEpostasi from "./AcilisEpostasi";
import { adminGerekli } from "@/lib/uyelik";

export const metadata: Metadata = { title: "Bekleme listesi · Yönetim · e-üni", robots: { index: false } };
export const dynamic = "force-dynamic";

const bolumAdi = new Map(katalogBolumleri.map((b) => [b.id, `${b.ad}${b.duzey === "onlisans" ? " (Önlisans)" : ""}`]));

export default async function BeklemeSayfasi() {
  await adminGerekli();
  const db = sql();
  const veri = await Promise.all([
    db<{ bolum: string; sayi: number }[]>`select bolum, count(*)::int as sayi from bekleme_listesi group by bolum order by sayi desc, bolum limit 50`,
    db<{ universite: string; sayi: number }[]>`select universite, count(*)::int as sayi from bekleme_listesi group by universite order by sayi desc, universite limit 50`,
    db<{ eposta: string; universite: string; bolum: string; olusturulma: Date }[]>`select eposta, universite, bolum, olusturulma from bekleme_listesi order by olusturulma desc limit 500`,
    db<{ sayi: number }[]>`select count(*)::int as sayi from bekleme_listesi where haber_verildi is null`,
  ]).catch(() => null);
  if (!veri) return <p className="kart text-sm text-pembe-koyu">Tablo bulunamadı. Supabase SQL Editor&apos;da <b>19-guncelleme-hata-bekleme.sql</b> dosyasını çalıştırın.</p>;
  const [bolumler, universiteler, kayitlar, [{ sayi: bekleyen }]] = veri;
  const toplam = bolumler.reduce((t, b) => t + b.sayi, 0);
  const Tablo = ({ baslik, satirlar }: { baslik: string; satirlar: { ad: string; sayi: number }[] }) => (
    <div className="kart">
      <h3 className="font-bold">{baslik}</h3>
      {satirlar.length === 0 ? <p className="mt-3 text-sm text-slate-600">Henüz kayıt yok.</p> : (
        <ol className="mt-3 space-y-1.5 text-sm">
          {satirlar.map((s) => (
            <li key={s.ad} className="flex justify-between gap-3"><span className="truncate">{s.ad}</span><span className="font-bold tabular-nums">{s.sayi}</span></li>
          ))}
        </ol>
      )}
    </div>
  );
  return (
    <div className="space-y-6">
      <div className="kart">
        <h2 className="baslik text-2xl">Açılış bekleme listesi</h2>
        <p className="mt-2 max-w-3xl text-sm text-slate-600">
          “Çok yakında” sayfasından katılanlar. Toplam <b className="tabular-nums">{toplam}</b> kişi. En çok beklenen bölümlerin dersleri önce hazırlanabilir;
          açılışta bu adreslere duyuru gönderilir (yalnızca açılış duyurusu için izin verdiler).
        </p>
      </div>
      <AcilisEpostasi bekleyen={bekleyen} />
      <div className="grid gap-6 lg:grid-cols-2">
        <Tablo baslik="En çok beklenen bölümler" satirlar={bolumler.map((b) => ({ ad: bolumAdi.get(b.bolum) ?? b.bolum, sayi: b.sayi }))} />
        <Tablo baslik="Üniversiteler" satirlar={universiteler.map((u) => ({ ad: u.universite, sayi: u.sayi }))} />
      </div>
      <div className="kart overflow-x-auto">
        <h3 className="font-bold">Son kayıtlar</h3>
        <table className="mt-3 w-full text-left text-sm">
          <thead className="text-slate-500"><tr><th className="py-1.5 pr-3 font-semibold">E-posta</th><th className="pr-3 font-semibold">Üniversite</th><th className="pr-3 font-semibold">Bölüm</th><th className="font-semibold">Tarih</th></tr></thead>
          <tbody className="divide-y divide-mavi-100">
            {kayitlar.map((k) => (
              <tr key={k.eposta}>
                <td className="py-1.5 pr-3">{k.eposta}</td><td className="pr-3">{k.universite}</td><td className="pr-3">{bolumAdi.get(k.bolum) ?? k.bolum}</td>
                <td className="whitespace-nowrap tabular-nums text-slate-500">{new Date(k.olusturulma).toLocaleDateString("tr-TR", { timeZone: "Europe/Istanbul" })}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
