#!/usr/bin/env python3
"""
İTÜ açık ders planı sisteminden (obs.itu.edu.tr/public) bölüm ders planı + ders tanımı.

  python3 scripts/katalog-ders/arastir_itu.py           → aşağıdaki PROGRAMLAR için /tmp/katalog-arastirma/<bolum>/itu-*.json

  DersPlanlariList?PlanTipiKodu=lisans&programKodu=…  → programın plan sürümleri (en yeni = en büyük kimlik)
  DersPlanDetay/<id>                                   → yarıyıl yarıyıl dersler (kod, ad, Z/S)
  DersBilgi/DersBilgiSearch?bransKodu=…&dersNo=…       → resmi "Ders Tanımı" (konular virgül/noktalı virgülle sıralanır)
İTÜ ders adları sistemde 30 karakterle kısaltılmıştır ("Cevher Haz. Müh. Giriş ve Etik"): kısaltma, diğer üniversitelerin
tam ders adlarıyla sözcük başı eşleştirilerek açılır; eşleşme yoksa sık kısaltmalar sözlükle açılır.
"""
import glob, html, json, os, re, subprocess, sys
from concurrent.futures import ThreadPoolExecutor

CIKTI = "/tmp/katalog-arastirma"
ONBELLEK = "/tmp/itu-onbellek"
os.makedirs(ONBELLEK, exist_ok=True)
KOK = "https://obs.itu.edu.tr/public"

PROGRAMLAR = {
    "FIZ_LS": "fizik-muhendisligi", "MAT_LS": "matematik-muhendisligi", "ELK_LS": "elektrik-muhendisligi",
    "ELE_LS": "elektronik-muhendisligi", "EHB_LS": "elektronik-ve-haberlesme-muhendisligi", "KOM_LS": "kontrol-ve-otomasyon-muhendisligi",
    "ROS_LS": "robotik-ve-otonom-sistemleri-muhendisligi", "CEV_LS": "cevre-muhendisligi", "HTA_LS": "harita-muhendisligi",
    "GEO_LS": "harita-muhendisligi", "INS_LS": "insaat", "IML_LS": "imalat-muhendisligi", "MAK_LS": "makine",
    "CHZ_LS": "cevher-hazirlama-muhendisligi", "JEF_LS": "jeofizik-muhendisligi", "JEO_LS": "jeoloji-muhendisligi",
    "MAD_LS": "maden-muhendisligi", "PET_LS": "petrol-ve-dogalgaz-muhendisligi", "GID_LS": "gida-muhendisligi",
    "KMM_LS": "kimya-muhendisligi", "MET_LS": "metalurji-ve-malzeme-muhendisligi", "GEM_LS": "gemi-insaati-ve-gemi-makineleri-muhendisligi",
    "DEN_LS": "gemi-ve-deniz-teknolojisi-muhendisligi", "END_LS": "endustri", "ISL_LS": "isletme-muhendisligi",
    "IBM_LS": "iklim-bilimi-ve-meteoroloji-muhendisligi", "MTO_LS": "meteoroloji-muhendisligi", "UCK_LS": "ucak-muhendisligi",
    "UZB_LS": "uzay-muhendisligi", "DUI_LS": "deniz-ulastirma-isletme-muhendisligi", "GMI_LS": "gemi-makineleri-isletme-muhendisligi",
    "TEK_LS": "tekstil-muhendisligi", "SECE_LS": "siber-guvenlik-muhendisligi", "YZVE_LS": "yapay-zeka-ve-veri-muhendisligi",
}

