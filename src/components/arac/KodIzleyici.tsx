"use client";

import { useEffect, useMemo, useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode } from "react";
import { cCalistir } from "@/lib/arac/kod/c";
import type { Adim, Cerceve, Goster } from "@/lib/arac/kod/iz";
import { pyCalistir } from "@/lib/arac/kod/python";
import { dogruMu, sorular, yapraklar, type Dil, type KodGorevi } from "@/lib/arac/kod/sorular";
import { KOD_GOREVLERI } from "@/lib/arac/kodGorevleri";
import { AracBasligi, oku, sakla, Sonuc, useGorevler, type AracOzellikleri } from "./AracPenceresi";
import { ACIK, KENAR, MAVI, SEFTALI, SEFTALI_SOLUK, SOLUK } from "./deney/ortak";

const calistir = (dil: Dil, kod: string, girdi?: string) => (dil === "c" ? cCalistir : pyCalistir)(kod, girdi);
const TAHTA = "rounded-2xl border-2 bg-[var(--tahta-zemin)] text-[color:var(--tahta-yazi)]";
const METIN_DUGMESI = "rounded-full px-3 py-2 text-sm font-semibold text-mavi-700 hover:bg-mavi-50";

/** Kod izleyici: program satır satır çalışır; görevde kritik satırlarda sonucu öğrenci söyler, serbestte kendi kodunu izler. */
export default function KodIzleyici({ anahtar, baslik, kapat }: AracOzellikleri) {
  const { dil, gorevler } = KOD_GOREVLERI[anahtar];
  const { no, setNo, bitenler, bitir } = useGorevler(anahtar, gorevler.length);
  const son = no + 1 === gorevler.length;
  return (
    <>
      <AracBasligi baslik={baslik} adet={gorevler.length} no={no} setNo={setNo} bitenler={bitenler} serbest="Kendi kodun" kapat={kapat} />
      <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto overscroll-contain px-4 pt-4 sm:px-6 sm:pt-6 lg:pb-6">
        {no < gorevler.length
          ? <Izle key={no} dil={dil} gorev={gorevler[no]} bitti={() => bitir(no)} sonraki={{ yazi: son ? "Kendi kodunu dene" : "Sıradaki görev", git: () => setNo(no + 1) }} />
          : <Serbest key={anahtar} dil={dil} anahtar={anahtar} ornek={gorevler[0]} />}
      </div>
    </>
  );
}

function Serbest({ dil, anahtar, ornek }: { dil: Dil; anahtar: string; ornek: KodGorevi }) {
  const yer = `arac:${anahtar}:kod`;
  const [kod, setKod] = useState(() => oku<string>(yer) ?? ornek.kod);
  const [girdi, setGirdi] = useState("");
  const [calisan, setCalisan] = useState<KodGorevi | null>(null);
  if (calisan) return <Izle dil={dil} gorev={calisan} duzenle={() => setCalisan(null)} />;
  const basla = (e: FormEvent) => { e.preventDefault(); sakla(yer, kod); setCalisan({ metin: "", kod, girdi, sor: [] }); };
  /** Yeni satır üsttekiyle aynı girintide başlar; Tab dört boşluk yazar */
  const tus = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    const t = e.currentTarget, bas = t.selectionStart, satir = t.value.slice(t.value.lastIndexOf("\n", bas - 1) + 1, bas);
    const ek = e.key === "Tab" && !e.shiftKey ? "    " : e.key === "Enter" ? `\n${satir.match(/^\s*/)![0]}${/[:{]\s*$/.test(satir) ? "    " : ""}` : null;
    if (ek === null || e.nativeEvent.isComposing) return;
    e.preventDefault();
    t.setRangeText(ek, bas, t.selectionEnd, "end");
    setKod(t.value);
  };
  return (
    <form onSubmit={basla} className="flex min-h-0 flex-1 flex-col gap-4 pb-4 lg:pb-0">
      <textarea aria-label="Kod" value={kod} onChange={(e) => setKod(e.target.value)} onKeyDown={tus} spellCheck={false} autoCapitalize="off" autoCorrect="off" autoComplete="off" wrap="off"
        className="giris-alani min-h-[18rem] flex-1 resize-none font-mono text-sm leading-7" />
      <div className="flex flex-wrap items-end gap-3">
        <button className="btn-ana">Çalıştır</button>
        {/scanf|gets|getchar|input/.test(kod) && <label className="min-w-0 flex-1 text-sm font-semibold sm:max-w-sm">Girdi<textarea rows={2} className="giris-alani mt-1 font-mono" value={girdi} onChange={(e) => setGirdi(e.target.value)} spellCheck={false} /></label>}
      </div>
    </form>
  );
}

