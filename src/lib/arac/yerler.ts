/** Etkileşimli araçların haftalardaki yeri: ders içeriği → hafta → araç. `bolum`: düğmenin altına konacağı ## başlığında geçen sözcük. */
export type AracTuru = "devre";
export type AracYeri = { tur: AracTuru; anahtar: string; ad: string; bolum: string };

const devre = (anahtar: string, bolum: string): AracYeri => ({ tur: "devre", anahtar, ad: "Devre masası", bolum });

export const ARAC_YERLERI: Record<string, Record<number, AracYeri>> = {
  "ortak-ayrik-matematik": { 1: devre("ayrik-matematik:1", "Mantıksal denklik") },
  "bilgisayar-muhendisligine-giris": { 6: devre("bilgisayar-muhendisligine-giris:6", "Toplayıcılar") },
  "ortak-sayisal-tasarim": {
    2: devre("sayisal-tasarim:2", "Cebirsel sadeleştirme"),
    3: devre("sayisal-tasarim:3", "Sentez"),
    4: devre("sayisal-tasarim:4", "Doğruluk tablosundan fonksiyon"),
    5: devre("sayisal-tasarim:5", "Önemsiz"),
    6: devre("sayisal-tasarim:6", "XOR ve eşlik"),
    7: devre("sayisal-tasarim:7", "2 bitlik çarpıcı"),
    8: devre("sayisal-tasarim:8", "Toplayıcı-çıkarıcı"),
    9: devre("sayisal-tasarim:9", "Çoğullama çözücü"),
    10: devre("sayisal-tasarim:10", "Flip-flop dönüşümleri"),
    11: devre("sayisal-tasarim:11", "Moore devresi"),
    12: devre("sayisal-tasarim:12", "yukarı/aşağı sayıcı"),
    13: devre("sayisal-tasarim:13", "Halka ve Johnson"),
  },
};
