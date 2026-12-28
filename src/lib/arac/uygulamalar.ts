import { ARAC_YERLERI, type AracYeri } from "./yerler.ts";

/** Bir dersin uygulaması. `kendi`: dersin kendi haftasında (erişim haftaya göre); değilse konusu örtüşen dersten gelir. */
export type Uygulama = { yer: AracYeri; icerik: string; hafta: number; kendi: boolean; konu?: string };

const sade = (s: string) => s.toLocaleLowerCase("tr-TR").replace(/[çğıöşü]/g, (c) => ({ ç: "c", ğ: "g", ı: "i", ö: "o", ş: "s", ü: "u" })[c]!).replace(/\s+/g, " ").trim();

/** Sitede notu olmayan konuların araçları (`bolum`: kartta görünen konu) */
const NOTSUZ: Record<string, Record<number, AracYeri>> = {
  "teknik-resim": { 1: { tur: "resim", anahtar: "res/parca", ad: "Görünüşten parçayı kur", bolum: "Görünüş çıkarma" } },
  "ekonomi": {
    1: { tur: "ekonomi", anahtar: "eko/faiz", ad: "Paranı büyüt", bolum: "Paranın zaman değeri" },
    2: { tur: "ekonomi", anahtar: "eko/nbd", ad: "Yatırıma değer mi?", bolum: "Net bugünkü değer" },
    3: { tur: "ekonomi", anahtar: "eko/basabas", ad: "Başabaşı yakala", bolum: "Başabaş analizi" },
    4: { tur: "ekonomi", anahtar: "eko/arztalep", ad: "Piyasayı dengele", bolum: "Arz, talep ve denge" },
  },
};

