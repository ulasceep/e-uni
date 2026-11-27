#!/usr/bin/env python3
"""
Kendine özgü Bologna/bölüm sitesi olan üniversiteler için genel ders planı bulucu ve okuyucu.

  python3 scripts/mufredat/genel.py "<Üniversite adı>" <kısa-ad> <başlangıç-adresi> [başlangıç-adresi …]

1) Başlangıç sayfalarından (ebs./bologna./bölüm sitesi) en fazla 3 adım gezinir: "Bilgisayar Mühendisliği"
   bağlantılarını, bölüm bağlamında da "Ders Planı / Öğretim Planı / Müfredat / Curriculum" bağlantılarını izler.
2) Her sayfadaki tabloları okur: yarıyıl başlıkları ("1. Yarıyıl", "I. Yarıyıl", "1. Sınıf Güz", "Semester 1",
   "First Semester" …) altında "KOD | Ders adı | … T+U / Kredi / AKTS" satırları.
3) 8 yarıyılın tamamı ve en az 25 ders içeren, Bilgisayar Mühendisliği lisans programına ait sayfa seçilir.
"""
import html, re, sys, os
from urllib.parse import urljoin, urlparse
sys.path.insert(0, os.path.dirname(__file__))
from arastirma import indir, plan_yaz, kucuk, sade, secmeli_suz
from oibs import baslik

KOD = re.compile(r"^(?:[A-ZÇĞİÖŞÜ]{1,6}[\s\-_.]?\d{2,4}[A-Z]{0,2}(?:[.\-]\d{1,2})?(?:\s*\([a-z]\))?|\d{5,9}|[A-ZÇĞİÖŞÜ]{2,5}\d{1,2}[\-_]\d{2,4}[A-Z]?)$")
TUR = {"must": "Z", "required": "Z", "core": "Z", "z/c": "Z", "s/e": "S", "zorunlu/compulsory": "Z", "seçmeli/elective": "S", "zorunlu": "Z", "z": "Z", "c": "Z", "compulsory": "Z", "required": "Z", "zorunlu ders": "Z",
       "seçmeli": "S", "secmeli": "S", "s": "S", "e": "S", "elective": "S", "seçmeli ders": "S", "bölüm seçmeli": "S"}
ROMA = {"i": 1, "ii": 2, "iii": 3, "iv": 4, "v": 5, "vi": 6, "vii": 7, "viii": 8}
SIRA_EN = {"first": 1, "second": 2, "third": 3, "fourth": 4, "fifth": 5, "sixth": 6, "seventh": 7, "eighth": 8,
           "birinci": 1, "ikinci": 2, "üçüncü": 3, "dördüncü": 4, "beşinci": 5, "altıncı": 6, "yedinci": 7, "sekizinci": 8}


ARTIK = re.compile(r"yarıyıl|yariyil|yarıyil|dönem|donem|ders plani|yariyili|donemi|ogretim plani|ders planı|ders plani|dersleri|ders programı|öğretim planı|yılı|yili|courses?|curriculum|course plan|güz|guz|bahar|fall|spring|autumn|dönemi|donemi|yarıyılı|semester|sınıf|sinif|year|toplam|\(.*?\)|[\d\s.:\-–/|]+")


