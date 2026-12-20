import { NextResponse } from "next/server";
import { adminDogrula } from "@/lib/admin";
import { yonetimKaydi } from "@/lib/yonetimKaydi";
import { vapidAnahtarlariUret } from "@/lib/push";

// Yönetici için yeni bir bildirim anahtar çifti üretir (saklanmaz; Vercel'e elle girilir)
export async function POST() {
  const yonetici = await adminDogrula();
  if (!yonetici) return NextResponse.json({ hata: "Yetkisiz." }, { status: 401 });
  const a = vapidAnahtarlariUret();
  await yonetimKaydi(yonetici, "vapid-uret");
  const cron = Buffer.from(crypto.getRandomValues(new Uint8Array(24))).toString("base64url");
  return NextResponse.json({ publicKey: a.publicKey, privateKey: a.privateKey, cronSecret: cron }, { headers: { "cache-control": "no-store" } });
}
