import { timingSafeEqual } from "crypto";
import { sql } from "@/lib/db";
import { beklemeImzasi } from "@/lib/bekleme";

/** Açılış e-postasındaki "Listeden çık": kaydı siler. GET bağlantı, POST e-posta uygulamasının tek tık düğmesi (RFC 8058) */
async function cik(req: Request): Promise<boolean> {
  const u = new URL(req.url);
  const eposta = u.searchParams.get("e") ?? "";
  const imza = Buffer.from(u.searchParams.get("t") ?? "");
  const beklenen = Buffer.from(beklemeImzasi(eposta));
  if (!eposta || imza.length !== beklenen.length || !timingSafeEqual(imza, beklenen)) return false;
  await sql()`delete from bekleme_listesi where eposta = ${eposta}`;
  return true;
}

const sayfa = (mesaj: string, durum: number) =>
  new Response(`<!doctype html><html lang="tr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>e-üni</title><body style="font-family:Arial,sans-serif;color:#1b3558;background:#f3f9ff;display:grid;place-items:center;min-height:90vh;margin:0;padding:16px"><p style="max-width:420px;text-align:center;font-size:17px;line-height:1.5">${mesaj}</p></body></html>`,
    { status: durum, headers: { "content-type": "text/html; charset=utf-8" } });

export async function GET(req: Request) {
  return (await cik(req)) ? sayfa("Açılış listesinden çıkarıldın. Sana bir daha e-posta göndermeyeceğiz.", 200) : sayfa("Bağlantı geçersiz.", 400);
}
export async function POST(req: Request) {
  return new Response(null, { status: (await cik(req)) ? 200 : 400 });
}