def yariyil(metin):
    """Başlık hücresinden yarıyıl numarası (yoksa None). Hücre yalnızca başlık olmalı:
    "5. Yarıyıl Teknik Seçmeli ders havuzu" gibi açıklama notları başlık sayılmaz."""
    t = kucuk(metin).strip()
    if len(t) > 60:
        return None
    m = re.fullmatch(r"([1-4])\s*(?:st|nd|rd|th)?\.?\s*(?:year|yil|sinif)\s*[-,]?\s*(fall|autumn|spring|guz|bahar)(?:\s+(?:semester|term|donemi|yariyili))?", sade(t))
    if m:
        return (int(m.group(1)) - 1) * 2 + (1 if m.group(2) in ("fall", "autumn", "guz") else 2)
    rom = {"i": 1, "ii": 2, "iii": 3, "iv": 4, "1": 1, "2": 2, "3": 3, "4": 4}
    m = re.fullmatch(r"(i{1,3}|iv|[1-4])\s*\.?\s*(?:year|yil|sinif)\s*[/,\-]?\s*(i{1,2}|[12])\s*\.?\s*(?:semester|yariyil|donem)", sade(t))
    if m:
        return (rom[m.group(1)] - 1) * 2 + rom[m.group(2)]
    if re.fullmatch(r"(freshman|sophomore|junior|senior)\s+(semester|term)\s*[12]", t):
        return {"freshman": 0, "sophomore": 2, "junior": 4, "senior": 6}[t.split()[0]] + int(t[-1])
    if len(ARTIK.sub("", re.sub(r"\b(?:i{1,3}|iv|vi{0,3}|v|first|second|third|fourth|fifth|sixth|seventh|eighth|birinci|ikinci|ucuncu|dorduncu|besinci|altinci|yedinci|sekizinci)\b", "", sade(t))).strip()) > 3:
        return None
    m = re.search(r"(?:^|\s|\()(\d)\s*\.?\s*(?:yarıyıl|yariyil|yy\b|dönem|donem|semester)", t) or re.search(r"(?:semester|yarıyıl|yariyil|dönem)\s*:?\s*(\d)\b", t)
    if m:
        return int(m.group(1))
    m = re.search(r"\b(i{1,3}|iv|v|vi{0,3})\s*\.?\s*(?:yarıyıl|yariyil|dönem|donem|semester)", t)
    if m:
        return ROMA.get(m.group(1))
    m = re.fullmatch(r"(freshman|sophomore|junior|senior)\s+(?:semester|term)\s*([12])", sade(t))
    if m:
        return {"freshman": 0, "sophomore": 2, "junior": 4, "senior": 6}[m.group(1)] + int(m.group(2))
    m = re.search(r"\b(first|second|third|fourth|fifth|sixth|seventh|eighth|birinci|ikinci|ucuncu|dorduncu|besinci|altinci|yedinci|sekizinci)\s+(?:semester|yariyil|donem)", sade(t))
    if m:
        return {sade(k): v for k, v in SIRA_EN.items()}[m.group(1)]
    m = re.search(r"(\d)\s*\.?\s*(?:sınıf|sinif|yıl|yil|year|class)\b.{0,15}?(güz|guz|bahar|fall|spring|autumn)", t) or \
        re.search(r"(güz|guz|bahar|fall|spring|autumn).{0,15}?(\d)\s*\.?\s*(?:sınıf|sinif|yıl|yil|year|class)\b", t)
    if m:
        g = m.groups()
        sinif, donem = (int(g[0]), g[1]) if g[0].isdigit() else (int(g[1]), g[0])
        return (sinif - 1) * 2 + (1 if donem in ("güz", "guz", "fall", "autumn") else 2)
    return None


def hucreler(url):
    yol = indir(url)
    if not os.path.exists(yol):
        return [], ""
    ham = open(yol, "rb").read()
    if ham[:4] == b"%PDF":
        import subprocess
        t = subprocess.run(["pdftotext", "-layout", yol, "-"], capture_output=True, text=True).stdout
        return pdf_hucreleri(t), t
    s = ham.decode("utf-8", errors="ignore")
    if "charset=windows-1254" in s.lower() or "charset=iso-8859-9" in s.lower():
        s = ham.decode("cp1254", errors="ignore")
    s = re.sub(r"<script.*?</script>|<style.*?</style>|<!--.*?-->", "", s, flags=re.S | re.I)
    s = re.sub(r"<(td|th|tr|br|div|li|p|h\d|caption|option|span|strong|b|label)\b[^>]*>", " | ", s, flags=re.I)
    s = html.unescape(re.sub(r"<[^>]+>", " ", s))
    s = re.sub(r"(\s*\|\s*)+", " | ", re.sub(r"[ \t\r\n\xa0]+", " ", s))
    return [x.strip() for x in s.split(" | ") if x.strip()], s


