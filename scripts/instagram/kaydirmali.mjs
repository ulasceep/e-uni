#!/usr/bin/env node
// Kaydırmalı Instagram gönderileri (1080×1350) → marka/instagram/gonderiler/<ad>/1.png …
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";
import { CSS, KOK, sayfa } from "./ortak.mjs";
const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const F = (u, a) => `<span class="kesir"><span>${u}</span><span>${a}</span></span>`;
const G = {};

// ---- 2) Finale 6 hafta: çalışma planı ----
G["02-finale-6-hafta-plan"] = [
  { koyu: true, h: `<div><span class="etiket">KAYDET · LAZIM OLACAK</span><h1 style="margin-top:50px;font-size:124px">Finale<br><span style="color:var(--seftali)">6 hafta</span><br>kaldı.</h1><p style="margin-top:46px;font-size:44px">Hafta hafta, gün gün<br>çalışma planı <b>→</b></p></div>` },
  { h: `<span class="etiket">1–2. HAFTA</span><h2 style="margin-top:36px">Konu taraması<span class="nokta">.</span></h2>
      <div class="kart" style="margin-top:50px"><ul style="list-style:none;display:grid;gap:34px">
      <li>📋 Her ders için <b>final konu listesini</b> çıkar.</li>
      <li>🎯 Konuları <b>bildim / yarım / hiç</b> diye üçe ayır.</li>
      <li>📚 Günde <b>2 ders</b>, her birine 1,5 saat: önce “hiç”ler.</li>
      <li>✍️ Her konudan sonra <b>5 kolay soru</b> çöz.</li></ul></div>` },
  { h: `<span class="etiket">3–4. HAFTA</span><h2 style="margin-top:36px">Soru, soru, soru<span class="nokta">.</span></h2>
      <div class="kart" style="margin-top:50px"><ul style="list-style:none;display:grid;gap:34px">
      <li>🧮 Her konudan <b>20 soru</b>: kolay → orta → zor.</li>
      <li>❌ Yanlışları <b>yanlış defterine</b> yaz: soru + neden yanlış + doğrusu.</li>
      <li>🔁 3 gün sonra o yanlışları <b>tekrar çöz</b>.</li>
      <li>⏱️ Süre tut: finalde soru başına ~<b>6–8 dk</b> var.</li></ul></div>` },
  { h: `<span class="etiket">5. HAFTA</span><h2 style="margin-top:36px">Deneme haftası<span class="nokta">.</span></h2>
      <div class="kart" style="margin-top:50px"><ul style="list-style:none;display:grid;gap:34px">
      <li>📝 Her dersten <b>2 örnek final</b>, gerçek süreyle.</li>
      <li>📵 Telefon başka odada. Sınav koşulları.</li>
      <li>📊 Puanını yaz, kaybettiğin konuları işaretle.</li>
      <li>🩹 Kalan günlerde <b>sadece o konular</b>.</li></ul></div>` },
  { h: `<span class="etiket">6. HAFTA</span><h2 style="margin-top:36px">Tekrar ve uyku<span class="nokta">.</span></h2>
      <div class="kart" style="margin-top:50px"><ul style="list-style:none;display:grid;gap:34px">
      <li>📒 Yanlış defterini <b>baştan sona</b> bir daha çöz.</li>
      <li>🗂️ Her ders için <b>1 sayfalık formül kâğıdı</b> hazırla.</li>
      <li>🚫 Yeni konuya başlama, bildiğini sağlamlaştır.</li>
      <li>😴 Sınavdan önceki gece <b>7+ saat uyku</b>. Ezber uykuda yerleşir.</li></ul></div>` },
  { h: `<span class="etiket">HER GÜN</span><h2 style="margin-top:36px">Günlük şablon<span class="nokta">.</span></h2>
      <div style="margin-top:50px;display:grid;gap:22px">
      ${[["25 dk", "odaklan (tek ders, telefon kapalı)"], ["5 dk", "mola: kalk, su iç"], ["× 4", "tur = 2 saat verimli çalışma"], ["15 dk", "akşam: günün yanlışlarına bak"]]
        .map(([a, b]) => `<div class="kart" style="display:flex;gap:34px;align-items:center;padding:30px 40px"><b style="font-size:54px;min-width:170px;color:var(--mavi)">${a}</b><p>${b}</p></div>`).join("")}</div>` },
  { koyu: true, h: `<div><h2 style="font-size:78px">Bu planı<br><span style="color:var(--seftali)">senin yerine</span><br>e-üni çıkarsın.</h2>
      <p style="margin-top:44px">Sınav tarihlerini gir → derslerine göre <b>gün gün plan</b>, testler ve örnek final hazır.</p>
      <p style="margin-top:44px;font-size:42px"><b>Kaydet 🔖</b> · Final arkadaşına <b>gönder 📩</b><br>Link profilde 👆</p></div>` },
];

