// Yalnızca otomatik testlerde (TEST_HATA_ROTASI=1) bilerek hata fırlatır; canlıda 404 döner
export async function GET() {
  if (process.env.TEST_HATA_ROTASI !== "1") return new Response("Bulunamadı", { status: 404 });
  throw new Error("Deneme hatası: hata takibi testi");
}
