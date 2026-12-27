import type { Dugum, Hamle, Kare, Kenar, Renk, Sahne, Yapi, YapiGorevi } from "../yapi";
import { sayilar } from "../yapi.ts";

// ================= İkili ağaç ortak =================
type A = { v: string; sol?: A; sag?: A };
const say = (a: A) => Number(a.v);
/** Düğümler inorder sırasıyla soldan sağa dizilir; `boslar` verilen düğümün boş çocuk yerlerini de gösterir */
function agacSahnesi(kok: A | undefined, renk: (v: string) => Renk | undefined, boslar?: A): Sahne {
  const dugumler: Dugum[] = [], kenarlar: Kenar[] = [];
  let sira = 0;
  const gez = (a: A | undefined, d: number, ata: A | undefined, yon: "sol" | "sag"): string | undefined => {
    if (!a) {
      if (!ata || ata !== boslar) return;
      const id = `bos-${yon}`;
      dugumler.push({ id, x: sira++ * 0.85, y: d * 1.35, yazi: "", bicim: "bos" });
      return id;
    }
    const s = gez(a.sol, d + 1, a, "sol");
    dugumler.push({ id: a.v, x: sira++ * 0.85, y: d * 1.35, yazi: a.v, renk: renk(a.v) });
    const g = gez(a.sag, d + 1, a, "sag");
    for (const c of [s, g]) if (c) kenarlar.push({ a: a.v, b: c });
    return a.v;
  };
  gez(kok, 0, undefined, "sol");
  return { dugumler, kenarlar };
}
const bstEkle = (k: A | undefined, x: number): A => { if (!k) return { v: String(x) }; if (x < say(k)) k.sol = bstEkle(k.sol, x); else if (x > say(k)) k.sag = bstEkle(k.sag, x); return k; };
const bstKur = (l: number[]) => l.reduce<A | undefined>((k, x) => bstEkle(k, x), undefined)!;

// ================= Gezinme =================
const NOT_AGACI: A = { v: "A", sol: { v: "B", sol: { v: "D" }, sag: { v: "E", sol: { v: "G" } } }, sag: { v: "C", sag: { v: "F" } } };
type Sira = "Preorder" | "Inorder" | "Postorder" | "Seviye sıralı";
function gezinme(kok: A, sira: Sira): YapiGorevi {
  const kural = { Preorder: "Kök, sol, sağ", Inorder: "Sol, kök, sağ", Postorder: "Sol, sağ, kök", "Seviye sıralı": "Seviye seviye, soldan sağa" }[sira];
  return { metin: `${sira} gezinme. Sıradaki düğüme dokun.`, kareler: () => {
    const yol: { v: string; neden: string }[] = [];
    if (sira === "Seviye sıralı") {
      let kat = [kok];
      for (let d = 0; kat.length; d++) { kat.forEach((a, i) => yol.push({ v: a.v, neden: d === 0 ? "Kökten başla" : i ? "Aynı seviyede sağa ilerle" : `${d}. seviyeye in, en soldan başla` })); kat = kat.flatMap((a) => [a.sol, a.sag].filter((x): x is A => !!x)); }
    } else {
      const gez = (a: A | undefined, geldi: string) => {
        if (!a) return;
        if (sira === "Preorder") yol.push({ v: a.v, neden: geldi });
        gez(a.sol, "Kökten sonra sol alt ağaç");
        if (sira === "Inorder") yol.push({ v: a.v, neden: a.sol ? "Sol alt ağaç bitti, sıra kökte" : "Solu yok, kendisi yazılır" });
        gez(a.sag, a.sol ? "Sol bitti, sağ alt ağaç" : "Solu yok, sağ alt ağaç");
        if (sira === "Postorder") yol.push({ v: a.v, neden: a.sol || a.sag ? "Çocukları bitti, sıra kökte" : "Çocuğu yok, kendisi yazılır" });
      };
      gez(kok, "Önce kök yazılır");
    }
    const kare = (i: number, hamle?: Hamle): Kare => ({ sahne: agacSahnesi(kok, (v) => { const j = yol.findIndex((y) => y.v === v); return j < i ? (j === i - 1 && hamle ? "etkin" : "bitti") : undefined; }), hamle });
    return [...yol.map((y, i) => kare(i, { hedef: y.v, neden: y.neden, islem: yol.slice(0, i + 1).map((q) => q.v).join(" "), ipucu: { "*": `${sira}: ${kural.toLocaleLowerCase("tr")}.` } })), kare(yol.length)];
  } };
}