// ---- 4) Türev kuralları tek sayfada ----
const kural = (sol, sag) => `<div style="display:flex;justify-content:space-between;align-items:center;padding:22px 0;border-bottom:2px dashed #DCE8F6"><span class="m" style="font-size:58px">${sol}</span><span class="m" style="font-size:58px">${sag}</span></div>`;
G["04-turev-kurallari"] = [
  { koyu: true, h: `<div><span class="etiket">CALCULUS I · KAYDET</span><h1 style="margin-top:50px;font-size:118px">Türev<br>kuralları<br><span style="color:var(--seftali)">tek yerde.</span></h1><p style="margin-top:46px;font-size:44px">Final öncesi son tekrar için<br>kaydır <b>→</b></p></div>` },
  { h: `<span class="etiket">TEMEL KURALLAR</span><div class="kart" style="margin-top:44px;padding:24px 50px">
      ${kural("(c)′", "0")}${kural("(x<sup>n</sup>)′", "n·x<sup>n−1</sup>")}${kural("(e<sup>x</sup>)′", "e<sup>x</sup>")}${kural("(a<sup>x</sup>)′", "a<sup>x</sup>·<span class='r'>ln</span> a")}${kural("(<span class='r'>ln</span> x)′", F("1", "x"))}${kural("(<span class='r'>log</span><sub>a</sub> x)′", F("1", "x·<span class='r'>ln</span> a"))}</div>` },
  { h: `<span class="etiket">TRİGONOMETRİK</span><div class="kart" style="margin-top:44px;padding:24px 50px">
      ${kural("(<span class='r'>sin</span> x)′", "<span class='r'>cos</span> x")}${kural("(<span class='r'>cos</span> x)′", "−<span class='r'>sin</span> x")}${kural("(<span class='r'>tan</span> x)′", "<span class='r'>sec</span><sup>2</sup>x")}${kural("(<span class='r'>arcsin</span> x)′", F("1", "<span class='r'>√</span><span class='kok'>1−x<sup>2</sup></span>"))}${kural("(<span class='r'>arctan</span> x)′", F("1", "1+x<sup>2</sup>"))}</div>
      <p style="margin-top:34px">⚠️ En çok unutulan: <b>cos</b>’un türevindeki <b>eksi</b>.</p>` },
  { h: `<span class="etiket">ÇARPIM · BÖLÜM</span>
      <div class="kart" style="margin-top:44px"><p><b>Çarpım:</b></p><p class="m" style="font-size:50px;margin-top:10px">(f·g)′ = f′g + fg′</p>
      <p style="margin-top:34px"><b>Bölüm:</b></p><p class="m" style="font-size:50px;margin-top:10px">${F("f", "g")}′ = ${F("f′g − fg′", "g<sup>2</sup>")}</p></div>
      <p style="margin-top:34px">🧠 Bölümde sıra önemli: <b>“üstün türevi önce”</b>.</p>` },
  { h: `<span class="etiket">ZİNCİR KURALI</span>
      <div class="kart" style="margin-top:44px"><p class="m" style="font-size:54px">( f(g(x)) )′ = f′(g(x)) · g′(x)</p>
      <p style="margin-top:30px">Dıştakinin türevi × içtekinin türevi.</p></div>
      <div class="kart" style="margin-top:30px"><p><b>Örnek:</b></p>
      <p class="m" style="font-size:48px;margin-top:14px">(<span class="r">sin</span>(x<sup>2</sup>))′ = <span class="r">cos</span>(x<sup>2</sup>) · 2x</p>
      <p class="m" style="font-size:48px;margin-top:18px">((3x<sup>2</sup>+1)<sup>5</sup>)′ = 5(3x<sup>2</sup>+1)<sup>4</sup> · 6x</p></div>` },
  { h: `<span class="etiket">KENDİNİ DENE</span><h2 style="margin-top:36px">Türevini al<span class="nokta">:</span></h2>
      <div class="kart" style="margin-top:40px"><p class="m" style="font-size:66px;text-align:center">y = x<sup>3</sup>·<span class="r">sin</span> x</p></div>
      <p style="margin-top:40px">Cevabını yoruma yaz 👇<br>Doğru cevap bir sonraki sayfada.</p>` },
  { h: `<span class="etiket" style="background:var(--nane-acik);color:var(--nane)">CEVAP</span>
      <div class="kart" style="margin-top:44px"><p>Çarpım kuralı: <span class="m" style="font-size:44px">f = x<sup>3</sup>, g = <span class="r">sin</span> x</span></p>
      <p class="m" style="font-size:50px;margin-top:26px">y′ = 3x<sup>2</sup>·<span class="r">sin</span> x + x<sup>3</sup>·<span class="r">cos</span> x</p>
      <p class="m" style="font-size:50px;margin-top:22px">&nbsp;&nbsp;&nbsp;= x<sup>2</sup>(3 <span class="r">sin</span> x + x <span class="r">cos</span> x)</p></div>
      <p style="margin-top:40px">Bildin mi? 🎯 Haftalık konu testleri ve örnek final <b>e-üni</b>’de. Link profilde.</p>` },
];