BASLIK_DESEN = re.compile(r"(?i)(?:(?:BİRİNCİ|İKİNCİ|ÜÇÜNCÜ|DÖRDÜNCÜ|BEŞİNCİ|ALTINCI|YEDİNCİ|SEKİZİNCİ|Birinci|İkinci|Üçüncü|Dördüncü|Beşinci|Altıncı|Yedinci|Sekizinci)\s+(?:YARIYIL|Yarıyıl|DÖNEM|Dönem)|\b\d\s*\.?\s*(?:yarıyıl|yarıyil|yariyil|YARIYIL|dönem|DÖNEM|semester)|\b(?:I{1,3}|IV|VI{0,3}|V)\s*\.\s*(?:yarıyıl|YARIYIL|dönem|DÖNEM)|(?:first|second|third|fourth|fifth|sixth|seventh|eighth)\s+semester|\d\s*\.\s*(?:sınıf|SINIF|yıl)\s*[-–/ ]*\s*(?:güz|GÜZ|bahar|BAHAR))")


def pdf_hucreleri(t):
    """pdftotext -layout çıktısı. Yan yana iki yarıyıl tablosu (Güz | Bahar) varsa sütunlar ayrı okunur:
    başlık satırındaki ikinci yarıyıl başlığının konumu sütun sınırıdır."""
    def parcala(x):
        return [c.strip() for c in re.split(r"\s{2,}|\t", x.strip()) if c.strip()]
    h, sutunlar = [], None  # sutunlar: [(başlangıç, [hücreler])]

    def bosalt():
        nonlocal sutunlar
        if sutunlar:
            for _, hs in sutunlar:
                h.extend(hs)
        sutunlar = None
    satirlar = t.splitlines()
    for n, satir in enumerate(satirlar):
        bas = [m.start() for m in BASLIK_DESEN.finditer(satir)]
        if len(bas) >= 2 and not re.search(r"\b[A-ZÇĞİÖŞÜ]{2,5}\s?\d{3,4}\b", satir):  # ders satırındaki "1 Yarıyıl" (süre) başlık değildir
            bosalt()
            sinir = [0] + [max(0, b - 2) for b in bas[1:]]
            # tablo başlığındaki ikinci "Ders Kodu/Kod/Code" sütunun gerçek başlangıcıdır
            for ileri in satirlar[n + 1:n + 6]:
                kod = [m.start() for m in re.finditer(r"Ders Kodu|Kodu|\bKod\b|Course Code|\bCode\b", ileri)]
                if len(kod) == len(bas):
                    sinir = [0] + [max(0, k - 6) for k in kod[1:]]
                    break
            sutunlar = [(sinir[i], []) for i in range(len(sinir))]
        if sutunlar:
            # her satırı, beklenen sınıra en yakın (±30 karakter) en az 3 boşluklu aralıktan böl
            kes = [0]
            for b0, _ in sutunlar[1:]:
                bosluklar = [m for m in re.finditer(r" {3,}", satir) if -12 <= m.end() - b0 <= 20 and m.end() > kes[-1]]
                kes.append(min(bosluklar, key=lambda m: abs(m.end() - b0)).end() if bosluklar else max(b0, kes[-1]))
            kes.append(None)
            for i, (_, hs) in enumerate(sutunlar):
                hs.extend(parcala(satir[kes[i]:kes[i + 1]]))
        else:
            h.extend(parcala(satir))
    bosalt()
    return h


HAVUZ_BASLIGI = re.compile(r"\(?(teknik|bolum|alan|mesleki|meslek|bilgisayar lab\.?|lab\.?|sosyal|serbest|universite|ortak|non-?technical|technical|departmental|free|social)?\s*"
                           r"(secmeli|elective)s?[\s\-]*[\d,\- ]*(\s*(ders(ler)?|courses?|havuzu|grubu|listesi|ders havuzu))?\)?:?")


def tarayici_hucreleri(url):
    """Sayfayı Chromium'da açıp görünen metni hücrelere böler (JavaScript ile yüklenen planlar için; önbellekli)"""
    import hashlib, subprocess
    from arastirma import ONBELLEK
    yol = os.path.join(ONBELLEK, hashlib.md5(("js:" + url).encode()).hexdigest() + ".txt")
    if not os.path.exists(yol):
        subprocess.run(["node", os.path.join(os.path.dirname(__file__), "goruntule.mjs"), url, yol], capture_output=True, timeout=150)
    if not os.path.exists(yol):
        return [], ""
    t = open(yol, encoding="utf-8").read()
    return [c.strip() for c in re.split(r"[\t\n]+", t) if c.strip()], t