# Türkçe programlardaki İngilizce okutulan ortak derslerin Türkçe adları
TR = {
    "physics i": "Fizik I", "physics ii": "Fizik II", "general chemistry i": "Genel Kimya I", "general chemistry ii": "Genel Kimya II",
    "technical drawing (cad)": "Teknik Resim", "technical drawing": "Teknik Resim", "probability and statistics": "Olasılık ve İstatistik",
    "linear algebra": "Lineer Cebir", "differential equations": "Diferansiyel Denklemler", "calculus i": "Matematik I", "calculus ii": "Matematik II",
    "mathematics i": "Matematik I", "mathematics ii": "Matematik II", "thermodynamics": "Termodinamik", "statics": "Statik", "dynamics": "Dinamik",
    "strength of materials": "Mukavemet", "fluid mechanics": "Akışkanlar Mekaniği", "numerical methods": "Sayısal Yöntemler",
    "engineering mathematics": "Mühendislik Matematiği", "materials science": "Malzeme Bilimi", "occupational health and safety": "İş Sağlığı ve Güvenliği",
}
KISALTMA_HAM = {
    "müh.": "Mühendisliği", "muh.": "Mühendisliği", "haz.": "Hazırlama", "giriş": "Giriş", "uyg.": "Uygulamaları", "lab.": "Laboratuvarı",
    "sis.": "Sistemleri", "sist.": "Sistemleri", "tek.": "Teknolojisi", "yönt.": "Yöntemleri", "mak.": "Makineleri", "bilg.": "Bilgisayar",
    "malz.": "Malzeme", "kont.": "Kontrol", "elek.": "Elektronik", "işl.": "İşlemleri", "işlml.": "İşlemleri", "önc.": "Öncesi",
    "tas.": "Tasarımı", "dest.": "Destekli", "temel.": "Temelleri", "mek.": "Mekaniği", "den.": "Denetim", "ür.": "Ürünleri",
    "zeng.": "Zenginleştirme", "güven.": "Güvenliği", "ekon": "Ekonomisi", "ekon.": "Ekonomisi", "cev.": "Cevher", "trh": "Tarihi",
    "ilk": "İlkeleri", "proces.": "Processing", "process.": "Processing", "comp.": "Computer", "appl.": "Applications", "intr.": "Introduction",
    "eng.": "Engineering", "sci": "Science", "zenginlstirme": "Zenginleştirme", "yön.": "Yönetimi", "anal.": "Analizi", "hes.": "Hesaplamalı",
    "mal.": "Malzemeleri", "uyg": "Uygulamaları", "elektr.": "Elektrik", "ölç.": "Ölçme", "ölçm.": "Ölçme", "jeol.": "Jeolojisi", "kim.": "Kimyası",
}


def al(url, post=None):
    yol = os.path.join(ONBELLEK, re.sub(r"\W+", "_", url + (post or ""))[-180:])
    if not os.path.exists(yol) or os.path.getsize(yol) == 0:
        komut = ["curl", "-sS", "-m", "40", "-L", "-A", "Mozilla/5.0", "-o", yol]
        if post:
            komut += ["-X", "POST", "-d", post]
        subprocess.run(komut + [url], check=False)
    return open(yol, encoding="utf-8", errors="ignore").read() if os.path.exists(yol) else ""


def hucreler(s):
    s = re.sub(r"<script.*?</script>|<style.*?</style>", "", s, flags=re.S | re.I)
    s = re.sub(r"<(td|th|tr|br|div|p|h\d|li)[^>]*>", " | ", s, flags=re.I)
    s = html.unescape(re.sub(r"<[^>]+>", " ", s))
    return [h.strip() for h in re.sub(r"(\s*\|\s*)+", " | ", re.sub(r"\s+", " ", s)).split(" | ")]


def katla(s):
    import unicodedata
    s = s.replace("İ", "i").replace("I", "ı").lower().replace("ı", "i")
    return "".join(c for c in unicodedata.normalize("NFKD", s) if not unicodedata.combining(c))


KISALTMA = {katla(k): v for k, v in KISALTMA_HAM.items()}
_tam = None


def tam_adlar():
    """Diğer üniversitelerin (kısaltmasız) ders adları"""
    global _tam
    if _tam is None:
        _tam = set()
        for f in glob.glob(f"{CIKTI}/*/*.json"):
            if "/itu-" in f:
                continue
            for d in json.load(open(f, encoding="utf-8"))["dersler"]:
                if "." not in d["ad"] and len(d["ad"]) > 3:
                    _tam.add(d["ad"].strip())
    return _tam


