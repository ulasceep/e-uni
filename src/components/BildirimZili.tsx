"use client";

import Link from "next/link";
import Ikon, { type IkonAdi } from "@/components/Ikon";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

type Bildirim = { id: string; tur: string; aciliyet: "yuksek" | "orta" | "bilgi"; baslik: string; aciklama: string; href: string };

const IKON: Record<string, IkonAdi> = { sinav: "hedef", plan: "takvim", defter: "kalem", uyelik: "kumsaati", oneri: "ampul", kampus: "mesaj", duyuru: "duyuru", istek: "gelen", canli: "video" };
const RENK = { yuksek: "bg-pembe text-pembe-koyu", orta: "bg-limon text-limon-koyu", bilgi: "bg-mavi-100 text-mavi-700" } as const;

/** Menüdeki zil: sınav geri sayımı, günün planı ve tekrar zamanı gelen yanlışlar */
export default function BildirimZili() {
  const yol = usePathname();
  const [liste, setListe] = useState<Bildirim[] | null>(null);
  const [acik, setAcik] = useState(false);
  const son = useRef(0);
  const kutu = useRef<HTMLDivElement>(null);

  const yukle = useCallback(async (zorla = false) => {
    if (!zorla && Date.now() - son.current < 30_000) return;
    son.current = Date.now();
    try {
      const r = await fetch("/api/bildirimler", { cache: "no-store" });
      if (r.ok) setListe((await r.json()).bildirimler ?? []);
    } catch {
      /* ağ hatasında zil sessiz kalır */
    }
  }, []);

  // Sayfa değiştikçe (en fazla 30 sn'de bir) ve takvim/defter sayfalarından çıkınca güncelle
  useEffect(() => {
    yukle(yol === "/takvim" || yol === "/yanlislar" || yol.startsWith("/sinav/"));
    setAcik(false);
  }, [yol, yukle]);

  useEffect(() => {
    if (!acik) return;
    const disari = (e: MouseEvent) => { if (kutu.current && !kutu.current.contains(e.target as Node)) setAcik(false); };
    const tus = (e: KeyboardEvent) => { if (e.key === "Escape") setAcik(false); };
    document.addEventListener("mousedown", disari);
    document.addEventListener("keydown", tus);
    return () => { document.removeEventListener("mousedown", disari); document.removeEventListener("keydown", tus); };
  }, [acik]);

  // Zil açılınca o anki bildirimler "görüldü" sayılır; sayı yalnızca yeni (ya da içeriği değişmiş) bildirimleri gösterir
  const [gorulen, setGorulen] = useState<string[]>([]);
  useEffect(() => { try { setGorulen(JSON.parse(localStorage.getItem("zil-gorulen") ?? "[]")); } catch { /* tarayıcı izin vermezse sayı her zaman görünür */ } }, []);
  useEffect(() => {
    if (!acik || !liste) return;
    const idler = liste.map((b) => b.id);
    setGorulen(idler);
    try { localStorage.setItem("zil-gorulen", JSON.stringify(idler)); } catch { /* yok say */ }
  }, [acik, liste]);
  const sayi = (liste ?? []).filter((b) => b.aciliyet !== "bilgi" && !gorulen.includes(b.id)).length;

  return (
    <div ref={kutu} className="relative">
      <button
        type="button"
        onClick={() => { setAcik(!acik); if (!acik) yukle(); }}
        aria-label={sayi ? `Bildirimler, ${sayi} yeni` : "Bildirimler"}
        aria-expanded={acik}
        className={`relative grid h-10 w-10 place-items-center rounded-full transition ${acik ? "bg-mavi-100 text-mavi-700" : "text-slate-600 hover:bg-mavi-50 hover:text-mavi-700"}`}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
          <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
        </svg>
        {sayi > 0 && (
          <span className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-dugme px-1 text-[11px] font-bold text-white ring-2 ring-yuzey">
            {sayi > 9 ? "9+" : sayi}
          </span>
        )}
      </button>

      {acik && (
        <div className="fixed inset-x-3 top-[4.25rem] z-50 rounded-3xl border border-mavi-100 bg-yuzey p-2 shadow-kabarik sm:absolute sm:inset-x-auto sm:right-0 sm:top-12 sm:w-96">
          <div className="flex items-center justify-between px-3 py-2">
            <p className="font-bold">Bildirimler</p>
            <Link href="/takvim" onClick={() => setAcik(false)} className="text-xs font-bold text-mavi-600 hover:underline">Takvim ve plan →</Link>
          </div>
          {liste === null ? (
            <p className="px-3 py-6 text-center text-sm text-slate-500">Yükleniyor…</p>
          ) : liste.length === 0 ? (
            <p className="px-3 py-6 text-center text-sm text-slate-500">Şu an bildirimin yok</p>
          ) : (
            <ul className="max-h-[60vh] overflow-y-auto overscroll-contain">
              {liste.map((b) => (
                <li key={b.id}>
                  <Link href={b.href} onClick={() => setAcik(false)} className="flex gap-3 rounded-2xl p-3 transition hover:bg-mavi-50">
                    <span aria-hidden className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl ${RENK[b.aciliyet]}`}><Ikon ad={IKON[b.tur] ?? "zil"} /></span>
                    <span className="min-w-0">
                      <span className="block text-sm font-bold leading-snug [overflow-wrap:anywhere]">{b.baslik}</span>
                      <span className="mt-0.5 block text-xs text-slate-600 [overflow-wrap:anywhere]">{b.aciklama}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
