#!/usr/bin/env python3
"""
arastir.py'nin topladığı okul planlarından bölümün ORTAK ders kataloğunu çıkarır.

  python3 scripts/katalog-ders/birlestir.py <bolum-id> <kod-öneki> [--esik 0.3]

Kurallar
  - Ders, en az 3 okulda ve okulların en az %20'sinde (zorunlu ya da seçmeli) okutuluyorsa kataloğa girer.
  - Laboratuvar, staj, bitirme/tasarım projesi, seminer, işyeri eğitimi ve genel yabancı dil dersleri alınmaz
    (sınava hazırlık içeriği olmayan ya da okuldan okula tamamen değişen dersler).
  - Sınıf/dönem: dersin okullardaki yarıyıllarının ortancası.
  - Haftalık konular: okulların resmi "Ders Konuları" listelerinden en düzgün olanı (12-16 hafta, kısa başlıklar).
  - Matematik I-II, Fizik I-II, Lineer Cebir, Türk Dili, Atatürk İlkeleri sitedeki ortak tanımdan gelir (tohum.ts).
Çıktı: icerik/bolum-kataloglari/<bolum>.json (her ders kaynak okul sayısıyla)
"""
import glob, json, math, os, re, statistics, sys, unicodedata
sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "mufredat"))
from arastirma import KOK  # noqa: E402

ATLA = r"\blab\b|laboratuvar|laboratory|staj|internship|bitirme|graduation|tasarım projesi|tasarim projesi|mühendislik tasarımı|seminer|seminar|işyeri|isyeri|iş yeri|mesleki uygulama|mesleki eğitim|uygulamalı eğitim|yabancı dil|ingilizce|english|almanca|german|rusça|arapça|french|fransızca|beden eğitimi|güzel sanatlar|kariyer planlama|bilimsel araştırma|araştırma projesi|bitirme ödevi|tez\b|proje\b|öğretim ilke|öğretmenlik|eğitim psikolojisi|eğitimde ölçme|sınıf yönetimi|rehberlik|özel öğretim|eğitim bilimine giriş|eğitimde araştırma|türk eğitim|öğretim teknolojileri|eğitim felsefesi|eğitim sosyolojisi|gönüllülük|topluma hizmet|program geliştirme|eğitime giriş|finansal okuryazarlık"
ORTAK = {  # tohum.ts'deki ortak dersler (her bölümde aynı kimlik kalıbı)
    "matematik 1": "matematik-1", "matematik 2": "matematik-2", "fizik 1": "fizik-1", "lineer cebir": "lineer-cebir",
    "turk dili 1": "turk-dili-1", "turk dili 2": "turk-dili-2", "ataturk ilkeleri ve inkilap tarihi 1": "ataturk-ilkeleri-1",
    "ataturk ilkeleri ve inkilap tarihi 2": "ataturk-ilkeleri-2",
}
# Eski (elle girilmiş) derslerin kimlikleri korunur: sınavlar, istekler, Kampüs bunlara bağlı olabilir
ESKI_ID = {
    ("makine", "statik"): "statik", ("makine", "dinamik"): "dinamik", ("makine", "termodinamik 1"): "termodinamik-1", ("makine", "mukavemet 1"): "mukavemet",
    ("elektrik-elektronik", "devre analizi 1"): "devre-analizi-1", ("elektrik-elektronik", "elektronik 1"): "elektronik-1",
    ("elektrik-elektronik", "sinyaller ve sistemler"): "sinyaller-sistemler", ("elektrik-elektronik", "elektromanyetik alan teorisi"): "elektromanyetik",
    ("endustri", "olasilik"): "olasilik", ("endustri", "yoneylem arastirmasi 1"): "yoneylem-1", ("endustri", "uretim planlama ve kontrol"): "uretim-planlama",
    ("insaat", "yapi statigi 1"): "yapi-statigi", ("insaat", "zemin mekanigi 1"): "zemin-mekanigi", ("insaat", "akiskanlar mekanigi"): "akiskanlar-mekanigi",
}


def katla(s):
    s = s.replace("İ", "i").replace("I", "ı").lower()
    s = unicodedata.normalize("NFKD", s.replace("ı", "i"))
    return "".join(c for c in s if not unicodedata.combining(c))