// ================= İkili arama ağacı =================
/** x'e giden karşılaştırma hamleleri; dönüş: son bakılan düğüm */
function arama(kok: A, x: number, k: Kare[]): A {
  let a = kok, once: A | undefined;
  for (;;) {
    const yon = once && (x < say(once) ? "sol" : "sag");
    k.push({ sahne: agacSahnesi(kok, (v) => (v === once?.v ? "etkin" : undefined)), hamle: {
      hedef: a.v, neden: !once ? "Kökten başla" : yon === "sol" ? "Küçük, sola git" : "Büyük, sağa git", islem: once ? `${x} ${yon === "sol" ? "<" : ">"} ${once.v}` : `${x} ile ${a.v} karşılaştırılır`,
      ipucu: { "*": once ? `${x} ile ${once.v} karşılaştır: küçükse sola, büyükse sağa.` : "Arama her zaman kökten başlar." } } });
    const s: A | undefined = x === say(a) ? undefined : x < say(a) ? a.sol : a.sag;
    if (!s) return a;
    once = a; a = s;
  }
}
function bstEkleme(l: number[], x: number): YapiGorevi {
  return { metin: `${x} sayısını ekle: karşılaştırılan düğümlere sırayla dokun, sonra boş yerini seç.`, kareler: () => {
    const kok = bstKur(l), k: Kare[] = [], son = arama(kok, x, k), yon = x < say(son) ? "sol" : "sag";
    k.push({ sahne: agacSahnesi(kok, (v) => (v === son.v ? "etkin" : undefined), son), hamle: { hedef: `bos-${yon}`, neden: yon === "sol" ? "Küçük ve sol boş, buraya ekle" : "Büyük ve sağ boş, buraya ekle", islem: `${x} ${yon === "sol" ? "<" : ">"} ${son.v}`, ipucu: { "*": `${x} ile ${son.v} karşılaştır.` } } });
    bstEkle(kok, x);
    k.push({ sahne: agacSahnesi(kok, (v) => (v === String(x) ? "bitti" : undefined)) });
    return k;
  } };
}
function bstSilme(l: number[], x: number): YapiGorevi {
  const metin = `${x} silinecek. Yerine geçecek değere giden düğümlere sırayla dokun.`;
  return { metin, kareler: () => {
    let kok = bstKur(l);
    const k: Kare[] = [], a = arama(kok, x, k), v = a.v;
    const degistir = (yeni: A | undefined) => { const git = (n: A | undefined): A | undefined => { if (n === a) return yeni; if (n) { n.sol = git(n.sol); n.sag = git(n.sag); } return n; }; kok = git(kok)!; };
    const sahne = (etkin: string) => agacSahnesi(kok, (y) => (y === v ? "soluk" : y === etkin ? "etkin" : undefined));
    let kalan = "";
    if (a.sol && a.sag) {
      let ata: A = a, s = a.sag;
      k.push({ sahne: sahne(""), hamle: { hedef: s.v, neden: "İki çocuklu: ardıl sağ alt ağaçta", islem: `sağ çocuk ${s.v}`, ipucu: { "*": "Ardıl, sağ alt ağacın en küçüğüdür: önce sağa." } } });
      while (s.sol) { k.push({ sahne: sahne(s.v), hamle: { hedef: s.sol.v, neden: "En küçük için sola git", islem: `${s.sol.v} < ${s.v}`, ipucu: { "*": "Gidebildiğin kadar sola." } } }); ata = s; s = s.sol; }
      k.push({ sahne: sahne(s.v), hamle: { hedef: v, neden: "Solu yok, ardıl bu: silinen düğüme yazılır", islem: `${v} yerine ${s.v}`, ipucu: { "*": "Ardıl bulundu; şimdi silinecek düğüme dokun." } } });
      if (ata === a) a.sag = s.sag; else ata.sol = s.sag;
      a.v = kalan = s.v;
    } else {
      const c = a.sol ?? a.sag;
      if (c) k.push({ sahne: sahne(""), hamle: { hedef: c.v, neden: "Tek çocuklu: çocuğu ebeveyne bağlanır", islem: `${v} yerine ${c.v}`, ipucu: { "*": "Silinen düğümün tek çocuğuna dokun." } } });
      else k.push({ sahne: sahne(""), hamle: { hedef: v, neden: "Yaprak: doğrudan silinir", islem: `${v} silinir`, ipucu: { "*": "Çocuğu yok; kendisine dokun." } } });
      degistir(c); kalan = c?.v ?? "";
    }
    k.push({ sahne: agacSahnesi(kok, (y) => (y === kalan ? "bitti" : undefined)) });
    return k;
  } };
}

