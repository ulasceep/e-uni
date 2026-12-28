// Not ve soru dosyalarında beyaz tahtaya dönüşen metin birimlerini bulur (sitedeki gösterimle aynı kurallar).
// Birim: { tur, baglam, metin, son }  son = birimin son satırının dizini ({{neden: …}} oraya yazılır)
export function notBirimleri(md) {
  const L = md.replace(/\r\n/g, "\n").split("\n"), cik = [];
  let baslik = "", i = 0;
  while (i < L.length) {
    const s = L[i];
    if (!s.trim()) { i++; continue; }
    if (s.trim().startsWith("```")) { i++; while (i < L.length && !L[i].trim().startsWith("```")) i++; i++; continue; }
    if (/^#{1,4}\s/.test(s)) { baslik = s.replace(/^#+\s*/, ""); i++; continue; }
    if (/^-{3,}$/.test(s.trim()) || s.startsWith(">") || s.trim().startsWith("|")) { i++; continue; }
    if (/^\s*([-*]|\d+\.)\s+/.test(s)) {
      let metin = s.replace(/^\s*([-*]|\d+\.)\s+/, "");
      while (/^\s+[^\s>|`]/.test(L[i + 1] ?? "") && !/^\s*([-*]|\d+\.)\s+/.test(L[i + 1])) metin += ` ${L[++i].trim()}`;
      cik.push({ tur: "not", baglam: baslik, metin, son: i++ });
      continue;
    }
    const p = [];
    while (i < L.length && L[i].trim() && !/^(#{1,4}\s|>|```|\s*([-*]|\d+\.)\s|\|)/.test(L[i])) p.push(L[i++].trim());
    if (!p.length) { i++; continue; }
    cik.push({ tur: "not", baglam: baslik, son: i - 1, metin: p.reduce((o, x, n) => (n === 0 ? x : `${o}${p[n - 1].length + x.split(" ")[0].length < 90 ? "\n" : " "}${x}`), "") });
  }
  return cik;
}

export function soruBirimleri(md) {
  const L = md.replace(/\r\n/g, "\n").split("\n"), cik = [];
  let tip = null, soru = [], b = null;
  const kapat = () => {
    if (b && !b.satir.some((x) => x.includes("```"))) cik.push({ tur: b.tur, baglam: soru.join("\n").trim(), metin: b.satir.join("\n").trim(), son: b.son });
    b = null;
  };
  L.forEach((ham, i) => {
    const s = ham.trimEnd(), q = s.match(/^\?\s*(coktan|dy|klasik)\s*$/);
    if (q) { kapat(); tip = q[1]; soru = []; return; }
    if (/^##?\s/.test(s) && !b?.kod) { kapat(); tip = null; return; }
    if (!tip) return;
    if (/^>\s?/.test(s)) { if (b?.tur !== "aciklama") { kapat(); b = { tur: "aciklama", satir: [], son: i }; } b.satir.push(s.replace(/^>\s?/, "").replace(/^Açıklama:\s*/i, "")); }
    else if (/^=\s?/.test(s) && b?.tur !== "aciklama") { if (tip !== "klasik") return; if (b?.tur !== "cevap") { kapat(); b = { tur: "cevap", satir: [], son: i }; } b.satir.push(s.replace(/^=\s?/, "")); }
    else if (b) b.satir.push(s); else { soru.push(s); return; }
    if (s.trim().startsWith("```")) b.kod = !b.kod;
    if (s.trim()) b.son = i;
  });
  kapat();
  return cik;
}

export const birimler = (dosya, md) => (/not-\d\d\.md$/.test(dosya) ? notBirimleri(md) : soruBirimleri(md));
