#!/usr/bin/env python3
"""
Üniversite ders planı araştırma yardımcıları (geliştirici aracı; site bunu kullanmaz).

  - metin(url)            : sayfayı ya da PDF'i indirip düz metne çevirir (önbellekli)
  - havuz_esle(ad)        : okulun ders adını (Türkçe/İngilizce) sitedeki ortak ders kimliğine eşler; bulamazsa None
  - plan_yaz(...)         : doğrulanmış plan dosyasını icerik/okul-mufredatlari/<bolum>/<kisa>.json olarak yazar
  - tablo_satirlari(metin): "1. Yarıyıl" başlıkları altındaki "KOD | Ad | ... | Z/S" satırlarını çıkarır

Plan dosyasının biçimi için bkz. scripts/mufredat/derle.mjs. Her plan, okulun RESMİ sayfasından alınır ve kaynağıyla kaydedilir.
"""
import hashlib, html, json, os, re, subprocess, sys, unicodedata
from datetime import date

KOK = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
ONBELLEK = os.environ.get("MUFREDAT_ONBELLEK", "/tmp/mufredat-onbellek")
os.makedirs(ONBELLEK, exist_ok=True)


def indir(url, zorla=False):
    yol = os.path.join(ONBELLEK, hashlib.md5(url.encode()).hexdigest())
    if zorla or not os.path.exists(yol) or os.path.getsize(yol) == 0:
        subprocess.run(["curl", "-sS", "-m", "60", "-L", "--compressed", "-A", "Mozilla/5.0 (X11; Linux x86_64) e-uni-mufredat", "-o", yol, url], check=False)
    return yol


def metin(url, zorla=False):
    """HTML ya da PDF'i düz metne çevirir. HTML'de hücreler ' | ' ile ayrılır."""
    yol = indir(url, zorla)
    with open(yol, "rb") as f:
        bas = f.read(5)
    if bas.startswith(b"%PDF"):
        return subprocess.run(["pdftotext", "-layout", yol, "-"], capture_output=True, text=True).stdout
    s = open(yol, encoding="utf-8", errors="ignore").read()
    s = re.sub(r"<script.*?</script>|<style.*?</style>", "", s, flags=re.S | re.I)
    s = re.sub(r"<(td|th|li|div|p|br|tr|h\d)[^>]*>", " | ", s, flags=re.I)
    s = html.unescape(re.sub(r"<[^>]+>", " ", s))
    return re.sub(r"(\s*\|\s*)+", " | ", re.sub(r"[ \t\r\n]+", " ", s))


# ---------------- Ders adı → ortak ders havuzu ----------------
def kucuk(s):
    """Karşılaştırma için küçük harf; ı/i farkı yok sayılır (İngilizce "Intro" ile Türkçe "Işık" aynı kurala uysun)"""
    s = s.replace("İ", "i").replace("I", "i").lower().replace("ı", "i")
    return unicodedata.normalize("NFC", s)


def sira(ad):
    """Dersin sonundaki I/II/1/2 numarası (yoksa None). "Matematik I" → 1, "Physics II" → 2"""
    k = re.sub(r"\s*(laboratuvarı|laboratuvar|laboratory|lab\.?|uygulaması)\s*$", "", kucuk(ad).strip())
    m = re.search(r"(?:^|[\s\-_.(])(ii|i|1|2)\)?$", k)
    if not m:
        return None
    return 2 if m.group(1) in ("ii", "2") else 1