// ---- 6) Vizeden kaç aldın, finalde kaç lazım? ----
const satirlar = [[20, 70], [30, 64], [40, 57], [50, 50], [60, 44], [70, 37], [80, 30]];
G["06-finalde-kac-lazim"] = [
  { koyu: true, h: `<div><span class="etiket">HESAPLA · KAYDET</span><h1 style="margin-top:50px;font-size:104px">Vizeden<br>kaç aldın<span style="color:var(--seftali)">?</span></h1><p style="margin-top:46px;font-size:46px">Finalde <b>en az kaç</b> alman gerektiğini<br>tek tabloda gör <b>→</b></p></div>` },
  { h: `<span class="etiket">FORMÜL</span><h2 style="margin-top:36px">Çoğu okulda<span class="nokta">:</span></h2>
      <div class="kart" style="margin-top:40px"><p class="m" style="font-size:54px">Ort. = vize × 0,4 + final × 0,6</p>
      <p style="margin-top:30px">Geçmek için ortalama <b>≥ 50</b> ise:</p>
      <p class="m" style="font-size:54px;margin-top:16px">final ≥ ${F("50 − 0,4 × vize", "0,6")}</p></div>
      <p style="margin-top:34px;font-size:32px">⚠️ Oranlar ve geçme notu okula/derse göre değişir; yönetmeliğine bak.</p>` },
  { h: `<span class="etiket">TABLO · %40 VİZE · %60 FİNAL</span>
      <div class="kart" style="margin-top:40px;padding:20px 44px">
      <div style="display:flex;justify-content:space-between;padding:18px 0;border-bottom:3px solid var(--buz)"><b style="font-size:36px;color:var(--mavi)">Vize</b><b style="font-size:36px;color:var(--mavi)">Finalde en az</b></div>
      ${satirlar.map(([v, f]) => `<div style="display:flex;justify-content:space-between;padding:15px 0;border-bottom:2px dashed #DCE8F6"><b style="font-size:46px">${v}</b><b style="font-size:46px;color:${f >= 60 ? "var(--seftali)" : "var(--laci)"}">${f}</b></div>`).join("")}</div>
      <p style="margin-top:28px;font-size:30px">Ortalama 50’ye göre, yukarı yuvarlanmış.</p>` },
  { h: `<span class="etiket">DİKKAT</span><h2 style="margin-top:36px">Final barajı<span class="nokta">!</span></h2>
      <div class="kart" style="margin-top:40px"><p>Birçok okulda finalden de <b>en az 45 ya da 50</b> almak zorunlu.</p>
      <p style="margin-top:26px">Vizen 80 olsa bile tablo 30 der; <b>baraj 50 ise 50 almalısın.</b></p></div>
      <div class="kart" style="margin-top:30px;background:var(--seftali-acik)"><p>💡 Vize düşükse panik yok: <b>%60’lık final</b> notunu taşır. 6 haftan var.</p></div>` },
  { koyu: true, h: `<div><h2 style="font-size:78px">Hedefin belli.<br><span style="color:var(--seftali)">Şimdi çalış.</span></h2>
      <p style="margin-top:44px">e-üni’de bölümüne ve okuluna göre <b>konu anlatımı, haftalık testler ve örnek final.</b> Her dersin 1. haftası ücretsiz.</p>
      <p style="margin-top:44px;font-size:42px"><b>Kaydet 🔖</b> · Sınıf grubuna <b>gönder 📩</b><br>Link profilde 👆</p></div>` },
];

