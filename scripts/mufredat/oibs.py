#!/usr/bin/env python3
"""
Proliz OİBS "Bologna Bilgi Paketi" (obs.<okul>.edu.tr/oibs/bologna) kullanan üniversitelerden bölüm ders planını çeker.

  python3 scripts/mufredat/oibs.py <obs-kök-adresi> "<Üniversite adı (katalogdaki gibi)>" <kısa-ad>

  unitSelection.aspx?type=lis  → lisans programları (curSunit kimlikleriyle)
  progCourses.aspx?curSunit=…  → programın en güncel müfredatı ("N.Yarıyıl Ders Planı" tabloları)
"""
import html, re, sys, os
sys.path.insert(0, os.path.dirname(__file__))
from arastirma import indir, plan_yaz, kucuk

KUCUK_KALIR = {"ve", "ile", "için", "veya", "de", "da", "and", "of", "for", "in", "to", "the", "with", "on", "a", "an"}
ROMA = re.compile(r"^(i|ii|iii|iv|v|vi|vii|viii|ix|x)$", re.I)


def tr_kucuk(s):
    return s.replace("I", "ı").replace("İ", "i").lower()


KISALTMA = {"VLSI", "SQL", "IOT", "AI", "PHP", "CAD", "CAM", "GPS", "VHDL", "FPGA", "TCP/IP", "TCP", "IP", "HTML", "CSS", "XML", "UML",
            "CBS", "BT", "IT", "ISG", "İSG", "AKTS", "ASP", "MVC", "API", "GUI", "UX", "UI", "3D", "2D", "AR", "VR", "IOS", "PLC", "RF", "DSP",
            "C", "C++", "C#", "NET", ".NET", "R", "MATLAB", "ERP", "CRM", "SAP", "NLP", "LSTM", "CNN", "GPU", "CPU", "OS", "DB", "QA"}


def _sozluk():
    """Türkçe sözcük dağarcığı (sitenin ders adları ve konu başlıkları + içerik notları): "FIZIK" → "fizik" mi "fızık" mı?"""
    kok = os.path.join(os.path.dirname(__file__), "..", "..")
    metinler = [open(os.path.join(kok, "src/lib/tohum.ts"), encoding="utf-8").read()]
    for d, _, dosyalar in os.walk(os.path.join(kok, "icerik")):
        if "okul-mufredatlari" in d:
            continue
        metinler += [open(os.path.join(d, f), encoding="utf-8", errors="ignore").read() for f in dosyalar if f.endswith((".md", ".json"))][:400]
    # yalnızca küçük harfli ya da baş harfi büyük yazılmış sözcükler (tamamı büyük harfli sözcükler I/ı belirsizdir)
    sozcukler = re.findall(r"\b[A-ZÇĞİÖŞÜ]?[a-zçğıöşü]+\b", " ".join(metinler))
    return {(w[0].replace("İ", "i").replace("I", "ı").lower() + w[1:]) for w in sozcukler}


SOZLUK = _sozluk()


def baslik(ad):
    """Tamamı büyük harfli adı başlık biçimine çevirir: 'BİLGİSAYAR MÜHENDİSLİĞİNİN TEMELLERİ' → 'Bilgisayar Mühendisliğinin Temelleri'.
    Adda İ/Ç/Ğ/Ö/Ş/Ü varsa Türkçe kurallar (I → ı), yoksa İngilizce kurallar (I → i) uygulanır."""
    harf = [c for c in ad if c.isalpha()]
    if not harf or sum(c.isupper() for c in harf) / len(harf) < 0.8:
        return ad
    ingilizce = bool(re.search(r"\b(AND|OF|THE|TO|FOR|IN|WITH)\b|ING\b|TION\b|ICS\b|[WQX]", ad))
    sozcuk = [w for w in re.findall(r"[A-ZÇĞİÖŞÜ]{3,}", ad) if not ROMA.match(w)]
    bilinen = sum(1 for w in sozcuk if tr_kucuk(w) in SOZLUK or w.lower() in SOZLUK)
    turkce = bool(re.search(r"[İÇĞÖŞÜ]", ad)) or (not ingilizce and sozcuk and bilinen / len(sozcuk) >= 0.5)
    out = []
    for i, w in enumerate(re.split(r"(\s+|-|/|\(|\)|,|:)", ad)):
        if not w or not w.strip() or w in "-/(),:":
            out.append(w); continue
        if ROMA.match(w) or w.upper() in KISALTMA or re.fullmatch(r"[A-Z]?\d+[A-Z]?", w):
            out.append(w.upper()); continue
        tr, en = tr_kucuk(w), w.lower().replace("ı", "i")
        k = tr if tr in SOZLUK else en if (en in SOZLUK or not turkce) else tr
        if i > 0 and k in KUCUK_KALIR:
            out.append(k); continue
        bas = k[0]
        bas = "İ" if (bas == "i" and (turkce or k in SOZLUK)) else ("I" if bas in "ıi" else bas.upper())
        out.append(bas + k[1:])
    return re.sub(r"\s+", " ", "".join(out)).strip()


