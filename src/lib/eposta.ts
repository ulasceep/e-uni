import "server-only";
import { createHmac } from "crypto";

/**
 * İşlem ve duyuru e-postaları (Resend API). RESEND_API_KEY ve EPOSTA_GONDEREN (ör. "e-üni <bildirim@alanadi.com>")
 * tanımlı değilse e-posta özellikleri kapalıdır; site çalışmaya devam eder.
 */
export const epostaHazirMi = () => Boolean(process.env.RESEND_API_KEY && process.env.EPOSTA_GONDEREN);
const API = () => (process.env.RESEND_API_URL || "https://api.resend.com").replace(/\/$/, "");

export type Eposta = { kime: string; konu: string; html: string; metin: string; basliklar?: Record<string, string> };

/** Tek e-posta; başarısızsa hata fırlatır */
export async function epostaGonder(e: Eposta): Promise<void> {
  const r = await fetch(`${API()}/emails`, {
    method: "POST",
    headers: { authorization: `Bearer ${process.env.RESEND_API_KEY}`, "content-type": "application/json" },
    body: JSON.stringify({ from: process.env.EPOSTA_GONDEREN, to: [e.kime], subject: e.konu, html: e.html, text: e.metin, headers: e.basliklar }),
    signal: AbortSignal.timeout(15_000),
  });
  if (!r.ok) throw new Error(`E-posta gönderilemedi (${r.status}): ${(await r.text()).slice(0, 200)}`);
}

/** Toplu gönderim: tek istekte en fazla 100 e-posta (sağlayıcının saniye başı istek sınırına takılmamak için) */
export async function topluGonder(liste: Eposta[]): Promise<number> {
  let gonderilen = 0;
  for (let i = 0; i < liste.length; i += 100) {
    const parti = liste.slice(i, i + 100);
    const r = await fetch(`${API()}/emails/batch`, {
      method: "POST",
      headers: { authorization: `Bearer ${process.env.RESEND_API_KEY}`, "content-type": "application/json" },
      body: JSON.stringify(parti.map((e) => ({ from: process.env.EPOSTA_GONDEREN, to: [e.kime], subject: e.konu, html: e.html, text: e.metin, headers: e.basliklar }))),
      signal: AbortSignal.timeout(30_000),
    });
    if (!r.ok) throw new Error(`Toplu e-posta gönderilemedi (${r.status}): ${(await r.text()).slice(0, 200)}`);
    gonderilen += parti.length;
    if (i + 100 < liste.length) await new Promise((ok) => setTimeout(ok, 600));
  }
  return gonderilen;
}

const kacis = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Abonelikten çıkma bağlantısı için kullanıcıya özel imza (tahmin edilemez) */
export const iptalImzasi = (kullaniciId: string) =>
  createHmac("sha256", process.env.TC_GIZLI_ANAHTAR ?? "").update(`eposta-iptal:${kullaniciId}`).digest("base64url").slice(0, 32);

/** Marka şablonu: başlık, metin, isteğe bağlı düğme, altta künye ve (duyurularda) abonelikten çıkma */
export function sablon(p: { baslik: string; metin: string; dugme?: { ad: string; href: string }; kunye?: string; iptalHref?: string }): { html: string; metin: string } {
  const paragraflar = p.metin.split(/\n{2,}/).map((x) => `<p style="margin:0 0 14px;line-height:1.6">${kacis(x).replace(/\n/g, "<br>")}</p>`).join("");
  const html = `<!doctype html><html lang="tr"><body style="margin:0;background:#f3f9ff;font-family:Arial,Helvetica,sans-serif;color:#1b3558">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f3f9ff;padding:24px 12px"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:20px;padding:28px">
<tr><td style="font-size:24px;font-weight:800;letter-spacing:-0.5px;color:#1b3558;padding-bottom:16px">e-üni<span style="color:#f08a5d">.</span></td></tr>
<tr><td style="font-size:20px;font-weight:700;padding-bottom:12px">${kacis(p.baslik)}</td></tr>
<tr><td style="font-size:15px;color:#334155">${paragraflar}</td></tr>
${p.dugme ? `<tr><td style="padding:8px 0 4px"><a href="${kacis(p.dugme.href)}" style="display:inline-block;background:#1f6cba;color:#ffffff;text-decoration:none;font-weight:700;padding:12px 22px;border-radius:999px">${kacis(p.dugme.ad)}</a></td></tr>` : ""}
</table>
<p style="max-width:560px;font-size:12px;color:#64748b;line-height:1.5;margin:16px auto 0">${p.kunye ? kacis(p.kunye) + "<br>" : ""}${p.iptalHref ? `Bu e-postayı, duyuru e-postalarına izin verdiğin için aldın. <a href="${kacis(p.iptalHref)}" style="color:#2580dc">Abonelikten çık</a>` : ""}</p>
</td></tr></table></body></html>`;
  const metin = `${p.baslik}\n\n${p.metin}${p.dugme ? `\n\n${p.dugme.ad}: ${p.dugme.href}` : ""}${p.kunye ? `\n\n${p.kunye}` : ""}${p.iptalHref ? `\n\nAbonelikten çık: ${p.iptalHref}` : ""}`;
  return { html, metin };
}
