#!/usr/bin/env node
// Instagram Reels (1080×1920, 30 kare/sn) → marka/instagram/reels/<ad>.mp4 + <ad>-kapak.jpg
//   node scripts/instagram/reels.mjs [ad]        (önizleme: --onizle)
// Animasyonlar CSS ile yazılır; her kare için tüm animasyonlar duraklatılıp zamana sarılır.
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { CSS, KOK, LOGO_BEYAZ } from "./ortak.mjs";
const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const CIKTI = path.join(KOK, "marka/instagram/reels");
const KAYNAK = path.join(CIKTI, ".kaynak");

const RCSS = `${CSS}
.reel{position:relative;width:1080px;height:1920px;overflow:hidden;background:linear-gradient(165deg,#22426E,#1B3558 55%,#13263F);color:#fff}
.reel::before{content:"";position:absolute;inset:0;background:radial-gradient(circle at 85% 12%,rgba(240,138,93,.33) 0,transparent 34%),radial-gradient(circle at 8% 88%,rgba(62,155,242,.35) 0,transparent 42%)}
.reel .serit{position:absolute;left:0;right:0;top:0;height:16px;background:linear-gradient(90deg,#1B3558,#1F6CBA 35%,#3E9BF2 70%,#F08A5D)}
.isaret{position:absolute;left:0;right:0;top:150px;text-align:center}.isaret .logo{height:74px;width:auto}
.kat{position:absolute;left:80px;right:80px;top:300px;bottom:380px;display:flex;flex-direction:column;justify-content:center;gap:40px}
.ortala{align-items:center;text-align:center}
.buyuk{font-size:124px;font-weight:800;line-height:1.02;letter-spacing:-.035em}
.orta{font-size:76px;font-weight:800;line-height:1.08;letter-spacing:-.025em}
.kucuk{font-size:50px;font-weight:600;line-height:1.3;color:#D7E6F7}
.sef{color:#F08A5D}.acik{color:#9FD0FF}
.rkart{background:#fff;color:#1B3558;border-radius:44px;padding:50px 56px;box-shadow:0 30px 80px rgba(0,0,0,.35)}
.rkart .m{color:#1B3558}
.yesil{background:#DAF5EA}
.cip{display:inline-block;background:rgba(255,255,255,.12);border:2px solid rgba(255,255,255,.25);border-radius:999px;padding:14px 34px;font-size:44px;font-weight:700}
.tel{position:relative;width:640px;height:1300px;border-radius:84px;background:#0b1424;padding:22px;box-shadow:0 40px 120px rgba(0,0,0,.5)}
.tel .ekran{width:100%;height:100%;border-radius:64px;overflow:hidden;background:#F3F9FF}
.tel img{width:100%;display:block}
.cubuk{height:22px;border-radius:999px;background:rgba(255,255,255,.15);overflow:hidden}.cubuk>div{height:100%;background:#F08A5D;transform-origin:left}
@keyframes gir{from{opacity:0;transform:translateY(70px)}to{opacity:1;transform:none}}
@keyframes buyu{0%{opacity:0;transform:scale(.55)}70%{opacity:1;transform:scale(1.06)}100%{opacity:1;transform:scale(1)}}
@keyframes cik{to{opacity:0;transform:translateY(-40px)}}
@keyframes salla{0%,100%{transform:rotate(0)}20%{transform:rotate(-3deg)}40%{transform:rotate(3deg)}60%{transform:rotate(-2deg)}80%{transform:rotate(2deg)}}
@keyframes bitis{from{transform:scaleX(1)}to{transform:scaleX(0)}}
@keyframes kaydir{from{transform:translateY(0)}to{transform:translateY(var(--y))}}
`;
// a: giriş zamanı, b: çıkış zamanı (s)
const A = (a, b, tip = "gir", sure = .6) => `animation:${tip} ${sure}s cubic-bezier(.2,.8,.2,1) ${a}s both${b != null ? `,cik .4s ease ${b}s forwards` : ""}`;
const F = (u, a) => `<span class="kesir"><span>${u}</span><span>${a}</span></span>`;
const r = (x) => `<span class="r">${x}</span>`;
const isaret = `<div class="isaret">${LOGO_BEYAZ}</div>`;
const kapanis = (a, ust = "Haftalık testler + örnek final", alt = "Bölümüne ve okuluna göre.") => `<div class="kat ortala">
  <div class="orta" style="${A(a)}">${ust}</div>
  <div class="kucuk" style="${A(a + .35)}">${alt}</div>
  <div style="${A(a + .7, null, "buyu", .7)}"><span class="cip">Link profilde 👆</span></div>
  <div class="kucuk" style="${A(a + 1.1)}">Kaydet 🔖 · Arkadaşına gönder 📩</div></div>`;

const R = {};

