import { NextResponse } from "next/server";
import { adminDogrula } from "@/lib/admin";
import { vapidAnahtarlariUret } from "@/lib/push";

// Yönetici için yeni bir bildirim anahtar çifti üretir (saklanmaz; Vercel'e elle girilir)
export async function POST() {
  if (!(await adminDogrula())) return NextResponse.json({ hata: "Yetkisiz." }, { status: 401 });
  const a = vapidAnahtarlariUret();
  const cron = Buffer.from(crypto.getRandomValues(new Uint8Array(24))).toString("base64url");
  return NextResponse.json({ publicKey: a.publicKey, privateKey: a.privateKey, cronSecret: cron }, { headers: { "cache-control": "no-store" } });
}
