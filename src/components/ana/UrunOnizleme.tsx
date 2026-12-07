"use client";

import { useEffect, useRef, useState } from "react";
import Ikon from "@/components/Ikon";

/**
 * Ana sayfa kahraman alanındaki ürün önizlemesi: tarayıcı çerçevesinde platformun dört ana ekranı.
 * Ekranlar sitedeki gerçek bileşenlerin sadeleştirilmiş kopyasıdır; içerik gerçek "Matematik I" dersinden alındı.
 * Kullanıcı bir sekmeye dokunana kadar 6 sn'de bir sıradaki ekrana geçer (hareketi azalt tercihinde geçmez).
 */
const SEKMELER = [
  { id: "ders", ad: "Ders", yol: "dersler/bilgisayar/matematik-1" },
  { id: "sinav", ad: "Sınav", yol: "sinav/hafta-5" },
  { id: "defter", ad: "Yanlış defteri", yol: "yanlislar" },
  { id: "asistan", ad: "Asistan", yol: "asistan" },
] as const;
type Sekme = (typeof SEKMELER)[number]["id"];

export default function UrunOnizleme() {
  const [secili, setSecili] = useState<Sekme>("ders");
  const dokundu = useRef(false);
  const sekmeRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => {
      if (dokundu.current || document.hidden) return;
      setSecili((s) => SEKMELER[(SEKMELER.findIndex((x) => x.id === s) + 1) % SEKMELER.length].id);
    }, 6000);
    return () => clearInterval(t);
  }, []);

  function sec(id: Sekme) { dokundu.current = true; setSecili(id); }
  function tus(e: React.KeyboardEvent, i: number) {
    const yon = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!yon) return;
    e.preventDefault();
    const j = (i + yon + SEKMELER.length) % SEKMELER.length;
    sec(SEKMELER[j].id); sekmeRefs.current[j]?.focus();
  }
  const aktif = SEKMELER.find((s) => s.id === secili)!;

  return (
    <div className="relative" onMouseEnter={() => (dokundu.current = true)}>
      <figure className="relative overflow-hidden rounded-3xl border border-mavi-100 bg-yuzey shadow-kabarik">
        {/* Tarayıcı çubuğu */}
        <div className="flex items-center gap-3 border-b border-mavi-100 bg-mavi-50 px-4 py-2.5">
          <span aria-hidden className="flex gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-slate-300" /><i className="h-2.5 w-2.5 rounded-full bg-slate-300" /><i className="h-2.5 w-2.5 rounded-full bg-slate-300" /></span>
          <span className="min-w-0 flex-1 truncate rounded-full bg-yuzey px-3 py-1 text-xs text-slate-500">e-üni / {aktif.yol}</span>
        </div>
        {/* Sekmeler */}
        <div role="tablist" aria-label="Platform ekranları" className="flex gap-1 overflow-x-auto border-b border-mavi-100 px-3 pt-2 [scrollbar-width:none]">
          {SEKMELER.map((s, i) => (
            <button key={s.id} ref={(el) => { sekmeRefs.current[i] = el; }} type="button" role="tab" id={`onizleme-${s.id}`}
              aria-selected={secili === s.id} aria-controls="onizleme-ekran" tabIndex={secili === s.id ? 0 : -1}
              onClick={() => sec(s.id)} onKeyDown={(e) => tus(e, i)}
              className={`shrink-0 rounded-t-xl px-3.5 py-2 text-sm font-semibold transition-colors ${secili === s.id ? "bg-mavi-100 text-mavi-800 shadow-[inset_0_-2px_0_rgb(var(--marka-seftali))]" : "text-slate-500 hover:text-mavi-700"}`}>
              {s.ad}
            </button>
          ))}
        </div>
        <div id="onizleme-ekran" role="tabpanel" aria-labelledby={`onizleme-${secili}`} className="h-[23rem] overflow-hidden p-5 sm:h-[24rem]">
          <div key={secili} className="giris-animasyonu h-full">
            {secili === "ders" && <DersEkrani />}
            {secili === "sinav" && <SinavEkrani />}
            {secili === "defter" && <DefterEkrani />}
            {secili === "asistan" && <AsistanEkrani />}
          </div>
        </div>
        <figcaption className="sr-only">e-üni platformundan örnek ekranlar: ders haftaları, sınav sorusu, yanlış defteri ve kişisel asistan.</figcaption>
      </figure>
    </div>
  );
}

const HAFTALAR = [
  { no: 1, ad: "Sayılar, Eşitsizlikler ve Fonksiyonlar", etiket: "Ücretsiz" },
  { no: 2, ad: "Temel Fonksiyonlar" },
  { no: 3, ad: "Limit" },
  { no: 4, ad: "Tek Taraflı Limitler ve Süreklilik" },
  { no: 5, ad: "Türev Tanımı ve Türev Kuralları", acik: true },
];

