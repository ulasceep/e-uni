import Link from "next/link";
import Ikon from "@/components/Ikon";
import { KAMPUS_TURLERI, SINAV_ADLARI, type KampusGonderi } from "@/lib/kampus";
import { goreceliGun } from "@/lib/zaman";

const AVATAR_RENKLERI = [
  "bg-mavi-100 text-mavi-700", "bg-nane text-nane-koyu", "bg-seftali text-seftali-koyu",
  "bg-pembe text-pembe-koyu", "bg-mavi-100 text-mavi-800", "bg-limon text-limon-koyu",
];

/** İsimden türeyen sabit renkli baş harf rozeti ("Mehmet D." → "MD") */
export function Avatar({ ad, boyut = "orta" }: { ad: string; boyut?: "kucuk" | "orta" | "buyuk" }) {
  let h = 0;
  for (const c of ad) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const harfler = ad.split(/\s+/).filter(Boolean).slice(0, 2).map((p) => p[0]).join("").toLocaleUpperCase("tr-TR");
  const olcu = { kucuk: "h-7 w-7 text-[11px]", orta: "h-10 w-10 text-sm", buyuk: "h-12 w-12 text-base" }[boyut];
  return <span aria-hidden className={`grid shrink-0 place-items-center rounded-full font-bold ${olcu} ${AVATAR_RENKLERI[h % AVATAR_RENKLERI.length]}`}>{harfler || "?"}</span>;
}

/** Yazar satırı (gönderi ayrıntısı ve cevaplarda) */
export function YazarSatiri({ ad, sinif, tarih, dogrulanmis = false }: { ad: string; sinif: number; tarih: Date; dogrulanmis?: boolean }) {
  return (
    <span className="flex items-center gap-2.5 text-xs text-slate-500">
      <Avatar ad={ad} boyut="kucuk" />
      <span className="flex flex-wrap items-center gap-x-1.5">
        <b className="text-sm font-bold text-slate-800">{ad}</b>
        {dogrulanmis && <span title="Okul e-postası doğrulanmış öğrenci" className="rounded-full bg-nane px-1.5 text-[10px] font-bold text-nane-koyu">✓ öğrenci</span>}
        {sinif > 0 && <span>· {sinif}. sınıf</span>}
        <span>· {goreceliGun(tarih)}</span>
      </span>
    </span>
  );
}

/** Akıştaki paylaşım kartı: yazar başlığı, içerik, altta etkileşim çubuğu. Kartın tamamı paylaşıma gider. */
export default function GonderiKarti({ g }: { g: KampusGonderi }) {
  const t = KAMPUS_TURLERI[g.tur];
  return (
    <article className={`kart group relative overflow-hidden p-0 transition hover:shadow-kabarik ${g.gizli ? "opacity-60" : ""}`}>
      <header className="flex items-start gap-3 px-5 pt-4">
        <Avatar ad={g.yazar.ad} />
        <div className="min-w-0 flex-1">
          <p className="flex flex-wrap items-center gap-x-1.5 text-sm">
            <b className="font-bold text-slate-800">{g.yazar.ad}</b>
            {g.yazar.dogrulanmis && <span title="Okul e-postası doğrulanmış öğrenci" className="rounded-full bg-nane px-1.5 text-[10px] font-bold text-nane-koyu">✓ öğrenci</span>}
          </p>
          <p className="text-xs text-slate-500">
            {g.yazar.sinif > 0 && <>{g.yazar.sinif}. sınıf · </>}{goreceliGun(g.olusturulma)} · <span className="font-semibold text-mavi-600"># {g.dersAd}</span>
          </p>
        </div>
        <span className={`etiket shrink-0 ${t.renk}`}><Ikon ad={t.ikon} boyut={14} />{t.ad}</span>
      </header>

      <div className="px-5 pb-4 pt-3">
        {(g.cozuldu || g.gizli || (g.tur === "sinav" && g.ek.sinav)) && (
          <div className="mb-2 flex flex-wrap gap-1.5">
            {g.tur === "sinav" && g.ek.sinav && <span className="etiket bg-mavi-50 text-slate-600">{SINAV_ADLARI[g.ek.sinav]}{g.ek.donem ? ` · ${g.ek.donem}` : ""}</span>}
            {g.cozuldu && <span className="etiket bg-nane text-nane-koyu">✓ Çözüldü</span>}
            {g.gizli && <span className="etiket bg-pembe text-pembe-koyu">Şikayet nedeniyle gizlendi</span>}
          </div>
        )}
        <h3 className="text-lg font-bold leading-snug text-mavi-900">
          {/* Kartın tamamını tıklanabilir yapan bağlantı */}
          <Link href={`/kampus/${g.id}`} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">{g.baslik}</Link>
        </h3>
        <p className="mt-1 line-clamp-3 whitespace-pre-line text-[15px] leading-relaxed text-slate-600">{g.metin}</p>
        {g.gorseller.length > 0 && (
          <div className={`mt-3 grid gap-1.5 overflow-hidden rounded-2xl ${g.gorseller.length > 1 ? "grid-cols-2" : "grid-cols-1"}`}>
            {g.gorseller.slice(0, 2).map((id, i) => (
              <span key={id} className="relative block">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/api/kampus/gorsel/${id}`} alt="" width={480} height={270} loading="lazy" className={`w-full object-cover ${g.gorseller.length > 1 ? "aspect-square" : "aspect-video"}`} />
                {i === 1 && g.gorseller.length > 2 && <span className="absolute inset-0 grid place-items-center bg-black/50 text-lg font-bold text-white">+{g.gorseller.length - 2}</span>}
              </span>
            ))}
          </div>
        )}
      </div>

      <footer className="flex items-center gap-5 border-t border-mavi-100 px-5 py-2.5 text-sm font-semibold text-slate-600">
        <span title={g.puan.sayi ? `${g.puan.sayi} kişi puan verdi` : "Henüz puan yok"} className="inline-flex items-center gap-1">
          <span aria-hidden className={g.puan.sayi ? "text-amber-400" : "text-mavi-200"}>★</span>
          {g.puan.ortalama !== null ? <>{g.puan.ortalama.toLocaleString("tr-TR", { minimumFractionDigits: 1 })} <span className="font-normal text-slate-500">({g.puan.sayi})</span></> : <span className="font-normal">Puan yok</span>}
        </span>
        <span className="inline-flex items-center gap-1">
          <svg aria-hidden width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>
          {g.cevapSayisi} cevap
        </span>
        <span className="ml-auto text-mavi-600 transition group-hover:translate-x-0.5">{g.tur === "soru" && !g.cozuldu ? "Cevapla →" : "Aç →"}</span>
      </footer>
    </article>
  );
}
