import "server-only";

export type IslenmisGorsel = { veri: Buffer; mime: "image/jpeg" | "image/png" | "image/webp"; genislik: number | null; yukseklik: number | null };
export class GorselHatasi extends Error {}

/** Dosyanın gerçek türü (uzantıya ya da tarayıcının söylediğine güvenilmez) */
export function gorselTuru(b: Buffer): IslenmisGorsel["mime"] | null {
  if (b.length > 3 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return "image/jpeg";
  if (b.length > 8 && b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return "image/png";
  if (b.length > 12 && b.subarray(0, 4).toString("ascii") === "RIFF" && b.subarray(8, 12).toString("ascii") === "WEBP") return "image/webp";
  return null;
}

/** Yedek yol: JPEG'deki EXIF/konum (APP1–APP15) ve yorum bölümlerini siler */
export function jpegMetaSil(b: Buffer): Buffer {
  const parcalar: Buffer[] = [b.subarray(0, 2)];
  let i = 2;
  while (i + 4 <= b.length) {
    if (b[i] !== 0xff) throw new GorselHatasi("Bozuk JPEG dosyası.");
    const isaret = b[i + 1];
    if (isaret === 0xda) { parcalar.push(b.subarray(i)); return Buffer.concat(parcalar); } // görüntü verisi başlıyor
    const uzunluk = b.readUInt16BE(i + 2);
    const sil = (isaret >= 0xe1 && isaret <= 0xef) || isaret === 0xfe;
    if (!sil) parcalar.push(b.subarray(i, i + 2 + uzunluk));
    i += 2 + uzunluk;
  }
  throw new GorselHatasi("Bozuk JPEG dosyası.");
}

/**
 * Yüklenen fotoğrafı güvenli hâle getirir: gerçek türünü doğrular, yönünü düzeltir, en uzun kenarı 1600 px'e küçültür
 * ve konum dahil tüm üst verileri silerek JPEG olarak yeniden kodlar.
 */
export async function gorselIsle(girdi: Buffer): Promise<IslenmisGorsel> {
  const tur = gorselTuru(girdi);
  if (!tur) throw new GorselHatasi("Yalnızca JPG, PNG ya da WEBP fotoğraf yükleyebilirsin.");
  // Yedek yol yalnızca görsel kütüphanesi hiç yüklenemediğinde; kütüphane dosyayı açamıyorsa dosya bozuk/sahtedir
  let sharp: typeof import("sharp").default;
  try { sharp = (await import("sharp")).default; } catch (e) {
    if (tur !== "image/jpeg") throw new GorselHatasi("Bu fotoğraf işlenemedi. JPG olarak yüklemeyi dene.");
    console.error("sharp kullanılamadı, JPEG üst verisi elle siliniyor:", (e as Error).message);
    return { veri: jpegMetaSil(girdi), mime: "image/jpeg", genislik: null, yukseklik: null };
  }
  try {
    const { data, info } = await sharp(girdi, { limitInputPixels: 50_000_000 })
      .rotate()
      .resize({ width: 1600, height: 1600, fit: "inside", withoutEnlargement: true })
      .jpeg({ quality: 82, mozjpeg: true })
      .toBuffer({ resolveWithObject: true });
    return { veri: data, mime: "image/jpeg", genislik: info.width, yukseklik: info.height };
  } catch {
    throw new GorselHatasi("Bu fotoğraf açılamadı; dosya bozuk olabilir. Başka bir fotoğraf dene.");
  }
}