# Sıra önemlidir: ilk eşleşen kural geçerlidir. Desenler küçük harfe çevrilmiş (Türkçe) ada uygulanır.
ESLEME = [
    (r"türk dili|turkish language", "turk-dili"),
    (r"atatürk|ataturk|inkılap tarihi|inkilap|ilke.*inkılap|principles of atatürk|history of turkish revolution", "ataturk-ilkeleri"),
    (r"lineer cebir|doğrusal cebir|linear algebra", "lineer-cebir"),
    (r"diferansiyel denklem|differential equation", "diferansiyel-denklemler"),
    (r"olasılık|probability|istatistik|statistic", "olasilik-istatistik"),
    (r"sayısal (analiz|yöntem|çözümleme|hesaplama)|nümerik|numerical (analysis|method)", "sayisal-analiz"),
    (r"ayrık (matematik|yapı|hesaplama)|discrete (math|struct|computation)|kesikli (matematik|hesaplama|yapı)", "ayrik-matematik"),
    (r"veri yapı|data struct", "veri-yapilari"),
    (r"nesne(ye)? (yönelimli|yönelik|tabanlı|dayalı)|object[\s\-]*orient", "nesneye-yonelik"),
    (r"^(algoritmalar|algorithms)( ?(i|1))?$|algoritma (analiz|tasarım)|algorithms? (design|analysis)|algoritma tasarımı ve analizi|algoritmaların (analiz|tasarım)|analysis of algorithm|design (and|&) analysis of algorithm|algorithm (analysis|design)|algoritmalar ve karmaşıklık", "algoritmalar"),
    (r"işletim sistem|operating system", "isletim-sistemleri"),
    (r"veri ?taban|database", "veritabani"),  # ilişkisel olmayan/NoSQL dersleri aşağıdaki dışlama ile ayrılır
    (r"bilgisayar organizasyon|computer organi[sz]ation|bilgisayar örgütlenişi", "bilgisayar-organizasyonu"),
    (r"bilgisayar mimari|computer architecture", "bilgisayar-mimarisi"),
    (r"mikroişlemci|mikro ?bilgisayar|mikrodenetleyici|microprocessor|microcomputer|microcontroller", "mikroislemciler"),
    (r"sayısal (tasarım|devre|sistem|elektronik)|lojik|mantık devre|mantıksal tasarım|digital (circuit|logic|design|system)|logic (circuit|design)", "sayisal-tasarim"),
    (r"biçimsel dil|otomat|özdevinir|formal langu|formal language|automata|hesaplama (kuram|teori)|theory of computation", "bicimsel-diller"),
    (r"^(temel )?bilgisayar ağları( ?-? ?(i|1))?$|^computer networks?( ?-? ?(i|1))?$|^(veri (iletişimi|haberleşmesi) ve )?bilgisayar ağları( ve (veri iletişimi|sosyal ağlar))?$|^data communications? and computer networks$|bilgisayar ağlarına giriş|introduction to computer networks|computer communications?|bilgisayar haberleşme", "bilgisayar-aglari"),
    (r"yazılım mühendis|software engineering", "yazilim-muhendisligi"),
    (r"yapay zek|artificial intelligence", "yapay-zeka"),
    (r"makine öğren|makina öğren|machine learning|learning from data|veriden öğrenme", "makine-ogrenmesi"),
    (r"derleyici|compiler", "derleyici-tasarimi"),
    (r"bilgi güvenli|bilgisayar güvenli|kriptograf|cryptograph|siber güvenlik|cyber ?security|information security|computer security|network security|ağ güvenli", "bilgi-guvenligi"),
    (r"web (programla|tasarım|teknoloji|geliştir|uygulama)|web programming|web development|internet programla", "web-programlama"),
    (r"bilgisayar grafi|bilgisayarla grafik|computer graphic", "bilgisayar-grafigi"),
    (r"görüntü işle|image processing", "goruntu-isleme"),
    (r"dağıtık (sistem|hesaplama)|distributed (system|computing)|paralel (programla|hesaplama|sistem)|parallel (programming|computing)", "dagitik-sistemler"),
    (r"mobil (programla|uygulama|cihaz)|mobile (programming|application|app)", "mobil-programlama"),
    (r"veri madencili|data mining", "veri-madenciligi"),
    (r"elektrik(sel)? (devre|ve elektronik)|elektrik[- ]elektronik|devre (teori|analiz)|electric(al)? circuit|circuit (theory|analysis)|elektronik devre|electronic circuit|^(temel |analog )?elektronik( (i|ii|1|2))?$|^(basic |analog )?electronics( (i|ii|1|2))?$|elektroniğe giriş|introduction to electronics", "elektrik-elektronik-devreleri"),
    (r"bilgisayar mühendisliği kavramları|bilgisayar bilimlerine giriş|introduction to computer science|bilgisayar mühendisliğinin temelleri|bilgisayar mühendisliği temelleri|bilgisayar mühendisliğine giriş|bilgisayar mühendisliği(ne)? giriş|introduction to computer engineering|intr\.? ?to ?comp\.? ?eng", "bilgisayar-muhendisligine-giris"),
    (r"ileri programlama|advanced programming", "ileri-programlama"),
    (r"programlamaya giriş|introduction to programming|^(temel )?algoritma(lar)? ve programlama|^(temel )?bilgisayar programlama|^computer programming|^programlama( dilleri)? (temel|esas)|programming (fundamentals|in c)|sci&eng comp|temel programlama"
     r"|^programlama( lab\S*)?[\s\-]*(i|ii|1|2)?$|^programming[\s\-]*(i|ii|1|2)?$|^programming languages?[\s\-]*(i|ii|1|2)$|^programlama dilleri[\s\-]*(i|ii|1|2)$|programlama dillerine giriş"
     r"|^(introduction to )?algorithms? and (computer )?programming|^algoritmalar ve .{1,20} ile programlama|^c (ile |dili ile )?programlama|^c programming|yapısal programlama|structured programming"
     r"|programlama tekniklerine giriş|programlama ve problem çözme|programming and problem solving", "programlama"),
    (r"^calculus with analytic geometry$", "matematik-1"),
    (r"^calculus of functions of several variables$", "matematik-2"),
    (r"matematik|mathematics|calculus|analiz|mathematical analysis", "matematik"),
    (r"fizik|physics", "fizik"),
]
SIRALI = {"turk-dili": ("turk-dili-1", "turk-dili-2"), "ataturk-ilkeleri": ("ataturk-ilkeleri-1", "ataturk-ilkeleri-2"),
          "matematik": ("matematik-1", "matematik-2"), "fizik": ("fizik-1", "fizik-2"), "programlama": ("programlamaya-giris", "ileri-programlama")}
