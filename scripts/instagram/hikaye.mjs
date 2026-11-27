#!/usr/bin/env node
// Kişisel hesaptan paylaşılacak tanıtım hikâyeleri (1080×1920) → marka/instagram/hikaye/*.png
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";
import { CSS, KOK, LOGO_BEYAZ } from "./ortak.mjs";
const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const D = path.join(KOK, "marka/instagram/hikaye");
const K = path.join(D, ".kaynak");
const SIMGE = fs.readFileSync(path.join(KOK, "marka/e-uni-simge.svg"), "utf8").replace(/ width="\d+" height="\d+"/, ' style="width:100%;height:100%"');

const HCSS = `${CSS}
.h{position:relative;width:1080px;height:1920px;overflow:hidden;background:linear-gradient(165deg,#22426E,#1B3558 55%,#13263F);color:#fff;padding:230px 80px 0}
.h::before{content:"";position:absolute;inset:0;background:radial-gradient(circle at 88% 10%,rgba(240,138,93,.38) 0,transparent 34%),radial-gradient(circle at 5% 70%,rgba(62,155,242,.33) 0,transparent 42%)}
.h>*{position:relative}
.serit{position:absolute!important;left:0;right:0;top:0;height:16px;background:linear-gradient(90deg,#1B3558,#1F6CBA 35%,#3E9BF2 70%,#F08A5D)}
.ust{font-size:46px;font-weight:700;color:#9FD0FF}
.dev{font-size:112px;font-weight:800;line-height:1.02;letter-spacing:-.035em;margin-top:18px}
.sef{color:#F08A5D}
.liste{margin-top:46px;display:grid;gap:22px}
.liste div{display:flex;gap:22px;align-items:center;font-size:42px;font-weight:600;color:#E6F0FB}
.liste span{display:grid;place-items:center;width:78px;height:78px;border-radius:24px;background:rgba(255,255,255,.1);font-size:42px;flex:none}
.tel{position:absolute;width:430px;height:732px;border-radius:64px;background:#0b1424;padding:18px;box-shadow:0 40px 120px rgba(0,0,0,.55)}
.tel>div{width:100%;height:100%;border-radius:50px;overflow:hidden}.tel img{width:100%;display:block}
.takip{position:absolute;left:80px;right:80px;bottom:300px;text-align:center}
.takip .k{display:inline-flex;align-items:center;gap:22px;background:#fff;color:#1B3558;border-radius:999px;padding:24px 44px 24px 24px;font-size:56px;font-weight:800;box-shadow:0 20px 60px rgba(0,0,0,.35)}
.takip .k i{width:84px;height:84px;border-radius:22px;overflow:hidden;display:block}
.not{margin-top:26px;font-size:38px;font-weight:600;color:#D7E6F7}
.yer{position:absolute;left:80px;right:80px;bottom:150px;height:140px;border:4px dashed rgba(255,255,255,.28);border-radius:36px;display:grid;place-items:center;font-size:34px;font-weight:700;color:rgba(255,255,255,.55)}
`;
const kart = `<div class="k"><i>${SIMGE}</i>@euni.app</div>`;
const H = {
  // 1) Kurucu ağzından duyuru
  "1-duyuru": `
    <div class="ust">Bir süredir üzerinde çalışıyordum 👀</div>
    <div class="dev">Üniversite<br>sınavları için<br><span class="sef">e-üni</span>’yi<br>kurdum.</div>
    <div class="liste" style="width:600px">
      <div><span>📚</span>Bölümüne özel konu anlatımı</div>
      <div><span>✅</span>Hafta hafta testler</div>
      <div><span>📝</span>Örnek vize ve final</div>
      <div><span>📒</span>Yanlış defteri</div>
      <div><span>🗓️</span>Kişisel çalışma planı</div>
    </div>
    <div class="tel" style="right:-90px;top:660px;transform:rotate(-7deg)"><div><img src="file://${K}/m-sonuc.jpg"></div></div>
    <div class="takip">${kart}<div class="not">Takip et, finale birlikte hazırlanalım 🤝</div></div>`,
  // 2) Finale geri sayım + ücretsiz deneme
  "2-final": `
    <div class="ust">Final haftası yaklaşıyor ⏳</div>
    <div class="dev">Hangi dersten<br><span class="sef">korkuyorsun?</span></div>
    <div class="liste" style="width:600px">
      <div><span>🎯</span>Okulunun ders planıyla</div>
      <div><span>⚡</span>Konu anlatımı + test</div>
      <div><span>🎁</span>1. hafta her ders ücretsiz</div>
    </div>
    <div class="tel" style="right:-70px;top:640px;transform:rotate(6deg)"><div><img src="file://${K}/m-hafta5.jpg"></div></div>
    <div class="takip">${kart}<div class="not">Her gün soru çözümü ve final taktikleri burada 👆</div></div>`,
};
const br = await chromium.launch();
const p = await br.newPage({ viewport: { width: 1080, height: 1920 } });
for (const [ad, ic] of Object.entries(H)) {
  const f = path.join(D, `.${ad}.html`);
  fs.writeFileSync(f, `<!doctype html><html><head><meta charset="utf-8"><style>${HCSS}</style></head><body><div class="h"><div class="serit"></div>${ic}</div></body></html>`);
  await p.goto("file://" + f); await p.evaluate(async () => { await document.fonts.ready; await Promise.all([...document.images].map((i) => i.decode().catch(() => {}))); });
  await p.screenshot({ path: path.join(D, `${ad}.png`) }); fs.unlinkSync(f); console.log("✓", ad);
}
await br.close();
