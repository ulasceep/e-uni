import { NextResponse } from "next/server";
import { bildirimleriHesapla, sabahOzeti } from "@/lib/bildirimler";
import { bugunGonderilmemisAboneler, gonder, gonderildiIsaretle, pushHazirMi } from "@/lib/push";
import { hizSayaclariniTemizle } from "@/lib/hizSiniri";
import { sahipsizGorselleriSil } from "@/lib/kampus";
import { notTemizligi } from "@/lib/notAsistani";
import { kullaniciOturumu } from "@/lib/uyelik";
import { trGun } from "@/lib/zaman";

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
  if (!pushHazirMi()) return NextResponse.json({ atlandi: "Bildirim anahtarları tanımlı değil.", temizlik });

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
  return NextResponse.json({ tamam: true, kullanici, gonderilen, sessiz, temizlik });
}
