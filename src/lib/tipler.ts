export type Fakulte = { id: string; ad: string; aciklama: string };

export type Bolum = { id: string; fakulteId: string; ad: string; ikon: string; duzey: "lisans" | "onlisans" };

export type Ders = {
  id: string; // slug, örn: "veri-yapilari"
  bolumId: string;
  kod: string; // örn: "BIL203"
  ad: string;
  sinif: number; // 1-4
  donem: "Güz" | "Bahar";
  konuBasliklari: string[]; // admin'in yüklediği ham başlıklar
};

export type MufredatHaftasi = {
  hafta: number; // 1-14
  baslik: string;
  altKonular: string[];
  ogrenmeHedefleri: string[];
  videolar?: { baslik: string; url: string }[]; // isteğe bağlı konu anlatım videoları (YouTube, Google Drive, Vimeo veya mp4)
  not?: string; // haftanın ders notu (Markdown)
};

export type Mufredat = {
  dersId: string;
  haftalar: MufredatHaftasi[];
  olusturulma: string; // ISO tarih
  kaynak: "ai" | "ornek" | "editor";
};

export type Zorluk = "kolay" | "orta" | "zor";
export type SoruTipi = "coktan" | "dy" | "klasik";

export type Soru = {
  id: string;
  dersId: string;
  hafta: number;
  zorluk: Zorluk;
  tip: SoruTipi;
  metin: string;
  siklar: string[]; // coktan: 5 şık, dy: ["Doğru","Yanlış"], klasik: []
  dogru: number; // coktan: 0-4, dy: 0=Doğru 1=Yanlış, klasik: -1
  ornekCevap: string; // klasik için beklenen cevap (diğerlerinde boş)
  aciklama: string;
  kaynak: "ai" | "ornek" | "editor";
};

/** Öğrenciye giden, cevapsız soru */
export type AcikSoru = Pick<Soru, "id" | "hafta" | "tip" | "metin" | "siklar">;

export type Cevap = { soruId: string; secim?: number; metin?: string };

export type SoruSonucu = {
  soruId: string;
  dogruMu: boolean | null; // klasik: null (puanla değerlendirilir)
  puan: number; // 0-10
  puanlanmadi?: boolean; // AI yoksa klasik sorular toplam puana katılmaz
  geriBildirim?: string;
};

export type Sinav = {
  id: string;
  kullaniciId: string;
  dersId: string;
  haftalar: number[];
  zorluk: Zorluk | "karisik";
  sureDk: number;
  soruIdleri: string[];
  baslangic: string;
  bitis: string;
  durum: "devam" | "bitti";
  cevaplar?: Cevap[];
  sonuclar?: SoruSonucu[];
  teslim?: string;
  gecTeslim?: boolean;
  not?: string; // örn. AI yoksa uyarı
  tur?: "normal" | "tekrar"; // tekrar: yanlış defterinden oluşturulan sınav
};
