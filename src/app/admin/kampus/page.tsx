import type { Metadata } from "next";
import Link from "next/link";
import { kampusOzeti, sikayetliIcerikler } from "@/lib/kampus";
import { goreceliGun } from "@/lib/zaman";
import KampusDugmeleri from "./KampusDugmeleri";
import { adminGerekli } from "@/lib/uyelik";

export const metadata: Metadata = { title: "Kampüs denetimi · e-üni", robots: { index: false } };

const NEDEN: Record<string, string> = { hakaret: "Hakaret", spam: "Spam", kopya: "Kopya", telif: "Telif", kisisel: "Kişisel bilgi", diger: "Diğer" };

export default async function KampusDenetimi() {
  await adminGerekli();
  const [ozet, liste] = await Promise.all([kampusOzeti(), sikayetliIcerikler()]);
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        {[["Gönderi", ozet.gonderi], ["Cevap", ozet.cevap], ["Şikayetli içerik", ozet.bekleyen]].map(([ad, d]) => (
          <div key={ad} className="kart"><p className="text-sm font-bold text-slate-500">{ad}</p><p className="mt-1 text-3xl font-bold tabular-nums">{d}</p></div>
        ))}
      </div>
      <section>
        <h2 className="baslik text-2xl">Şikayet edilen içerik</h2>
        <p className="mt-1 text-sm text-slate-500">3 farklı kişinin şikayet ettiği içerik otomatik gizlenir. Yersiz şikayetlerde <b>Yayınla</b>, kurala aykırıysa <b>Sil</b>.</p>
        {liste.length === 0 ? (
          <p className="kart mt-4 text-center text-sm text-slate-500">Şikayet edilen içerik yok</p>
        ) : (
          <ul className="mt-4 space-y-3">
            {liste.map((s) => (
              <li key={s.id} className="kart p-5">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className={`etiket ${s.gizli ? "bg-pembe text-pembe-koyu" : "bg-limon text-limon-koyu"}`}>{s.gizli ? "Gizlendi" : "Yayında"} · {s.sikayet} şikayet</span>
                  <span className="etiket bg-mavi-50 text-slate-600">{s.tur === "gonderi" ? "Gönderi" : "Cevap"}</span>
                  {[...new Set(s.nedenler)].map((n) => <span key={n} className="etiket bg-mavi-50 text-slate-600">{NEDEN[n] ?? n}</span>)}
                </div>
                <Link href={`/kampus/${s.gonderiId}`} className="mt-2 block font-bold text-mavi-900 hover:underline">{s.baslik}</Link>
                {s.tur === "cevap" && <p className="text-xs text-slate-500">Bu gönderiye yazılan cevap:</p>}
                <p className="mt-1 line-clamp-4 whitespace-pre-line text-sm text-slate-700">{s.metin}</p>
                <p className="mt-2 text-xs text-slate-500">{s.yazar} · {s.universite} · {goreceliGun(s.olusturulma)}</p>
                <div className="mt-3"><KampusDugmeleri hedefId={s.id} /></div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