ROMA = {"i": "1", "ii": "2", "iii": "3", "iv": "4"}


# Aynı dersin farklı yazımları (katlanmış anahtar üzerinde, sırayla uygulanır)
ESANLAM = [
    (r"\bmakinalar", "makineler"), (r"\bmakina", "makine"), (r"\bimal usulleri\b", "imalat yontemleri"), (r"^kimya\b", "genel kimya"),
    (r"\bmuh\b", "muhendisligi"), (r"\bbilg\b", "bilgisayar"), (r"\bolasilik ve istatistik\b", "olasilik ve istatistik"),
    (r"^istatistik ve olasilik\b", "olasilik ve istatistik"), (r"\bsayisal yontemler\b", "sayisal analiz"),
    (r"\bnumerik analiz\b", "sayisal analiz"), (r"\belektrik elektronik\b", "elektrik elektronik"),
    (r"^programlamaya giris\b", "bilgisayar programlama"), (r"^algoritma ve programlama(ya giris)?\b", "bilgisayar programlama"),
    (r"^temel bilgisayar programlama\b", "bilgisayar programlama"), (r"^devre teorisi\b", "devre analizi"),
    (r"^elektromanyetik dalga teorisi\b", "elektromanyetik dalgalar"), (r"^otomatik kontrol( sistemleri)?\b", "kontrol sistemleri"),
    (r"^elektromanyetik teori\b", "elektromanyetik alan teorisi"), (r"^sayisal sinyal isleme\b", "sayisal isaret isleme"),
    (r"^isaretler ve sistemler\b", "sinyaller ve sistemler"), (r"^lojik devreler\b", "sayisal devreler"), (r"^mantik devreleri\b", "sayisal devreler"),
    (r"^sayisal elektronik\b", "sayisal devreler"), (r"^yapi malzemesi\b", "yapi malzemeleri"), (r"^yapi dinamigine giris\b", "yapi dinamigi"),
    (r"^ataturk ilk(eleri)? (ve )?inkilap (trh|tarihi)\b", "ataturk ilkeleri ve inkilap tarihi"), (r"^statik ve mukavemet\b", "statik ve mukavemet"),
    (r"\baktarimi\b", "transferi"), (r"\bkimyasal tepkime\b", "kimyasal reaksiyon"), (r"^proses kontrol(u)?\b", "proses dinamigi ve kontrolu"),
    (r"^malzeme bilgisi\b", "malzeme bilimi"), (r"^medikal goruntuleme\b", "tibbi goruntuleme sistemleri"), (r"^tibbi goruntuleme\b", "tibbi goruntuleme sistemleri"),
    (r"^tibbi goruntuleme sistemleri sistemleri\b", "tibbi goruntuleme sistemleri"), (r"^elektrik devre temelleri\b", "devre analizi"),
    (r"^elektrik devreleri\b", "devre analizi"), (r"^muhendislik mekanigi statik\b", "statik"), (r"^muhendislik mekanigi dinamik\b", "dinamik"),
    (r"\bveri tabani\b", "veritabani"), (r"^veritabani sistemleri\b", "veritabani yonetim sistemleri"), (r"^veritabani yonetimi\b", "veritabani yonetim sistemleri"),
    (r"^yazilim tasarimi ve mimarisi\b", "yazilim mimarisi ve tasarimi"), (r"^mobil uygulama gelistirme\b", "mobil programlama"),
    (r"^sayisal goruntu isleme\b", "goruntu isleme"), (r"^yapay zekaya giris\b", "yapay zeka"), (r"^makine ogrenmesine giris\b", "makine ogrenmesi"),
    (r"^veri yapilari ve algoritmalar\b", "veri yapilari"), (r"^web tasarimi ve programlama\b", "web programlama"),
    (r"^nesneye yonelik programlama\b", "nesne yonelimli programlama"), (r"^bilgisayar grafigi\b", "bilgisayar grafikleri"),
    (r"^su kaynaklari muhendisligi\b", "su kaynaklari"), (r"^sistem analizi ve tasarimi\b", "sistem analizi"), (r"^pazarlama yonetimi\b", "pazarlama"), (r"^insaat jeolojisi\b", "muhendislik jeolojisi"), (r"^mikroislemciler ve mikrodenetleyiciler\b", "mikroislemciler"), (r"^bilgisayar programlamaya giris\b", "bilgisayar programlama"),
]


