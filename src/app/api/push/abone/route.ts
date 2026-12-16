import { NextResponse } from "next/server";
import { z } from "zod";
import { aboneKaydet, aboneSil, pushHazirMi } from "@/lib/push";
import { oturumGetir } from "@/lib/uyelik";

const Abonelik = z.object({
  // Yalnızca tarayıcıların bilinen bildirim servislerine izin verilir (sunucunun rastgele adrese istek atması engellenir)
  endpoint: z.string().url().max(1000).refine((u) => {
    try {
      const { protocol, hostname: h } = new URL(u);
      return protocol === "https:" && (h === "fcm.googleapis.com" || h === "updates.push.services.mozilla.com" || h.endsWith(".push.apple.com") || h.endsWith(".notify.windows.com"));
    } catch { return false; }
  }, "Bilinmeyen bildirim servisi"),
  keys: z.object({ p256dh: z.string().min(10).max(200), auth: z.string().min(8).max(100) }),
});

// Tarayıcının bildirim aboneliğini kaydeder
export async function POST(req: Request) {
  const oturum = await oturumGetir();
  if (!oturum) return NextResponse.json({ hata: "Giriş yapmalısın." }, { status: 401 });
  if (!pushHazirMi()) return NextResponse.json({ hata: "Bildirimler henüz yapılandırılmadı." }, { status: 503 });
  const a = Abonelik.safeParse(await req.json().catch(() => null));
  if (!a.success) return NextResponse.json({ hata: "Abonelik bilgisi geçersiz." }, { status: 400 });
  await aboneKaydet(oturum.kullaniciId, a.data);
  return NextResponse.json({ tamam: true });
}

// Aboneliği kaldırır
export async function DELETE(req: Request) {
  const oturum = await oturumGetir();
  if (!oturum) return NextResponse.json({ hata: "Giriş yapmalısın." }, { status: 401 });
  const govde = (await req.json().catch(() => null)) as { endpoint?: string } | null;
  if (govde?.endpoint) await aboneSil(oturum.kullaniciId, govde.endpoint);
  return NextResponse.json({ tamam: true });
}