def ac(ad):
    """Kısaltılmış İTÜ ders adını açar"""
    ad = re.sub(r"\s+", " ", ad.replace(".", ". ")).strip()
    if ad.lower() in TR:
        return TR[ad.lower()]
    if "." not in ad:
        return ad
    parca = [p for p in re.split(r"[\s&]+", ad) if p]
    adaylar = []
    for t in tam_adlar():
        w = t.replace("&", " ve ").split()
        if len(w) < len(parca):
            continue
        # her kısaltılmış sözcük, tam addaki sıradaki sözcüğün başı olmalı ("ve"/"ile" gibi bağlaçlar atlanabilir)
        i, tamam = 0, True
        for p in parca:
            pk = katla(p.rstrip("."))
            while i < len(w) and not katla(w[i]).startswith(pk[: max(2, len(pk) - (1 if p.endswith('.') else 0))]):
                if katla(w[i]) in ("ve", "ile", "de", "da"):
                    i += 1
                else:
                    tamam = False
                    break
            if not tamam or i >= len(w):
                tamam = False
                break
            i += 1
        if tamam and i == len(w):
            adaylar.append(t)
    if adaylar:
        return min(adaylar, key=len)
    return " ".join(KISALTMA.get(katla(p), KISALTMA.get(p.lower(), p)) for p in ad.split())


def konular(tanim):
    """Resmi ders tanımını en fazla 14 konuya böler"""
    t = re.sub(r"\s+", " ", tanim).strip(" .")
    t = re.sub(r"^[^:]{10,80}:\s*", "", t)  # "Bu kapsamda verilecek ana başlıklar: …" gibi giriş cümlesi
    parcalar = [p.strip(" .-") for p in re.split(r";|\.\s|\n", t) if p.strip(" .-")]
    if len(parcalar) < 8:
        parcalar = [p.strip(" .-") for p in re.split(r";|,|\.\s", t) if len(p.strip(" .-")) > 2]
    # çok fazla ise yan yana kısa parçalar birleştirilir
    while len(parcalar) > 14:
        i = min(range(len(parcalar) - 1), key=lambda j: len(parcalar[j]) + len(parcalar[j + 1]))
        parcalar[i:i + 2] = [parcalar[i] + ", " + parcalar[i + 1]]
    return [(i + 1, p[:1].upper() + p[1:]) for i, p in enumerate(parcalar)]


def ders_tanimi(kod):
    m = re.match(r"([A-ZÇĞİÖŞÜ]+)\s*(\d+\w*)", kod)
    if not m:
        return ""
    h = hucreler(al(f"{KOK}/DersBilgi/DersBilgiSearch?bransKodu={m.group(1)}&dersNo={m.group(2)}"))
    try:
        i = h.index("Ders Tanımı")
    except ValueError:
        return ""
    return h[i + 1] if i + 1 < len(h) else ""


def program(kod, bolum):
    liste = al(f"{KOK}/DersPlan/DersPlanlariList?PlanTipiKodu=lisans&programKodu={kod}")
    idler = sorted({int(x) for x in re.findall(r"DersPlanDetay/(\d+)", liste)})
    if not idler:
        return f"{kod}: plan yok"
    h = hucreler(al(f"{KOK}/DersPlan/DersPlanDetay/{idler[-1]}"))
    baslik = next((x for x in h if "Lisans Programı" in x), kod)
    dersler, yy = [], None
    for i, x in enumerate(h):
        m = re.match(r"^(\d)\. Yarıyıl$", x)
        if m:
            yy = int(m.group(1)); continue
        # satır: KOD | Ad | Dil | Z/S | Kredi | ...
        if yy and re.fullmatch(r"[A-ZÇĞİÖŞÜ]{2,4} \d{3}[A-Z]{0,2}", x) and i + 3 < len(h) and h[i + 3] in ("Z", "S"):
            ad = h[i + 1]
            if x.startswith(("ING ", "DAN ")) or re.search(r"(?i)\blab|laboratory|academic|writing|\beap\b|kariyer|staj|bitirme|graduation|design project|tasarım projesi", ad):
                continue
            dersler.append({"yy": yy, "kod": x, "ad": ac(ad), "tur": h[i + 3], "konular": konular(ders_tanimi(x))})
    if len(dersler) < 10:
        return f"{kod}: plan kısa"
    yol = os.path.join(CIKTI, bolum, f"itu-{kod.lower()}.json")
    os.makedirs(os.path.dirname(yol), exist_ok=True)
    json.dump({"universite": "İstanbul Teknik Üniversitesi", "program": baslik, "kaynak": f"{KOK}/DersPlan/DersPlanDetay/{idler[-1]}", "dersler": dersler},
              open(yol, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    return f"{kod} → {bolum}: {len(dersler)} ders"


if __name__ == "__main__":
    tam_adlar()
    with ThreadPoolExecutor(6) as ex:
        for s in ex.map(lambda kv: program(*kv), PROGRAMLAR.items()):
            print(s, flush=True)
