import "server-only";
import { cache } from "react";
import { randomUUID } from "crypto";
import { sql } from "./db";
import { dersGetir } from "./depo";
import type { Sinav, Soru, SoruSonucu } from "./tipler";

/**
 * Yanlış defteri (aralıklı tekrar):
 *  - Yanlış veya boş bırakılan soru deftere girer; tekrar zamanı 1 gün sonradır.
 *  - Defterdeki soru doğru cevaplanırsa doğru serisi artar: 1. doğruda 3 gün sonra tekrar sorulur,
 *    art arda 2. doğruda "öğrenildi" sayılır ve defterden çıkar.
 *  - Tekrar yanlış yapılırsa seri sıfırlanır.
 * Klasik sorular yalnızca AI puanladıysa hesaba katılır (5'in altı yanlış, 7 ve üstü doğru).
 */
export const OGRENME_ESIGI = 2;
const ARALIK_GUN = [1, 3];

export type DefterSatiri = {
  soruId: string; dersId: string; hafta: number; yanlisSayisi: number; dogruSeri: number;
  ilkYanlis: string; sonCevap: string; sonrakiTekrar: string; ogrenildi: string | null;
};

function sonucuSiniflandir(s: SoruSonucu, tip: Soru["tip"]): "yanlis" | "dogru" | null {
  if (tip === "klasik") {
    if (s.puanlanmadi) return null;
    if (s.geriBildirim === "Cevap verilmedi.") return "yanlis";
    return s.puan < 5 ? "yanlis" : s.puan >= 7 ? "dogru" : null;
  }
  if (s.dogruMu === true) return "dogru";
  if (s.dogruMu === false) return "yanlis";
  return null;
}

/** Biten bir sınavın sonuçlarını deftere işler (sınav bitirme isteğinde çağrılır) */
export async function defteriGuncelle(kullaniciId: string, sonuclar: SoruSonucu[], sorular: Soru[]): Promise<void> {
  const soruHarita = new Map(sorular.map((s) => [s.id, s]));
  const yanlislar: Soru[] = [];
  const dogrular: string[] = [];
  for (const r of sonuclar) {
    const soru = soruHarita.get(r.soruId);
    if (!soru) continue;
    const tur = sonucuSiniflandir(r, soru.tip);
    if (tur === "yanlis") yanlislar.push(soru);
    else if (tur === "dogru") dogrular.push(soru.id);
  }
  const db = sql();
  if (yanlislar.length) {
    await db`
      insert into yanlis_defteri (kullanici_id, soru_id, ders_id, hafta, sonraki_tekrar)
      select ${kullaniciId}::uuid, x.soru_id, x.ders_id, x.hafta, now() + make_interval(days => ${ARALIK_GUN[0]})
      from unnest(${yanlislar.map((s) => s.id)}::text[], ${yanlislar.map((s) => s.dersId)}::text[], ${yanlislar.map((s) => s.hafta)}::smallint[])
        as x(soru_id, ders_id, hafta)
      on conflict (kullanici_id, soru_id) do update set
        yanlis_sayisi = yanlis_defteri.yanlis_sayisi + 1, dogru_seri = 0, son_cevap = now(),
        sonraki_tekrar = excluded.sonraki_tekrar, ogrenildi = null`;
  }
  if (dogrular.length) {
    await db`
      update yanlis_defteri set
        dogru_seri = dogru_seri + 1,
        son_cevap = now(),
        sonraki_tekrar = now() + make_interval(days => ${ARALIK_GUN[1]}),
        ogrenildi = case when dogru_seri + 1 >= ${OGRENME_ESIGI} then now() end
      where kullanici_id = ${kullaniciId} and soru_id = any(${dogrular}::text[]) and ogrenildi is null`;
  }
}

type Satir = {
  soru_id: string; ders_id: string; hafta: number; yanlis_sayisi: number; dogru_seri: number;
  ilk_yanlis: Date; son_cevap: Date; sonraki_tekrar: Date; ogrenildi: Date | null;
};
const cevir = (r: Satir): DefterSatiri => ({
  soruId: r.soru_id, dersId: r.ders_id, hafta: r.hafta, yanlisSayisi: r.yanlis_sayisi, dogruSeri: r.dogru_seri,
  ilkYanlis: r.ilk_yanlis.toISOString(), sonCevap: r.son_cevap.toISOString(), sonrakiTekrar: r.sonraki_tekrar.toISOString(),
  ogrenildi: r.ogrenildi?.toISOString() ?? null,
});