function Izle({ dil, gorev, bitti, sonraki, duzenle }: { dil: Dil; gorev: KodGorevi; bitti?: () => void; sonraki?: { yazi: string; git: () => void }; duzenle?: () => void }) {
  const iz = useMemo(() => calistir(dil, gorev.kod, gorev.girdi), [dil, gorev]);
  const soru = useMemo(() => sorular(iz, gorev.sor, gorev.kod), [iz, gorev]);
  const { adimlar, hata } = iz, son = adimlar.length - 1;
  const [i, setI] = useState(0);
  const [cozulen, setCozulen] = useState(0); // bu adımdan öncekiler yeniden sorulmaz
  const [cevap, setCevap] = useState("");
  const [yanlis, setYanlis] = useState(false);
  const giris = useRef<HTMLInputElement>(null);
  const a = adimlar[i], acik = i >= cozulen ? soru[i] : null, bittiMi = i >= son;
  const git = (n: number) => {
    setI(n); setCozulen((c) => Math.max(c, n)); setCevap(""); setYanlis(false);
    if (n >= son && !hata) bitti?.();
  };
  const dene = (v: string) => { if (dogruMu(v, acik!.cevap)) git(i + 1); else { setYanlis(true); giris.current?.select(); } };
  const siradaki = soru.findIndex((s, n) => n > i && n >= cozulen && s);
  const degisti = useMemo(() => { // bir önceki adıma göre değişen hücreler
    const once = new Set((adimlar[i - 1]?.cerceveler ?? []).flatMap((c) => c.d.flatMap(([ad, g]) => yapraklar(ad, g).map(([k, v]) => `${c.no} ${k} ${v}`))));
    return (no: number, k: string, v: string) => i > 0 && v !== "?" && !once.has(`${no} ${k} ${v}`);
  }, [adimlar, i]);
  if (!a) return <><Kod kod={gorev.kod} satir={parseInt(hata!)} /><Sonuc dogru={false}>{hata}</Sonuc><button type="button" className="btn-ana self-start" onClick={duzenle}>Kodu düzelt</button></>;
  return (
    <div className="grid min-h-0 flex-1 content-start gap-4 lg:grid-cols-[minmax(0,1fr)_24rem] lg:grid-rows-[auto_1fr] lg:gap-x-6">
      <div className="min-w-0">
        {gorev.metin && <p className="mb-3 text-lg font-bold">{gorev.metin}</p>}
        <Kod kod={gorev.kod} satir={a.satir} sec={acik?.tur === "satir" ? (n) => dene(String(n)) : undefined} />
      </div>
      <Durum a={a} degisti={degisti} />
      <div className="sticky bottom-0 -mx-4 flex min-w-0 flex-col gap-3 self-start bg-yuzey px-4 pb-4 pt-2 sm:-mx-6 sm:px-6 lg:static lg:mx-0 lg:p-0">
        <Sonuc dogru={!yanlis && !(bittiMi && hata)}>{yanlis ? "Henüz değil." : bittiMi ? hata ?? (duzenle ? "Program bitti." : "Tamamlandı.") : ""}</Sonuc>
        {acik && <p className="font-semibold" id="kod-soru">{acik.metin}</p>}
        <div className="flex flex-wrap items-center gap-2">
          {acik?.tur === "deger" ? (
            <form className="flex min-w-0 flex-1 gap-2 sm:max-w-md" onSubmit={(e) => { e.preventDefault(); dene(cevap); }}>
              <input key={i} ref={giris} autoFocus={matchMedia("(pointer: fine)").matches} aria-labelledby="kod-soru" className="giris-alani min-w-0 flex-1 font-mono" value={cevap} onChange={(e) => { setCevap(e.target.value); setYanlis(false); }} autoComplete="off" autoCapitalize="off" autoCorrect="off" spellCheck={false} />
              <button className="btn-ana">Dene</button>
            </form>
          ) : !acik && (bittiMi
            ? duzenle ? <button type="button" className="btn-ana" onClick={duzenle}>{hata ? "Kodu düzelt" : "Kodu düzenle"}</button> : sonraki && <button type="button" className="btn-ana" onClick={sonraki.git}>{sonraki.yazi}</button>
            : <button type="button" className="btn-ana" onClick={() => git(i + 1)}>İlerle</button>)}
          {yanlis && <button type="button" className={METIN_DUGMESI} onClick={() => git(i + 1)}>Göster</button>}
          {!acik && siradaki > 0 && <button type="button" className={METIN_DUGMESI} onClick={() => git(siradaki)}>Soruya git</button>}
          {!acik && duzenle && !bittiMi && <><button type="button" className={METIN_DUGMESI} onClick={() => git(son)}>Sona git</button><button type="button" className={METIN_DUGMESI} onClick={duzenle}>Kodu düzenle</button></>}
          {i > 0 && <button type="button" className={METIN_DUGMESI} onClick={() => git(i - 1)}>Geri</button>}
        </div>
      </div>
    </div>
  );
}