def hucreler(url):
    yol = indir(url)
    if not os.path.exists(yol):
        return []
    s = open(yol, encoding="utf-8", errors="ignore").read()
    s = re.sub(r"<script.*?</script>|<style.*?</style>", "", s, flags=re.S | re.I)
    s = re.sub(r"<(td|th|tr|br|div|span|option|h\d)[^>]*>", " | ", s, flags=re.I)
    s = html.unescape(re.sub(r"<[^>]+>", " ", s))
    return [h.strip() for h in re.sub(r"(\s*\|\s*)+", " | ", re.sub(r"\s+", " ", s)).split(" | ")]


def programlar(kok):
    s = open(indir(f"{kok}/oibs/bologna/unitSelection.aspx?type=lis&lang=tr"), encoding="utf-8", errors="ignore").read()
    for m in re.finditer(r'<a[^>]*href="(index\.aspx\?lang=tr&(?:amp;)?curOp=showPac&(?:amp;)?curUnit=(\d+)&(?:amp;)?curSunit=(\d+))"[^>]*>(.*?)</a>', s, re.S):
        yield html.unescape(m.group(1)), m.group(3), html.unescape(re.sub(r"<[^>]+>", "", m.group(4))).strip()


def sade(s):
    return kucuk(s).translate(str.maketrans("üğşçö", "ugsco"))


ATLA_GRUP = r"olmayan|non|sosyal|serbest|universite|ortak|kultur|social|free|yabanci|foreign|beden|guzel sanat|alan disi|bolum disi"
KOD = r"[A-ZÇĞİÖŞÜ]{1,6}[\s\-]?\d{2,4}[A-Z]{0,2}(?:\.\d+)?"


TUL = r"\d+\s*\+\s*\d+\s*\+\s*\d+|-"


def plan_ayristir(h):
    """Hücre listesinden [(yy, kod, ad, tur)]. Satır yapısı: Kod | Ad | T+U+L | Zorunlu/Seçmeli | AKTS | …
    Kod biçimi okula göre değişir (BM101, TAR-101, 1551007); satır, T+U+L ve Zorunlu/Seçmeli hücrelerinden tanınır."""
    yy, sonuc, grup_atla, grupta = None, [], False, False
    for i, x in enumerate(h):
        m = re.match(r"^(\d{1,2})\s*\.\s*Yarıyıl", x)
        if m:
            yy, grup_atla, grupta = int(m.group(1)), False, False; continue
        if not yy or i + 3 >= len(h) or h[i + 3] not in ("Zorunlu", "Seçmeli") or not re.fullmatch(TUL, h[i + 2]):
            continue
        tur, ad = h[i + 3], h[i + 1]
        if not x or len(x) > 20 or not ad:
            continue
        if h[i + 2] == "-" or not re.search(r"\d", x):
            # seçmeli grup satırı ("TOS | TEKNİK OLMAYAN SEÇMELİ DERS | - | Seçmeli"): altındaki dersler bu gruba aittir
            grup_atla, grupta = bool(re.search(ATLA_GRUP, sade(ad))), True
            continue
        if grupta and not re.search(r"bitirme|graduation|staj|internship|summer practice|tez|thesis|proje|project", kucuk(ad)):
            tur = "Seçmeli"  # bazı okullar grup içindeki seçenekleri "Zorunlu" işaretliyor (bitirme/staj gerçekten zorunludur)
        if tur == "Seçmeli" and (grup_atla or re.search(r"\((tos|sos|ss|üs|us|bds)\d*\)", kucuk(ad))):
            continue
        if re.search(r"\(\s*(sos|sosyal|social|üniv|univ|serbest)[^)]*\)?\s*$", ad, flags=re.I):
            continue
        # "(Tek. Seç.)", "(Tech. Elect.)", "(TS-2)" gibi grup etiketleri (kırpılmış olanlar dahil) addan atılır
        ad = re.sub(r"\s*\(\s*(TS|TES|BS|MS|AS|ATS|TSD|tek|tec|tech|te|t|seç|sec|bölüm|alan)\b[^)]*\)?\s*$", "", ad, flags=re.I).strip()
        if not ad or re.search(r"seçmeli|secmeli|elective", kucuk(ad)):
            continue
        sonuc.append((yy, re.sub(r"\s+", " ", x), baslik(ad), "S" if tur == "Seçmeli" else "Z"))
    return sonuc


