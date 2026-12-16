import type { Metadata } from "next";
import { redirect } from "next/navigation";
import TemaSecici from "@/components/TemaSecici";
import AcikOturumlar from "@/components/AcikOturumlar";
import EpostaIzni from "@/components/EpostaIzni";
import OkulEposta from "@/components/OkulEposta";
import DavetKarti from "@/components/DavetKarti";
import { DAVET_ODUL_GUN, DAVET_ORAN, davetOzeti } from "@/lib/davet";
import { epostaHazirMi } from "@/lib/eposta";
import { acikOturumlar, EN_FAZLA_CIHAZ } from "@/lib/oturumlar";
import { oturumDurumu } from "@/lib/uyelik";
import { bolumGetir } from "@/lib/depo";
import { sql } from "@/lib/db";
import { girisGerekli } from "@/lib/uyelik";
import ProfilFormlari from "./ProfilFormlari";
import { enFazlaSinif } from "@/lib/sinif";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Hesabım · e-üni" };

export default async function ProfilSayfasi() {
  const o = await girisGerekli("/profil");
  if (!o.profil) redirect("/giris?hata=profil");
  const { oturumId } = await oturumDurumu();
  const [bolum, oturumlar, [ek], davet] = await Promise.all([
    bolumGetir(o.profil.bolumId),
    acikOturumlar(o.kullaniciId, oturumId).catch(() => []),
    // "Bölümüm listede yok" diyerek kayıt olanların yazdığı program adı
    sql()<{ bolum_ozel_ad: string | null; yabanci: boolean; kimlikli: boolean; eposta_izni: Date | null; okul_alan_adi: string | null; okul_dogrulama: Date | null }[]>`
      select bolum_ozel_ad, yabanci, tc_ozet is not null as kimlikli, eposta_izni, okul_alan_adi, okul_dogrulama from profiller where id = ${o.kullaniciId}`.catch(() => []),
    // Güncelleme SQL'i 21 kurulmadıysa kart gizlenir
    davetOzeti(o.kullaniciId).catch(() => null),
  ]);
  const bolumAdi = ek?.bolum_ozel_ad ? `${ek.bolum_ozel_ad} (listeye ekleniyor)` : bolum?.ad ?? "";
  return (
    <div className="kapsayici max-w-3xl py-12">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="baslik text-4xl">Hesabım</h1>
        <form action="/api/cikis" method="post">
          <button className="btn-cerceve py-2 text-sm">↪ Çıkış yap</button>
        </form>
      </div>
      <div className="kart mt-8">
        <p className="font-bold">Kimlik bilgileri</p>
        <dl className="mt-3 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
          {[["Ad soyad", `${o.profil.ad} ${o.profil.soyad}`], ["E-posta", o.eposta], ["Doğum yılı", o.profil.dogumYili ? String(o.profil.dogumYili) : "—"], [ek?.yabanci ? "Yabancı kimlik" : "T.C. Kimlik", ek?.kimlikli ? "✓ e-Devlet (NVİ) ile doğrulandı" : "İlk üyelik alımında doğrulanır"]].map(([k, v]) => (
            <div key={k}><dt className="text-slate-500">{k}</dt><dd className="font-semibold">{v}</dd></div>
          ))}
        </dl>
        <p className="mt-3 text-xs text-slate-500">Kimlik bilgileri değiştirilemez. Hata varsa destek ile iletişime geç.</p>
      </div>
      {davet && <DavetKarti {...davet} oran={DAVET_ORAN} odulGun={DAVET_ODUL_GUN} />}
      <TemaSecici />
      <OkulEposta alanAdi={ek?.okul_dogrulama ? ek.okul_alan_adi : null} hazir={epostaHazirMi()} />
      <EpostaIzni ilk={Boolean(ek?.eposta_izni)} />
      {oturumlar.length > 0 && <AcikOturumlar oturumlar={oturumlar.map((x) => ({ id: x.id, cihaz: x.cihaz, son: x.son.toISOString(), buCihaz: x.buCihaz }))} sinir={EN_FAZLA_CIHAZ} admin={o.profil.rol === "admin"} />}
      <ProfilFormlari universite={o.profil.universite} bolumAdi={bolumAdi} sinif={o.profil.sinif} enFazlaSinif={enFazlaSinif(bolum)} />
    </div>
  );
}
