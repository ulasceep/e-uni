import Link from "next/link";
import { KAMPUS_TURLERI, SINAV_ADLARI, type KampusGonderi } from "@/lib/kampus";
import { goreceliGun } from "@/lib/zaman";

export function YazarSatiri({ ad, sinif, tarih }: { ad: string; sinif: number; tarih: Date }) {
  return (
    <span className="flex flex-wrap items-center gap-x-1.5 text-xs text-slate-500">
      <span className="grid h-6 w-6 place-items-center rounded-full bg-gradient-to-br from-mavi-300 to-lila-koyu text-[10px] font-extrabold text-white" aria-hidden>{ad.slice(0, 1)}</span>
      <b className="font-semibold text-slate-700">{ad}</b>
      {sinif > 0 && <span>· {sinif}. sınıf</span>}
      <span>· {goreceliGun(tarih)}</span>
    </span>
  );
}

export default function GonderiKarti({ g }: { g: KampusGonderi }) {
  const t = KAMPUS_TURLERI[g.tur];
  return (
    <Link href={`/kampus/${g.id}`} className={`kart block p-5 transition hover:-translate-y-0.5 hover:shadow-kabarik ${g.gizli ? "opacity-60" : ""}`}>
      <div className="flex flex-wrap items-center gap-2">
        <span className={`etiket ${t.renk}`}>{t.ikon} {t.ad}</span>
        <span className="text-xs font-semibold text-mavi-600">{g.dersAd}</span>
        {g.tur === "sinav" && g.ek.sinav && <span className="etiket bg-mavi-50 text-slate-600">{SINAV_ADLARI[g.ek.sinav]}{g.ek.donem ? ` · ${g.ek.donem}` : ""}</span>}
        {g.cozuldu && <span className="etiket bg-nane text-nane-koyu">✓ Çözüldü</span>}
        {g.gizli && <span className="etiket bg-pembe text-pembe-koyu">Şikayet nedeniyle gizlendi</span>}
      </div>
      <h3 className="mt-2 text-lg font-bold text-mavi-900">{g.baslik}</h3>
      <p className="mt-1 line-clamp-2 whitespace-pre-line text-sm text-slate-600">{g.metin}</p>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <YazarSatiri ad={g.yazar.ad} sinif={g.yazar.sinif} tarih={g.olusturulma} />
        <span className="flex items-center gap-3 text-sm font-semibold text-slate-500">
          <span title={g.puan.sayi ? `${g.puan.sayi} kişi puan verdi` : "Henüz puan yok"} className="inline-flex items-center gap-1">
            <span className={g.puan.sayi ? "text-amber-400" : "text-mavi-200"}>★</span>
            {g.puan.ortalama !== null ? <>{g.puan.ortalama.toLocaleString("tr-TR", { minimumFractionDigits: 1 })} <span className="font-normal text-slate-400">({g.puan.sayi})</span></> : "—"}
          </span>
          <span title="Cevap">💬 {g.cevapSayisi}</span>
        </span>
      </div>
    </Link>
  );
}