/** Kullanıcının defteri: açık sorular (tekrar zamanı yakın olan önce) + son öğrenilenler */
export async function defterGetir(kullaniciId: string): Promise<{ acik: DefterSatiri[]; ogrenilen: DefterSatiri[] }> {
  const db = sql();
  const [acik, ogrenilen] = await Promise.all([
    db<Satir[]>`
      select d.* from yanlis_defteri d join sorular q on q.id = d.soru_id
      where d.kullanici_id = ${kullaniciId} and d.ogrenildi is null and q.aktif
      order by d.sonraki_tekrar, d.yanlis_sayisi desc limit 500`,
    db<Satir[]>`
      select * from yanlis_defteri where kullanici_id = ${kullaniciId} and ogrenildi is not null
      order by ogrenildi desc limit 100`,
  ]);
  return { acik: acik.map(cevir), ogrenilen: ogrenilen.map(cevir) };
}

/** Bildirimler ve panel için hızlı sayım */
export const defterOzeti = cache(async function defterOzeti(kullaniciId: string): Promise<{ acik: number; zamaniGelen: number }> {
  const [r] = await sql()<{ acik: number; zamani_gelen: number }[]>`
    select count(*)::int as acik, count(*) filter (where d.sonraki_tekrar <= now())::int as zamani_gelen
    from yanlis_defteri d join sorular q on q.id = d.soru_id
    where d.kullanici_id = ${kullaniciId} and d.ogrenildi is null and q.aktif`;
  return { acik: r.acik, zamaniGelen: r.zamani_gelen };
});

/** Öğrenci soruyu "öğrendim" diye kendisi defterden çıkarır ya da geri alır */
export async function ogrenildiIsaretle(kullaniciId: string, soruId: string, ogrenildi: boolean): Promise<boolean> {
  const r = ogrenildi
    ? await sql()`update yanlis_defteri set ogrenildi = now() where kullanici_id = ${kullaniciId} and soru_id = ${soruId} and ogrenildi is null`
    : await sql()`update yanlis_defteri set ogrenildi = null, dogru_seri = 0, sonraki_tekrar = now() where kullanici_id = ${kullaniciId} and soru_id = ${soruId}`;
  return r.count > 0;
}

export class TekrarHatasi extends Error {}

/** Defterdeki açık sorulardan (önce tekrar zamanı gelenler) bir tekrar sınavı hazırlar */
export async function tekrarSinaviOlustur(kullaniciId: string, dersId: string, enFazla = 20): Promise<Sinav> {
  const ders = await dersGetir(dersId);
  if (!ders) throw new TekrarHatasi("Ders bulunamadı.");
  const satirlar = await sql()<{ soru_id: string; hafta: number; tip: Soru["tip"] }[]>`
    select d.soru_id, d.hafta, q.tip from yanlis_defteri d join sorular q on q.id = d.soru_id
    where d.kullanici_id = ${kullaniciId} and d.ders_id = ${dersId} and d.ogrenildi is null and q.aktif
    order by (d.sonraki_tekrar <= now()) desc, d.sonraki_tekrar, d.yanlis_sayisi desc
    limit ${enFazla}`;
  if (!satirlar.length) throw new TekrarHatasi("Bu derste tekrar edilecek soru kalmadı.");
  const tipSira = { coktan: 0, dy: 1, klasik: 2 } as const;
  const sirali = [...satirlar].sort((a, b) => tipSira[a.tip] - tipSira[b.tip] || a.hafta - b.hafta);
  const sureDk = Math.min(90, Math.max(10, Math.ceil(sirali.reduce((t, s) => t + (s.tip === "klasik" ? 5 : 1.5), 0))));
  const simdi = new Date();
  return {
    id: randomUUID(),
    kullaniciId,
    dersId,
    haftalar: [...new Set(sirali.map((s) => s.hafta))].sort((a, b) => a - b),
    zorluk: "karisik",
    sureDk,
    soruIdleri: sirali.map((s) => s.soru_id),
    baslangic: simdi.toISOString(),
    bitis: new Date(simdi.getTime() + sureDk * 60_000).toISOString(),
    durum: "devam",
    tur: "tekrar",
  };
}