// ================= AVL =================
const yuk = (a?: A): number => (a ? 1 + Math.max(yuk(a.sol), yuk(a.sag)) : -1);
const df = (a: A) => yuk(a.sol) - yuk(a.sag);
const saga = (z: A): A => { const y = z.sol!; z.sol = y.sag; y.sag = z; return y; };
const sola = (z: A): A => { const y = z.sag!; z.sag = y.sol; y.sol = z; return y; };
function avl(hazir: number[], eklenen: number[]): YapiGorevi {
  return { metin: hazir.length ? "Her eklemeden sonra ağaç dengede mi? Değilse durumu seç." : "Sayılar sırayla ekleniyor. Dengede mi, değilse hangi durum?", kareler: () => {
    let kok: A | undefined;
    const k: Kare[] = [], secenekler: [string, string][] = [["denge", "Dengede"], ["LL", "LL"], ["RR", "RR"], ["LR", "LR"], ["RL", "RL"]];
    const ekle = (x: number, goster: boolean) => {
      kok = bstEkle(kok, x);
      // x'e giden yolda en alttaki dengesiz düğüm
      const yol: A[] = [];
      for (let a: A | undefined = kok; a; a = x < say(a) ? a.sol : x > say(a) ? a.sag : undefined) yol.push(a);
      const z = [...yol].reverse().find((a) => Math.abs(df(a)) > 1), i = z ? yol.indexOf(z) : -1;
      const yon = (n: number) => (yol[n + 1] === yol[n].sol ? "L" : "R");
      const durum = z ? yon(i) + yon(i + 1) : "denge";
      if (goster) k.push({ sahne: agacSahnesi(kok, (v) => (v === String(x) ? "yeni" : undefined)), hamle: {
        hedef: durum, secenekler,
        neden: !z ? `${x} eklendi, hiçbir düğümde DF ±2 değil` : `${z.v} düğümünde DF = ${df(z) > 0 ? "+2" : "−2"}; yeni düğüm ${{ LL: "solun solunda", RR: "sağın sağında", LR: "solun sağında", RL: "sağın solunda" }[durum]}`,
        islem: !z ? "Dengede" : { LL: `LL ⇒ ${z.v} sağa döner`, RR: `RR ⇒ ${z.v} sola döner`, LR: `LR ⇒ önce ${yol[i + 1].v} sola, sonra ${z.v} sağa`, RL: `RL ⇒ önce ${yol[i + 1].v} sağa, sonra ${z.v} sola` }[durum]!,
        ipucu: { denge: "Yeni düğümden köke çık; sol ve sağ yükseklik farkı 2 olan düğüm var.", "*": z ? `${z.v} düğümünden yeni düğüme inen ilk iki adıma bak.` : "Hiçbir düğümde yükseklik farkı 2 değil." },
      } });
      if (!z) return;
      if (durum === "LR") z.sol = sola(z.sol!); if (durum === "RL") z.sag = saga(z.sag!);
      const yeni = durum[0] === "L" ? saga(z) : sola(z), ata = yol[i - 1];
      if (!ata) kok = yeni; else if (ata.sol === z) ata.sol = yeni; else ata.sag = yeni;
    };
    hazir.forEach((x) => ekle(x, false)); eklenen.forEach((x) => ekle(x, true));
    k.push({ sahne: agacSahnesi(kok, () => "bitti") });
    return k;
  } };
}

