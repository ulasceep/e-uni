import "server-only";
import { sql } from "./db";

export type Tarz = { coktan: number; dy: number; klasik: number; agirlikli: number[] };
export type TarzBilgisi = Tarz & { kaynak: "kendin" | "okul"; kisi: number };
const OKUL_ICIN_KISI = 3;

/** Öğrencinin kaydettiği tarz; yoksa aynı üniversitede aynı dersi alan en az 3 öğrencinin ortalaması */
export async function tarzGetir(kullaniciId: string, dersId: string, universite: string): Promise<TarzBilgisi | null> {
  try {
    const [benim] = await sql()<Tarz[]>`select coktan, dy, klasik, agirlikli from hoca_tarzi where kullanici_id = ${kullaniciId} and ders_id = ${dersId}`;
    if (benim) return { ...benim, kaynak: "kendin", kisi: 1 };
    const [okul] = await sql()<(Omit<Tarz, "agirlikli"> & { kisi: number })[]>`
      select count(*)::int as kisi, round(avg(coktan))::int as coktan, round(avg(dy))::int as dy, round(avg(klasik))::int as klasik
      from hoca_tarzi t join profiller p on p.id = t.kullanici_id where t.ders_id = ${dersId} and p.universite = ${universite}`;
    return okul.kisi >= OKUL_ICIN_KISI && okul.coktan + okul.dy + okul.klasik > 0 ? { ...okul, agirlikli: [], kaynak: "okul" } : null;
  } catch {
    return null; // Güncelleme 26 henüz çalıştırılmadı
  }
}

export async function tarzKaydet(kullaniciId: string, dersId: string, t: Tarz): Promise<void> {
  await sql()`
    insert into hoca_tarzi (kullanici_id, ders_id, coktan, dy, klasik, agirlikli)
    values (${kullaniciId}, ${dersId}, ${t.coktan}, ${t.dy}, ${t.klasik}, ${t.agirlikli}::smallint[])
    on conflict (kullanici_id, ders_id) do update set coktan = excluded.coktan, dy = excluded.dy, klasik = excluded.klasik, agirlikli = excluded.agirlikli, guncelleme = now()`;
}