def anahtar(ad):
    s = katla(ad)
    s = re.sub(r"\(.*?\)", " ", s)
    s = re.sub(r"[^a-z0-9 ]", " ", s)
    s = " ".join(ROMA.get(w, w) for w in s.split())
    for desen, yeni in ESANLAM:
        s = re.sub(desen, yeni, s)
    return " ".join(s.split())


INGILIZCE = re.compile(r"\b(and|of|the|to|introduction|engineering|design|analysis|systems|materials|mechanics|physics|chemistry|calculus|statics|dynamics|linear|differential|equations|principles|history|language|laboratory|project|programming|processing|signals?|digital|voltage|techniques?|power|electronics|electrical|electronic|circuits?|control|theory|fields?|waves?|machines?|machinery|communications?|devices?|networks?|computer|data|structures|mathematics|probability|statistics|numerical|methods|technical|drawing|fluids?|heat|transfer|thermodynamics|strength|energy|management|economics|measurement|introductory|advanced|applied|fundamentals|technology|software|algorithms?|operating|database|vibrations?|manufacturing|engines?)\b", re.I)


def ingilizce_mi(okul):
    """Plan adlarının yarısından çoğu İngilizce ise (İngilizce program) okul atlanır: adlar Türkçe kataloğa karışmasın"""
    adlar = [d["ad"] for d in okul["dersler"]]
    return sum(1 for a in adlar if INGILIZCE.search(a) and not re.search(r"[çğıöşüÇĞİÖŞÜ]", a)) > len(adlar) / 2


def slug(s):
    return re.sub(r"-+", "-", re.sub(r"[^a-z0-9]+", "-", katla(s))).strip("-")


HARF = "abcçdefgğhıijklmnoöprsştuüvyzqwx"
_sozluk = None


def sozluk():
    """Tüm bölümlerin ham konu metinlerindeki kelime sıklıkları (yazım düzeltme için)"""
    global _sozluk
    if _sozluk is None:
        from collections import Counter
        _sozluk = Counter()
        for f in glob.glob("/tmp/katalog-arastirma/*/*.json"):
            for d in json.load(open(f, encoding="utf-8"))["dersler"]:
                for _, k in d["konular"]:
                    _sozluk.update(w.replace("I", "ı").replace("İ", "i").lower() for w in re.findall(r"[A-Za-zÇĞİÖŞÜçğıöşü]+", k))
    return _sozluk


DUZELTMELER = []
BILINMEYEN = set()
# Sözlükte olmayan ama doğru teknik terimler (düzeltilmez)
KORU = {"kren", "krenler", "krenlerin", "yığık", "enterpolasyonı", "donatısız", "ankrajlar", "palplanş", "stimülasyonu", "stimülasyon"}


def sozlukte_olmayanlar(metinler):
    """hunspell tr_TR sözlüğünde bulunmayan kelimeler (yalnızca bunlar düzeltilir; doğru Türkçe kelimelere dokunulmaz)"""
    import subprocess
    kelimeler = {w for m in metinler for w in re.findall(r"[A-Za-zÇĞİÖŞÜçğıöşü]+", m) if len(w) >= 4}
    r = subprocess.run(["hunspell", "-i", "utf-8", "-d", "tr_TR", "-l"], input="\n".join(kelimeler), capture_output=True, text=True)
    return set(r.stdout.split())


# Kaynaklarda sık görülen, sözlük tabanlı düzeltmenin yanlış çözeceği hatalar
SABIT = {"phyton": "Python", "Phyton": "Python", "PHYTON": "PYTHON", "Taraım": "Tasarım", "taraım": "tasarım", "Clausus": "Clausius"}


def yazim(k):
    k = re.sub(r"\b(" + "|".join(SABIT) + r")\b", lambda m: SABIT[m.group(1)], k)
    return _yazim(k)


