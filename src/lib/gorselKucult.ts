/** Fotoğrafı tarayıcıda en uzun kenarı 1600 px olacak şekilde küçültür (yükleme hızı); sunucu ayrıca yeniden işler */
export async function kucult(dosya: File): Promise<Blob> {
  const bmp = await createImageBitmap(dosya).catch(() => null);
  if (!bmp) return dosya;
  const oran = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
  const c = document.createElement("canvas");
  c.width = Math.round(bmp.width * oran); c.height = Math.round(bmp.height * oran);
  c.getContext("2d")!.drawImage(bmp, 0, 0, c.width, c.height);
  return new Promise((ok) => c.toBlob((b) => ok(b ?? dosya), "image/jpeg", 0.85));
}