// 3) Limit: L'Hôpital
R["03-limit-lhopital"] = { sure: 23, kapak: 5.5, html: `${isaret}
  <div class="kat ortala"><div class="orta sef" style="${A(.2, 2.6)}">Finallerin favorisi 👀</div>
    <div class="buyuk" style="${A(.6, 2.6)}">Bu limiti<br>30 saniyede çöz</div></div>
  <div class="kat" style="gap:34px">
    <div class="rkart" style="${A(2.8, 19, "buyu", .7)};text-align:center"><span class="m" style="font-size:92px">${r("lim")}<sub style="font-size:.4em">x→0</sub> ${F("e<sup>x</sup> − 1 − x", "x<sup>2</sup>")}</span></div>
    <div class="kucuk" style="${A(5, 19)}"><b style="color:#fff">①</b> x = 0 koy → <b class="sef">0/0</b> belirsiz ⚠️</div>
    <div class="kucuk" style="${A(8, 19)}"><b style="color:#fff">②</b> L’Hôpital: pay ve paydanın türevi</div>
    <div class="rkart" style="${A(8.6, 19)};padding:30px 50px"><span class="m" style="font-size:72px">= ${r("lim")}<sub style="font-size:.4em">x→0</sub> ${F("e<sup>x</sup> − 1", "2x")}</span></div>
    <div class="kucuk" style="${A(11.5, 19)}"><b style="color:#fff">③</b> Yine 0/0 → bir kez daha</div>
    <div class="rkart" style="${A(12.1, 19)};padding:30px 50px;display:flex;align-items:center;justify-content:space-between">
      <span class="m" style="font-size:72px">= ${r("lim")}<sub style="font-size:.4em">x→0</sub> ${F("e<sup>x</sup>", "2")}</span>
      <span class="m" style="font-size:96px;font-weight:700;font-style:normal;color:#F08A5D;${A(15, null, "buyu", .7)}">= ${F("1", "2")}</span></div>
  </div>
  ${kapanis(19.3)}` };

// 5) Aynı bölüm, farklı okul
const tel = (resim, a, b, kaydirma) => `<div class="tel" style="${A(a, b, "buyu", .7)}"><div class="ekran"><img src="file://${KAYNAK}/${resim}" style="--y:${kaydirma}px;animation:kaydir 5.6s cubic-bezier(.45,0,.25,1) ${a + 1}s both"></div></div>`;
R["05-ayni-bolum-farkli-okul"] = { sure: 23, kapak: 0.9, html: `${isaret}
  <div class="kat ortala"><div class="orta" style="${A(.2, 3.2)}">İTÜ’de de OMÜ’de de<br>Bilgisayar Mühendisliği…</div>
    <div class="buyuk sef" style="${A(1.1, 3.2, "buyu", .7)}">Dersler<br>aynı mı? 🤔</div></div>
  <div class="kat ortala" style="top:270px;bottom:200px;gap:30px"><span class="cip" style="${A(3.4, 10.4)}">İTÜ öğrencisi böyle görür</span>${tel("itu-dersler.jpg", 3.5, 10.4, -2050)}</div>
  <div class="kat ortala" style="top:270px;bottom:200px;gap:30px"><span class="cip" style="${A(10.7, 17.8)}">OMÜ öğrencisi böyle görür</span>${tel("omu-dersler.jpg", 10.8, 17.8, -2050)}</div>
  <div class="kat ortala"><div class="orta" style="${A(18.1)}">e-üni senin okulunun<br><span class="sef">ders planını</span> getirir.</div>
    <div class="kucuk" style="${A(18.6)}">Ders kodu, adı, dönemi: hepsi okulundaki gibi.<br>117 üniversitenin Bilgisayar Mühendisliği planı hazır.</div>
    <div style="${A(19.3, null, "buyu", .7)}"><span class="cip">Okulunu seç → Link profilde 👆</span></div></div>` };

// 7) Mizah: "bu konu finalde çıkmaz"
R["07-finalde-cikmaz"] = { sure: 13, kapak: 2.2, html: `${isaret}
  <div class="kat" style="gap:50px">
    <div style="${A(.2, 8.6)}"><div class="kucuk" style="margin-bottom:16px">Hoca, son derste:</div>
      <div class="rkart" style="font-size:66px;font-weight:800;border-bottom-left-radius:10px">“Bu konu finalde<br>çıkmaz, rahat olun.” 😇</div></div>
    <div class="orta" style="${A(3.6, 8.6)}">Final, 1. soru:</div>
    <div style="${A(4.6, 8.6, "buyu", .6)}"><div class="rkart" style="background:#FFE7DA;font-size:60px;font-weight:800;line-height:1.25;animation:salla .6s ease 5.3s both">Zincir kuralı + kapalı türev<br>+ L’Hôpital…<br><span style="color:#C0392B">hepsi aynı soruda.</span> 💀</div></div>
  </div>
  <div class="kat ortala"><div class="buyuk" style="${A(8.9)}">Sürpriz yok<span class="sef">.</span> 😌</div>
    <div class="kucuk" style="${A(9.4)}">e-üni’de <b style="color:#fff">her konunun</b> haftalık testi ve örnek finali var.</div>
    <div style="${A(10)}"><span class="cip">Link profilde 👆</span></div></div>` };

