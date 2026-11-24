import { NextResponse } from "next/server";
import { z } from "zod";
import { aiHazirMi } from "@/lib/ai";
import { dersGetir } from "@/lib/depo";
import { SINIRLAR, notOlustur, type NotDosyasi } from "@/lib/notAsistani";
import { erisimVarMi, oturumGetir } from "@/lib/uyelik";

const MB = 1024 * 1024;
const Istek = z.object({
  baslik: z.string().trim().max(120).default(""),
  dersId: z.string().regex(/^[a-z0-9-]+$/).nullable().default(null),
  dosyalar: z.array(z.object({
    ad: z.string().trim().min(1).max(200),
    tur: z.enum(["pdf", "resim", "metin"]),
    mime: z.enum(["application/pdf", "image/jpeg", "image/png", "image/webp", "text/plain"]),
    boyut: z.number().int().positive(),
  })).min(1).max(12),
});

// Yeni not kaydı açar; dosyalar ardından parça parça yüklenir (/api/notlar/[id]/parca)
export async function POST(req: Request) {
  const o = await oturumGetir();
  if (!o?.profil) return NextResponse.json({ hata: "Giriş yapmalısın." }, { status: 401 });
  if (!erisimVarMi(o)) return NextResponse.json({ hata: "Not asistanı için aktif üyelik gerekiyor." }, { status: 402 });
  if (!aiHazirMi()) return NextResponse.json({ hata: "Not asistanı şu an kapalı." }, { status: 503 });
  const s = Istek.safeParse(await req.json().catch(() => null));
  if (!s.success) return NextResponse.json({ hata: "İstek okunamadı." }, { status: 400 });
  const { baslik, dersId, dosyalar } = s.data;

  const pdf = dosyalar.filter((d) => d.tur === "pdf");
  const resim = dosyalar.filter((d) => d.tur === "resim");
  const metin = dosyalar.filter((d) => d.tur === "metin");
  const turUyusmuyor = dosyalar.some((d) => (d.tur === "pdf") !== (d.mime === "application/pdf") || (d.tur === "metin") !== (d.mime === "text/plain"));
  if (turUyusmuyor) return NextResponse.json({ hata: "Desteklenmeyen dosya türü." }, { status: 400 });
  if (pdf.length > 1) return NextResponse.json({ hata: "Bir notta tek PDF yükleyebilirsin; birden fazla PDF'yi ayrı notlar olarak yükle." }, { status: 400 });
  if (pdf.some((d) => d.boyut > SINIRLAR.pdfMb * MB)) return NextResponse.json({ hata: `PDF en fazla ${SINIRLAR.pdfMb} MB olabilir.` }, { status: 400 });
  if (resim.length > SINIRLAR.resimAdet) return NextResponse.json({ hata: `En fazla ${SINIRLAR.resimAdet} fotoğraf yükleyebilirsin.` }, { status: 400 });
  if (resim.some((d) => d.boyut > SINIRLAR.resimMb * MB)) return NextResponse.json({ hata: `Her fotoğraf en fazla ${SINIRLAR.resimMb} MB olabilir.` }, { status: 400 });
  if (metin.length > 1 || metin.some((d) => d.boyut > SINIRLAR.metinKarakter * 4)) return NextResponse.json({ hata: "Yazılı not çok uzun." }, { status: 400 });
  if (dosyalar.reduce((t, d) => t + d.boyut, 0) > 20 * MB) return NextResponse.json({ hata: "Toplam boyut en fazla 20 MB olabilir." }, { status: 400 });
  if (dersId && !(await dersGetir(dersId))) return NextResponse.json({ hata: "Ders bulunamadı." }, { status: 400 });

  const kayit: NotDosyasi[] = dosyalar.map((d) => ({ ...d, parca: Math.ceil(d.boyut / SINIRLAR.parcaBayt) }));
  // Başlık yazılmadıysa geçici bir ad verilir; işlem bitince asistanın önerdiği başlık kullanılır
  const geciciAd = pdf.length ? pdf[0].ad.replace(/\.pdf$/i, "").slice(0, 120) : resim.length ? `Fotoğraf notu (${resim.length})` : "Yazılı not";
  const sonuc = await notOlustur(o.kullaniciId, baslik || geciciAd, !baslik, dersId, kayit);
  if ("hata" in sonuc) return NextResponse.json(sonuc, { status: 429 });
  return NextResponse.json({ id: sonuc.id, parcaBayt: SINIRLAR.parcaBayt });
}