function DersEkrani() {
  return (
    <div>
      <p className="text-xs font-medium text-slate-500">Bilgisayar Mühendisliği · 1. sınıf güz</p>
      <p className="mt-1 text-xl font-semibold">Matematik I</p>
      <ul className="mt-3 space-y-1.5 text-sm">
        {HAFTALAR.map((h) => (
          <li key={h.no} className={`flex items-center gap-3 rounded-xl border px-3 py-2 ${h.acik ? "border-mavi-300 bg-mavi-50" : "border-mavi-100"}`}>
            <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-lg text-xs font-semibold tabular-nums ${h.acik ? "bg-dugme text-white" : "bg-mavi-100 text-mavi-700"}`}>{h.no}</span>
            <span className="min-w-0 flex-1 truncate font-medium">{h.ad}</span>
            {h.etiket && <span className="text-xs font-medium text-nane-koyu">{h.etiket}</span>}
            {h.acik && <span className="inline-flex items-center gap-1 text-xs font-semibold text-seftali-koyu"><Ikon ad="kitap" boyut={16} />Not</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}

function SinavEkrani() {
  const secenekler = ["x⁴", "5x⁴", "5x⁵", "4x⁵"];
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between text-xs font-semibold">
        <span className="text-slate-500">Soru 3 / 10 · Hafta 5</span>
        <span className="inline-flex items-center gap-1 tabular-nums text-mavi-900"><Ikon ad="saat" boyut={16} className="text-slate-500" />12:40</span>
      </div>
      <div aria-hidden className="mt-2 h-1.5 overflow-hidden rounded-full bg-mavi-100"><div className="h-full w-[30%] rounded-full bg-dugme" /></div>
      <p className="mt-4 text-lg font-semibold">f(x) = x⁵ fonksiyonunun türevi nedir?</p>
      <ul className="mt-3 space-y-2 text-sm">
        {secenekler.map((s, i) => (
          <li key={s} className={`flex items-center gap-3 rounded-xl border px-3 py-2 ${i === 1 ? "border-nane-koyu/40 bg-nane font-semibold text-nane-koyu" : "border-mavi-100"}`}>
            <span className={`grid h-6 w-6 place-items-center rounded-full text-xs font-semibold ${i === 1 ? "bg-nane-koyu text-white" : "bg-mavi-50 text-mavi-700"}`}>{String.fromCharCode(65 + i)}</span>{s}
          </li>
        ))}
      </ul>
      <p className="mt-3 rounded-lg border-l-2 border-marka-seftali bg-mavi-50 p-3 text-sm"><b className="font-semibold text-mavi-900">Çözüm:</b> Kuvvet kuralı (xⁿ)′ = n·xⁿ⁻¹ → 5x⁴</p>
    </div>
  );
}

function DefterEkrani() {
  const satirlar = [
    { ders: "Matematik I · Hafta 5", soru: "(cos x)′ aşağıdakilerden hangisidir?", zaman: "Bugün" },
    { ders: "Matematik I · Hafta 1", soru: "|x − 2| < 3 eşitsizliğinin çözüm kümesi nedir?", zaman: "Yarın" },
    { ders: "Matematik I · Hafta 5", soru: "f(x) = √x fonksiyonunun türevi nedir?", zaman: "3 gün sonra" },
  ];
  return (
    <div>
      <div className="flex items-center justify-between">
        <p className="text-xl font-semibold">Yanlış defteri</p>
        <span className="text-xs font-medium text-slate-500">1 soru tekrar bekliyor</span>
      </div>
      <ul className="mt-4 space-y-2 text-sm">
        {satirlar.map((s, i) => (
          <li key={s.soru} className="rounded-xl border border-mavi-100 p-3">
            <div className="flex items-center justify-between gap-2"><span className="text-xs text-slate-500">{s.ders}</span><span className={`text-xs font-semibold ${i === 0 ? "text-seftali-koyu" : "text-slate-500"}`}>↻ {s.zaman}</span></div>
            <p className="mt-1 font-medium">{s.soru}</p>
          </li>
        ))}
      </ul>
      <p className="mt-4 inline-flex rounded-full bg-dugme px-4 py-2 text-sm font-semibold text-white">Yanlışlarımdan sınav oluştur</p>
    </div>
  );
}

function AsistanEkrani() {
  return (
    <div>
      <p className="text-xl font-semibold">Asistanın önerileri</p>
      <div className="mt-3 rounded-xl border border-pembe-koyu/20 bg-pembe/60 p-3 text-sm">
        <p className="font-semibold text-pembe-koyu">Zayıf konu: Türev kuralları</p>
        <p className="mt-0.5 text-slate-700">Hafta 5 testlerinde başarın %48. Önce konu notunu oku, sonra 10 soruluk kolay bir test çöz.</p>
      </div>
      <div className="mt-2 rounded-xl border border-nane-koyu/20 bg-nane/60 p-3 text-sm">
        <p className="font-semibold text-nane-koyu">Güçlü konu: Limit</p>
        <p className="mt-0.5 text-slate-700">Son 3 sınavda %85 üzeri. Haftada bir tekrar yeterli.</p>
      </div>
      <div className="mt-3 rounded-xl bg-mavi-50 p-3 text-sm">
        <p className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500"><Ikon ad="belge" boyut={16} />Notundan hazırlandı · Hafta 5 slaytı</p>
        <p className="mt-1">Özet · 12 ezber kartı · 10 soruluk örnek vize</p>
      </div>
    </div>
  );
}
