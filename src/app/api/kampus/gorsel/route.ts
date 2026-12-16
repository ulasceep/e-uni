import { NextResponse } from "next/server";
import { hizSiniri } from "@/lib/hizSiniri";
import { GorselHatasi, gorselIsle } from "@/lib/gorsel";
import { gorselKaydet } from "@/lib/kampus";
import { erisimVarMi, oturumGetir } from "@/lib/uyelik";

const EN_FAZLA_BAYT = 4 * 1024 * 1024;

// Kampüs fotoğrafı yükleme: işlenip (küçültme + konum bilgisi silme) sahipsiz kaydedilir, paylaşım gönderilince bağlanır
export async function POST(req: Request) {
  const o = await oturumGetir();
  if (!o?.profil) return NextResponse.json({ hata: "Giriş yapmalısın." }, { status: 401 });
  // Sayfa gibi API de aktif paket ister (yönetici her zaman girer)
  if (!erisimVarMi(o)) return NextResponse.json({ hata: "Kampüs paketi olan öğrencilere açık." }, { status: 403 });
  if (!(await hizSiniri("kampus-gorsel", o.kullaniciId, o.profil.rol === "admin" ? 1000 : 40, 86400))) {
    return NextResponse.json({ hata: "Bugün en fazla 40 fotoğraf yükleyebilirsin." }, { status: 429 });
  }
  const form = await req.formData().catch(() => null);
  const dosya = form?.get("dosya");
  if (!(dosya instanceof Blob)) return NextResponse.json({ hata: "Fotoğraf bulunamadı." }, { status: 400 });
  if (dosya.size > EN_FAZLA_BAYT) return NextResponse.json({ hata: "Fotoğraf en fazla 4 MB olabilir." }, { status: 413 });
  try {
    const g = await gorselIsle(Buffer.from(await dosya.arrayBuffer()));
    const id = await gorselKaydet(o.kullaniciId, g);
    return NextResponse.json({ id });
  } catch (e) {
    if (e instanceof GorselHatasi) return NextResponse.json({ hata: e.message }, { status: 400 });
    console.error("Fotoğraf yüklenemedi:", e);
    return NextResponse.json({ hata: "Fotoğraf yüklenemedi, tekrar dene." }, { status: 500 });
  }
}
