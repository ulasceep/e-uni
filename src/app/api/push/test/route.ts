import { NextResponse } from "next/server";
import { kullaniciyaGonder, pushHazirMi } from "@/lib/push";
import { oturumGetir } from "@/lib/uyelik";

// Kullanıcının kendi cihazlarına deneme bildirimi gönderir
export async function POST() {
  const oturum = await oturumGetir();
  if (!oturum) return NextResponse.json({ hata: "Giriş yapmalısın." }, { status: 401 });
  if (!pushHazirMi()) return NextResponse.json({ hata: "Bildirimler henüz yapılandırılmadı." }, { status: 503 });
  const n = await kullaniciyaGonder(oturum.kullaniciId, {
    baslik: "e-üni bildirimleri açık ✓", govde: "Sınavların yaklaştığında ve çalışma zamanı geldiğinde seni burada hatırlatacağım.", href: "/takvim", etiket: "deneme",
  });
  return n ? NextResponse.json({ tamam: true, cihaz: n }) : NextResponse.json({ hata: "Kayıtlı cihaz bulunamadı; bildirimleri yeniden aç." }, { status: 404 });
}
