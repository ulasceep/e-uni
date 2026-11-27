// Kaynak sahne: /tanitim üretim düzeni (index.html, localhost:8765). Seslendirmeli tanıtım Reels'i için kullanıldı.
// Tanıtım videosunu seslendirmeye göre yeniden zamanlar: her sahnede konuşma boyunca gerçek hız, konuşma bitince
// sahnenin kalanı kısa sürede (KUYRUK sn) hızla geçilir → boş bekleme kalmaz.
import { createRequire } from "node:module"; const require = createRequire("/home/user/e-uni/");
const { chromium } = require("playwright");
import fs from "node:fs";
const FPS = 30, ON = 0.2, KUYRUK = 0.7, SON_BEKLE = 1.8;
const S = [0, 4.6, 10.6, 16.6, 23.4, 29.4, 35.4, 41.6, 47.6, 53.6, 60];          // sahne sınırları (sahne zamanı)
const L = JSON.parse(process.argv[2]);                                              // konuşma süreleri
// parça parça doğrusal eşleme: [çıktı başı, çıktı sonu, sahne başı, sahne sonu]
const P = []; let o = 0; const ses = [];
for (let i = 0; i < 10; i++) {
  const konus = ON + L[i];
  P.push([o, o + konus, S[i], S[i] + konus]); ses.push(o + ON); o += konus;
  const kuyruk = i === 9 ? SON_BEKLE : KUYRUK;
  P.push([o, o + kuyruk, S[i] + konus, S[i + 1]]); o += kuyruk;
}
const TOPLAM = o;
const esle = (t) => { for (const [a, b, c, d] of P) if (t <= b) return c + (d - c) * Math.min(1, Math.max(0, (t - a) / (b - a))); return 60; };
fs.writeFileSync("/tmp/claude-0/tara/ses2/zaman.json", JSON.stringify({ toplam: TOPLAM, ses }));
const D = "/tmp/claude-0/tara/video/kare-zaman/"; fs.rmSync(D, { recursive: true, force: true }); fs.mkdirSync(D, { recursive: true });
const br = await chromium.launch(); const p = await br.newPage({ viewport: { width: 1080, height: 1920 } });
await p.goto("http://localhost:8765/index.html?oran=dikey", { waitUntil: "networkidle" });
await p.evaluate(async () => { await document.fonts.ready; await Promise.all([...document.images].map((i) => i.decode().catch(() => {}))); });
const n = Math.round(TOPLAM * FPS);
for (let f = 0; f < n; f++) {
  await p.evaluate((t) => window.render(t), esle(f / FPS));
  await p.screenshot({ path: `${D}${String(f).padStart(5, "0")}.jpg`, type: "jpeg", quality: 92 });
  if (f % 300 === 0) console.log(f, "/", n);
}
await br.close();
console.log("bitti", TOPLAM.toFixed(2));