KOD_AD = re.compile(r"^([A-ZÇĞİÖŞÜ]{1,6}[\s\-]?\d{3,4}[A-Z]{0,2})\s+[-–:]?\s*([A-Za-zÇĞİÖŞÜçğıöşü].{2,})$")


def satirlar_genel(h):
    """[(yy, kod, ad, tur)]"""
    from collections import Counter
    # "BM101 Bilgisayar Mühendisliğine Giriş" gibi kod ve adın aynı hücrede olduğu sayfalar
    ayrik = []
    for x in h:
        m = KOD_AD.match(x)
        ayrik += [m.group(1), m.group(2)] if m and not yariyil(x) else [x]
    h = ayrik
    # "Ders Adı | Kod | Tür" sırasıyla yazılmış sayfalar (ad koddan önce): sırayı "Kod | Ad" yap
    ters = 0
    for k in range(1, len(h) - 1):
        if KOD.match(h[k]) and re.search(r"[A-Za-zÇĞİÖŞÜçğıöşü]{3}", h[k - 1]) and not KOD.match(h[k - 1]) \
                and (kucuk(h[k + 1]) in TUR or re.fullmatch(r"[\d.,+ ]+", h[k + 1])):
            ters += 1
    if ters >= 15:
        h = h[:]
        for k in range(1, len(h) - 1):
            if KOD.match(h[k]) and re.search(r"[A-Za-zÇĞİÖŞÜçğıöşü]{3}", h[k - 1]) and not KOD.match(h[k - 1]) \
                    and (kucuk(h[k + 1]) in TUR or re.fullmatch(r"[\d.,+ ]+", h[k + 1])):
                h[k - 1], h[k] = h[k], h[k - 1]
    sik = {x for x, n in Counter(h).items() if n >= 6}  # "1 Yarıyıl" gibi süre sütunu değerleri başlık değildir
    yy, sinif, sonuc, i, secmeli_blok, havuz_atla, sinif_yeni, sira_yy = None, None, [], 0, False, False, False, 0

    def satir_basi(j):
        """h[j] yeni bir ders satırının kodu mu? (ön koşul sütunundaki kodlardan ayırmak için: ardından ders adı gelmeli)"""
        return j + 1 < len(h) and KOD.match(h[j]) and re.search(r"[A-Za-zÇĞİÖŞÜçğıöşü]{3}", h[j + 1]) and not KOD.match(h[j + 1])

    while i < len(h):
        x = h[i]
        t = sade(x)
        # "FIRST YEAR" / "1. Sınıf" ardından "Autumn/Fall/Güz Semester"
        m = re.fullmatch(r"(first|second|third|fourth|birinci|ikinci|ucuncu|dorduncu|[1-4])\.?\s*(year|yil|sinif|class)", t)
        if m:
            sinif = {"first": 1, "second": 2, "third": 3, "fourth": 4, "birinci": 1, "ikinci": 2, "ucuncu": 3, "dorduncu": 4}.get(m.group(1)) or int(m.group(1))
            # art arda gelen sınıf sekmeleri ("1. Sınıf 2. Sınıf 3. Sınıf 4. Sınıf") bir sınıf başlığı değildir
            komsu = [h[k] for k in (i - 1, i + 1) if 0 <= k < len(h)]
            sinif_yeni = not any(re.fullmatch(r"[1-4]\.?\s*(sinif|year|yil)", sade(k)) for k in komsu)
            i += 1; continue
        m = re.fullmatch(r"(?:20\d\d\s*-\s*20\d\d\s+)?(autumn|fall|guz|spring|bahar)(\s+(semester|term|donemi|yariyili|donem))?(\s+(dersleri|courses))?", t)
        if m:
            guz = m.group(1) in ("autumn", "fall", "guz")
            if sinif and sinif_yeni:
                yy = (sinif - 1) * 2 + (1 if guz else 2)
            else:
                # sınıf başlığı yoksa (ör. sekmeler sayfanın başında toplanmış) dönemler sırayla ilerler
                sira_yy += 1
                if (sira_yy % 2 == 1) != guz:
                    sira_yy += 1
                yy = sira_yy
            sinif_yeni = False
            i += 1; continue
        y = yariyil(x) if not KOD.match(x) and x not in sik else None
        if y in (1, 2) and sinif and re.fullmatch(r"(first|second|1st|2nd)\s+(semester|term)", t):
            y = (sinif - 1) * 2 + y
        if y and 1 <= y <= 8:
            yy, secmeli_blok, havuz_atla = y, False, False; i += 1; continue
        if HAVUZ_BASLIGI.fullmatch(t) or "secmeli ders plani" in t:
            # seçmeli havuzu başlığı: altındaki dersler seçmelidir; sosyal/serbest/üniversite havuzları alınmaz
            secmeli_blok, havuz_atla = True, bool(re.search(r"sosyal|serbest|universite|ortak|non|free|social|kultur", t))
            i += 1; continue
        if yy and yy <= 8 and satir_basi(i):
            ad = h[i + 1]
            if len(ad) > 120:
                i += 1; continue
            # satırın geri kalanı: sonraki ders satırına ya da yarıyıl başlığına kadar
            j, kuyruk = i + 2, []
            while j < len(h) and j < i + 12 and not satir_basi(j) and not (yariyil(h[j]) and h[j] not in sik) \
                    and not re.fullmatch(r"(first|second|third|fourth|birinci|ikinci|ucuncu|dorduncu|[1-4])\.?\s*(year|yil|sinif|class)|(?:20\d\d\s*-\s*20\d\d\s+)?(autumn|fall|guz|spring|bahar)(\s+(semester|term|donemi|yariyili|donem))?(\s+(dersleri|courses))?"
                                         r"|(teknik |bolum |alan |mesleki )?(secmeli dersler?|secmeli ders havuzu|elective courses?|technical electives?)( listesi| list)?:?", sade(h[j])) \
                    and not (HAVUZ_BASLIGI.fullmatch(sade(h[j])) and sum(1 for k in kuyruk if re.fullmatch(r"[\d.,+ ]+", k)) >= 2):
                kuyruk.append(h[j]); j += 1
            sayi = sum(1 for k in kuyruk if re.fullmatch(r"\d+([.,]\d+)?|\d+\s*\+\s*\d+(\s*\+\s*\d+)?|\(\d+\s*-\s*\d+\)\s*(\d+|NC)?", k))
            if sayi < 1:
                i += 1; continue
            tur = next((TUR[kucuk(k)] for k in kuyruk + h[max(0, i - 2):i] if kucuk(k) in TUR), "S" if secmeli_blok else "Z")
            ad = re.sub(r"\s*\*+$", "", ad).strip()
            k = kucuk(ad)
            if re.search(r"seçmeli|secmeli|elective|^teknik seç|^alan seç", k):
                tur = "S"
                if re.search(r"^(\S+ )?(seçmeli|secmeli|elective)|seçmeli (ders|grup)|elective (course|group)|seçmeli[\s\-]*\d|elective[\s\-]*\d|\b(seç|sec)\.?\s*\d", k):
                    i = j; continue  # yer tutucu ("Teknik Seçmeli 3")
            if not (secmeli_blok and havuz_atla):
                sonuc.append((yy, re.sub(r"\s+", " ", x), baslik(ad), tur))
            i = j; continue
        i += 1
    # Bir yarıyılda 12'den fazla "zorunlu" görünüyorsa sayfanın sonundaki ders kataloğu/seçmeli listesi o yarıyıla
    # yapışmıştır (tür sütunu olmayan sayfalar): diğer yarıyılların ortancası kadar zorunludan sonrakiler seçmeli sayılır
    from collections import Counter
    say = Counter(r[0] for r in sonuc if r[3] == "Z")
    normal = sorted(n for n in say.values() if n <= 12) or [8]
    sinir = max(4, normal[len(normal) // 2])  # diğer yarıyılların ortanca zorunlu ders sayısı
    sira, duzelt = Counter(), []
    for r in sonuc:
        if r[3] == "Z" and say[r[0]] > 12:
            sira[r[0]] += 1
            if sira[r[0]] > sinir:
                r = (r[0], r[1], r[2], "S")
        duzelt.append(r)
    return secmeli_suz(duzelt)


BOLUM = r"bilgisayar muhendisligi|computer engineering|bilgisayar muh\.?|bilg\.? muh"
DISLA = r"yuksek ?lisans|doktora|\(yl\)|\(dr\)|tezli|tezsiz|master|phd|ph\.d|graduate|uzaktan|ikinci ogretim|\(io\)|\bio\b|onlisans|programciligi|ogretmenligi|teknolojisi|teknikerligi|cift anadal|yandal|minor|double major|erasmus"
PLAN = r"ders plan|ogretim plan|mufredat|curriculum|course plan|ders listesi|course list|dersler|courses|ders programi|egitim plan|program yapisi|ders katalog|bologna"


def baglantilar(url, s_ham):
    for m in re.finditer(r'<a\b[^>]*href\s*=\s*["\']([^"\'#]+)["\'][^>]*>(.*?)</a>', s_ham, re.S | re.I):
        href = html.unescape(m.group(1)).strip()
        if href.startswith(("javascript:", "mailto:", "tel:")):
            continue
        metin = html.unescape(re.sub(r"<[^>]+>", " ", m.group(2)))
        metin = re.sub(r"\s+", " ", metin).strip()
        yield urljoin(url, href), metin


def gez(baslangic, en_fazla=45):
    """Bilgisayar Mühendisliği ders planı adaylarını bulur: [(url, satırlar, sayfa metni)]"""
    ziyaret, kuyruk, adaylar = set(), [(u, 0, False) for u in baslangic], []
    alanlar = {urlparse(u).netloc.split(".", 1)[-1] for u in baslangic}
    while kuyruk and len(ziyaret) < en_fazla:
        url, derinlik, bolumde = kuyruk.pop(0)
        if url in ziyaret:
            continue
        ziyaret.add(url)
        h, duz = hucreler(url)
        if not h:
            continue
        s = satirlar_genel(h)
        z = sade(duz[:20000])
        if len({r[0] for r in s}) >= 7 and len(s) >= 25 and re.search(BOLUM, z):
            adaylar.append((url, s, duz))
        if derinlik >= 3:
            continue
        try:
            ham = open(indir(url), encoding="utf-8", errors="ignore").read()
        except OSError:
            continue
        for hedef, metin in baglantilar(url, ham):
            if urlparse(hedef).netloc.split(".", 1)[-1] not in alanlar or re.search(r"\.(jpg|png|gif|zip|docx?|xlsx?)$", hedef, re.I):
                continue
            t = sade(metin + " " + hedef.replace("-", " "))
            if re.search(DISLA, t):
                continue
            if re.search(BOLUM, t):
                kuyruk.append((hedef, derinlik + 1, True))
            elif bolumde and re.search(PLAN, t):
                kuyruk.insert(0, (hedef, derinlik + 1, True))
    return adaylar


def calistir(universite, kisa, *baslangic, bolum="bilgisayar"):
    adaylar = gez(list(baslangic))
    if not adaylar:
        print(f"✗ {universite}: plan bulunamadı ({', '.join(baslangic)})")
        return None
    # Türkçe ve birinci öğretim olan, en çok zorunlu dersi olan aday
    def puan(a):
        url, s, duz = a
        z = sum(1 for r in s if r[3] == "Z")
        return (bool(re.search(r"ikinci ogretim|\(io\)", sade(duz[:3000]))), -len({r[0] for r in s}), -z)
    adaylar.sort(key=puan)
    url, s, duz = adaylar[0]
    yil = re.search(r"(20\d\d)\s*[-–/]\s*(20\d\d)", duz[:5000])
    return plan_yaz(kisa, universite, "Bilgisayar Mühendisliği", url, f"{yil.group(1)}-{yil.group(2)}" if yil else None, s, bolum)


if __name__ == "__main__":
    calistir(sys.argv[1], sys.argv[2], *sys.argv[3:])