// ---- 8) Yanlış defteri neden işe yarar? ----
const egri = `<svg viewBox="0 0 800 420" style="width:100%;height:auto"><line x1="60" y1="20" x2="60" y2="360" stroke="#9FB3CC" stroke-width="4"/><line x1="60" y1="360" x2="780" y2="360" stroke="#9FB3CC" stroke-width="4"/>
  <path d="M60 40 C 150 220, 260 290, 780 320" fill="none" stroke="#C0392B" stroke-width="8" stroke-dasharray="18 12"/>
  <path d="M60 40 C 110 120, 150 150, 190 170 L190 50 C 260 110, 320 130, 380 140 L380 50 C 480 90, 560 100, 640 110 L640 50 C 700 70, 740 75, 780 80" fill="none" stroke="#1F6CBA" stroke-width="9" stroke-linejoin="round"/>
  ${[190, 380, 640].map((x) => `<circle cx="${x}" cy="50" r="13" fill="#F08A5D"/>`).join("")}
  <text x="70" y="400" font-size="28" fill="#5A6E88" font-family="J">zaman →</text><text x="600" y="270" font-size="28" fill="#C0392B" font-family="J" font-weight="700">tekrarsız</text><text x="560" y="150" font-size="28" fill="#1F6CBA" font-family="J" font-weight="700">tekrarlı</text></svg>`;