// ================= Heap =================
type HeapIslemi = "Ekle" | "En küçüğü çıkar" | "Heap kur";
function heap(ilk: number[], islem: HeapIslemi, x = 0): YapiGorevi {
  const metin = { Ekle: `Min-heap'e ${x} ekle.`, "En küçüğü çıkar": "En küçüğü çıkar.", "Heap kur": "Diziyi min-heap yap." }[islem] + " İşaretli düğümün yer değiştireceği düğüme, yerinde kalacaksa kendisine dokun.";
  return { metin, kareler: () => {
    const h = [...ilk], k: Kare[] = [], ata = (i: number) => (i - 1) >> 1;
    const sahne = (i: number, gizli = -1): Sahne => {
      const kat = Math.floor(Math.log2(h.length)), en = 2 ** kat;
      return {
        dugumler: h.flatMap((v, j): Dugum[] => {
          const d = Math.floor(Math.log2(j + 1)), renk: Renk | undefined = j === gizli ? "soluk" : j === i ? "etkin" : undefined;
          return [
            { id: `d${j}`, x: ((j + 1 - 2 ** d + 0.5) / 2 ** d) * en * 1.15, y: d * 1.35, yazi: String(v), renk },
            { id: `h${j}`, x: en * 0.575 - (h.length * 0.9) / 2 + (j + 0.5) * 0.9, y: (kat + 1) * 1.35 + 0.3, yazi: String(v), bicim: "kutu", en: 0.9, renk, alt: String(j), es: `d${j}` },
          ];
        }),
        kenarlar: h.slice(1).map((_, j) => ({ a: `d${ata(j + 1)}`, b: `d${j + 1}` })),
      };
    };
    const takas = (a: number, b: number) => { [h[a], h[b]] = [h[b], h[a]]; };
    const ipucu = { "*": "Aşağı inerken küçük çocukla, yukarı çıkarken ebeveynle karşılaştır." };
    const asagi = (i: number) => {
      for (;;) {
        const c = [2 * i + 1, 2 * i + 2].filter((j) => j < h.length);
        if (!c.length) return;
        const m = c.reduce((a, b) => (h[b] < h[a] ? b : a));
        const in_ = h[m] < h[i];
        k.push({ sahne: sahne(i), hamle: { hedef: `d${in_ ? m : i}`, neden: in_ ? (c.length > 1 ? "Küçük çocuğundan büyük, yer değiştirir" : "Çocuğundan büyük, yer değiştirir") : "Çocuklarından büyük değil, yerinde kalır", islem: in_ ? `${h[i]} ↔ ${h[m]}` : `${h[i]} ≤ ${h[m]}`, ipucu } });
        if (!in_) return;
        takas(i, m); i = m;
      }
    };
    if (islem === "Ekle") {
      h.push(x);
      for (let i = h.length - 1; i > 0; i = ata(i)) {
        const p = ata(i), cik = h[i] < h[p];
        k.push({ sahne: sahne(i), hamle: { hedef: `d${cik ? p : i}`, neden: cik ? "Ebeveyninden küçük, yukarı çıkar" : "Ebeveyninden küçük değil, yerinde kalır", islem: cik ? `${h[i]} ↔ ${h[p]}, i = ${p}` : `${h[i]} ≥ ${h[p]}`, ipucu } });
        if (!cik) break;
        takas(i, p);
      }
    } else if (islem === "En küçüğü çıkar") {
      k.push({ sahne: sahne(-1, 0), hamle: { hedef: `d${h.length - 1}`, neden: `Kök (${h[0]}) çıkar, yerine son eleman gelir`, islem: `h[0] = ${h.at(-1)}`, ipucu: { "*": "Köke dizinin son elemanı taşınır." } } });
      h[0] = h.pop()!; asagi(0);
    } else for (let i = ata(h.length - 1); i >= 0; i--) asagi(i);
    k.push({ sahne: { ...sahne(-1), dugumler: sahne(-1).dugumler.map((d) => ({ ...d, renk: "bitti" as const })) } });
    return k;
  } };
}

