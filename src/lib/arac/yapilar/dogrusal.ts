import type { Dugum, Kare, Renk, Sahne, Yapi, YapiGorevi } from "../yapi";
import { sayilar } from "../yapi.ts";

const hucre = (i: number, yazi: string | number, renk?: Renk, y = 0): Dugum => ({ id: `h${i}`, x: i, y, yazi: String(yazi), bicim: yazi === "" ? "bos" : "kutu", renk, alt: String(i) });
const yazi = (id: string, x: number, y: number, metin: string): Dugum => ({ id, x, y, yazi: metin, bicim: "yazi" });

// ================= Dizi: araya ekleme ve silme =================
function diziEkle(a: number[], yer: number, x: number, metin = `${x} sayısını ${yer}. indise ekle. Sıradaki kayacak elemana dokun.`): YapiGorevi {
  return { metin, kareler: () => {
    const h: (number | "")[] = [...a, ""], k: Kare[] = [];
    const sahne = (son?: number): Sahne => ({ dugumler: [...h.map((v, i) => hucre(i, v, i === son ? "etkin" : undefined)), { id: "x", x: yer, y: -1.6, yazi: String(x), bicim: "kutu", renk: "yeni" }] });
    for (let i = a.length - 1, son: number | undefined; i >= yer; i--) {
      k.push({ sahne: sahne(son), hamle: { hedef: `h${i}`, neden: i === a.length - 1 ? "Sondan başla, boş hücreye kaydır" : "Bir soldakini kaydır", islem: `a[${i + 1}] = ${h[i]}`, ipucu: { "*": "Onu kaydırırsan sağındakinin üzerine yazarsın; en sağdakinden başla." } } });
      h[i + 1] = h[i]; h[i] = ""; son = i + 1;
    }
    k.push({ sahne: sahne(), hamle: { hedef: `h${yer}`, neden: `Açılan yere yaz, ${a.length - yer} kaydırma yapıldı`, islem: `a[${yer}] = ${x}`, ipucu: { "*": `Yer açıldı: ${yer}. hücreye dokun.` } } });
    h[yer] = x;
    k.push({ sahne: { dugumler: h.map((v, i) => hucre(i, v, i === yer ? "bitti" : undefined)) } });
    return k;
  } };
}
function diziSil(a: number[], yer: number): YapiGorevi {
  return { metin: `${a[yer]} siliniyor (${yer}. indis). Sıradaki kayacak elemana dokun.`, kareler: () => {
    const h: (number | "")[] = [...a], k: Kare[] = [];
    h[yer] = "";
    for (let i = yer + 1; i < a.length; i++) {
      k.push({ sahne: { dugumler: h.map((v, j) => hucre(j, v, j === i - 2 && i > yer + 1 ? "etkin" : undefined)) }, hamle: { hedef: `h${i}`, neden: i === yer + 1 ? "Boşluğun hemen sağındakinden başla" : "Bir sağdakini kaydır", islem: `a[${i - 1}] = ${h[i]}`, ipucu: { "*": "Boşluğun hemen sağındaki kayar." } } });
      h[i - 1] = h[i]; h[i] = "";
    }
    k.push({ sahne: { dugumler: h.map((v, j) => hucre(j, v)) } });
    return k;
  } };
}