def calistir(kok, universite, kisa, bolum="bilgisayar", desen=r"^bilgisayar muhendisligi"):
    kok = kok.rstrip("/")
    aday = [(yol, sunit, ad) for yol, sunit, ad in programlar(kok)
            if re.search(desen, sade(ad)) and not re.search(r"ikinci|\(io\)|\(i\.o\)|\bio\b|uzaktan|tamamlama|yuksek lisans|doktora", sade(ad))]
    adaylar = []
    for yol, sunit, ad in aday:
        url = f"{kok}/oibs/bologna/progCourses.aspx?lang=tr&curSunit={sunit}"
        h = hucreler(url)
        ust = next((x for x in h if " - Dersler" in x), "")
        s = plan_ayristir(h)
        ham = open(indir(url), encoding="utf-8", errors="ignore").read() if h else ""
        secili = re.search(r'<option[^>]*selected[^>]*>([^<]+)</option>', ham)
        muf = re.match(r"\s*(\d{4})", html.unescape(secili.group(1))) if secili else None
        if len({x[0] for x in s}) < 8 or len(s) < 20:
            continue
        # Mühendislik fakültesindeki, Türkçe program önce
        puan = (0 if "MÜHENDİSLİK" in ust.upper() else 1, 1 if re.search(r"ingilizce|english", sade(ad)) else 0)
        adaylar.append((puan, ad, f"{kok}/oibs/bologna/{yol}", f"{muf.group(1)} müfredatı" if muf else None, s, ust))
    if not adaylar:
        print(f"✗ {universite}: plan bulunamadı ({kok})")
        return None
    adaylar.sort(key=lambda a: a[0])
    _, ad, kaynak, muf, s, ust = adaylar[0]
    # bölümün kendi kodlu seçmelileri (kampüs geneli havuz dersleri değil)
    from collections import Counter
    def on(k):
        m = re.match(r"[A-Za-zÇĞİÖŞÜçğıöşü]+", k)
        return sade(m.group(0)) if m else k[:3]
    say = Counter(on(k) for _, k, _, t in s if t == "Z")
    bol = {o for o, n in say.items() if n >= 3 and o not in ("tdi", "tar", "ati", "ata", "tur", "yd", "isg", "mat", "fiz", "kim", "eng", "ing")}
    s = [x for x in s if x[3] == "Z" or any(on(x[1]).startswith(o) for o in bol)]
    # Türkçe/İngilizce paralel açılan seçmeliler (BM351 Robotik / CENG351 Robotics): aynı yarıyılda aynı numaralı olanın ilki kalır
    # Zorunlularda yalnızca aynı dersin kopyaları (BLM22_374 / BLM22374 / BLM22374E ya da aynı ad) elenir
    numara, kalan = set(), []
    for x in s:
        kod = re.sub(r"E$", "", re.sub(r"[^0-9A-ZÇĞİÖŞÜ]", "", x[1].upper()))
        anahtarlar = {(x[0], "kod", kod), (x[0], "ad", sade(x[2]))}
        if x[3] == "S" and len(re.sub(r"\D", "", x[1])) >= 3:
            anahtarlar.add((x[0], "no", re.sub(r"\D", "", x[1])))
        if anahtarlar & numara:
            continue
        numara |= anahtarlar; kalan.append(x)
    s = kalan
    program = baslik(ust.split(" / ")[-1].replace(" - Dersler", "")) if ust else baslik(ad)
    return plan_yaz(kisa, universite, program, kaynak, muf, s, bolum)


def tek(kok, sunit, universite, kisa, bolum="bilgisayar"):
    """Program kimliği (curSunit) bilinen tek bir OİBS planını okur (birim listesi açılmayan okullar için)"""
    kok = kok.rstrip("/")
    url = f"{kok}/oibs/bologna/progCourses.aspx?lang=tr&curSunit={sunit}"
    h = hucreler(url)
    s = plan_ayristir(h)
    from arastirma import secmeli_suz
    s = secmeli_suz(s)
    ham = open(indir(url), encoding="utf-8", errors="ignore").read()
    secili = re.search(r'<option[^>]*selected[^>]*>([^<]+)</option>', ham)
    muf = re.match(r"\s*(\d{4})", html.unescape(secili.group(1))) if secili else None
    ust = next((x for x in h if " - Dersler" in x), "")
    program = baslik(ust.split(" / ")[-1].replace(" - Dersler", "")) if ust else "Bilgisayar Mühendisliği"
    return plan_yaz(kisa, universite, program, f"{kok}/oibs/bologna/index.aspx?lang=tr&curOp=showPac&curSunit={sunit}", f"{muf.group(1)} müfredatı" if muf else None, s, bolum)


if __name__ == "__main__":
    calistir(*sys.argv[1:])