// ================= Graf =================
type Graf = { yer: Record<string, [number, number]>; kenar: string[] };
const NOT_GRAFI: Graf = { yer: { A: [1.3, 0], B: [0, 1.4], C: [2.6, 1.4], D: [1.3, 2.8], E: [3.9, 2.8], F: [2.6, 4.2] }, kenar: ["AB", "AC", "BD", "CD", "CE", "DF", "EF"] };
function grafGezinme(g: Graf, bas: string, yontem: "BFS" | "DFS"): YapiGorevi {
  return { metin: `${bas} düğümünden ${yontem}, komşular alfabetik. Sıradaki düğüme dokun.`, kareler: () => {
    const komsu = (u: string) => g.kenar.filter((e) => e.includes(u)).map((e) => (e[0] === u ? e[1] : e[0])).sort();
    const yol: { v: string; ata: string; neden: string; islem: string }[] = [];
    if (yontem === "BFS") {
      const uzak: Record<string, number> = { [bas]: 0 }, q = [bas], ata: Record<string, string> = {};
      for (let u = q.shift(); u; u = q.shift()) {
        yol.push({ v: u, ata: ata[u] ?? "", neden: u === bas ? "Başlangıç düğümü" : `${uzak[u]}. katman, kuyruktan sırayla çıkar`, islem: `${[...yol.map((y) => y.v), u].join(" ")}, uzaklık ${uzak[u]}` });
        for (const v of komsu(u)) if (uzak[v] === undefined) { uzak[v] = uzak[u] + 1; ata[v] = u; q.push(v); }
      }
    } else {
      const gor = new Set<string>();
      let donulen = "";
      const gez = (u: string, ata: string) => {
        gor.add(u);
        yol.push({ v: u, ata, neden: !ata ? "Başlangıç düğümü" : donulen ? `Çıkmaz: ${ata} düğümüne dön, sıradaki komşu` : "Ziyaret edilmemiş ilk komşuya in", islem: [...yol.map((y) => y.v), u].join(" → ") });
        donulen = "";
        for (const v of komsu(u)) if (!gor.has(v)) { gez(v, u); donulen = v; }
      };
      gez(bas, "");
    }
    const kare = (i: number, hamle?: Hamle): Kare => ({
      sahne: {
        dugumler: Object.entries(g.yer).map(([id, [x, y]]) => { const j = yol.findIndex((q) => q.v === id); return { id, x, y, yazi: id, renk: j >= 0 && j < i ? (j === i - 1 && hamle ? "etkin" as const : "bitti" as const) : undefined }; }),
        kenarlar: g.kenar.map((e) => ({ a: e[0], b: e[1], renk: yol.slice(0, i).some((q) => q.ata && e.includes(q.v) && e.includes(q.ata)) ? "bitti" as const : undefined })),
      }, hamle });
    return [...yol.map((q, i) => kare(i, { hedef: q.v, neden: q.neden, islem: q.islem, ipucu: { "*": yontem === "BFS" ? "Önce bir katmanın tamamı, alfabetik." : "Gidebildiğin kadar derine in; çıkmazda bir geri dön." } })), kare(yol.length)];
  } };
}