def _yazim(k):
    """Nadir (≤2) bir kelime, çok sık (≥8) bir kelimeye tek harf uzaklıktaysa o kelimeyle değiştirilir"""
    sz = sozluk()

    def duzelt(m):
        w = m.group(0)
        kw = w.replace("I", "ı").replace("İ", "i").lower()
        if len(kw) < 6 or sz[kw] > 2 or w not in BILINMEYEN or kw in KORU or w.isupper():
            return w
        # Sık geçen bir kökün ekli hâli doğru kabul edilir ("transformatör" + "lü", "endüktans" + "lı")
        if any(sz[kw[:n]] >= 5 for n in range(max(4, len(kw) - 5), len(kw))):
            return w
        # Türkçe harf farkı (c/ç, s/ş, i/ı, o/ö, u/ü, g/ğ) en olası yazım hatasıdır
        ciftler = {"c": "ç", "ç": "c", "s": "ş", "ş": "s", "i": "ı", "ı": "i", "o": "ö", "ö": "o", "u": "ü", "ü": "u", "g": "ğ", "ğ": "g"}
        turkce = [kw[:i] + ciftler[ch] + kw[i + 1:] for i, ch in enumerate(kw) if ch in ciftler]
        turkce = [a for a in turkce if sz[a] >= 3]
        if turkce:
            en = max(turkce, key=lambda a: sz[a])
            yeni = (en[:1].replace("i", "İ").replace("ı", "I").upper() + en[1:]) if w[:1].isupper() else en
            DUZELTMELER.append(f"{w} → {yeni}")
            return yeni
        bol = [(kw[:i], kw[i:]) for i in range(len(kw) + 1)]
        # Eksik/fazla harf yalnızca kelimenin ortasında aranır (son 2 harf Türkçe ekleri taşır: "Ankrajlar" doğru kelimedir)
        ic = [(a, b) for a, b in bol if 1 <= len(a) <= len(kw) - 2]
        ayni = {a + b[1] + b[0] + b[2:] for a, b in bol if len(b) > 1} | {a + c + b[1:] for a, b in bol if b for c in HARF}
        diger = {a + b[1:] for a, b in ic if b} | {a + c + b for a, b in ic for c in HARF}
        esik = max(5, 10 * sz[kw])
        ayni = [a for a in ayni if a != kw and sz[a] >= esik]
        diger = [a for a in diger if a != kw and sz[a] >= max(8, esik)]
        en = max(ayni or diger, key=lambda a: sz[a], default=None)
        if not en:
            return w
        yeni = en[:1].upper().replace("i", "İ").replace("ı", "I") + en[1:] if w[:1].isupper() else en
        if w.isupper():
            yeni = en.replace("i", "İ").replace("ı", "I").upper()
        DUZELTMELER.append(f"{w} → {yeni}")
        return yeni
    return re.sub(r"[A-Za-zÇĞİÖŞÜçğıöşü]+", duzelt, k)


def temiz_konu(k):
    k = re.sub(r"\s+", " ", k).strip(" .;:-–•")
    k = re.sub(r"^\d+\s*[.)-]\s*", "", k)
    if len(k) > 110:
        for ayrac in [". ", "; ", ": "]:
            i = k.find(ayrac)
            if 25 <= i <= 110:
                k = k[:i]
                break
        else:
            i = k.rfind(", ", 0, 110)
            k = k[:i] if i >= 40 else k[:110].rsplit(" ", 1)[0]
    k = yazim(k)
    return (k[:1].upper() + k[1:]).strip(" ,;:")


def konu_puani(liste):
    n = len(liste)
    if n < 8:
        return -1
    ort = statistics.mean(len(k) for _, k in liste)
    tekrar = n - len({katla(k) for _, k in liste})
    return 100 - abs(14 - n) * 6 - max(0, ort - 60) * 0.5 - tekrar * 8


