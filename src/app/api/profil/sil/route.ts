import { NextResponse } from "next/server";
import { z } from "zod";
import { sql } from "@/lib/db";
import { supabaseSunucu } from "@/lib/supabase/sunucu";
import { COK_DENEME, hizSinirlari, istemciIp } from "@/lib/hizSiniri";
import { oturumGetir } from "@/lib/uyelik";

// KVKK: kullanıcı hesabını ve kişisel verilerini siler. Ödeme kayıtları yasal saklama için kişiyle bağı koparılarak tutulur.
const Istek = z.object({ sifre: z.string().min(1).max(72), onay: z.literal("SİL") });

export async function POST(req: Request) {
  const o = await oturumGetir();
  if (!o) return NextResponse.json({ hata: "Giriş yapmalısın." }, { status: 401 });
  const s = Istek.safeParse(await req.json().catch(() => null));
  if (!s.success) return NextResponse.json({ hata: "Onay için kutuya SİL yaz ve şifreni gir." }, { status: 400 });
  if (o.profil?.rol === "admin") {
    const [{ n }] = await sql()<{ n: number }[]>`select count(*)::int as n from profiller where rol = 'admin'`;
    if (n <= 1) return NextResponse.json({ hata: "Son yönetici hesabı silinemez. Önce başka birini yönetici yap." }, { status: 400 });
  }
  // Ödemesi alınmış canlı dersi olan hoca kendi kendine silinemez (öğrenci kayıtları ve hak ediş kaybolmasın)
  const [ucretli] = await sql()`select 1 from canli_dersler c join canli_katilimlar k on k.canli_ders_id = c.id where c.hoca_id = ${o.kullaniciId} limit 1`.catch(() => []);
  if (ucretli) return NextResponse.json({ hata: "Hoca hesabında öğrencilerin ödeme yaptığı dersler var. Hesabını kapatmak için bize yaz; iade ve hak ediş işlemlerini birlikte tamamlayalım." }, { status: 400 });
  if (!(await hizSinirlari([["sifre-dogrula", o.kullaniciId, 5, 900], ["sifre-dogrula-ip", istemciIp(req), 20, 900]]))) {
    return NextResponse.json({ hata: COK_DENEME }, { status: 429 });
  }
  const supabase = await supabaseSunucu();
  const { error } = await supabase.auth.signInWithPassword({ email: o.eposta, password: s.data.sifre });
  if (error) return NextResponse.json({ hata: "Şifre hatalı." }, { status: 400 });
  // auth.users silinince profil, sınavlar, üyelikler, görüntülemeler zincirleme silinir; ödemelerde kullanıcı alanı boşalır
  await sql()`delete from auth.users where id = ${o.kullaniciId}`;
  await supabase.auth.signOut().catch(() => undefined);
  return NextResponse.json({ tamam: true });
}