export const DALLANAN: Record<string, Yapi> = {
  "vy/gezinme": {
    gorevler: (["Preorder", "Inorder", "Postorder", "Seviye sıralı"] as const).map((s) => gezinme(NOT_AGACI, s)),
    serbest: { alanlar: [{ ad: "l", etiket: "Sırayla eklenen sayılar", ilk: "50, 30, 70, 20, 40, 60, 80" }, { ad: "s", etiket: "Gezinme", ilk: "Inorder", secenekler: ["Preorder", "Inorder", "Postorder", "Seviye sıralı"] }], kur: ({ l, s }) => gezinme(bstKur(sayilar(l, 1, 10, true)), s as Sira) },
  },
  "vy/bst": {
    gorevler: [bstEkleme([50, 30, 70, 20, 40, 60, 80], 45), bstSilme([50, 30, 70, 40, 60, 80], 30), bstSilme([50, 30, 70, 20, 40, 60, 80, 65], 50)],
    serbest: {
      alanlar: [{ ad: "l", etiket: "Ağaç (ekleme sırası)", ilk: "8, 3, 10, 1, 6, 14" }, { ad: "i", etiket: "İşlem", ilk: "Ekle", secenekler: ["Ekle", "Sil"] }, { ad: "x", etiket: "Sayı", ilk: "7" }],
      kur: ({ l, i, x }) => { const d = sayilar(l, 1, 10, true), [s] = sayilar(x, 1, 1); if (d.includes(s) !== (i === "Sil")) throw new Error(i === "Sil" ? `${s} ağaçta yok.` : `${s} zaten ağaçta.`); if (i === "Sil" && d.length === 1) throw new Error("En az iki sayı yaz."); return i === "Sil" ? bstSilme(d, s) : bstEkleme(d, s); },
    },
  },
  "vy/avl": {
    gorevler: [avl([30, 20], [10]), avl([10, 30], [20]), avl([10, 20], [30, 40, 50, 25])],
    serbest: { alanlar: [{ ad: "l", etiket: "Sırayla eklenecek sayılar", ilk: "5, 3, 8, 2, 1, 4" }], kur: ({ l }) => avl([], sayilar(l, 2, 10, true)) },
  },
  "vy/heap": {
    gorevler: [heap([4, 10, 15, 20, 12], "Ekle", 3), heap([3, 4, 8, 20, 10, 15], "En küçüğü çıkar"), heap([9, 5, 8, 1, 3, 2], "Heap kur")],
    serbest: {
      alanlar: [{ ad: "l", etiket: "Dizi", ilk: "2, 5, 3, 9, 6" }, { ad: "i", etiket: "İşlem", ilk: "Ekle", secenekler: ["Ekle", "En küçüğü çıkar", "Heap kur"] }, { ad: "x", etiket: "Eklenecek sayı", ilk: "1" }],
      kur: ({ l, i, x }) => { const d = sayilar(l, 2, 10, true); if (i !== "Heap kur" && d.some((v, j) => j && v < d[(j - 1) >> 1])) throw new Error("Bu dizi min-heap değil; önce “Heap kur”u seç."); return heap(d, i as HeapIslemi, i === "Ekle" ? sayilar(x, 1, 1)[0] : 0); },
    },
  },
  "vy/graf": {
    gorevler: [grafGezinme(NOT_GRAFI, "A", "BFS"), grafGezinme(NOT_GRAFI, "A", "DFS"), grafGezinme(NOT_GRAFI, "E", "BFS")],
    serbest: {
      alanlar: [{ ad: "e", etiket: "Kenarlar", ilk: "AB, AD, BC, CE, DE, EF" }, { ad: "b", etiket: "Başlangıç", ilk: "A" }, { ad: "y", etiket: "Yöntem", ilk: "DFS", secenekler: ["BFS", "DFS"] }],
      kur: ({ e, b, y }) => {
        const kenar = [...new Set(e.toUpperCase().split(/[\s,;]+/).filter(Boolean).map((k) => [...k.replace(/[-–]/g, "")].sort().join("")))];
        if (kenar.some((k) => !/^[A-Z]{2}$/.test(k) || k[0] === k[1])) throw new Error("Kenarları AB, BC gibi yaz.");
        const d = [...new Set(kenar.join(""))].sort(), s = b.trim().toUpperCase();
        if (d.length < 2 || d.length > 10) throw new Error("2 ile 10 arası düğüm olsun.");
        if (!d.includes(s)) throw new Error(`${s || "Başlangıç"} düğümü grafta yok.`);
        const r = Math.max(1.4, d.length * 0.34);
        return grafGezinme({ yer: Object.fromEntries(d.map((v, i): [string, [number, number]] => [v, [r * Math.cos((i / d.length) * 2 * Math.PI - Math.PI / 2), r * Math.sin((i / d.length) * 2 * Math.PI - Math.PI / 2)]])), kenar }, s, y as "BFS" | "DFS");
      },
    },
  },
};
