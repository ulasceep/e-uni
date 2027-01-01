import "server-only";
import { notSayfalari } from "@/components/NotGosterici";
import type { Bitenler } from "@/components/ders/bitenler";
import type { DersOzeti } from "@/components/ders/HaftaMenusu";
import { sql } from "./db";
import { icerikKimligi } from "./depo";
import type { Mufredat } from "./tipler";
import { UCRETSIZ_HAFTA } from "./uyelik";

/** Dersin haftaları ve konu başlıkları (menü ve ders sayfası için; not metni gitmez) */
export const dersOzeti = (ders: { id: string; ad: string; bolumId: string }, mufredat: Mufredat, tamErisim: boolean): DersOzeti => ({
  id: ders.id, ad: ders.ad, href: `/dersler/${ders.bolumId}/${ders.id}`, icerik: icerikKimligi(ders.id),
  haftalar: mufredat.haftalar.map((h) => ({
    hafta: h.hafta, baslik: h.baslik, altKonular: h.altKonular, kilitli: !tamErisim && h.hafta !== UCRETSIZ_HAFTA,
    konular: h.not ? notSayfalari(h.not).map((s) => ({ id: s.id, ad: s.baslik })) : [],
    resim: h.not?.match(/^```sekil\s+(\S+)/m)?.[1],
  })),
});

/** Öğrencinin "Anladım" dediği konular */
export async function bitenKonular(kullaniciId: string, dersId: string): Promise<Bitenler> {
  const r = await sql()<{ hafta: number; biten: string[] }[]>`select hafta, biten from konu_goruntulemeler where kullanici_id = ${kullaniciId} and ders_id = ${dersId} and tur = 'not'`.catch(() => []);
  return Object.fromEntries(r.map((x) => [x.hafta, x.biten]));
}
