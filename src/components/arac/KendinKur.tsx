"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import Zengin from "@/components/Formul";
import Ikon from "@/components/Ikon";
import type { AracYeri } from "@/lib/arac/yerler";

const ARACLAR = {
  devre: dynamic(() => import("./DevreMasasi")),
  matematik: dynamic(() => import("./deney/Matematik")),
  istatistik: dynamic(() => import("./deney/Istatistik")),
  kuvvet: dynamic(() => import("./deney/Kuvvet")),
  fizik: dynamic(() => import("./deney/Fizik")),
  madde: dynamic(() => import("./deney/Madde")),
  saglik: dynamic(() => import("./deney/Saglik")),
  sekil: dynamic(() => import("./SekilMasasi")),
  resim: dynamic(() => import("./deney/Resim")),
  ekonomi: dynamic(() => import("./deney/Ekonomi")),
  yapi: dynamic(() => import("./yapi/VeriYapilari")),
  kod: dynamic(() => import("./KodIzleyici")),
};

/** Aracı tam ekran pencerede açar; kapatınca kaldığın yerde durur. */
export function useArac(yer: AracYeri) {
  const ref = useRef<HTMLDialogElement>(null);
  const [acildi, setAcildi] = useState(false);
  const [acik, setAcik] = useState(false);
  const Arac = ARACLAR[yer.tur];
  const pencere = (
    <dialog ref={ref} aria-label={yer.ad} className="arac-pencere" onClose={() => setAcik(false)}>
      {acildi && <Arac anahtar={yer.anahtar} baslik={yer.ad} kapat={() => ref.current?.close()} />}
    </dialog>
  );
  return { acik, pencere, ac: () => { setAcildi(true); setAcik(true); ref.current?.showModal(); } };
}

/** Ders notunun içindeki etkileşimli araç: tek düğme */
export default function KendinKur({ yer }: { yer: AracYeri }) {
  const { ac, pencere } = useArac(yer);
  const dur = (e: { stopPropagation: () => void }) => e.stopPropagation(); // notun kaydırma ve ok tuşu geçişleri pencerede çalışmaz
  return (
    <div className="mt-8 print:hidden" aria-live="off" onTouchStart={dur} onTouchEnd={dur} onKeyDown={dur}>
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl bg-mavi-50 p-5">
        <p className="flex items-center gap-3 font-bold"><Ikon ad="arac" boyut={20} className="text-mavi-600" />{yer.ad}</p>
        <button type="button" className="btn-cerceve" onClick={ac}>{yer.tur === "devre" ? "Kendin kur" : "Kendin dene"}</button>
      </div>
      {pencere}
    </div>
  );
}

export type AracOzellikleri = { anahtar: string; baslik: string; kapat: () => void };

export const sakla = (anahtar: string, deger: unknown) => { try { localStorage.setItem(anahtar, JSON.stringify(deger)); } catch { /* gizli pencere vb. */ } };
export function oku<T>(anahtar: string): T | null {
  try { return JSON.parse(localStorage.getItem(anahtar) ?? "null") as T | null; } catch { return null; }
}

/** Hangi görevdeyiz, hangileri bitti (yalnızca bu cihazda saklanır). `no === adet` serbest çalışmadır. */
export function useGorevler(anahtar: string, adet: number) {
  const [no, setNo] = useState(0);
  const [bitenler, setBitenler] = useState<number[]>([]);
  useEffect(() => {
    const kayitli = (oku<number[]>(`arac:${anahtar}`) ?? []).filter((n) => n < adet);
    setBitenler(kayitli);
    const ilk = Array.from({ length: adet }, (_, i) => i).find((i) => !kayitli.includes(i));
    setNo(ilk ?? adet);
  }, [anahtar, adet]);
  const bitir = useCallback((n: number) => setBitenler((b) => {
    if (b.includes(n)) return b;
    const yeni = [...b, n];
    sakla(`arac:${anahtar}`, yeni);
    return yeni;
  }), [anahtar]);
  return { no, setNo, bitenler, bitir };
}

/** Araç penceresinin üst çubuğu: görev numaraları, serbest çalışma ve kapatma */
export function AracBasligi({ baslik, adet, no, setNo, bitenler, serbest, kapat }: {
  baslik: string; adet: number; no: number; setNo: (n: number) => void; bitenler: number[]; serbest?: string; kapat: () => void;
}) {
  return (
    <header className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-mavi-100 px-4 py-3 sm:px-6">
      <h2 className="text-lg font-bold">{baslik}</h2>
      <nav aria-label="Görevler" className="order-last flex w-full flex-wrap gap-1.5 sm:order-none sm:w-auto">
        {Array.from({ length: adet }, (_, i) => (
          <button key={i} type="button" onClick={() => setNo(i)} aria-current={no === i ? "step" : undefined} aria-label={`${i + 1}. görev${bitenler.includes(i) ? ", bitti" : ""}`}
            className={`grid h-9 w-9 place-items-center rounded-full text-sm font-bold transition-colors ${no === i ? "bg-dugme text-white" : bitenler.includes(i) ? "bg-nane text-nane-koyu" : "bg-mavi-50 text-mavi-700 hover:bg-mavi-100"}`}>
            {bitenler.includes(i) && no !== i ? <Ikon ad="onay" boyut={16} /> : i + 1}
          </button>
        ))}
        {serbest && (
          <button type="button" onClick={() => setNo(adet)} aria-current={no === adet ? "step" : undefined}
            className={`h-9 rounded-full px-4 text-sm font-semibold transition-colors ${no === adet ? "bg-dugme text-white" : "bg-mavi-50 text-mavi-700 hover:bg-mavi-100"}`}>{serbest}</button>
        )}
      </nav>
      <button type="button" onClick={kapat} aria-label="Kapat" className="ml-auto grid h-10 w-10 place-items-center rounded-full text-slate-600 hover:bg-mavi-50">
        <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 5l14 14M19 5 5 19" /></svg>
      </button>
    </header>
  );
}

/** Görev sonucu satırı: doğruysa yeşil, değilse şeftali */
export function Sonuc({ dogru, children }: { dogru: boolean | null; children: ReactNode }) {
  return (
    <p role="status" className={children ? `rounded-2xl px-4 py-2.5 text-sm font-semibold ${dogru === null ? "bg-mavi-50 text-mavi-800" : dogru ? "bg-nane text-nane-koyu" : "bg-seftali text-seftali-koyu"}` : "sr-only"}>{children}</p>
  );
}

/** Görevin çözümü tahtada: her satırda bir adım, "açıklama :: formül" */
export function CozumTahtasi({ satirlar }: { satirlar: string[] }) {
  return (
    <ol className="tahta !my-0 text-[.95rem]">
      {satirlar.map((s, i) => {
        const [neden, islem] = s.split(" :: ");
        return (
          <li key={i} className="tahta-satir">
            <span className="tahta-no">{i + 1}</span>
            <div className="min-w-0"><p className="tahta-aciklama">{neden}</p>{islem && <div className="tahta-govde"><Zengin metin={islem} /></div>}</div>
          </li>
        );
      })}
    </ol>
  );
}
