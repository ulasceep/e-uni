// Instagram görselleri için ortak tasarım: marka renkleri, yazı tipi (sitenin Plus Jakarta Sans'ı), logo
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
export const KOK = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const medya = path.join(KOK, ".next/static/media");
const latin = fs.readdirSync(medya).find((f) => f.startsWith("636a5ac981f94f8b"));
const ext = fs.readdirSync(medya).find((f) => f.startsWith("9e7b0a821b9dfcb4"));
export const LOGO = fs.readFileSync(path.join(KOK, "marka/e-uni-logo.svg"), "utf8").replace(/ width="[\d.]+" height="[\d.]+"/, ' class="logo"');
export const LOGO_BEYAZ = fs.readFileSync(path.join(KOK, "marka/e-uni-logo-beyaz.svg"), "utf8").replace(/ width="[\d.]+" height="[\d.]+"/, ' class="logo"');
export const CSS = `
@font-face{font-family:J;font-weight:200 800;src:url(file://${medya}/${latin}) format("woff2");unicode-range:u+00??,u+0131,u+2000-206f,u+2191,u+2193,u+2212,u+2215}
@font-face{font-family:J;font-weight:200 800;src:url(file://${medya}/${ext}) format("woff2");unicode-range:u+0100-02ba,u+1e00-1eff}
:root{--laci:#1B3558;--mavi:#1F6CBA;--gok:#3E9BF2;--acik:#68B4FB;--buz:#C9E3FF;--zemin:#F3F9FF;--seftali:#F08A5D;--seftali-acik:#FFE7DA;--nane:#197A50;--nane-acik:#DAF5EA;--kirmizi:#C0392B}
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:J,system-ui,sans-serif;color:var(--laci);-webkit-font-smoothing:antialiased}
.sayfa{position:relative;width:1080px;height:1350px;overflow:hidden;background:var(--zemin);padding:90px 80px 170px;display:flex;flex-direction:column;justify-content:center}
.sayfa::before{content:"";position:absolute;inset:0;background:radial-gradient(circle at 8% 4%,#D6EAFF 0,transparent 42%),radial-gradient(circle at 100% 100%,#FFE9DE 0,transparent 40%);z-index:0}
.sayfa>*{position:relative;z-index:1}
.serit{position:absolute!important;left:0;right:0;top:0;height:14px;background:linear-gradient(90deg,var(--laci),var(--mavi) 35%,var(--gok) 70%,var(--seftali))}
.alt{position:absolute!important;left:90px;right:90px;bottom:60px;display:flex;align-items:center;justify-content:space-between;font-weight:700;font-size:26px;color:var(--mavi)}
.alt .logo{height:58px;width:auto}
.no{font-weight:800;font-size:26px;color:#7C8CA3}
.etiket{display:inline-block;align-self:flex-start;background:var(--seftali-acik);color:#AE4B25;font-weight:800;font-size:32px;padding:14px 30px;border-radius:999px;letter-spacing:.02em}
h1{font-weight:800;font-size:96px;line-height:1.02;letter-spacing:-.03em}
h2{font-weight:800;font-size:84px;line-height:1.06;letter-spacing:-.025em}
p,li{font-size:46px;line-height:1.36;font-weight:500;color:#33465F}
b{font-weight:800;color:var(--laci)}
.nokta{color:var(--seftali)}
.kart{background:#fff;border-radius:40px;padding:48px 52px;box-shadow:0 2px 4px rgba(27,53,88,.05),0 18px 40px rgba(37,128,220,.10)}
.koyu{background:linear-gradient(160deg,#22426E,var(--laci))!important;color:#fff}
.koyu::before{background:radial-gradient(circle at 90% 8%,rgba(240,138,93,.35) 0,transparent 38%),radial-gradient(circle at 0 100%,rgba(62,155,242,.35) 0,transparent 45%)!important}
.koyu h1,.koyu h2,.koyu b{color:#fff}.koyu p,.koyu li{color:#D7E6F7}
.koyu .alt{color:var(--acik)}
/* matematik */
.m{font-size:1.25em;font-family:"Times New Roman",Georgia,serif;font-style:italic;font-weight:400;white-space:nowrap;color:var(--laci)}
.m .r{font-style:normal}
.kesir{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;margin:0 .12em;font-size:.92em}
.kesir>span:first-child{border-bottom:.06em solid currentColor;padding:0 .15em .05em}
.kesir>span:last-child{padding:.05em .15em 0}
sup{font-size:.62em}
.kok{border-top:.06em solid currentColor;padding:0 .08em}
`;
export const sayfa = (icerik, { koyu = false, no = "", alt = true } = {}) =>
  `<section class="sayfa${koyu ? " koyu" : ""}"><div class="serit"></div>${icerik}${alt ? `<div class="alt">${koyu ? LOGO_BEYAZ : LOGO}<span class="no">${no}</span></div>` : ""}</section>`;
