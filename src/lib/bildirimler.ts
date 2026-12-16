import "server-only";
import { SINAV_TURLERI, planOlustur } from "./calismaPlani";
import { defterOzeti } from "./yanlisDefteri";
import { yeniCevaplar } from "./kampus";
import { ogrenciDuyurulari } from "./duyurular";
import { erisimVarMi, oturumGetir, type Oturum } from "./uyelik";
import { kacGunSonra } from "./zaman";
import { bekleyenIstekSayisi, yayinlananIsteklerim } from "./icerikIstek";
import { katildigimDersler, tarihSaat } from "./canliDers";

export type Bildirim = {
  id: string;
  tur: "sinav" | "plan" | "defter" | "uyelik" | "oneri" | "kampus" | "duyuru" | "istek" | "canli";
  aciliyet: "yuksek" | "orta" | "bilgi";
  baslik: string;
  aciklama: string;
  href: string;
};

/** Öğrencinin şu anki bildirimleri (zil menüsü ve telefon hatırlatması aynı listeyi kullanır) */
export async function bildirimleriHesapla(oturum: Oturum): Promise<Bildirim[]> {
  const liste: Bildirim[] = [];
  const u = oturum.uyelik;

  if (u.aktif && u.bitis) {
    const kalan = kacGunSonra(u.bitis);
    if (kalan <= 7) {
      liste.push({
        id: "uyelik-bitiyor", tur: "uyelik", aciliyet: kalan <= 2 ? "yuksek" : "orta",
        baslik: kalan <= 0 ? "Üyeliğin bugün bitiyor" : `Üyeliğinin bitmesine ${kalan} gün kaldı`,
        aciklama: "Kaldığın yerden devam etmek için süreni uzat.", href: "/uyelik",
      });
    }
  }
  // Yönetimin gönderdiği duyurular (öğrencinin üniversitesine / bölümüne / üyelik durumuna göre)
  for (const d of await ogrenciDuyurulari(oturum.kullaniciId).catch(() => [])) {
    liste.push({ id: `duyuru-${d.id}`, tur: "duyuru", aciliyet: "orta", baslik: d.baslik, aciklama: d.metin.slice(0, 140), href: d.href ?? "/panel" });
  }
  // Kampüs: kendi gönderilerine gelen yeni cevaplar (üyelik gerekmez). Yeni cevap gelince kimlik değişir, zil yeniden yanar.
  for (const c of await yeniCevaplar(oturum.kullaniciId).catch(() => [])) {
    liste.push({
      id: `kampus-${c.id}-${c.son}`, tur: "kampus", aciliyet: "orta",
      baslik: `Paylaşımına ${c.sayi} yeni cevap`, aciklama: `“${c.baslik.slice(0, 60)}”`, href: `/kampus/${c.id}`,
    });
  }
  // Ders/video istekleri: öğrenciye "istediğin içerik yayında", yöneticiye bekleyen istek sayısı
  const [yayinlanan, bekleyen] = await Promise.all([
    yayinlananIsteklerim(oturum.kullaniciId).catch(() => []),
    oturum.profil?.rol === "admin" ? bekleyenIstekSayisi().catch(() => ({ n: 0, son: null })) : Promise.resolve({ n: 0, son: null }),
  ]);
  for (const y of yayinlanan) {
    liste.push({
      id: `istek-${y.id}`, tur: "istek", aciliyet: "orta",
      baslik: y.tur === "ders" ? `İstediğin ders yayında: ${y.dersAdi}` : `İstediğin video yayında: ${y.dersAdi} · ${y.hafta}. hafta`,
      aciklama: y.tur === "ders" ? "Konu anlatımları ve sorular eklendi." : "Konu anlatım videosu eklendi.", href: y.href,
    });
  }
  if (bekleyen.n > 0) {
    liste.push({
      id: `istek-bekleyen-${bekleyen.n}-${bekleyen.son ? new Date(bekleyen.son).getTime() : 0}`, tur: "istek", aciliyet: "orta",
      baslik: `${bekleyen.n} bekleyen ders/video isteği`, aciklama: "Öğrencilerin istediği içerikleri gör.", href: "/admin/istekler",
    });
  }
  // Kaydolunan canlı dersler: 24 saat kala hatırlatma; iptal edilirse ders saati geçene kadar haber
  for (const d of await katildigimDersler(oturum.kullaniciId).catch(() => [])) {
    const kalanDk = (new Date(d.baslangic).getTime() - Date.now()) / 60_000;
    if (kalanDk + d.sureDk < 0 || (d.durum !== "iptal" && kalanDk > 24 * 60)) continue;
    liste.push(d.durum === "iptal"
      ? { id: `canli-iptal-${d.id}`, tur: "canli", aciliyet: "orta", baslik: `Canlı ders iptal edildi: ${d.baslik}`, aciklama: "Ödediğin ücret iade edilecek.", href: `/canli/${d.id}` }
      : {
          id: `canli-${d.id}-${kalanDk <= 30 ? "acik" : "yakin"}`, tur: "canli", aciliyet: kalanDk <= 60 ? "yuksek" : "orta",
          baslik: kalanDk <= 0 ? `Canlı dersin başladı: ${d.baslik}` : `Canlı dersin yaklaşıyor: ${d.baslik}`,
          aciklama: kalanDk <= 30 ? "Ders bağlantısı açıldı." : tarihSaat(d.baslangic), href: `/canli/${d.id}`,
        });
  }
  if (!erisimVarMi(oturum)) return sirala(liste);

  const [plan, defter] = await Promise.all([planOlustur(oturum.kullaniciId), defterOzeti(oturum.kullaniciId)]);
  for (const s of plan.sinavlar) {
    if (s.kalanGun > 14) continue;
    const tur = SINAV_TURLERI[s.tur].toLocaleLowerCase("tr-TR");
    const ne = `${s.dersAdi} ${tur}`;
    liste.push({
      id: `sinav-${s.id}-${s.kalanGun}`, tur: "sinav", aciliyet: s.kalanGun <= 3 ? "yuksek" : "orta",
      baslik: s.kalanGun === 0 ? `${ne} sınavın bugün!` : s.kalanGun === 1 ? `${ne} sınavın yarın` : `${ne} sınavına ${s.kalanGun} gün kaldı`,
      aciklama: s.kalanGun === 0 ? "Başarılar! Son bir hızlı tekrar yapabilirsin." : `Hazırlık: ${s.ilerleme.tamam}/${s.ilerleme.toplam} görev tamamlandı.`,
      href: "/takvim",
    });
  }
  const kalanGorev = plan.bugun.toplam - plan.bugun.tamam;
  if (kalanGorev > 0) {
    liste.push({
      id: "plan-bugun", tur: "plan", aciliyet: "orta",
      baslik: `Bugün ${kalanGorev} çalışma görevin var`, aciklama: `Yaklaşık ${plan.bugun.dakika} dakika sürer.`, href: "/takvim",
    });
  }
  if (defter.zamaniGelen > 0) {
    liste.push({
      id: "defter", tur: "defter", aciliyet: "orta",
      baslik: `${defter.zamaniGelen} yanlışının tekrar zamanı geldi`, aciklama: "Yanlış defterinden kısa bir tekrar sınavı çöz.", href: "/yanlislar",
    });
  }
  if (plan.sinavlar.length === 0) {
    liste.push({
      id: "takvim-bos", tur: "oneri", aciliyet: "bilgi",
      baslik: "Sınav tarihlerini ekle", aciklama: "Sınavlarına göre günlük çalışma planı hazırlayayım.", href: "/takvim",
    });
  }
  return sirala(liste);
}

