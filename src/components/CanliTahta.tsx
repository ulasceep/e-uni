"use client";

import Link from "next/link";
import { createContext, useContext, useRef, useState, type ReactNode } from "react";
import TahtaSatiri, { adimMi, numaralar, type Satir } from "@/components/TahtaSatiri";

type Baglam = { dersId: string; hafta: number; onkosullar: { ad: string; href: string }[] };
const TakildimBaglami = createContext<Baglam | null>(null);

/** Ders notunda "Takıldım" kaydı tutulur ve ön koşul konusu önerilir; sağlayıcı yoksa yalnızca adım açılır */
export function TakildimSaglayici({ children, ...b }: Baglam & { children: ReactNode }) {
  return <TakildimBaglami.Provider value={b}>{children}</TakildimBaglami.Provider>;
}

/** Sıradaki adımın üç seçeneği: doğrusu ve aynı çözümün en yakın iki farklı adımı (önce sonrakiler) */
function secenekler(ss: Satir[], i: number): number[] {
  const metinler = new Set([ss[i].anahtar]);
  const yanlis: number[] = [];
  for (const k of [...ss.keys()].filter((k) => k > i).concat([...ss.keys()].filter((k) => k < i).reverse())) {
    const m = adimMi(ss[k]) ? ss[k].anahtar : undefined;
    if (m && !metinler.has(m) && yanlis.length < 2) { metinler.add(m); yanlis.push(k); }
  }
  yanlis.splice((i * 7 + ss.length) % 3, 0, i);
  return yanlis;
}

/**
 * Canlı Tahta: çözümü okumak yerine adım adım öğrenci kurar. kapali: soru tahtada yazılıysa çözüm baştan gizlidir.
 * Bütün satırlar her zaman sayfadadır (yazdırınca tam çözüm çıkar); gizli olanları CSS saklar.
 */
