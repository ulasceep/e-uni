export type Fakulte = { id: string; ad: string; aciklama: string };

export type Bolum = { id: string; fakulteId: string; ad: string; ikon: string };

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
};

export type Mufredat = {
  dersId: string;
  haftalar: MufredatHaftasi[];
  olusturulma: string; // ISO tarih
  kaynak: "ai" | "ornek";
};
