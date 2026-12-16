import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { z } from "zod";
import { oturumGetir } from "@/lib/uyelik";
import { sql } from "@/lib/db";
import { bolumGetir } from "@/lib/depo";
import { bitenSinavSayisi, kisaAd, YORUM_ETIKETI, YORUM_ICIN_SINAV } from "@/lib/yorumlar";

const Istek = z.object({
  metin: z.string().trim().min(20, "Yorum en az 20 karakter olmalı.").max(400, "Yorum en fazla 400 karakter olabilir."),
  puan: z.number().int().min(1).max(5),
  adGosterimi: z.enum(["kisa", "ilk"]),
  yayinIzni: z.literal(true, { message: "Yayın iznini onaylaman gerekiyor." }),
});

/**
 * Öğrenci e-üni hakkında yorum bırakır (öğrenci başına tek yorum; düzenlenince yeniden onaya düşer).
 * Şartlar: giriş yapmış, kimliği doğrulanmış (elle incelemede değil) ve en az bir sınav bitirmiş olmak.
 */
export async function POST(req: Request) {
  const o = await oturumGetir();
  if (!o?.profil) return NextResponse.json({ hata: "Giriş yapmalısın." }, { status: 401 });
  const s = Istek.safeParse(await req.json().catch(() => null));
  if (!s.success) return NextResponse.json({ hata: s.error.issues[0]?.message ?? "Geçersiz istek." }, { status: 400 });

  const db = sql();
  // Yorumlar "Doğrulanmış öğrenci" rozetiyle yayınlanır: T.C. kimliği (NVİ) doğrulanmamış hesap yorum bırakamaz
  const [p] = await db<{ kimlik_inceleme: boolean; tc_ozet: string | null }[]>`select kimlik_inceleme, tc_ozet from profiller where id = ${o.kullaniciId}`;
  if (!p || p.kimlik_inceleme || !p.tc_ozet) return NextResponse.json({ hata: "Yorum bırakmak için kimliğinin doğrulanmış olması gerekiyor (ilk paket alımında yapılır)." }, { status: 403 });
  if ((await bitenSinavSayisi(o.kullaniciId)) < YORUM_ICIN_SINAV) {
    return NextResponse.json({ hata: "Yorum bırakmak için önce en az bir sınav çözmelisin." }, { status: 403 });
  }

  const bolum = await bolumGetir(o.profil.bolumId);
  const gorunenAd = s.data.adGosterimi === "kisa" ? kisaAd(o.profil.ad, o.profil.soyad) : o.profil.ad.trim().split(/\s+/)[0];
  await db`
    insert into ogrenci_yorumlari (kullanici_id, metin, puan, gorunen_ad, universite, bolum, sinif, yayin_izni)
    values (${o.kullaniciId}, ${s.data.metin}, ${s.data.puan}, ${gorunenAd}, ${o.profil.universite}, ${bolum?.ad ?? ""}, ${o.profil.sinif}, true)
    on conflict (kullanici_id) do update set metin = excluded.metin, puan = excluded.puan, gorunen_ad = excluded.gorunen_ad,
      universite = excluded.universite, bolum = excluded.bolum, sinif = excluded.sinif, yayin_izni = true,
      durum = 'bekliyor', guncelleme = now()`;
  revalidateTag(YORUM_ETIKETI);
  return NextResponse.json({ tamam: true });
}

/** Öğrenci yorumunu siler ya da yayın iznini geri çeker (yorum hemen yayından kalkar) */
export async function DELETE() {
  const o = await oturumGetir();
  if (!o?.profil) return NextResponse.json({ hata: "Giriş yapmalısın." }, { status: 401 });
  await sql()`delete from ogrenci_yorumlari where kullanici_id = ${o.kullaniciId}`;
  revalidateTag(YORUM_ETIKETI);
  return NextResponse.json({ tamam: true });
}
