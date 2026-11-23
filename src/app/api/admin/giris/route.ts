import { NextResponse } from "next/server";
import { adminDogrula } from "@/lib/admin";
import { aiHazirMi } from "@/lib/ai";

export async function POST(req: Request) {
  if (!process.env.ADMIN_SIFRE) {
    return NextResponse.json({ hata: "Sunucuda ADMIN_SIFRE tanımlı değil (.env.local)." }, { status: 500 });
  }
  if (!adminDogrula(req)) return NextResponse.json({ hata: "Şifre hatalı." }, { status: 401 });
  return NextResponse.json({ tamam: true, aiHazir: aiHazirMi() });
}