/** Kod: çalışacak satır şeftali; satır sorulurken satırlara dokunulur */
function Kod({ kod, satir, sec }: { kod: string; satir: number; sec?: (n: number) => void }) {
  const kutu = useRef<HTMLOListElement>(null);
  useEffect(() => { // çalışan satır uzun kodda görünür kalsın
    const l = kutu.current!, s = l.children[satir - 1] as HTMLElement | undefined;
    if (s && (s.offsetTop < l.scrollTop || s.offsetTop + s.offsetHeight > l.scrollTop + l.clientHeight)) l.scrollTo({ top: s.offsetTop - l.clientHeight / 2 });
  }, [satir]);
  return (
    <ol ref={kutu} aria-label="Kod" className={`${TAHTA} relative max-h-[46dvh] overflow-auto overscroll-contain py-2 font-mono text-[13px] leading-6 sm:text-sm sm:leading-7 lg:max-h-[min(32rem,calc(94dvh-17rem))]`} style={{ borderColor: KENAR }}>
      {kod.split("\n").map((s, n) => {
        const simdi = n + 1 === satir, govde = <><span aria-hidden className="mr-3 inline-block w-6 shrink-0 select-none text-right" style={{ color: simdi ? undefined : SOLUK }}>{n + 1}</span><Renkli s={s} duz={simdi} /></>;
        const stil = simdi ? { background: SEFTALI, color: "#1b1b1b" } : undefined;
        return (
          <li key={n} aria-current={simdi ? "step" : undefined} className="w-max min-w-full whitespace-pre pr-3" style={stil}>
            {sec && s.trim() ? <button type="button" onClick={() => sec(n + 1)} className="block w-full text-left hover:bg-[var(--tahta-soru)] hover:text-[color:var(--tahta-yazi)]">{govde}</button> : govde}
          </li>
        );
      })}
    </ol>
  );
}