const SIRA = { yuksek: 0, orta: 1, bilgi: 2 } as const;
const sirala = (liste: Bildirim[]) => liste.sort((a, b) => SIRA[a.aciliyet] - SIRA[b.aciliyet]);

export async function oturumBildirimleri(): Promise<Bildirim[] | null> {
  const o = await oturumGetir();
  return o?.profil ? bildirimleriHesapla(o) : null;
}

/** Telefona gidecek tek satırlık sabah özeti; gönderilecek önemli bir şey yoksa null */
export function sabahOzeti(liste: Bildirim[]): { baslik: string; govde: string; href: string } | null {
  const onemli = liste.filter((b) => b.aciliyet !== "bilgi");
  if (!onemli.length) return null;
  // Sınav geri sayımı yalnızca belirli günlerde gönderilir; diğer günler plan/defter varsa gönderilir
  const sinav = onemli.find((b) => b.tur === "sinav" && /-(0|1|2|3|5|7|10|14)$/.test(b.id));
  const ilk = sinav ?? onemli.find((b) => b.tur !== "sinav");
  if (!ilk) return null;
  const digerleri = onemli.filter((b) => b !== ilk && b.tur !== "sinav").map((b) => b.baslik);
  return { baslik: ilk.baslik, govde: digerleri.length ? digerleri.join(" · ") : ilk.aciklama, href: ilk.href };
}