// 9) Durdur ve çöz: 5 türev
const S = [
  ["y = " + F("e<sup>2x</sup>", "x"), "y′ = " + F("e<sup>2x</sup>(2x − 1)", "x<sup>2</sup>")],
  ["y = " + r("ln") + "(x<sup>2</sup> + 1)", "y′ = " + F("2x", "x<sup>2</sup> + 1")],
  ["y = " + r("√") + "<span class='kok'>1 + 4x</span>", "y′ = " + F("2", r("√") + "<span class='kok'>1 + 4x</span>")],
  ["y = " + r("sin") + "<sup>2</sup>x", "y′ = 2 " + r("sin") + " x " + r("cos") + " x = " + r("sin") + " 2x"],
  ["y = " + r("arctan") + "(2x)", "y′ = " + F("2", "1 + 4x<sup>2</sup>")],
];
R["09-durdur-ve-coz"] = { sure: 30.5, kapak: 0.9, html: `${isaret}
  <div class="kat ortala"><div class="buyuk" style="${A(.2, 2.5)}">⏸️ Durdur<br>ve <span class="sef">çöz</span></div>
    <div class="kucuk" style="${A(.6, 2.5)}">5 türev sorusu · 3’er saniye</div></div>
  ${S.map(([s, c], i) => { const a = 2.6 + i * 5; return `<div class="kat" style="gap:44px">
    <div class="kucuk" style="${A(a, a + 4.8)}">Soru ${i + 1}/5 · türevi nedir?</div>
    <div class="rkart" style="${A(a + .1, a + 4.8, "buyu", .6)};text-align:center"><span class="m" style="font-size:96px">${s}</span></div>
    <div class="cubuk" style="${A(a + .2, a + 4.8)}"><div style="animation:bitis 3.2s linear ${a + .3}s both"></div></div>
    <div class="rkart yesil" style="${A(a + 3.5, a + 4.8, "buyu", .5)};text-align:center"><span class="m" style="font-size:78px">${c}</span></div></div>`; }).join("")}
  ${kapanis(27.8, "Kaç tane bildin?<br><span class='sef'>Yoruma yaz 👇</span>", "Daha fazlası e-üni’de: haftalık testler.")}` };

// ---- işleme ----
const sec = process.argv.slice(2).filter((x) => !x.startsWith("--"));
const onizle = process.argv.includes("--onizle");
const FPS = 30;
const br = await chromium.launch();
const p = await br.newPage({ viewport: { width: 1080, height: 1920 } });
fs.mkdirSync(CIKTI, { recursive: true });
for (const [ad, { sure, kapak, html }] of Object.entries(R)) {
  if (sec.length && !sec.includes(ad)) continue;
  const dosya = path.join(CIKTI, `.${ad}.html`);
  fs.writeFileSync(dosya, `<!doctype html><html><head><meta charset="utf-8"><style>${RCSS}</style></head><body><div class="reel"><div class="serit"></div>${html}</div></body></html>`);
  await p.goto("file://" + dosya); await p.evaluate(async () => { await document.fonts.ready; await Promise.all([...document.images].map((i) => i.decode().catch(() => {}))); });
  const zaman = (t) => p.evaluate((t) => document.getAnimations().forEach((a) => { a.pause(); a.currentTime = t * 1000; }), t);
  if (onizle) {
    const anlar = [...Array(8)].map((_, i) => +(sure * (i + .5) / 8).toFixed(2));
    for (const t of anlar) { await zaman(t); await p.screenshot({ path: `/tmp/claude-0/tara/reels/${ad}-${t}.jpg`, type: "jpeg", quality: 70 }); }
    console.log("önizleme", ad, anlar.join(" "));
  } else {
    const D = `/tmp/claude-0/tara/reels/kare-${ad}/`; fs.rmSync(D, { recursive: true, force: true }); fs.mkdirSync(D, { recursive: true });
    for (let f = 0; f < sure * FPS; f++) { await zaman(f / FPS); await p.screenshot({ path: `${D}${String(f).padStart(5, "0")}.jpg`, type: "jpeg", quality: 92 }); }
    await zaman(kapak); await p.screenshot({ path: path.join(CIKTI, `${ad}-kapak.jpg`), type: "jpeg", quality: 92 });
    execFileSync("ffmpeg", ["-loglevel", "error", "-y", "-framerate", String(FPS), "-i", `${D}%05d.jpg`, "-f", "lavfi", "-i", "anullsrc=r=44100:cl=stereo", "-shortest",
      "-c:v", "libx264", "-preset", "slow", "-crf", "18", "-pix_fmt", "yuv420p", "-c:a", "aac", "-movflags", "+faststart", path.join(CIKTI, `${ad}.mp4`)]);
    fs.rmSync(D, { recursive: true, force: true });
    console.log("✓", ad, sure + " sn");
  }
  fs.unlinkSync(dosya);
}
await br.close();
