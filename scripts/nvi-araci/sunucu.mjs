// NVİ aracı sunucusu: Türkiye'deki bir sunucuda çalışır, sitenin kimlik sorgularını NVİ'ye iletir.
// NVİ (tckimlik.nvi.gov.tr) yurt dışı IP'lerinden gelen bağlantıları yanıtsız kapatır; site Vercel'de (yurt dışı) çalışır.
//
// Güvenlik:
//  - Yalnızca x-araci-anahtar başlığında doğru anahtarı getiren istek iletilir (sabit zamanlı karşılaştırma).
//  - Yalnızca iki NVİ servis yolu ve iki SOAPAction iletilir; başka hiçbir adrese istek yapılmaz (açık vekil değildir).
//  - Gövde 8 KB ile sınırlı, NVİ'ye 10 sn zaman aşımı. İstek ve yanıt içerikleri (TC, ad, soyad) KAYDEDİLMEZ.
//  - TLS: bu sunucu yalnızca 127.0.0.1'i dinler; dışarıya HTTPS ile Caddy açar (bkz. KURULUM.md).
//
// Çalıştırma: ARACI_ANAHTAR=<uzun-rastgele> node sunucu.mjs   (Node 18+, bağımlılık yok)
import http from "node:http";
import { timingSafeEqual, createHash } from "node:crypto";

const ANAHTAR = process.env.ARACI_ANAHTAR ?? "";
const PORT = Number(process.env.PORT ?? 8787);
if (ANAHTAR.length < 32) { console.error("ARACI_ANAHTAR en az 32 karakter olmalı."); process.exit(1); }

const NVI = "https://tckimlik.nvi.gov.tr";
const IZINLI = new Map([
  ["/Service/KPSPublic.asmx", '"http://tckimlik.nvi.gov.tr/WS/TCKimlikNoDogrula"'],
  ["/Service/KPSPublicYabanciDogrula.asmx", '"http://tckimlik.nvi.gov.tr/WS/YabanciKimlikNoDogrula"'],
]);
const ozet = (s) => createHash("sha256").update(s).digest();
const anahtarDogru = (gelen) => typeof gelen === "string" && timingSafeEqual(ozet(gelen), ozet(ANAHTAR));
const bitir = (res, kod, metin) => { res.writeHead(kod, { "content-type": "text/plain; charset=utf-8" }); res.end(metin); };

http.createServer(async (req, res) => {
  const yol = (req.url ?? "").split("?")[0];
  if (req.method === "GET" && yol === "/saglik") return bitir(res, 200, "ok");
  const eylem = IZINLI.get(yol);
  if (req.method !== "POST" || !eylem) return bitir(res, 404, "yok");
  if (!anahtarDogru(req.headers["x-araci-anahtar"])) return bitir(res, 401, "yetkisiz");
  if (req.headers.soapaction !== eylem) return bitir(res, 400, "gecersiz istek");

  const parcalar = []; let boyut = 0;
  for await (const p of req) { boyut += p.length; if (boyut > 8192) return bitir(res, 413, "cok buyuk"); parcalar.push(p); }
  try {
    const y = await fetch(NVI + yol, {
      method: "POST", body: Buffer.concat(parcalar), signal: AbortSignal.timeout(10_000),
      headers: { "Content-Type": "text/xml; charset=utf-8", SOAPAction: eylem },
    });
    res.writeHead(y.status, { "content-type": y.headers.get("content-type") ?? "text/xml; charset=utf-8" });
    res.end(Buffer.from(await y.arrayBuffer()));
  } catch (e) {
    console.error(new Date().toISOString(), "NVİ'ye ulaşılamadı:", e?.cause?.code ?? e?.name ?? "hata");
    bitir(res, 502, "nvi ulasilamadi");
  }
}).listen(PORT, "127.0.0.1", () => console.log(`NVİ aracısı 127.0.0.1:${PORT} üzerinde`));
