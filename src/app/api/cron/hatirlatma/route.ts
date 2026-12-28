import { NextResponse } from "next/server";
import { bildirimleriHesapla, sabahOzeti } from "@/lib/bildirimler";
import { bugunGonderilmemisAboneler, gonder, gonderildiIsaretle, pushHazirMi } from "@/lib/push";
import { hizSayaclariniTemizle } from "@/lib/hizSiniri";
import { sahipsizGorselleriSil } from "@/lib/kampus";
import { notTemizligi } from "@/lib/notAsistani";
import { kullaniciOturumu } from "@/lib/uyelik";
import { soruOlcumleriniGuncelle } from "@/lib/soruKalitesi";
import { trGun } from "@/lib/zaman";
import { canliHatirlatmalariGonder } from "@/lib/canliDers";
import { sql } from "@/lib/db";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

// Her sabah Vercel Cron tarafından çağrılır (vercel.json). Yalnızca CRON_SECRET ile yetkilendirilmiş istekler işlenir.
export async function GET(req: Request) {
  const gizli = process.env.CRON_SECRET;
  if (!gizli || req.headers.get("authorization") !== `Bearer ${gizli}`) return NextResponse.json({ hata: "Yetkisiz." }, { status: 401 });
  // Not asistanının yarım kalmış yüklemelerini ve eski dosya parçalarını temizle
  const temizlik = await notTemizligi().catch((e) => { console.error("Not temizliği:", e); return null; });
  await hizSayaclariniTemizle().catch(() => 0);
  await sahipsizGorselleriSil().catch((e) => console.error("Sahipsiz fotoğraf temizliği:", e));
  await soruOlcumleriniGuncelle().catch((e) => console.error("Soru ölçümleri:", e));
  // KVKK metnindeki saklama süreleri dolan kayıtlar silinir
  const db = sql();
  await Promise.all([
    db`delete from ziyaretler where gun < current_date - 365`,
    db`delete from bekleme_listesi where haber_verildi < now() - interval '90 days'`,
    db`update icerik_bildirimleri set ad = '', eposta = '' where durum = 'kapali' and kapanma < now() - interval '1 year' and (ad <> '' or eposta <> '')`,
  ]).catch((e) => console.error("Saklama süresi temizliği:", e));
  // Önümüzdeki 24 saatte başlayacak canlı dersler için e-posta + telefon bildirimi (her öğrenciye bir kez)
  const site = (process.env.NEXT_PUBLIC_SITE_URL || new URL(req.url).origin).replace(/\/$/, "");
  const canli = await canliHatirlatmalariGonder(site).catch((e) => { console.error("Canlı ders hatırlatması:", e); return null; });
  if (!pushHazirMi()) return NextResponse.json({ atlandi: "Bildirim anahtarları tanımlı değil.", temizlik, canli });

  const bugun = trGun();
  const baslangic = Date.now();
  let gonderilen = 0, sessiz = 0, kullanici = 0;
  const islenen = new Set<string>();
  // Süre sınırı içinde kalmak için partiler hâlinde işlenir; kalanlar ertesi çağrıda/elle tetiklemede işlenir
  while (Date.now() - baslangic < 45_000) {
    const parti = (await bugunGonderilmemisAboneler(bugun, 200)).filter((a) => !islenen.has(a.kullanici_id));
    if (!parti.length) break;
    const kullanicilar = [...new Set(parti.map((a) => a.kullanici_id))];
    for (const id of kullanicilar) {
      islenen.add(id);
      kullanici++;
      try {
        const oturum = await kullaniciOturumu(id);
        const ozet = oturum ? sabahOzeti(await bildirimleriHesapla(oturum)) : null;
        if (ozet) {
          for (const a of parti.filter((x) => x.kullanici_id === id)) if (await gonder(a, { ...ozet, etiket: `sabah-${bugun}` })) gonderilen++;
        } else sessiz++;
      } catch (e) {
        console.error("Hatırlatma hazırlanamadı:", id, e);
      }
      await gonderildiIsaretle(id, bugun);
      if (Date.now() - baslangic > 45_000) break;
    }
  }
  return NextResponse.json({ tamam: true, kullanici, gonderilen, sessiz, temizlik, canli });
}
