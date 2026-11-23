import { NextResponse } from "next/server";
import { z } from "zod";
import { supabaseSunucu } from "@/lib/supabase/sunucu";

export async function POST(req: Request) {
  const sonuc = z.object({ eposta: z.string().trim().toLowerCase().email() }).safeParse(await req.json().catch(() => null));
  if (!sonuc.success) return NextResponse.json({ hata: "Geçerli bir e-posta gir." }, { status: 400 });
  const supabase = await supabaseSunucu();
  const origin = new URL(req.url).origin;
  const { error } = await supabase.auth.resetPasswordForEmail(sonuc.data.eposta, { redirectTo: `${origin}/auth/callback?sonra=/sifre-yenile` });
  if (error?.status === 429) return NextResponse.json({ hata: "Çok fazla deneme yapıldı, biraz sonra tekrar dene." }, { status: 429 });
  // E-postanın kayıtlı olup olmadığını belli etmemek için her durumda aynı yanıt
  return NextResponse.json({ tamam: true });
}