// İçeriği henüz olmayan dersler: adı uyan her satırın araçları gelir. "mukavemet:1,2" yalnızca o haftalar; üçüncü sütun adı uysa da almayanlar.
const BENZER: [ad: RegExp, kaynak: string, haric?: RegExp][] = [
  [/^((genel|temel) )?(matematik|calculus|analiz|mathematics)( i)?$|for engineers and physicists$/, "matematik-1"],
  [/^(matematik|calculus|analiz|mathematics) ii$|physicists ii$/, "matematik-2"],
  [/matematik (iii|iv)$|muhendislik matemati|muhendisligi matemati|matemati(k|ksel) (yontem|metot)|advanced math|uygulamali matematik/, "diferansiyel-denklemler lineer-cebir matematik-2:6,10,11"],
  [/lineer cebir|linear algebra|dogrusal cebir/, "lineer-cebir"],
  [/diferansiyel denk|differential eq/, "diferansiyel-denklemler"],
  [/sayisal (analiz|yontem|cozumleme|hesap)|numerik|numerical|computational math/, "sayisal-analiz"],
  [/ayrik mat|discrete math|soyut matematik/, "ayrik-matematik sayisal-tasarim:2,4"],
  [/olasilik|istatisti|probability|statistic|stokastik|guvenilirlik/, "olasilik-istatistik", /fizik|mekanik|termodinamik/],
  [/makin[ea] ogren|yapay (zeka|sinir)|derin ogren|veri (madencili|bilim|analiz)|machine learning|deep learning|artificial|\boruntu|data (mining|science)/, "olasilik-istatistik:3,14 matematik-2:10 lineer-cebir:10", /etik|proje/],
  [/yoneylem|optimizasyon|optimization|eniyileme|lineer programlama/, "matematik-1:9 matematik-2:11 lineer-cebir:1"],
  [/\blojik|mantik(sal)? devre|(sayisal|dijital) (mantik|elektronik|tasarim|devre|sistem)|logic|digital (design|elec|sys|circ)/, "sayisal-tasarim"],
  [/mikroislemci|mikrodenetleyici|mikrokontrol|bilgisayar (mimari|organizasyon)|gomulu|computer (arch|org)/, "sayisal-tasarim:1,7,8,9,12"],
  [/veri yapi|data struct|algoritma(larin)? (analiz|tasarim)|algoritmalar$|(analysis of|and) algorithm/, "veri-yapilari", /genetik|programlama/],
  [/^((genel|temel|teknik) )?(fizik|physics)( i)?$|muhendislik fizigi$|temel fizik/, "fizik-1"],
  [/(fizik|physics|fizigi) ii$|elektrik ve manyet/, "fizik-2"],
  [/(^|ve |- )dinamik( i| ii)?$|^dynamics|muhendislik mekanigi|teknik mekanik|analitik mekanik|^mekanik( i)?$|makin[ea] dinamigi/, "fizik-1:1,2,3,5,7,8,14"],
  [/titresim|vibration/, "diferansiyel-denklemler:11 fizik-1:14 fizik-2:13"],
  [/devre (analiz|teori|temel|sentez|ve sistem)|devreler|elektroteknik|elektrik[ -](ve )?elektronik|temel elektr|elektronik( i| ii)?$|elektronigin temel|elektronige giris|elektrik (elektronik|muhendisligi temel)/, "fizik-2:7,8,13", /lojik|mantik|sayisal|dijital|makine ogren|optoelek|nukleer/],
  [/elektroma(n|g)[yn]etik|electromagnet/, "fizik-2:1,2,13", /prospeksiyon|jeofizik|dalga|waves/],
  [/otomatik kontrol|kontrol sistem|geribesle|sistem dinami|proses kontrol|control sys|sinyaller|isaretler/, "diferansiyel-denklemler:7,11 fizik-2:8,13"],
  [/(^|[ -])stati[kg]|\bstatics/, "statik"],
  [/hidrostati|hydrostati/, "akiskanlar-mekanigi:3,5"],
  [/mukavemet|strength of mat|mechanics of mat|kati(lar)? mekani|sekil degistiren/, "mukavemet"],
  [/makin[ea] elemanlari/, "mukavemet:1,2,4,7,10,14"],
  [/yapi (statigi|analizi|mekani)|celik yapi|betonarme|ahsap yapi/, "statik:8,11 mukavemet:7,12,14"],
  [/termodinami[kg]|thermodynamics/, "termodinamik"],
  [/yanmali|motorlari|isi makin|gemi (ana )?makin|dizel|sogutma/, "termodinamik:4,5,10,13", /elektrik|roket|giris|gir\./],
  [/isi (transfer|gecis|aktar|ve kutle)|heat transfer/, "diferansiyel-denklemler:7"],
  [/akiskanlar|fluid|hidrolik|hidrodinami|aerodinami/, "akiskanlar-mekanigi"],
  [/malzeme (bilim|bilgi)|muhendislik malzeme|metal[ul]rji|metallurgy|faz diyagram|isil islem|materials sci|demir[ -]celik/, "malzeme-bilimi", /matematik|kimya|toz|fizik|hidrometal|ekstraktif|hesapla/],
  [/\bdokum\b|kaynak teknoloji|kaynak metal/, "malzeme-bilimi:9,10"],
  [/kompozit|polimer malz|seramik malz|biyomalzeme|mekanik (ozellik|davranis)|plastik sekil|hasar analiz|malzeme muayene/, "malzeme-bilimi:1,6", /tasit/],
  [/^((genel|temel|denizcilik) )?kimya(si)?( i| ii)?$|muhendislik kimyasi|genel kimya|^(general )?chemistry|icin kimya/, "genel-kimya", /organi[ck]/],
  [/analitik kimya|analytical chem|enstrumantal|(cevre|gida) kimyasi/, "genel-kimya:5,14 biyokimya:1"],
  [/fizikokimya|fiziksel kimya/, "genel-kimya:6,14 termodinamik:4,5,10"],
  [/reaksiyon muh/, "genel-kimya:14 biyokimya:5"],
  [/biyokimya|biochem/, "biyokimya"],
  [/fizyoloji/, "fizyoloji", /bitki|agac|fizyolojik|hasat|balik|bocek/],
  [/biyomekani|kinezyoloji/, "biyomekanik-ve-kinezyoloji"],
  [/anatomi/, "anatomi", /odun|agac|bitki|balik/],
  [/mikrobiyoloji/, "mikrobiyoloji-parazitoloji"],
  [/^((genel|tibbi) )?(biyoloji|biology)( i| ii)?$|hucre biyoloji|molekuler biyoloji|cell biology/, "histoloji mikrobiyoloji-parazitoloji:3 fizyoloji:3 biyokimya:5"],
  [/is (sagligi|guvenligi)|isci sagligi|occupational/, "is-sagligi-ve-guvenligi-1"],
  [/risk (yonetim|analiz|degerlendir)/, "is-sagligi-ve-guvenligi-1:5,6"],
  [/ergonomi|is etudu/, "is-sagligi-ve-guvenligi-1:8,12"],
  [/gurultu|akustik/, "is-sagligi-ve-guvenligi-1:8"],
  [/beslenme/, "beslenme", /bitki|hayvan|balik/],
  [/zemin mekani|geotekni/, "mukavemet:10 statik:12"],
  [/kaya mekani/, "mukavemet:2,10"],
  [/teknik (resim|cizim)|bilgisayar destekli (cizim|tasarim)|(technical|engineering) draw|tasari geometri/, "teknik-resim"],
  [/(muhendislik|muhendisligi) ekonomi|engineering econ|yatirim|fizibilite|proje degerlendirme/, "ekonomi:1,2,3"],
  [/finans|financial/, "ekonomi:1,2"],
  [/maliyet|girisimci|entrepreneur/, "ekonomi:3,2", /proje/],
  [/^((genel|tarim|isletme) )?ekonomi(si)?( i| ii)?$|ekonomiye giris|^economics|mikro ?ekonomi|iktisat/, "ekonomi:4,3"],
];
const PROGRAMLAMA = /programlama|programming|algoritma/, PROGRAMLAMA_DISI = /mobil|web|paralel|oyun|dogrusal|tamsayi|matematiksel|plc|cnc|sistem prog|internet|genetik|robot|lineer|secure|veri yapi|algoritma(larin)? analiz/;