G["08-yanlis-defteri"] = [
  { koyu: true, h: `<div><span class="etiket">BİLİM DİYOR Kİ</span><h1 style="margin-top:50px;font-size:104px">Yanlış defteri<br>neden<br><span style="color:var(--seftali)">işe yarar?</span></h1><p style="margin-top:46px;font-size:44px">Çok çalışıp az hatırlıyorsan<br>sebebi bu <b>→</b></p></div>` },
  { h: `<span class="etiket">1 · UNUTMA EĞRİSİ</span><h2 style="margin-top:36px">Öğrendiğini günler<br>içinde unutursun<span class="nokta">.</span></h2>
      <div class="kart" style="margin-top:36px;padding:30px">${egri}</div>
      <p style="margin-top:28px;font-size:34px">Her <b style="color:var(--seftali)">●</b> tekrarda bilgi geri gelir ve <b>daha yavaş</b> unutulur.</p>` },
  { h: `<span class="etiket">2 · OKUMAK ≠ ÖĞRENMEK</span><h2 style="margin-top:36px">Hatırlamaya<br>çalışmak öğretir<span class="nokta">.</span></h2>
      <div class="kart" style="margin-top:40px"><p>Notu tekrar okumak tanıdık gelir ama <b>bildiğin hissini</b> verir sadece.</p>
      <p style="margin-top:26px">Soruyu <b>kapatıp yeniden çözmek</b> beyni zorlar, kalıcı olan budur.</p></div>` },
  { h: `<span class="etiket">3 · ARALIKLI TEKRAR</span><h2 style="margin-top:36px">Yanlışını<br>şu günlerde çöz<span class="nokta">:</span></h2>
      <div style="margin-top:44px;display:grid;grid-template-columns:repeat(4,1fr);gap:22px">
      ${[["1", "gün sonra"], ["3", "gün sonra"], ["7", "gün sonra"], ["14", "gün sonra"]].map(([a, b]) => `<div class="kart" style="text-align:center;padding:36px 10px"><b style="font-size:92px;color:var(--mavi)">${a}</b><p style="font-size:30px">${b}</p></div>`).join("")}</div>
      <p style="margin-top:40px">Doğru yaptıkça aralık uzar, yanlış yaptıkça başa döner.</p>` },
  { h: `<span class="etiket">4 · NASIL TUTULUR?</span><div class="kart" style="margin-top:44px"><ul style="list-style:none;display:grid;gap:28px">
      <li>1️⃣ <b>Soru</b> (aynen yaz ya da fotoğrafla)</li>
      <li>2️⃣ <b>Neden yanlış?</b> İşlem mi, kural mı, dikkat mi?</li>
      <li>3️⃣ <b>Doğru çözüm</b>, adım adım</li>
      <li>4️⃣ <b>Tekrar tarihi</b>: 1-3-7-14</li></ul></div>
      <p style="margin-top:34px">Sadece doğru cevabı yazmak yetmez, <b>hatanın türü</b> önemli.</p>` },
  { koyu: true, h: `<div><h2 style="font-size:76px">Defter tutmaya<br>vaktin yok mu<span style="color:var(--seftali)">?</span></h2>
      <p style="margin-top:44px">e-üni’de testte yaptığın her yanlış <b>yanlış defterine kendiliğinden düşer</b> ve tekrar günü gelince karşına çıkar.</p>
      <p style="margin-top:44px;font-size:42px"><b>Kaydet 🔖</b> · Link profilde 👆</p></div>` },
];

const br = await chromium.launch();
const p = await br.newPage({ viewport: { width: 1080, height: 1350 } });
const hedefKok = path.join(KOK, "marka/instagram/gonderiler");
for (const [ad, slaytlar] of Object.entries(G)) {
  const d = path.join(hedefKok, ad); fs.mkdirSync(d, { recursive: true });
  for (const [i, s] of slaytlar.entries()) {
    const html = `<!doctype html><html><head><meta charset="utf-8"><style>${CSS}</style></head><body>${sayfa(s.h, { koyu: s.koyu, no: `${i + 1}/${slaytlar.length}` })}</body></html>`;
    const dosya = path.join(d, `.${i + 1}.html`); fs.writeFileSync(dosya, html);
    await p.goto("file://" + dosya); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(150);
    await p.screenshot({ path: path.join(d, `${i + 1}.png`), clip: { x: 0, y: 0, width: 1080, height: 1350 } });
    fs.unlinkSync(dosya);
  }
  console.log("✓", ad, slaytlar.length, "slayt");
}
await br.close();