ORTAK = {"turk-dili-1", "turk-dili-2", "ataturk-ilkeleri-1", "ataturk-ilkeleri-2", "matematik-1", "matematik-2", "fizik-1", "fizik-2",
         "lineer-cebir", "diferansiyel-denklemler", "olasilik-istatistik", "sayisal-analiz"}
BOLUM_ONEKI = {"bilgisayar": "bilgisayar"}


def sade(s):
    """Aksansız karşılaştırma ("Programlamaya Giris" ile "Programlamaya Giriş" aynı sayılır)"""
    return kucuk(s).translate(str.maketrans("şçğöü", "scgou"))


def havuz_esle(ad, bolum="bilgisayar"):
    k = sade(re.sub(r"\s+", " ", ad).strip())
    if re.search(r"ders grubu$", k):
        return None
    if re.search(sade(r"secmeli|seçmeli|elective|staj|internship|bitirme|graduation|tasarım projesi|design project|kariyer planlama$|career planning$|seminer|seminar|beden eğitimi|güzel sanat|ingilizce|english|yabancı dil|foreign language|academic|iş sağlığı|occupational"), k):
        return None
    if re.search(sade(r"özel konular|special topics|ilişkisel olmayan|non-?relational|nosql|^(ileri|advanced) (?!programlama|programming)|genetik|genetic"), k) and not re.search(r"^(ileri|advanced) (programlama|programming)", k):
        return None
    for desen, hedef in ESLEME:
        if re.search(sade(desen), k):
            # "Matematik I/II" yalnızca düz matematik/calculus dersleriyse (ör. "Mühendislik Matematiği" değil)
            if hedef == "matematik" and not re.fullmatch(sade(r"(genel |temel )?(matematik|mathematics|calculus|analiz|mathematical analysis|bilim ve mühendislik için analiz|matematiksel analiz)\s*-?\s*(i|ii|1|2)?"), k):
                return None
            if hedef in SIRALI:
                hedef = SIRALI[hedef][(sira(ad) or 1) - 1]
            return f"{BOLUM_ONEKI[bolum]}-{hedef}" if hedef in ORTAK else hedef
    return None


# ---------------- Tablo ayrıştırma ----------------
KOD = r"[A-ZÇĞİÖŞÜ]{2,5}\s?-?\s?\d{3,4}[A-Z]{0,3}"


