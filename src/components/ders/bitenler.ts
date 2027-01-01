"use client";

import { useCallback, useEffect, useState } from "react";

export type Bitenler = Record<number, string[]>; // hafta → biten konuların kimlikleri
type Kayit = { bitti: Bitenler; son?: { hafta: number; konu: string } };

const oku = (ders: string): Kayit => { try { return { bitti: {}, ...JSON.parse(localStorage.getItem(`konu:${ders}`) ?? "{}") }; } catch { return { bitti: {} }; } };
const yaz = (ders: string, k: Kayit) => { try { localStorage.setItem(`konu:${ders}`, JSON.stringify(k)); } catch { /* gizli pencere */ } };

/** Biten konular hesapta tutulur; üyeliği olmayan (ya da bağlantısı kopan) öğrencide bu cihazdaki kayıt kullanılır */
export function useBitenler(ders: string, sunucu: Bitenler) {
  const [bitti, setBitti] = useState(sunucu);
  const [son, setSon] = useState<Kayit["son"]>();
  useEffect(() => {
    const k = oku(ders);
    setSon(k.son);
    setBitti((b) => {
      const y = { ...b };
      for (const [h, l] of Object.entries(k.bitti)) y[+h] = [...new Set([...(y[+h] ?? []), ...l])];
      return y;
    });
  }, [ders]);
  const bitir = useCallback((hafta: number, konu: string) => {
    setBitti((b) => ({ ...b, [hafta]: [...new Set([...(b[hafta] ?? []), konu])] }));
    const k = oku(ders);
    yaz(ders, { ...k, bitti: { ...k.bitti, [hafta]: [...new Set([...(k.bitti[hafta] ?? []), konu])] } });
  }, [ders]);
  return { bitti, son, bitir };
}
export const sonKonu = (ders: string) => oku(ders).son;
export const sonKonuYaz = (ders: string, hafta: number, konu: string) => yaz(ders, { ...oku(ders), son: { hafta, konu } });