function kaynaklar(ad: string, konular: string[]): string[] {
  const a = sade(ad), liste = BENZER.filter(([r, , haric]) => r.test(a) && !haric?.test(a)).flatMap(([, k]) => k.split(" "));
  if (PROGRAMLAMA.test(a) && !PROGRAMLAMA_DISI.test(a)) {
    // Dersin dili konularından anlaşılır; başka bir dil anlatılıyorsa araç konmaz
    const k = sade([ad, ...konular].join(" ")), py = /python/.test(k), c = /\bc\b(?!#)|c\+\+|printf|scanf/.test(k);
    if (c || (!py && !/matlab|java|c#|fortran|visual|delphi|octave|\br dili/.test(k))) liste.push("programlamaya-giris");
    if (py) liste.push("programlamaya-giris-python");
  }
  return liste;
}

const yerlerden = (icerik: string, kendi: boolean, haftalar?: number[]): Uygulama[] =>
  Object.entries(ARAC_YERLERI[icerik]).flatMap(([h, y]) => (haftalar && !haftalar.includes(+h) ? [] : [y].flat().map((yer) => ({ yer, icerik, hafta: +h, kendi }))));

/** Dersin uygulamaları: içeriği varsa kendi haftalarındakiler, yoksa adına göre konusu örtüşen derslerinkiler. */
export function dersUygulamalari(ders: { ad: string; konuBasliklari?: string[] }, icerikId: string): Uygulama[] {
  if (ARAC_YERLERI[icerikId]) return yerlerden(icerikId, true);
  const sonuc = new Map<string, Uygulama>();
  for (const k of kaynaklar(ders.ad, ders.konuBasliklari ?? [])) {
    const [icerik, h] = k.split(":"), haftalar = h?.split(",").map(Number);
    const liste = NOTSUZ[icerik] ? (haftalar ?? [1]).map((n) => ({ yer: NOTSUZ[icerik][n], icerik, hafta: n, kendi: false, konu: NOTSUZ[icerik][n].bolum })) : yerlerden(`ortak-${icerik}`, false, haftalar);
    for (const u of liste) if (!sonuc.has(`${u.yer.tur} ${u.yer.anahtar}`)) sonuc.set(`${u.yer.tur} ${u.yer.anahtar}`, u);
  }
  return [...sonuc.values()];
}
