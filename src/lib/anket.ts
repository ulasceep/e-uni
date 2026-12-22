/** Bekleme listesi anketi seçenekleri (form ve kanıt raporu aynı listeyi kullanır) */
export const HAZIRLIK_YOLLARI = {
  slayt: "Hocanın slaytı / ders kitabı", arkadas: "Arkadaş notları", cikmis: "Çıkmış sorular", video: "YouTube videoları",
  yapayzeka: "Yapay zekâ (ChatGPT vb.)", uygulama: "Not sitesi / uygulaması",
} as const;
export const ODEME_SINIRLARI = { "0": "Ücretliyse kullanmam", "300": "300 ₺'ye kadar", "600": "600 ₺'ye kadar", "1200": "1.200 ₺'ye kadar", "2000": "1.200 ₺'den fazla" } as const;
export const UZUNTU = { cok: "Çok üzülürdüm", biraz: "Biraz üzülürdüm", hic: "Fark etmezdi" } as const;
export const YARAR = { evet: "Evet, anladım", kismen: "Kısmen", hayir: "Hayır" } as const;

export const anahtarlar = <T extends object>(o: T) => Object.keys(o) as [Extract<keyof T, string>, ...Extract<keyof T, string>[]];
