import { after, NextResponse } from "next/server";
import { hash } from "bcryptjs";
import { z } from "zod";
import { DogrulamaHatasi, ikiAdimAcikMi, kodGonder, koduKontrolEt, koduKullan } from "@/lib/dogrulamaKodu";
import { sql } from "@/lib/db";
import { COK_DENEME, hizSinirlari, istemciIp } from "@/lib/hizSiniri";

const Eposta = z.string().trim().toLowerCase().email();
const hata = (mesaj: string, status: number) => NextResponse.json({ hata: mesaj }, { status });

/** Şifremi unuttum, 1. adım: hesap varsa e-postaya kod gider. Yanıt, e-postanın kayıtlı olup olmadığını belli etmez. */
export async function POST(req: Request) {
  const s = z.object({ eposta: Eposta }).safeParse(await req.json().catch(() => null));
  if (!s.success) return hata("Geçerli bir e-posta gir.", 400);
  if (!ikiAdimAcikMi()) return hata("Şifre sıfırlama şu an kapalı. Biraz sonra tekrar dene.", 503);
  const { eposta } = s.data;
  if (!(await hizSinirlari([["sifirla-ip", istemciIp(req), 60, 3600], ["sifirla-eposta", eposta, 5, 3600]]))) return hata(COK_DENEME, 429);
  // Yanıttan sonra çalışır: süre farkı hesabın varlığını ele vermesin
  after(async () => {
    const [u] = await sql()<{ id: string }[]>`select id from auth.users where lower(email) = ${eposta}`;
    if (u) await kodGonder({ amac: "sifre", eposta, kullaniciId: u.id }).catch((e) => console.error("şifre kodu:", e));
  });
  return NextResponse.json({ tamam: true });
}

/** 2. adım: kod doğruysa yeni şifre yazılır ve bütün açık oturumlar kapanır */
export async function PUT(req: Request) {
  const s = z.object({ eposta: Eposta, kod: z.string().trim().regex(/^\d{6}$/), sifre: z.string().min(8).max(72) })
    .safeParse(await req.json().catch(() => null));
  if (!s.success) return hata(s.error.issues[0]?.path[0] === "sifre" ? "Şifre en az 8 karakter olmalı." : "E-postana gelen 6 haneli kodu yaz.", 400);
  const { eposta, kod, sifre } = s.data;
  if (!(await hizSinirlari([["sifirla-kod-ip", istemciIp(req), 60, 900], ["sifirla-kod-eposta", eposta, 15, 900]]))) return hata(COK_DENEME, 429);
  try {
    const { kullaniciId } = await koduKontrolEt("sifre", eposta, kod);
    const ozet = await hash(sifre, 10); // Supabase Auth'un kullandığı biçim (bcrypt)
    await sql().begin(async (tx) => {
      await tx`update auth.users set encrypted_password = ${ozet} where id = ${kullaniciId}`;
      await tx`delete from auth.sessions where user_id = ${kullaniciId}`;
    });
    await koduKullan("sifre", eposta);
    return NextResponse.json({ tamam: true });
  } catch (e) {
    if (e instanceof DogrulamaHatasi) return hata("Kod hatalı ya da süresi dolmuş.", 400);
    console.error("şifre sıfırlama:", e);
    return hata("Şifre güncellenemedi, tekrar dene.", 500);
  }
}