// ================= Bağlı liste: doğru C satırını doğru sırada seç =================
type Liste = { veri: Record<string, number>; yer: Record<string, [number, number]>; sonraki: Record<string, string | null>; ad: Record<string, string | null>; silinen: string[] };
type Komut = { yaz: string; neden: string; yap: (s: Liste) => void };
function listeSahnesi(s: Liste): Sahne {
  const ustler: Record<string, string[]> = {};
  for (const [ad, d] of Object.entries(s.ad)) if (d) (ustler[d] ??= []).push(ad);
  const bos = Object.entries(s.ad).filter(([, d]) => d === null).map(([ad]) => `${ad} = NULL`);
  const ids = Object.keys(s.veri).filter((d) => !s.silinen.includes(d));
  // Baştan ulaşılamayan düğüm soluk görünür
  const ulasilan = new Set<string>();
  for (const b of Object.values(s.ad)) for (let d = b; d && !ulasilan.has(d); d = s.sonraki[d]) ulasilan.add(d);
  return {
    dugumler: [
      ...ids.map((d): Dugum => ({ id: d, x: s.yer[d][0], y: s.yer[d][1], yazi: String(s.veri[d]), bicim: "kutu", renk: !ulasilan.has(d) ? "soluk" : s.ad.d === d ? "yeni" : s.ad.p === d ? "etkin" : undefined, ust: ustler[d]?.join(", ") })),
      ...ids.filter((d) => s.sonraki[d] === null).map((d) => yazi(`null-${d}`, s.yer[d][0] + 0.42, s.yer[d][1] + 0.62, "NULL")),
      ...(bos.length ? [yazi("bos", (Math.max(...ids.map((d) => s.yer[d][0])) || 0) / 2, 2.6, bos.join("   "))] : []),
    ],
    kenarlar: ids.flatMap((d) => (s.sonraki[d] && ids.includes(s.sonraki[d]!) ? [{ a: d, b: s.sonraki[d]!, yon: true }] : [])),
  };
}
function listeGorevi(metin: string, degerler: number[], yeni: { deger: number; x: number } | null, adlar: Record<string, number | "d" | null>, komutlar: Record<string, Komut>, sira: string[], ipucu: Record<string, string>): YapiGorevi {
  return { metin, kareler: () => {
    const id = (i: number) => `n${i}`;
    const s: Liste = { veri: {}, yer: {}, sonraki: {}, ad: {}, silinen: [] };
    degerler.forEach((v, i) => { s.veri[id(i)] = v; s.yer[id(i)] = [i * 1.8, 0]; s.sonraki[id(i)] = i + 1 < degerler.length ? id(i + 1) : null; });
    if (yeni) { s.veri.d = yeni.deger; s.yer.d = [yeni.x * 1.8, 1.7]; s.sonraki.d = null; }
    for (const [a, v] of Object.entries(adlar)) s.ad[a] = v === null ? null : v === "d" ? "d" : id(v);
    const secenekler = Object.entries(komutlar).map(([k, c]): [string, string] => [k, c.yaz]);
    const kareler: Kare[] = [];
    for (const k of sira) {
      kareler.push({ sahne: listeSahnesi(s), hamle: { hedef: k, neden: komutlar[k].neden, islem: komutlar[k].yaz, secenekler, ipucu } });
      komutlar[k].yap(s);
    }
    kareler.push({ sahne: listeSahnesi(s) });
    return kareler;
  } };
}
const ILERI: Komut = { yaz: "p = p->sonraki;", neden: "p bir sonraki düğüme geçer", yap: (s) => { s.ad.p = s.sonraki[s.ad.p!]; } };

// ================= Josephus =================
function josephus(n: number, k: number): YapiGorevi {
  return { metin: `${n} kişi çemberde, 1'den başlayarak her ${k}. kişi çıkıyor. Sıradaki çıkacak kişiye dokun.`, kareler: () => {
    const r = Math.max(1.6, n * 0.24), kare: Kare[] = [];
    let kalan = Array.from({ length: n }, (_, i) => i + 1), bas = 0;
    const sahne = (): Sahne => ({
      dugumler: Array.from({ length: n }, (_, i) => { const a = (i / n) * 2 * Math.PI - Math.PI / 2; return { id: `k${i + 1}`, x: r * Math.cos(a), y: r * Math.sin(a), yazi: String(i + 1), renk: !kalan.includes(i + 1) ? "soluk" as const : kalan.length === 1 ? "bitti" as const : undefined }; }),
      kenarlar: kalan.length > 1 ? kalan.map((x, i) => ({ a: `k${x}`, b: `k${kalan[(i + 1) % kalan.length]}`, yon: true })) : [],
    });
    while (kalan.length > 1) {
      const say = Array.from({ length: k }, (_, i) => kalan[(bas + i) % kalan.length]), x = say[k - 1];
      kare.push({ sahne: sahne(), hamle: { hedef: `k${x}`, neden: bas === 0 && kalan.length === n ? "1'den saymaya başla" : `${say[0]} ile devam et, ${k} say`, islem: `${say.join(", ")} ⇒ ${x} çıkar`, ipucu: { "*": `${say[0]} birinci sayılır; ${k}. kişi çıkar.` } } });
      const i = kalan.indexOf(x);
      kalan = kalan.filter((y) => y !== x);
      bas = i % kalan.length;
    }
    kare.push({ sahne: sahne() });
    return kare;
  } };
}