def gorunen_ad(adlar):
    """En sık yazımı seç; kısaltmalı (nokta içeren) ve tamamı büyük harf yazımlar geride kalır"""
    say = {}
    for a in adlar:
        for eski, yeni in (("akinaları", "akineleri"), ("akinalar", "akineler"), ("akina", "akine")):
            a = re.sub(r"\b([Mm])" + eski, r"\1" + yeni, a)
        a = re.sub(r"\s*-\s*(I{1,3}|IV|[1-4])$", r" \1", a.strip())
        a = re.sub(r"\s+([1-4])$", lambda m: " " + ["I", "II", "III", "IV"][int(m.group(1)) - 1], a)
        say[a] = say.get(a, 0) + 1
    return max(say, key=lambda a: (("." not in a), say[a], -len(a)))


_genel_konular = None


def genel_konular():
    """Tüm bölümlerin ham verisinde ders anahtarı → konu listeleri (bölümde konusu bulunmayan ders için yedek kaynak)"""
    global _genel_konular
    if _genel_konular is None:
        _genel_konular = {}
        for f in glob.glob("/tmp/katalog-arastirma/*/*.json"):
            for d in json.load(open(f, encoding="utf-8"))["dersler"]:
                if d["konular"]:
                    _genel_konular.setdefault(anahtar(d["ad"]), []).append(d["konular"])
    return _genel_konular


def birinci(ad, a, ikinci_var):
    """'X 1' kümesi: katalogda 'X 2' de varsa ad 'I' ile biter, yoksa numarasız yazılır ('Dinamik I' değil 'Dinamik')"""
    if not a.endswith(" 1"):
        return ad
    if ikinci_var:
        return ad if re.search(r"\b(I|1)$", ad) else ad + " I"
    return re.sub(r"\s+(I|1)$", "", ad)


