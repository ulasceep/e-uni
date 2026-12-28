import { NextResponse } from "next/server";
import { z } from "zod";
import { adminDogrula } from "@/lib/admin";
import { yonetimKaydi } from "@/lib/yonetimKaydi";
import { sql } from "@/lib/db";
import { bolumGetir } from "@/lib/depo";

// Öğrencinin rolünü değiştirir veya üyeliğini sonlandırır
const Istek = z.discriminatedUnion("islem", [
  z.object({ islem: z.literal("rol"), kullaniciId: z.string().uuid(), rol: z.enum(["ogrenci", "admin"]) }),
  z.object({ islem: z.literal("uyelik-bitir"), kullaniciId: z.string().uuid() }),
  z.object({ islem: z.literal("ders-secimi-ac"), kullaniciId: z.string().uuid() }),
  // Okul bilgileri öğrenciye kilitlidir; yanlış girilmişse yalnızca yönetici düzeltir
  z.object({
    islem: z.literal("okul"), kullaniciId: z.string().uuid(),
    universite: z.string().trim().min(3).max(120), bolumId: z.string().regex(/^[a-z0-9-]+$/), sinif: z.number().int().min(1).max(6),
  }),
]);

export async function POST(req: Request) {
  const yonetici = await adminDogrula();
  if (!yonetici) return NextResponse.json({ hata: "Yetkisiz." }, { status: 403 });
  const s = Istek.safeParse(await req.json().catch(() => null));
  if (!s.success) return NextResponse.json({ hata: "Geçersiz istek." }, { status: 400 });
  const db = sql();
  if (s.data.islem === "rol") {
    if (yonetici.kullaniciId === s.data.kullaniciId && s.data.rol !== "admin") {
      return NextResponse.json({ hata: "Kendi yönetici yetkini kaldıramazsın." }, { status: 400 });
    }
    await db`update profiller set rol = ${s.data.rol} where id = ${s.data.kullaniciId}`;
    await yonetimKaydi(yonetici, "rol", s.data.kullaniciId, { rol: s.data.rol });
  } else if (s.data.islem === "okul") {
    const d = s.data;
    if (!(await bolumGetir(d.bolumId))) return NextResponse.json({ hata: "Bölüm bulunamadı." }, { status: 400 });
    await db.begin(async (tx) => {
      // Veritabanındaki kilit yalnızca bu işlem için yönetici düzeltmesi olarak açılır
      const [eski] = await tx<{ bolum_id: string }[]>`select bolum_id from profiller where id = ${d.kullaniciId}`;
      await tx`select set_config('e_uni.yonetim_duzeltmesi', 'evet', true)`;
      await tx`update profiller set universite = ${d.universite}, bolum_id = ${d.bolumId}, sinif = ${d.sinif},
                 bolum_ozel_ad = case when ${d.bolumId} like 'diger-%' then bolum_ozel_ad else null end
               where id = ${d.kullaniciId}`;
      // Bölüm değiştiyse eski bölümün ders seçimi ve paket kilidi kalkar
      if (eski?.bolum_id !== d.bolumId) await tx`delete from ders_secimleri where kullanici_id = ${d.kullaniciId}`;
    });
    await yonetimKaydi(yonetici, "okul-duzelt", d.kullaniciId, { universite: d.universite, bolumId: d.bolumId, sinif: d.sinif });
  } else if (s.data.islem === "ders-secimi-ac") {
    await db`update ders_secimleri set kilit_uyelik = null where kullanici_id = ${s.data.kullaniciId}`;
    await yonetimKaydi(yonetici, "ders-secimi-ac", s.data.kullaniciId);
  } else {
    // Aktif ve ileri tarihli üyelikleri şimdi bitir (iade vb. durumlar için)
    // Sırada bekleyen (başlangıcı ileride) üyelik de geçmişe çekilir; yoksa o gün kısa süreliğine aktifleşirdi
    await db`update uyelikler set baslangic = least(baslangic, now() - interval '1 second'), bitis = now()
             where kullanici_id = ${s.data.kullaniciId} and bitis > now()`;
    await yonetimKaydi(yonetici, "uyelik-bitir", s.data.kullaniciId);
  }
  return NextResponse.json({ tamam: true });
}