// ================= Yığın =================
const ONCELIK: Record<string, number> = { "^": 3, "*": 2, "/": 2, "+": 1, "−": 1 };
function yiginSahnesi(giris: string[], i: number, yigin: string[], cikti: string[]): Sahne {
  return { dugumler: [
    ...giris.map((c, j): Dugum => ({ id: `g${j}`, x: j, y: 0, yazi: c, bicim: "kutu", renk: j === i ? "etkin" : j < i ? "soluk" : undefined })),
    ...yigin.map((c, j): Dugum => ({ id: `y${j}`, x: 0.5, y: 5 - j, yazi: c, bicim: "kutu", renk: j === yigin.length - 1 ? "yeni" : undefined, ust: j === yigin.length - 1 ? "tepe" : undefined })),
    yazi("yt", 0.5, 5.9, "yığın"),
    ...cikti.map((c, j): Dugum => ({ id: `c${j}`, x: 2.6 + j * 0.9, y: 4, yazi: c, bicim: "kutu", renk: "bitti", en: 0.8 })),
    ...(cikti.length ? [yazi("ct", 2.6 + (cikti.length - 1) * 0.45, 4.9, "çıktı")] : []),
  ] };
}
/** Yığın ve çıktı, en derin hâline göre girişe yaklaştırılır */
function yaklastir(k: Kare[]): Kare[] {
  const ust = Math.min(...k.flatMap((x) => x.sahne.dugumler.filter((d) => /^y\d/.test(d.id)).map((d) => d.y)), 5) - 1.7;
  for (const x of k) for (const d of x.sahne.dugumler) if (/^[yc]/.test(d.id)) d.y -= ust;
  return k;
}
function denge(ifade: string): YapiGorevi {
  const ES: Record<string, string> = { ")": "(", "]": "[", "}": "{" };
  return { metin: "Parantezler dengeli mi? Her karakterde ne yapılacağını seç.", kareler: () => {
    const g = [...ifade], y: string[] = [], k: Kare[] = [];
    const secenekler: [string, string][] = [["push", "push"], ["pop", "pop"], ["dengesiz", "Dengesiz"], ["dengeli", "Dengeli"]];
    for (let i = 0; i < g.length; i++) {
      const c = g[i], ac = !ES[c], uyar = y.at(-1) === ES[c];
      const sahne = yiginSahnesi(g, i, y, []);
      if (ac) { k.push({ sahne, hamle: { hedef: "push", neden: "Açılan parantez yığına girer", islem: `push ${c}`, secenekler } }); y.push(c); }
      else if (uyar) { k.push({ sahne, hamle: { hedef: "pop", neden: "Tepedeki eşi, çıkar", islem: `${ES[c]} ile ${c} eşleşir`, secenekler } }); y.pop(); }
      else { k.push({ sahne, hamle: { hedef: "dengesiz", neden: y.length ? "Tepedeki, bunun eşi değil" : "Yığın boş, eşi yok", islem: `${y.at(-1) ?? "boş"} ≠ ${ES[c]} ⇒ dengesiz`, secenekler } }, { sahne: yiginSahnesi(g, i, y, []) }); return yaklastir(k); }
    }
    k.push({ sahne: yiginSahnesi(g, g.length, y, []), hamle: { hedef: y.length ? "dengesiz" : "dengeli", neden: y.length ? "Karakterler bitti ama yığın dolu" : "Karakterler bitti, yığın boş", islem: y.length ? `${y.join(" ")} kaldı ⇒ dengesiz` : "dengeli", secenekler } });
    k.push({ sahne: yiginSahnesi(g, g.length, y, []) });
    return yaklastir(k);
  } };
}
function postfixe(ifade: string): YapiGorevi {
  const g = [...ifade.replace(/\s+/g, "").replace(/-/g, "−")];
  if (g.length < 3 || g.length > 13) throw new Error("3 ile 13 karakter arası bir ifade yaz.");
  if (g.some((c) => !/[A-Za-z0-9()^*/+−]/.test(c))) throw new Error("Tek harfli değişkenler, + − * / ^ ve ( ) kullanılabilir.");
  let bekle = true, derinlik = 0;
  for (const c of g) {
    if (/[A-Za-z0-9(]/.test(c) !== bekle) throw new Error("İfade düzgün değil.");
    if (c === "(") derinlik++; else if (c === ")") { if (--derinlik < 0) throw new Error("Parantezler dengeli değil."); } else bekle = !bekle;
  }
  if (bekle || derinlik) throw new Error(derinlik ? "Parantezler dengeli değil." : "İfade yarım kalmış.");
  return { metin: `${g.join(" ")} ifadesini postfix'e çevir.`, kareler: () => {
    const y: string[] = [], c: string[] = [], k: Kare[] = [];
    const secenekler: [string, string][] = [["yaz", "Çıktıya yaz"], ["push", "push"], ["pop", "pop, çıktıya yaz"], ["at", "Parantezi at"]];
    const ekle = (i: number, hedef: string, neden: string, islem: string) => k.push({ sahne: yiginSahnesi(g, i, y, c), hamle: { hedef, neden, islem, secenekler } });
    const cikti = () => c.join(" ");
    g.forEach((s, i) => {
      if (/[A-Za-z0-9]/.test(s)) { ekle(i, "yaz", "İşlenen doğrudan çıktıya", `${[...c, s].join(" ")}`); c.push(s); return; }
      if (s === "(") { ekle(i, "push", "Açılan parantez yığına", "push ("); y.push(s); return; }
      if (s === ")") {
        while (y.at(-1) !== "(") { ekle(i, "pop", "Açılan paranteze kadar boşalt", `pop ${y.at(-1)}`); c.push(y.pop()!); }
        ekle(i, "at", "Eşi bulundu, ikisi de atılır", `Çıktı: ${cikti()}`); y.pop(); return;
      }
      while (y.length && y.at(-1) !== "(" && (ONCELIK[y.at(-1)!] > ONCELIK[s] || (ONCELIK[y.at(-1)!] === ONCELIK[s] && s !== "^"))) {
        const t = y.at(-1)!;
        ekle(i, "pop", ONCELIK[t] > ONCELIK[s] ? "Tepedekinin önceliği büyük" : "Öncelik eşit, soldan birleşir", `pop ${t}`); c.push(y.pop()!);
      }
      const t = y.at(-1);
      ekle(i, "push", !t ? "Yığın boş" : t === "(" ? "Tepede parantez var" : ONCELIK[s] === ONCELIK[t] ? "^ sağdan birleşir" : "Önceliği tepedekinden büyük", `push ${s}`); y.push(s);
    });
    while (y.length) { ekle(g.length, "pop", "İfade bitti, yığını boşalt", `pop ${y.at(-1)}`); c.push(y.pop()!); }
    k.push({ sahne: yiginSahnesi(g, g.length, y, c) });
    return yaklastir(k);
  } };
}
function postfixHesapla(ifade: string): YapiGorevi {
  const g = ifade.split(" ");
  return { metin: `${ifade} postfix ifadesini hesapla.`, kareler: () => {
    const y: string[] = [], k: Kare[] = [], secenekler: [string, string][] = [["push", "push"], ["isle", "İki pop, işle, sonucu push"]];
    g.forEach((s, i) => {
      const sahne = yiginSahnesi(g, i, y, []);
      if (/\d/.test(s)) { k.push({ sahne, hamle: { hedef: "push", neden: "Sayı yığına girer", islem: `push ${s}`, secenekler } }); y.push(s); return; }
      const b = +y.pop()!, a = +y.pop()!, r = { "+": a + b, "−": a - b, "*": a * b, "/": a / b }[s]!;
      k.push({ sahne, hamle: { hedef: "isle", neden: "İlk çıkan sağdaki işlenendir", islem: `${a} ${s} ${b} = ${r}`, secenekler } }); y.push(String(r));
    });
    k.push({ sahne: yiginSahnesi(g, g.length, y, []) });
    return yaklastir(k);
  } };
}

// ================= Dairesel kuyruk =================
function kuyruk(N: number, dolu: number[], islemler: (number | "-")[], metin: string): YapiGorevi {
  // İşlemler baştan denenir: taşma ve boş kuyruk hatası görev açılmadan söylenir
  let n = dolu.length;
  for (const i of islemler) { n += i === "-" ? -1 : 1; if (n < 0) throw new Error("Boş kuyruktan çıkarılamaz."); if (n > N) throw new Error(`Kuyruk dolu: ${i} eklenemez.`); }
  return { metin, kareler: () => {
    const h: (number | "")[] = Array.from({ length: N }, (_, i) => dolu[i] ?? ""), k: Kare[] = [], r = Math.max(1.5, N * 0.3);
    let on = 0, arka = dolu.length - 1, sayi = dolu.length;
    const sahne = (islem?: number | "-", son?: number): Sahne => ({ dugumler: [
      ...h.map((v, i): Dugum => {
        const a = (i / N) * 2 * Math.PI - Math.PI / 2, ust = [sayi && i === on && "ön", sayi && i === arka && "arka"].filter(Boolean).join(", ");
        return { id: `h${i}`, x: r * Math.cos(a) * 1.25, y: r * Math.sin(a) * 1.25, yazi: String(v), bicim: v === "" ? "bos" : "kutu", renk: i === son ? "etkin" : undefined, ust: ust || undefined, alt: String(i) };
      }),
      ...(islem === undefined ? [] : [yazi("i", 0, 0, islem === "-" ? "dequeue()" : `enqueue(${islem})`)]),
    ] });
    let son: number | undefined;
    for (const i of islemler) {
      if (i === "-") {
        k.push({ sahne: sahne(i, son), hamle: { hedef: `h${on}`, neden: "Çıkarma önden yapılır", islem: `${h[on]} çıkar, ön = (${on} + 1) mod ${N} = ${(on + 1) % N}`, ipucu: { "*": "Kuyrukta ilk giren ilk çıkar: öndekine dokun." } } });
        h[on] = ""; son = undefined; on = (on + 1) % N; sayi--;
      } else {
        const y = (arka + 1) % N;
        k.push({ sahne: sahne(i, son), hamle: { hedef: `h${y}`, neden: y < arka ? "Sona gelindi, başa sarılır" : "Ekleme arkaya yapılır", islem: `arka = (${arka < 0 ? "−1" : arka} + 1) mod ${N} = ${y}`, ipucu: { "*": "Yeni eleman arkanın bir sonrasına girer." } } });
        h[y] = i; arka = y; son = y; sayi++;
      }
    }
    k.push({ sahne: sahne(undefined, son) });
    return k;
  } };
}

// ================= Hash =================
type Yontem = "Doğrusal" | "Karesel" | "Zincirleme";
function hash(m: number, anahtarlar: number[], yontem: Yontem): YapiGorevi {
  const formul = { Doğrusal: "h(k) + i", Karesel: "h(k) + i²", Zincirleme: "" }[yontem];
  if (yontem !== "Zincirleme" && anahtarlar.length > m) throw new Error("Anahtar sayısı tablo boyutunu geçemez.");
  return { metin: `h(k) = k mod ${m}, ${yontem === "Zincirleme" ? "zincirleme" : `${yontem.toLocaleLowerCase("tr")} yoklama`}. Anahtarın yerleşeceği indise dokun.`, kareler: () => {
    const t: number[][] = Array.from({ length: m }, () => []), k: Kare[] = [];
    let son = -1;
    const sahne = (i: number): Sahne => ({
      dugumler: [
        ...(i < anahtarlar.length ? [{ id: "k", x: (m - 1) / 2, y: -1.7, yazi: String(anahtarlar[i]), bicim: "kutu" as const, renk: "yeni" as const }] : []),
        ...t.map((z, j): Dugum => ({ ...hucre(j, z[0] ?? "", j === son && z.length === 1 ? "etkin" : undefined), alt: undefined, ust: String(j) })),
        ...t.flatMap((z, j) => z.slice(1).map((v, q): Dugum => ({ id: `z${j}-${q}`, x: j, y: 1.35 * (q + 1), yazi: String(v), bicim: "kutu", renk: j === son && q === z.length - 2 ? "etkin" : undefined }))),
      ],
      kenarlar: t.flatMap((z, j) => z.slice(1).map((_, q) => ({ a: q ? `z${j}-${q - 1}` : `h${j}`, b: `z${j}-${q}`, yon: true }))),
    });
    anahtarlar.forEach((x, s) => {
      const h = ((x % m) + m) % m, yol = [h];
      if (yontem !== "Zincirleme") for (let i = 1; t[yol.at(-1)!].length; i++) {
        if (i > m) throw new Error(`${x} için boş yer bulunamadı; tabloyu büyüt.`);
        yol.push((h + (yontem === "Karesel" ? i * i : i)) % m);
      }
      const yer = yol.at(-1)!, dolu = yol.slice(0, -1);
      k.push({ sahne: sahne(s), hamle: {
        hedef: `h${yer}`, neden: dolu.length ? `${dolu.join(", ")} dolu; ${formul} ile ilerle` : yontem === "Zincirleme" && t[yer].length ? "Çakışma, zincirin sonuna eklenir" : "Yer boş, doğrudan yerleşir",
        islem: `${x} mod ${m} = ${h}${dolu.length ? ` ⇒ ${yol.join(", ")}` : ""}`,
        ipucu: { "*": `Önce h(${x}) değerini bul.`, ...Object.fromEntries(t.flatMap((z, j) => (z.length && yontem !== "Zincirleme" ? [[`h${j}`, "Orası dolu; yoklamaya devam et."]] : []))) },
      } });
      t[yer].push(x); son = yer;
    });
    k.push({ sahne: sahne(anahtarlar.length) });
    return k;
  } };
}

// ================= İkili arama =================
function ikiliArama(a: number[], x: number): YapiGorevi {
  return { metin: `Sıralı dizide ${x} aranıyor. Her çağrıda bakılan ortadaki elemana dokun.`, kareler: () => {
    const k: Kare[] = [];
    let lo = 0, hi = a.length - 1, n = 1;
    const sahne = (bulunan = -1): Sahne => ({ dugumler: a.map((v, i) => ({ ...hucre(i, v, i === bulunan ? "bitti" : i < lo || i > hi ? "soluk" : undefined), ust: [i === lo && "lo", i === hi && "hi"].filter(Boolean).join(",") || undefined })) });
    for (let once = "Diziyi ortadan böl"; lo <= hi; n++) {
      const m = (lo + hi) >> 1;
      k.push({ sahne: sahne(), hamle: { hedef: `h${m}`, neden: once, islem: `m = ⌊(${lo} + ${hi})/2⌋ = ${m}, a[${m}] = ${a[m]}`, ipucu: { "*": `(${lo} + ${hi})/2 değerini bul, aşağı yuvarla.` } } });
      if (a[m] === x) { k.push({ sahne: sahne(m) }); return k; }
      if (a[m] < x) { once = `${a[m]} < ${x}: sağ yarıya geç`; lo = m + 1; } else { once = `${a[m]} > ${x}: sol yarıya geç`; hi = m - 1; }
    }
    k.push({ sahne: sahne(), hamle: { hedef: "yok", neden: "lo > hi: aralık boşaldı", islem: `${x} dizide yok, −1 döner`, secenekler: [["devam", "Bir çağrı daha yap"], ["yok", "−1 döndür"]] } }, { sahne: sahne() });
    return k;
  } };
}

// ================= Sıralama =================
type Sirala = "Kabarcık" | "Seçmeli" | "Eklemeli";
const dizi = (a: number[], renk: (i: number) => Renk | undefined): Sahne => ({ dugumler: a.map((v, i) => ({ ...hucre(i, v, renk(i)), id: `h${i}` })) });
function siralama(ilk: number[], yontem: Sirala): YapiGorevi {
  const metin = { Kabarcık: "Kabarcık sıralama: işaretli ikili yer değiştirsin mi?", Seçmeli: "Seçmeli sıralama: sıradaki yere gelecek elemana dokun.", Eklemeli: "Eklemeli sıralama: işaretli eleman hangi hücreye girer?" }[yontem];
  return { metin, kareler: () => {
    const a = [...ilk], n = a.length, k: Kare[] = [];
    if (yontem === "Kabarcık") {
      for (let i = 0; i < n - 1; i++) {
        let takas = false;
        for (let j = 0; j < n - 1 - i; j++) {
          const d = a[j] > a[j + 1];
          k.push({ sahne: dizi(a, (x) => (x === j || x === j + 1 ? "etkin" : x >= n - i ? "bitti" : undefined)), hamle: { hedef: d ? "degis" : "kalsin", neden: d ? "Soldaki büyük, yer değiştirir" : "Sıra doğru, kalır", islem: `${a[j]} ${d ? ">" : "≤"} ${a[j + 1]}`, secenekler: [["degis", "Yer değiştir"], ["kalsin", "Kalsın"]] } });
          if (d) { [a[j], a[j + 1]] = [a[j + 1], a[j]]; takas = true; }
        }
        if (!takas) break; // takassız geçiş: dizi sıralı
      }
    } else if (yontem === "Seçmeli") {
      for (let i = 0; i < n - 1; i++) {
        const m = a.indexOf(Math.min(...a.slice(i)), i);
        k.push({ sahne: dizi(a, (x) => (x < i ? "bitti" : x === i ? "etkin" : undefined)), hamle: { hedef: `h${m}`, neden: m === i ? "Kalanların en küçüğü zaten yerinde" : "Kalanların en küçüğünü bul, başa al", islem: m === i ? `${a[m]} yerinde kalır` : `${a[m]} ↔ ${a[i]}`, ipucu: { "*": "Yeşil olmayanların en küçüğüne dokun." } } });
        [a[i], a[m]] = [a[m], a[i]];
      }
    } else {
      for (let i = 1; i < n; i++) {
        const x = a[i];
        let j = i;
        while (j > 0 && a[j - 1] > x) j--;
        k.push({ sahne: dizi(a, (y) => (y === i ? "yeni" : y < i ? "bitti" : undefined)), hamle: { hedef: `h${j}`, neden: j === i ? "Solundaki daha küçük, yerinde kalır" : `${i - j} büyük eleman sağa kayar`, islem: j === i ? `${a[i - 1]} ≤ ${x}` : `a[${j}] = ${x}`, ipucu: { "*": `${x} sayısından büyük olanlar sağa kayar; onların ilkinin yerine girer.` } } });
        a.splice(i, 1); a.splice(j, 0, x);
      }
    }
    k.push({ sahne: dizi(a, () => "bitti") });
    return k;
  } };
}
function birlestir(sol: number[], sag: number[]): YapiGorevi {
  return { metin: "İki sıralı yarıyı birleştir. Sıradaki alınacak elemana dokun.", kareler: () => {
    const k: Kare[] = [], c: number[] = [], n = sol.length + sag.length;
    let i = 0, j = 0;
    const kutu = (id: string, x: number, y: number, v: number, renk?: Renk): Dugum => ({ id, x, y, yazi: String(v), bicim: "kutu", renk });
    const sahne = (): Sahne => ({ dugumler: [
      ...sol.map((v, x) => kutu(`s${x}`, x, 0, v, x < i ? "soluk" : x === i ? "etkin" : undefined)),
      ...sag.map((v, x) => kutu(`g${x}`, sol.length + 0.7 + x, 0, v, x < j ? "soluk" : x === j ? "etkin" : undefined)),
      ...Array.from({ length: n }, (_, x): Dugum => ({ ...hucre(x, c[x] ?? "", x < c.length ? "bitti" : undefined, 2), id: `c${x}`, x: x + 0.35 })),
    ] });
    while (c.length < n) {
      const s = j >= sag.length || (i < sol.length && sol[i] <= sag[j]);
      k.push({ sahne: sahne(), hamle: { hedef: s ? `s${i}` : `g${j}`, neden: j >= sag.length || i >= sol.length ? "Diğer yarı bitti, kalanlar sırayla iner" : "İki baştan küçüğünü al", islem: j < sag.length && i < sol.length ? `min(${sol[i]}, ${sag[j]}) = ${s ? sol[i] : sag[j]}` : `${s ? sol[i] : sag[j]} iner`, ipucu: { "*": "Yalnızca iki yarının başındakiler karşılaştırılır." } } });
      c.push(s ? sol[i++] : sag[j++]);
    }
    k.push({ sahne: sahne() });
    return k;
  } };
}

const silKomutlari: Record<string, Komut> = {
  onc: { yaz: "onceki = p;", neden: "İlerlemeden önce bulunduğun yeri hatırla", yap: (s) => { s.ad.onceki = s.ad.p; } },
  ileri: ILERI,
  atla: { yaz: "onceki->sonraki = p->sonraki;", neden: "Silinecek düğümü atla", yap: (s) => { s.sonraki[s.ad.onceki!] = s.sonraki[s.ad.p!]; } },
  free: { yaz: "free(p);", neden: "Bağlantısı kalmadı, belleği geri ver", yap: (s) => { s.silinen.push(s.ad.p!); delete s.ad.p; } },
};

export const DOGRUSAL: Record<string, Yapi> = {
  "vy/dizi": {
    gorevler: [diziEkle([10, 20, 30, 40], 2, 25), diziSil([5, 10, 15, 20, 25], 1), diziEkle([8, 12, 16], 0, 4)],
    serbest: {
      alanlar: [{ ad: "a", etiket: "Dizi", ilk: "3, 6, 9, 12" }, { ad: "x", etiket: "Eklenecek sayı", ilk: "7" }, { ad: "i", etiket: "İndis", ilk: "2" }],
      kur: ({ a, x, i }) => { const d = sayilar(a, 1, 8), [e] = sayilar(x, 1, 1), y = Number(i); if (!Number.isInteger(y) || y < 0 || y > d.length) throw new Error(`İndis 0 ile ${d.length} arasında olmalı.`); return diziEkle(d, y, e); },
    },
  },
  "vy/liste": {
    gorevler: [
      listeGorevi("Yeni düğümü (30) 20'den sonra ekle. Çalışacak satırı seç.", [10, 20, 40], { deger: 30, x: 1.5 }, { bas: 0, p: 0, d: "d" }, {
        ileri: ILERI,
        bagla: { yaz: "p->sonraki = d;", neden: "Şimdi önceki düğüm yeniye bağlanır", yap: (s) => { s.sonraki[s.ad.p!] = "d"; } },
        koru: { yaz: "d->sonraki = p->sonraki;", neden: "Önce listenin kalanını yeni düğüme bağla", yap: (s) => { s.sonraki.d = s.sonraki[s.ad.p!]; } },
      }, ["ileri", "koru", "bagla"], { bagla: "Önce bunu yaparsan listenin geri kalanı kaybolur.", koru: "p daha 20'de değil.", ileri: "p zaten 20'de; ilerlersen yeri kaçırırsın." }),
      listeGorevi("Yeni düğümü (10) başa ekle. Çalışacak satırı seç.", [20, 30, 40], { deger: 10, x: 0.5 }, { bas: 0, d: "d" }, {
        bas: { yaz: "bas = d;", neden: "Yeni düğüm artık listenin başı", yap: (s) => { s.ad.bas = "d"; } },
        ters: { yaz: "bas->sonraki = d;", neden: "", yap: () => {} },
        koru: { yaz: "d->sonraki = bas;", neden: "Önce yeni düğümü eski başa bağla", yap: (s) => { s.sonraki.d = s.ad.bas; } },
      }, ["koru", "bas"], { bas: "Eski başın adresi kaybolur; önce onu sakla.", ters: "Bu, eski başın arkasını koparır." }),
      listeGorevi("30'u listeden sil. Çalışacak satırı seç.", [10, 20, 30, 40], null, { bas: 0, p: 0, onceki: null }, silKomutlari, ["onc", "ileri", "onc", "ileri", "atla", "free"],
        { free: "Silinen düğümün sonraki alanına bakamazsın; önce bağlantıyı kur.", atla: "p daha 30'da değil.", ileri: "Önce öncekini hatırla, yoksa geri dönemezsin.", onc: "onceki zaten doğru yerde." }),
      listeGorevi("Listeyi ters çevir. Çalışacak satırı seç.", [10, 30, 50], null, { bas: 0, onceki: null, s: null }, {
        cevir: { yaz: "bas->sonraki = onceki;", neden: "Oku ters çevir", yap: (s) => { s.sonraki[s.ad.bas!] = s.ad.onceki; } },
        bas: { yaz: "bas = s;", neden: "Saklanan düğüme geç", yap: (s) => { s.ad.bas = s.ad.s; } },
        sakla: { yaz: "s = bas->sonraki;", neden: "Sonrakini kaybetmeden sakla", yap: (s) => { s.ad.s = s.sonraki[s.ad.bas!]; } },
        onc: { yaz: "onceki = bas;", neden: "Çevrilen kısmın başını güncelle", yap: (s) => { s.ad.onceki = s.ad.bas; } },
      }, ["sakla", "cevir", "onc", "bas", "sakla", "cevir", "onc", "bas", "sakla", "cevir", "onc", "bas"], { cevir: "Önce sonrakini sakla.", bas: "Önce çevrilen kısmın başını güncelle.", "*": "Sıra: sakla, çevir, öncekini al, ilerle." }),
    ],
  },
  "vy/josephus": {
    gorevler: [josephus(5, 2), josephus(7, 3), josephus(8, 4)],
    serbest: { alanlar: [{ ad: "n", etiket: "Kişi sayısı", ilk: "10" }, { ad: "k", etiket: "Kaçıncı çıkar", ilk: "2" }], kur: ({ n, k }) => { const a = Number(n), b = Number(k); if (!(Number.isInteger(a) && a >= 3 && a <= 12 && Number.isInteger(b) && b >= 1 && b <= 9)) throw new Error("Kişi 3–12, sayma 1–9 arasında olsun."); return josephus(a, b); } },
  },
  "vy/yigin": {
    gorevler: [denge("{[()]}"), denge("([)]"), postfixe("A + B * C − D"), postfixe("(A + B) * C"), postfixHesapla("5 3 + 2 *"), postfixHesapla("8 2 / 3 −")],
    serbest: { alanlar: [{ ad: "i", etiket: "Infix ifade", ilk: "A * (B + C) / D" }], kur: ({ i }) => postfixe(i) },
  },
  "vy/kuyruk": {
    gorevler: [
      kuyruk(5, [10, 20, 30, 40], ["-", "-", 50, 60, 70], "Dairesel kuyruk, N = 5. İşlemin yapılacağı hücreye dokun."),
      kuyruk(4, [], [5, 3, "-", 7, 2, "-", 9], "Boş dairesel kuyruk, N = 4. İşlemin yapılacağı hücreye dokun."),
    ],
    serbest: {
      alanlar: [{ ad: "n", etiket: "N", ilk: "6" }, { ad: "i", etiket: "Ekle: sayı, çıkar: −", ilk: "1 2 3 − 4 5 − 6 7 8" }],
      kur: ({ n, i }) => {
        const N = Number(n), l = i.split(/[\s,]+/).filter(Boolean).map((x) => (/^[-−]$/.test(x) ? "-" as const : sayilar(x, 1, 1)[0]));
        if (!(N >= 3 && N <= 8)) throw new Error("N 3 ile 8 arasında olsun.");
        if (!l.length || l.length > 20) throw new Error("1 ile 20 arası işlem yaz.");
        return kuyruk(N, [], l, `Dairesel kuyruk, N = ${N}. İşlemin yapılacağı hücreye dokun.`);
      },
    },
  },
  "vy/ikili": {
    gorevler: [ikiliArama([3, 8, 12, 19, 25, 31, 40], 31), ikiliArama([1, 3, 5, 7, 9, 11, 13, 15, 17, 19, 21], 5), ikiliArama([4, 9, 15, 22, 28, 36, 41, 50], 30)],
    serbest: { alanlar: [{ ad: "a", etiket: "Dizi", ilk: "2, 5, 7, 11, 13, 17, 19, 23" }, { ad: "x", etiket: "Aranan", ilk: "19" }], kur: ({ a, x }) => ikiliArama(sayilar(a, 1, 12, true).sort((p, q) => p - q), sayilar(x, 1, 1)[0]) },
  },
  "vy/hash": {
    gorevler: [hash(10, [23, 43, 13, 27, 14, 9], "Doğrusal"), hash(10, [23, 43, 13, 27, 14, 9], "Karesel"), hash(7, [15, 8, 22, 10, 3, 5], "Zincirleme")],
    serbest: {
      alanlar: [{ ad: "k", etiket: "Anahtarlar", ilk: "18, 41, 22, 44, 59, 32" }, { ad: "m", etiket: "Tablo boyutu", ilk: "11" }, { ad: "y", etiket: "Yöntem", ilk: "Doğrusal", secenekler: ["Doğrusal", "Karesel", "Zincirleme"] }],
      kur: ({ k, m, y }) => { const b = Number(m); if (!(Number.isInteger(b) && b >= 3 && b <= 11)) throw new Error("Tablo boyutu 3 ile 11 arasında olsun."); const g = hash(b, sayilar(k, 1, 11, true), y as Yontem); g.kareler(); return g; },
    },
  },
  "vy/siralama": {
    gorevler: [siralama([5, 1, 4, 2], "Kabarcık"), siralama([64, 25, 12, 22, 11], "Seçmeli"), siralama([5, 2, 4, 6, 1, 3], "Eklemeli"), birlestir([27, 38, 43], [3, 9, 10, 82])],
    serbest: { alanlar: [{ ad: "a", etiket: "Dizi", ilk: "7, 3, 9, 1, 5" }, { ad: "y", etiket: "Yöntem", ilk: "Eklemeli", secenekler: ["Kabarcık", "Seçmeli", "Eklemeli"] }], kur: ({ a, y }) => siralama(sayilar(a, 2, 8), y as Sirala) },
  },
};
