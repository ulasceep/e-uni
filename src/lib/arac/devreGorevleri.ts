import type { Bit, DevreGorevi, KapiTuru } from "./devre";

/** Devre masası görevleri; anahtar "ders:hafta" (yerleşim: yerler.ts). Her görevin çözülebildiğini scripts/test/arac.mjs denetler. */
const TEMEL: KapiTuru[] = ["VE", "VEYA", "DEGIL"];
const HEPSI: KapiTuru[] = [...TEMEL, "NAND", "NOR", "XOR", "XNOR"];
const X: Bit[][] = [1, 0, 1, 0, 1, 1, 0, 1, 1, 1, 0, 0, 1, 0, 1].map((b) => [b as Bit]);
const bos = (n: number): Bit[][] => Array.from({ length: n }, () => []);

export const DEVRE_GOREVLERI: Record<string, DevreGorevi[]> = {
  "ayrik-matematik:1": [
    { metin: "¬(p ∧ q) önermesini kur.", girisler: ["p", "q"], cikislar: { F: "(p·q)'" }, parcalar: TEMEL },
    { metin: "p → q önermesini VEYA ve DEĞİL ile kur.", girisler: ["p", "q"], cikislar: { F: "p' + q" }, parcalar: ["VEYA", "DEGIL"] },
    { metin: "¬(p ∨ q) önermesini VEYA kullanmadan kur.", girisler: ["p", "q"], cikislar: { F: "p'·q'" }, parcalar: ["VE", "DEGIL"] },
    { metin: "p ↔ q önermesini kur.", girisler: ["p", "q"], cikislar: { F: "p·q + p'·q'" }, parcalar: TEMEL },
    { metin: "Lamba p ne olursa olsun yansın: bir totoloji kur.", girisler: ["p"], cikislar: { F: "p + p'" }, parcalar: TEMEL },
  ],
  "bilgisayar-muhendisligine-giris:6": [
    { metin: "Lamba yalnızca A ve B birlikte 1 iken yansın.", girisler: ["A", "B"], cikislar: { F: "A·B" }, parcalar: TEMEL },
    { metin: "F = A'·B devresini kur.", girisler: ["A", "B"], cikislar: { F: "A'·B" }, parcalar: TEMEL },
    { metin: "Girişler farklıyken yanan devreyi (XOR) temel kapılarla kur.", girisler: ["A", "B"], cikislar: { F: "A'·B + A·B'" }, parcalar: TEMEL },
    { metin: "Yarım toplayıcı kur: S toplam, C elde.", girisler: ["A", "B"], cikislar: { S: "A⊕B", C: "A·B" }, parcalar: ["VE", "VEYA", "DEGIL", "XOR"] },
  ],
  "sayisal-tasarim:2": [
    { metin: "F = A + A'·B ifadesini tek kapıyla kur.", girisler: ["A", "B"], cikislar: { F: "A + B" }, parcalar: TEMEL, enCok: 1 },
    { metin: "F = (A + B)' ifadesini VEYA kullanmadan kur.", girisler: ["A", "B"], cikislar: { F: "A'·B'" }, parcalar: ["VE", "DEGIL"] },
    { metin: "F = A·B + A·B' ifadesini hiç kapı kullanmadan kur.", girisler: ["A", "B"], cikislar: { F: "A" }, parcalar: TEMEL, enCok: 0 },
    { metin: "F = (A + B)·(A + C) ifadesini 2 kapıyla kur.", girisler: ["A", "B", "C"], cikislar: { F: "A + B·C" }, parcalar: TEMEL, enCok: 2 },
    { metin: "F = A·B + A'·C + B·C ifadesini en çok 4 kapıyla kur.", girisler: ["A", "B", "C"], cikislar: { F: "A·B + A'·C" }, parcalar: TEMEL, enCok: 4 },
  ],
  "sayisal-tasarim:3": [
    { metin: "F = A·B devresini kur.", girisler: ["A", "B"], cikislar: { F: "A·B" }, parcalar: TEMEL },
    { metin: "F = A·B + C devresini kur.", girisler: ["A", "B", "C"], cikislar: { F: "A·B + C" }, parcalar: TEMEL },
    { metin: "F = (A + B)·C' devresini kur.", girisler: ["A", "B", "C"], cikislar: { F: "(A + B)·C'" }, parcalar: TEMEL },
    { metin: "XOR kapısını yalnızca VE, VEYA, DEĞİL ile kur.", girisler: ["A", "B"], cikislar: { F: "A'·B + A·B'" }, parcalar: TEMEL },
    { metin: "Üç girişten en az ikisi 1 iken yanan devreyi kur.", girisler: ["A", "B", "C"], cikislar: { F: "A·B + A·C + B·C" }, parcalar: TEMEL },
  ],
  "sayisal-tasarim:4": [
    { metin: "F(A, B) = Σm(1, 2) fonksiyonunu kur.", girisler: ["A", "B"], cikislar: { F: "A'·B + A·B'" }, parcalar: TEMEL },
    { metin: "F(A, B) = ΠM(2) fonksiyonunu kur.", girisler: ["A", "B"], cikislar: { F: "A' + B" }, parcalar: TEMEL },
    { metin: "F(A, B, C) = Σm(1, 3, 5) fonksiyonunu kur.", girisler: ["A", "B", "C"], cikislar: { F: "C·(A·B)'" }, parcalar: TEMEL },
    { metin: "F(A, B, C) = ΠM(0, 1, 2) fonksiyonunu kur.", girisler: ["A", "B", "C"], cikislar: { F: "A + B·C" }, parcalar: TEMEL },
  ],
  "sayisal-tasarim:5": [
    { metin: "F(A, B, C) = Σm(0, 2, 4, 6). Haritada sadeleştir, tek kapıyla kur.", girisler: ["A", "B", "C"], cikislar: { F: "C'" }, parcalar: TEMEL, enCok: 1 },
    { metin: "F(A, B, C) = Σm(1, 3, 5, 6, 7). En çok 2 kapı.", girisler: ["A", "B", "C"], cikislar: { F: "C + A·B" }, parcalar: TEMEL, enCok: 2 },
    { metin: "F(A, B, C, D) = Σm(5, 7, 13, 15). Tek kapı.", girisler: ["A", "B", "C", "D"], cikislar: { F: "B·D" }, parcalar: TEMEL, enCok: 1 },
    { metin: "F(A, B, C, D) = Σm(0, 2, 8, 10). En çok 3 kapı.", girisler: ["A", "B", "C", "D"], cikislar: { F: "B'·D'" }, parcalar: TEMEL, enCok: 3 },
    { metin: "F(A, B, C, D) = Σm(1, 3, 7, 11, 15), önemsiz: d(0, 2, 5). En çok 5 kapı.", girisler: ["A", "B", "C", "D"], cikislar: { F: "C·D + A'·B'" }, onemsiz: [0, 2, 5], parcalar: TEMEL, enCok: 5 },
  ],
  "sayisal-tasarim:6": [
    { metin: "F = A' devresini tek NAND ile kur.", girisler: ["A"], cikislar: { F: "A'" }, cozum: { F: "NAND(A, A)" }, parcalar: ["NAND"], enCok: 1 },
    { metin: "F = A·B devresini yalnızca NAND ile kur.", girisler: ["A", "B"], cikislar: { F: "A·B" }, cozum: { F: "NAND(NAND(A, B), NAND(A, B))" }, parcalar: ["NAND"], enCok: 2 },
    { metin: "F = A + B devresini yalnızca NAND ile kur.", girisler: ["A", "B"], cikislar: { F: "A + B" }, cozum: { F: "NAND(NAND(A, A), NAND(B, B))" }, parcalar: ["NAND"], enCok: 3 },
    { metin: "F = A·B + C·D devresini 3 NAND ile kur.", girisler: ["A", "B", "C", "D"], cikislar: { F: "A·B + C·D" }, cozum: { F: "NAND(NAND(A, B), NAND(C, D))" }, parcalar: ["NAND"], enCok: 3 },
    { metin: "XOR'u 4 NAND ile kur.", girisler: ["A", "B"], cikislar: { F: "A⊕B" }, cozum: { F: "NAND(NAND(A, NAND(A, B)), NAND(B, NAND(A, B)))" }, parcalar: ["NAND"], enCok: 4 },
    { metin: "F = A·B devresini yalnızca NOR ile kur.", girisler: ["A", "B"], cikislar: { F: "A·B" }, cozum: { F: "NOR(NOR(A, A), NOR(B, B))" }, parcalar: ["NOR"], enCok: 3 },
  ],
  "sayisal-tasarim:7": [
    { metin: "Merdiven lambası: iki anahtar da 0 iken sönük, birinin yeri değişince durumu değişsin.", girisler: ["A", "B"], cikislar: { L: "A⊕B" }, parcalar: HEPSI },
    { metin: "3 bitlik ikili sayıyı Gray koduna çevir.", girisler: ["B₂", "B₁", "B₀"], cikislar: { "G₂": "B₂", "G₁": "B₂⊕B₁", "G₀": "B₁⊕B₀" }, parcalar: HEPSI },
    { metin: "Gray kodunu ikili sayıya çevir.", girisler: ["G₂", "G₁", "G₀"], cikislar: { "B₂": "G₂", "B₁": "G₂⊕G₁", "B₀": "G₂⊕G₁⊕G₀" }, parcalar: HEPSI },
    { metin: "2 bitlik çarpıcı kur: P = A × B.", girisler: ["A₁", "A₀", "B₁", "B₀"], cikislar: { "P₃": "A₁·A₀·B₁·B₀", "P₂": "(A₁·B₁)⊕(A₁·A₀·B₁·B₀)", "P₁": "(A₁·B₀)⊕(A₀·B₁)", "P₀": "A₀·B₀" }, cozum: { "P₃": "(A₁·B₀)·(A₀·B₁)", "P₂": "(A₁·B₁)⊕((A₁·B₀)·(A₀·B₁))", "P₁": "(A₁·B₀)⊕(A₀·B₁)", "P₀": "A₀·B₀" }, parcalar: HEPSI },
  ],
  "sayisal-tasarim:8": [
    { metin: "Yarım toplayıcı kur: S toplam, C elde.", girisler: ["A", "B"], cikislar: { S: "A⊕B", C: "A·B" }, parcalar: HEPSI },
    { metin: "Tam toplayıcı kur: C₀ gelen elde, C₁ giden elde.", girisler: ["A", "B", "C₀"], cikislar: { S: "A⊕B⊕C₀", "C₁": "A·B + A·C₀ + B·C₀" }, cozum: { S: "A⊕B⊕C₀", "C₁": "A·B + (A⊕B)·C₀" }, parcalar: HEPSI },
    { metin: "1 bitlik karşılaştırıcı kur: her durumda yalnızca doğru lamba yansın.", girisler: ["A", "B"], cikislar: { "A>B": "A·B'", "A=B": "XNOR(A, B)", "A<B": "A'·B" }, parcalar: HEPSI },
    { metin: "K = 0 iken B, K = 1 iken B' veren 2 bitlik devreyi kur (toplayıcı-çıkarıcının girişi).", girisler: ["K", "B₁", "B₀"], cikislar: { "Y₁": "B₁⊕K", "Y₀": "B₀⊕K" }, parcalar: HEPSI, enCok: 2 },
  ],
  "sayisal-tasarim:9": [
    { metin: "2'den 1'e çoklayıcı kur: S = 0 iken D₀, S = 1 iken D₁.", girisler: ["S", "D₁", "D₀"], cikislar: { Y: "S'·D₀ + S·D₁" }, parcalar: TEMEL },
    { metin: "1'den 2'ye DEMUX kur: D, S = 0 iken Y₀'a, S = 1 iken Y₁'e gitsin.", girisler: ["S", "D"], cikislar: { "Y₀": "D·S'", "Y₁": "D·S" }, parcalar: TEMEL },
    { metin: "2'den 4'e kod çözücü kur.", girisler: ["A", "B"], cikislar: { "Y₀": "A'·B'", "Y₁": "A'·B", "Y₂": "A·B'", "Y₃": "A·B" }, parcalar: HEPSI },
    { metin: "4'ten 2'ye kodlayıcı kur. Aynı anda yalnızca bir D girişi 1 olur.", girisler: ["D₃", "D₂", "D₁", "D₀"], cikislar: { "Y₁": "D₂ + D₃", "Y₀": "D₁ + D₃" }, onemsiz: [0, 3, 5, 6, 7, 9, 10, 11, 12, 13, 14, 15], parcalar: TEMEL, enCok: 2 },
  ],
  "sayisal-tasarim:10": [
    { metin: "İki NOR ile SR tutucu kur. S = 1 kursun, R = 1 silsin.", girisler: ["R", "S"], cikislar: { Q: "Q", "Q'": "Q'" }, durum: { Q: "S + R'·Q" }, saatsiz: true, dizi: [[1, 0], [0, 0], [0, 1], [0, 0], [1, 0], [0, 0], [0, 1]], cozum: { Q: "NOR(R, P)", P: "NOR(S, Q)", "Q'": "P" }, parcalar: ["NOR"], enCok: 2 },
    { metin: "D flip-flop'u T flip-flop'a çevir: T = 1 iken Q her saatte değişsin.", girisler: ["T"], cikislar: { Q: "Q" }, durum: { Q: "T⊕Q" }, dizi: X, cozum: { Q: "D(T⊕Q)" }, parcalar: ["D", ...HEPSI] },
    { metin: "JK flip-flop'u D flip-flop gibi çalıştır: Q bir saat sonra D olsun.", girisler: ["D"], cikislar: { Q: "Q" }, durum: { Q: "D" }, dizi: X, cozum: { Q: "JK(D, D')" }, parcalar: ["JK", "DEGIL"] },
    { metin: "D flip-flop ile JK kur: Q⁺ = J·Q' + K'·Q", girisler: ["J", "K"], cikislar: { Q: "Q" }, durum: { Q: "J·Q' + K'·Q" }, dizi: [[0, 0], [1, 0], [0, 0], [0, 1], [0, 0], [1, 1], [1, 1], [1, 1], [0, 1], [1, 0], [1, 0], [0, 0]], cozum: { Q: "D(J·Q' + K'·Q)" }, parcalar: ["D", ...TEMEL] },
  ],
  "sayisal-tasarim:11": [
    { metin: "D = X ⊕ Q, Z = X·Q denklemlerini devreye çevir.", girisler: ["X"], cikislar: { Z: "X·Q" }, durum: { Q: "X⊕Q" }, dizi: X, cozum: { Q: "D(X⊕Q)", Z: "X·Q" }, parcalar: ["D", ...HEPSI] },
    { metin: "T = X olan Moore devresini kur: Z yalnızca Q'ya bağlı olsun.", girisler: ["X"], cikislar: { Z: "Q" }, durum: { Q: "X⊕Q" }, dizi: X, cozum: { Q: "T(X)", Z: "Q" }, parcalar: ["T", ...TEMEL] },
    { metin: "J = X, K = X' ve Z = X ⊕ Q devresini kur.", girisler: ["X"], cikislar: { Z: "X⊕Q" }, durum: { Q: "X" }, dizi: X, cozum: { Q: "JK(X, X')", Z: "X⊕Q" }, parcalar: ["JK", ...HEPSI] },
  ],
  "sayisal-tasarim:12": [
    { metin: "\"11\" sezici kur: X art arda ikinci kez 1 olunca Z yansın.", girisler: ["X"], cikislar: { Z: "X·Q" }, durum: { Q: "X" }, dizi: X, cozum: { Q: "D(X)", Z: "X·Q" }, parcalar: ["D", ...TEMEL] },
    { metin: "\"101\" dizi sezici kur (örtüşmeli).", girisler: ["X"], cikislar: { Z: "X·P'·R" }, durum: { P: "X", R: "P" }, dizi: X, cozum: { P: "D(X)", R: "D(P)", Z: "X·P'·R" }, parcalar: ["D", ...TEMEL] },
    { metin: "X = 1 iken sayan, X = 0 iken bekleyen 2 bitlik sayıcı kur.", girisler: ["X"], cikislar: { "Q₁": "Q₁", "Q₀": "Q₀" }, durum: { "Q₁": "Q₁⊕(X·Q₀)", "Q₀": "Q₀⊕X" }, dizi: X, cozum: { "Q₁": "T(X·Q₀)", "Q₀": "T(X)" }, parcalar: ["T", "D", ...HEPSI] },
  ],
  "sayisal-tasarim:13": [
    { metin: "2 bitlik kaydırmalı saklayıcı kur: X önce Q₀'a, sonra Q₁'e geçsin.", girisler: ["X"], cikislar: { "Q₀": "Q₀", "Q₁": "Q₁" }, durum: { "Q₀": "X", "Q₁": "Q₀" }, dizi: X, cozum: { "Q₀": "D(X)", "Q₁": "D(Q₀)" }, parcalar: ["D"] },
    { metin: "2 bitlik yukarı sayıcı kur: 00, 01, 10, 11.", girisler: ["1"], cikislar: { "Q₁": "Q₁", "Q₀": "Q₀" }, durum: { "Q₁": "Q₁⊕Q₀", "Q₀": "Q₀'" }, dizi: bos(6), cozum: { "Q₁": "T(Q₀)", "Q₀": "T(1)" }, parcalar: ["T", ...TEMEL] },
    { metin: "3 bitlik yukarı sayıcı kur.", girisler: ["1"], cikislar: { "Q₂": "Q₂", "Q₁": "Q₁", "Q₀": "Q₀" }, durum: { "Q₂": "Q₂⊕(Q₁·Q₀)", "Q₁": "Q₁⊕Q₀", "Q₀": "Q₀'" }, dizi: bos(10), cozum: { "Q₂": "T(Q₁·Q₀)", "Q₁": "T(Q₀)", "Q₀": "T(1)" }, parcalar: ["T", ...TEMEL] },
    { metin: "Mod-3 sayıcı kur: 00, 01, 10, sonra yine 00.", girisler: ["1"], cikislar: { "Q₁": "Q₁", "Q₀": "Q₀" }, durum: { "Q₁": "Q₀", "Q₀": "(Q₁ + Q₀)'" }, dizi: bos(7), cozum: { "Q₁": "D(Q₀)", "Q₀": "D(NOR(Q₁, Q₀))" }, parcalar: ["D", ...HEPSI] },
    { metin: "3 bitlik Johnson sayıcı kur: 000, 100, 110, 111, 011, 001.", girisler: ["1"], cikislar: { "Q₀": "Q₀", "Q₁": "Q₁", "Q₂": "Q₂" }, durum: { "Q₀": "Q₂'", "Q₁": "Q₀", "Q₂": "Q₁" }, dizi: bos(8), cozum: { "Q₀": "D(Q₂')", "Q₁": "D(Q₀)", "Q₂": "D(Q₁)" }, parcalar: ["D", "DEGIL"] },
  ],
};