const SOZCUK = /("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|\b(int|char|double|float|void|long|struct|typedef|if|else|elif|while|for|do|switch|case|default|break|continue|return|def|in|and|or|not|try|except|finally|global|True|False|None|lambda|import|from)\b/;
/** Anahtar sözcükler kalın, metinler mavi */
function Renkli({ s, duz }: { s: string; duz: boolean }): ReactNode {
  const p: ReactNode[] = [];
  let kalan = s, m: RegExpMatchArray | null;
  while ((m = kalan.match(SOZCUK))) {
    p.push(kalan.slice(0, m.index), m[1] ? <span key={p.length} style={duz ? undefined : { color: MAVI }}>{m[1]}</span> : <b key={p.length} className="font-bold">{m[2]}</b>);
    kalan = kalan.slice(m.index! + m[0].length);
  }
  return <>{p}{kalan}</>;
}

type Degisti = (no: number, k: string, v: string) => boolean;
/** Değişkenler (en üstte çalışan fonksiyon) ve ekran çıktısı */
function Durum({ a, degisti }: { a: Adim; degisti: Degisti }) {
  const gorunen = a.cerceveler.filter((c) => c.d.length || c.no > 0), tek = gorunen.length <= 1;
  const sahip = new Map<number, string>(); // aynı nesneyi gösteren ikinci ad yalnızca bunu söyler
  const cizilen = gorunen.map((c) => ({ c, d: c.d.map(([ad, g]) => { const es = g.kimlik === undefined ? undefined : sahip.get(g.kimlik); if (g.kimlik !== undefined && !es) sahip.set(g.kimlik, ad); return { ad, g, es: es === ad ? undefined : es }; }) }));
  return (
    <div className="flex min-w-0 flex-col gap-3 lg:row-span-2" aria-live="polite">
      {cizilen.reverse().map(({ c, d }, n) => <CerceveKutusu key={c.no} c={c} d={d} baslik={!tek} ustte={n === 0} degisti={degisti} />)}
      {a.cikti && <div className={`${TAHTA} px-4 py-3`} style={{ borderColor: KENAR }}><p className="text-xs font-semibold" style={{ color: SOLUK }}>Ekran</p><pre className="mt-1 max-h-40 overflow-auto whitespace-pre-wrap font-mono text-sm">{a.cikti}</pre></div>}
    </div>
  );
}

function CerceveKutusu({ c, d, baslik, ustte, degisti }: { c: Cerceve; d: { ad: string; g: Goster; es?: string }[]; baslik: boolean; ustte: boolean; degisti: Degisti }) {
  if (!d.length && c.donus === undefined && !baslik) return null;
  const renk = (k: string, v: string) => (degisti(c.no, k, v) ? { background: SEFTALI_SOLUK, borderColor: SEFTALI } : { borderColor: KENAR });
  const kutu = (k: string, v: string) => <span className="inline-block min-w-8 rounded-lg border-2 px-2 py-0.5 text-center" style={renk(k, v)}>{v}</span>;
  return (
    <section className={`${TAHTA} px-4 py-3 text-sm`} style={{ borderColor: ustte && baslik ? MAVI : KENAR, opacity: ustte || !baslik ? 1 : 0.75 }}>
      {baslik && <h3 className="mb-2 truncate font-mono text-xs font-bold" style={{ color: ustte ? MAVI : SOLUK }}>{c.ad}</h3>}
      <dl className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-4 gap-y-1.5 font-mono">
        {d.map(({ ad, g, es }) => (
          <div key={ad} className="contents">
            <dt className="font-semibold">{ad}</dt>
            <dd className="min-w-0 overflow-x-auto">
              {es ? <span style={{ color: SOLUK }}>{es} ile aynı nesne</span> : !g.h ? kutu(ad, g.y!) : (
                <div className={g.sutun ? "grid w-max gap-1" : "flex flex-wrap gap-1"} style={g.sutun ? { gridTemplateColumns: `repeat(${g.sutun}, auto)` } : undefined}>
                  {g.h.map(([ek, v]) => <span key={ek} className="text-center"><span className="block text-[11px] leading-4" style={{ color: SOLUK }}>{ek.replace(/\]\[/g, ",").replace(/^\[([^\]]*)\]/, "$1")}</span>{kutu(ad + ek, v)}</span>)}
                </div>
              )}
            </dd>
          </div>
        ))}
        {c.donus !== undefined && <div className="contents"><dt className="font-semibold" style={{ color: MAVI }}>döndürür</dt><dd><span className="inline-block rounded-lg px-2 py-0.5 font-bold" style={{ background: ACIK }}>{c.donus}</span></dd></div>}
      </dl>
    </section>
  );
}