def birlestir(bolum, onek, esik):
    dosyalar = sorted(glob.glob(f"/tmp/katalog-arastirma/{bolum}/*.json"))
    hepsi = [json.load(open(f, encoding="utf-8")) for f in dosyalar]
    okullar = [o for o in hepsi if not ingilizce_mi(o)]
    yalniz_ingilizce = not okullar  # Türkçe programı olmayan bölüm: İngilizce kaynak kullanılır
    okullar = okullar or hepsi
    if not okullar:
        sys.exit(f"{bolum}: kaynak okul yok")
    kume = {}
    for o in okullar:
        anahtarlar = {anahtar(d["ad"]) for d in o["dersler"]}
        goruldu = set()
        for d in o["dersler"]:
            if re.search(ATLA, d["ad"], re.I) and not re.search(r"mühendisliğine giriş", d["ad"], re.I):
                continue
            # İngilizce adlı ders (karma programlar): Türkçe karşılığı başka okullardan gelir
            if not yalniz_ingilizce and len(okullar) >= 3 and INGILIZCE.search(d["ad"]) and not re.search(r"[çğıöşüÇĞİÖŞÜ]", d["ad"]):
                continue
            a = anahtar(d["ad"])
            # okulda "X 2" yoksa "X 1" ile "X" aynı derstir
            if a.endswith(" 1") and a[:-2] + " 2" not in anahtarlar:
                a = a[:-2]
            if not a or a in goruldu:
                continue
            goruldu.add(a)
            k = kume.setdefault(a, {"okullar": [], "adlar": [], "yy": [], "konular": [], "zorunlu": 0})
            k["okullar"].append(o["universite"]); k["adlar"].append(d["ad"]); k["yy"].append(d["yy"])
            k["zorunlu"] += d["tur"] == "Z"
            if d["konular"]:
                k["konular"].append(d["konular"])
    # Bir okulda tek dönem "X", başka okulda "X 1"/"X 2" olarak okutulan ders: "X" → "X 1" kümesine katılır
    for a in [a for a in kume if a + " 1" in kume]:
        hedef, k = kume[a + " 1"], kume.pop(a)
        for alan in ("okullar", "adlar", "yy", "konular"):
            hedef[alan] += k[alan]
        hedef["zorunlu"] += k["zorunlu"]
        hedef["okullar"] = list(dict.fromkeys(hedef["okullar"]))
    # UNIPA kaynakları seçmeli havuzlarını vermez: eşik tam planlı (OİBS) okul sayısına göre hesaplanır, UNIPA okulları sayıma katkı verir
    tam = sum(1 for o in okullar if "/oibs/" in o["kaynak"]) or len(okullar)
    # Örneklem küçükse eşik yumuşar: 3-9 okulda "en az 2 okul ya da dörtte biri", 10+ okulda %20 (en az 3)
    alt = max(3, math.ceil(tam * esik)) if len(okullar) >= 10 else max(2, math.ceil(len(okullar) * 0.25))

    def girer(k):
        if len(okullar) == 1:  # tek kaynak: yalnızca zorunlu dersler (seçmeli havuzu tüm kataloğu doldurmasın)
            return k["zorunlu"] >= 1
        if len(okullar) < 5:  # 2-4 kaynak (okullar çok farklı olabilir): bir okulda zorunlu olanlar + en az iki okulda okutulanlar
            return k["zorunlu"] >= 1 or len(k["okullar"]) >= 2
        return len(k["okullar"]) >= alt
    dersler = []
    for a, k in kume.items():
        if not girer(k):
            continue
        yy = round(statistics.median(k["yy"]))
        sinif, donem = math.ceil(yy / 2), ("Güz" if yy % 2 else "Bahar")
        if a in ORTAK:
            dersler.append({"ortak": ORTAK[a], "okul": len(k["okullar"])})
            continue
        adaylar = k["konular"] or genel_konular().get(a, []) or genel_konular().get(re.sub(r" 1$", "", a), [])
        en_iyi = max(adaylar, key=konu_puani, default=[])
        BILINMEYEN.update(sozlukte_olmayanlar([x for _, x in en_iyi] + k["adlar"]))
        if konu_puani(en_iyi) <= 0:  # düzgün liste yoksa en az 6 haftalık en uzun liste
            en_iyi = max([l for l in adaylar if len(l) >= 6], key=len, default=[])
        basliklar = [temiz_konu(x) for _, x in en_iyi]
        basliklar = [b for b in basliklar if len(b) > 2]
        dersler.append({
            "id": ESKI_ID.get((bolum, a)) or ESKI_ID.get((bolum, re.sub(r" 1$", "", a))) or f"{bolum}-{slug(a)}",
            "ad": birinci(yazim(gorunen_ad(k["adlar"])), a, len(kume.get(a[:-2] + " 2", {}).get("okullar", [])) >= alt), "sinif": min(sinif, 4), "donem": donem,
            "okul": len(k["okullar"]), "zorunluOrani": round(k["zorunlu"] / len(k["okullar"]), 2),
            "konuBasliklari": basliklar,
        })
    dersler.sort(key=lambda d: (d.get("sinif", 0), d.get("donem", "") != "Güz", -d["okul"]))
    sayac = {}
    for d in dersler:
        if "ortak" in d:
            continue
        no = sayac[(d["sinif"], d["donem"])] = sayac.get((d["sinif"], d["donem"]), 0) + 1
        d["kod"] = f"{onek}{d['sinif']}{1 if d['donem'] == 'Güz' else 2}{no:02d}"
    cikti = {"bolum": bolum, "okulSayisi": len(okullar), "kaynaklar": [{"universite": o["universite"], "program": o["program"], "kaynak": o["kaynak"]} for o in okullar],
             "dersler": dersler}
    os.makedirs(os.path.join(KOK, "icerik/bolum-kataloglari"), exist_ok=True)
    yol = os.path.join(KOK, f"icerik/bolum-kataloglari/{bolum}.json")
    json.dump(cikti, open(yol, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    return yol, cikti


if __name__ == "__main__":
    esik = float(sys.argv[sys.argv.index("--esik") + 1]) if "--esik" in sys.argv else 0.2
    yol, c = birlestir(sys.argv[1], sys.argv[2], esik)
    if DUZELTMELER:
        print("yazım düzeltmeleri:", ", ".join(sorted(set(DUZELTMELER))))
    print(f"{c['bolum']}: {c['okulSayisi']} okul → {len(c['dersler'])} ders ({yol})")
    for d in c["dersler"]:
        if "ortak" in d:
            print(f"  [ortak] {d['ortak']} ({d['okul']})")
        else:
            print(f"  {d['sinif']}.{d['donem'][0]} {d['kod']:8} {d['ad'][:48]:48} okul={d['okul']:2} Z%={int(d['zorunluOrani']*100):3} konu={len(d['konuBasliklari'])}")