def tablo_satirlari(t):
    """' | ' ile ayrılmış metinde yarıyıl başlıklarını ve ders satırlarını çıkarır: [(yy, kod, ad, tur)]"""
    hucre = [h.strip() for h in t.split(" | ")]
    yy, sonuc = None, []
    for i, h in enumerate(hucre):
        m = re.match(r"^(\d{1,2})\s*\.?\s*(Yarıyıl|YARIYIL|Dönem|DÖNEM|Semester|yarıyıl)\b", h)
        if m:
            yy = int(m.group(1)); continue
        if yy and re.fullmatch(KOD, h) and i + 1 < len(hucre):
            ad = hucre[i + 1]
            tur = next((x for x in hucre[i + 2:i + 6] if x in ("Z", "S", "Zorunlu", "Seçmeli", "C", "E", "Compulsory", "Elective")), "Z")
            tur = "S" if tur in ("S", "Seçmeli", "E", "Elective") else "Z"
            sonuc.append((yy, re.sub(r"\s+", " ", h), ad, tur))
    return sonuc


def secmeli_suz(satirlar):
    """Seçmeliler yalnızca bölümün kendi kodlu dersleri (zorunlularda ≥3 kez geçen önek; kampüs geneli havuzlar değil);
    aynı yarıyılda aynı numaralı Türkçe/İngilizce şube kopyalarından ilki."""
    from collections import Counter

    def on(k):
        m = re.match(r"[A-Za-zÇĞİÖŞÜçğıöşü]+", k)
        return sade(m.group(0)) if m else k[:3]
    say = Counter(on(k) for _, k, _, t in satirlar if t == "Z")
    bol = {o for o, n in say.items() if n >= 3 and o not in ("tdi", "tar", "ati", "ata", "tur", "yd", "isg", "mat", "fiz", "kim", "eng", "ing", "uni")}
    s = [x for x in satirlar if x[3] == "Z" or any(on(x[1]).startswith(o) for o in bol)]
    numara, kalan = set(), []
    for x in s:
        kod = re.sub(r"E$", "", re.sub(r"[^0-9A-ZÇĞİÖŞÜ]", "", x[1].upper()))
        anahtarlar = {(x[0], "kod", kod), (x[0], "ad", sade(x[2]))}
        if x[3] == "S" and len(re.sub(r"\D", "", x[1])) >= 3:
            anahtarlar.add((x[0], "no", re.sub(r"\D", "", x[1])))
        if anahtarlar & numara:
            continue
        numara |= anahtarlar
        kalan.append(x)
    return kalan


def plan_yaz(kisa, universite, program, kaynak, plan, satirlar, bolum="bilgisayar", elle=None):
    """satirlar: [(yy, kod, ad, tur)] · elle: {kod: havuz_id|None} otomatik eşlemeyi düzeltir"""
    elle = elle or {}
    dersler, goruldu = [], set()
    for yy, kod, ad, tur in satirlar:
        if (yy, kod, ad) in goruldu:
            continue
        goruldu.add((yy, kod, ad))
        h = elle[kod] if kod in elle else havuz_esle(ad, bolum)
        dersler.append({"yy": yy, "kod": kod, "ad": ad, "tur": tur, "havuz": h})
    # Her ortak ders planda bir kez bağlanır: önce zorunlu dersler, sonra seçmeliler (yarıyıl sırasıyla).
    # Böylece "İleri Bilgisayar Mimarisi" gibi bir seçmeli, zorunlu "Bilgisayar Mimarisi"nin içeriğini almaz.
    alinan = set()
    for d in sorted(dersler, key=lambda d: (d["tur"] != "Z", d["yy"])):
        if d["havuz"] and d["kod"] not in elle:
            if d["havuz"] in alinan:
                d["havuz"] = None
            else:
                alinan.add(d["havuz"])
    veri = {"universite": universite, "bolum": bolum, "program": program, "kaynak": kaynak, "plan": plan,
            "erisim": date.today().isoformat(), "dersler": dersler}
    hedef = os.path.join(KOK, "icerik", "okul-mufredatlari", bolum, f"{kisa}.json")
    os.makedirs(os.path.dirname(hedef), exist_ok=True)
    with open(hedef, "w", encoding="utf-8") as f:
        json.dump(veri, f, ensure_ascii=False, indent=1)
    es = sum(1 for d in dersler if d["havuz"])
    print(f"✓ {universite}: {len(dersler)} ders ({es} eşleşti) → {os.path.relpath(hedef, KOK)}")
    return veri


if __name__ == "__main__":
    for ad in sys.argv[1:]:
        print(ad, "→", havuz_esle(ad))