export default function CanliTahta({ baslik, satirlar: ss, kapali, canli }: { baslik?: ReactNode; satirlar: Satir[]; kapali: boolean; canli?: boolean }) {
  const baglam = useContext(TakildimBaglami);
  // Sorulacak ilk adım: açıklamasız satırlar ve (soru yazılı değilse) ilk satır baştan görünür
  const sonraki = (i: number) => { while (i < ss.length && !(adimMi(ss[i]) && ss[i].anahtar)) i++; return i; };
  const ilk = sonraki(kapali ? 0 : 1);
  const [mod, setMod] = useState<"kapali" | "acik" | "canli">(canli ? "canli" : kapali ? "kapali" : "acik");
  const [sira, setSira] = useState(ilk);
  const [elenen, setElenen] = useState<number[]>([]);
  const [mesaj, setMesaj] = useState("");
  const [zor, setZor] = useState<number[]>([]); // yardımla ya da yanlış denemeyle geçilen adımlar
  const [takildi, setTakildi] = useState(false);
  const soruRef = useRef<HTMLParagraphElement>(null);
  const nolar = numaralar(ss);

  const gorunen = mod === "acik" ? ss.length : mod === "kapali" ? ilk : sira;
  const bitti = mod === "canli" && sira >= ss.length;
  const adimSayisi = ss.filter((x, i) => i >= ilk && adimMi(x) && x.anahtar).length;

  const basla = () => { setSira(ilk); setElenen([]); setZor([]); setMesaj(""); setTakildi(false); setMod("canli"); };
  const ilerle = () => { setSira(sonraki(sira + 1)); setElenen([]); requestAnimationFrame(() => soruRef.current?.focus({ preventScroll: true })); };
  const zorla = () => setZor((z) => (z.includes(sira) ? z : [...z, sira]));
  const sec = (k: number) => {
    setTakildi(false);
    if (k === sira) { setMesaj("Doğru."); ilerle(); return; }
    zorla();
    setElenen((e) => [...e, k]);
    setMesaj(k < sira ? "Bu adımı zaten yaptın." : "Bunun sırası daha gelmedi.");
  };
  const ipucu = () => {
    const k = secenekler(ss, sira).find((x) => x !== sira && !elenen.includes(x));
    if (k === undefined) return;
    zorla();
    setElenen((e) => [...e, k]);
    setMesaj("Bir seçeneği eledik.");
  };
  const takildim = () => {
    zorla();
    setTakildi(true);
    setMesaj("Adımı açtık.");
    if (baglam) void fetch("/api/takildim", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ dersId: baglam.dersId, hafta: baglam.hafta, adim: ss[sira].anahtar }) }).catch(() => {});
    ilerle();
  };

  const kucuk = "rounded-full px-3 py-1.5 text-sm font-semibold text-[color:var(--tahta-vurgu)] hover:underline";
  return (
    <div className="tahta">
      {(baslik || !kapali) && (
        <div className="flex items-center justify-between gap-3">
          <p className="tahta-baslik">{baslik ?? "Çözüm"}</p>
          {mod === "acik" && <button type="button" onClick={basla} className={`${kucuk} mr-2 shrink-0 print:hidden`}>Kendin çöz</button>}
          {mod === "canli" && (
            <span aria-hidden className="mr-4 flex shrink-0 gap-1 print:hidden">
              {ss.map((x, i) => i >= ilk && adimMi(x) && x.anahtar && <span key={i} className={`h-1.5 w-4 rounded-full ${i >= sira ? "bg-[color:var(--tahta-cizgi)]" : zor.includes(i) ? "bg-marka-seftali" : "bg-mavi-500"}`} />)}
            </span>
          )}
        </div>
      )}
      {ss.map((x, i) => <TahtaSatiri key={i} x={x} no={nolar[i]} className={i >= gorunen ? "tahta-gizli" : mod === "canli" && i >= ilk ? "tahta-yazilir" : ""} />)}

      {mod === "kapali" && (
        <div className="tahta-alt flex flex-wrap items-center gap-2 print:hidden">
          <button type="button" onClick={basla} className="btn-ana px-5 py-2 text-sm">Kendin çöz</button>
          <button type="button" onClick={() => setMod("acik")} className={kucuk}>Çözümü göster</button>
        </div>
      )}

      {mod === "canli" && (
        <div className="tahta-alt print:hidden">
          {takildi && baglam && baglam.onkosullar.length > 0 && (
            <p className="mb-3 text-sm">Önce hatırla: {baglam.onkosullar.map((o, i) => <span key={o.href}>{i > 0 && ", "}<Link href={o.href} target="_blank" className="font-semibold text-[color:var(--tahta-vurgu)] underline">{o.ad}</Link></span>)}</p>
          )}
          <p ref={soruRef} tabIndex={-1} className="font-bold outline-none">
            {bitti ? (zor.length ? `${adimSayisi} adımın ${adimSayisi - zor.length} tanesini tek başına buldun` : "Hepsini tek başına buldun") : "Sıradaki adım ne?"}
          </p>
          {bitti ? (
            <>
              {zor.length > 0 && <p className="mt-1 text-sm text-[color:var(--tahta-soluk)]">Tekrar bak: {zor.map((i) => nolar[i]).join(", ")}. adım</p>}
              <button type="button" onClick={basla} className={`${kucuk} -ml-3 mt-1`}>Baştan çöz</button>
            </>
          ) : (
            <>
              <div className="mt-2 grid gap-2">
                {secenekler(ss, sira).map((k) => (
                  <button key={`${sira}-${k}`} type="button" disabled={elenen.includes(k)} onClick={() => sec(k)} className="tahta-secenek">{ss[k].aciklama}</button>
                ))}
              </div>
              <div className="mt-2 flex flex-wrap items-center gap-1">
                {elenen.length < 2 && <button type="button" onClick={ipucu} className={`${kucuk} -ml-3`}>İpucu</button>}
                <button type="button" onClick={takildim} className={`${kucuk} ${elenen.length < 2 ? "" : "-ml-3"}`}>Takıldım</button>
              </div>
            </>
          )}
          <p role="status" className={bitti ? "sr-only" : "min-h-5 text-sm text-[color:var(--tahta-soluk)]"}>{mesaj}</p>
        </div>
      )}
    </div>
  );
}
