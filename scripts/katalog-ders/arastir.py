#!/usr/bin/env python3
"""
Bir bölümün ders kataloğu için üniversitelerin RESMİ Bologna sistemlerinden ders planı + haftalık konu toplar
(geliştirici aracı; site bunu kullanmaz).

  python3 scripts/katalog-ders/arastir.py <bolum-id> "<program adı deseni (sade, regex)>" [--en-fazla 40]

Kaynak: Proliz OİBS kullanan üniversiteler (Bilgisayar Mühendisliği araştırmasında bulunan adresler).
  progCourses.aspx?curSunit=…        → programın ders planı (yarıyıl, kod, ad, zorunlu/seçmeli, ders kimliği)
  progCourseDetails.aspx?curCourse=… → dersin "Ders Konuları" tablosu (hafta hafta konu)
Çıktı: /tmp/katalog-arastirma/<bolum>/<okul>.json (ham, kaynak adresli). Birleştirme: birlestir.py
"""
import glob, html, json, os, re, sys
from concurrent.futures import ThreadPoolExecutor, as_completed
sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "mufredat"))
from arastirma import KOK, indir  # noqa: E402
from oibs import programlar, sade, plan_ayristir  # noqa: E402

CIKTI = "/tmp/katalog-arastirma"


def oibs_kokleri():
    """Bilgisayar Mühendisliği planlarından OİBS kullanan üniversitelerin kök adresleri"""
    kokler = {}
    for f in glob.glob(os.path.join(KOK, "icerik/okul-mufredatlari/bilgisayar/*.json")):
        j = json.load(open(f, encoding="utf-8"))
        m = re.match(r"(https?://[^/]+)/oibs/", j["kaynak"])
        if m:
            kokler[j["universite"]] = m.group(1)
    # Tüm üniversitelerin alan adlarında yoklanarak bulunan ek OİBS adresleri (scripts/katalog-ders/oibs-ek-kokler.json)
    ek = os.path.join(os.path.dirname(__file__), "oibs-ek-kokler.json")
    if os.path.exists(ek):
        for u, k in json.load(open(ek, encoding="utf-8")).items():
            kokler.setdefault(u, k)
    return kokler


def hucreler_kimlikli(url):
    """progCourses sayfasının hücreleri; ders satırlarının başına '§<ders kimliği>§' hücresi eklenir"""
    s = open(indir(url), encoding="utf-8", errors="ignore").read()
    s = re.sub(r"<script.*?</script>|<style.*?</style>", "", s, flags=re.S | re.I)
    parcalar = re.split(r"(<tr\b[^>]*>)", s, flags=re.I)
    for i in range(1, len(parcalar) - 1, 2):
        m = re.search(r"prolizOpenCourseDetails\((\d+)\)", parcalar[i + 1].split("</tr>")[0])
        if m:
            parcalar[i] += f"<td>§{m.group(1)}§</td>"
    s = "".join(parcalar)
    s = re.sub(r"<(td|th|tr|br|div|span|option|h\d)[^>]*>", " | ", s, flags=re.I)
    s = html.unescape(re.sub(r"<[^>]+>", " ", s))
    return [h.strip() for h in re.sub(r"(\s*\|\s*)+", " | ", re.sub(r"\s+", " ", s)).split(" | ")]


def plan_kimlikli(h):
    """plan_ayristir sonucunu ders kimliğiyle eşler (kimlik, satırın kod hücresinden hemen önce gelir)"""
    kimlik_once = {}
    son = None
    for x in h:
        m = re.fullmatch(r"§(\d+)§", x)
        if m:
            son = m.group(1)
        elif son and x:
            kimlik_once.setdefault(x, son)
            son = None
    temiz = [x for x in h if not re.fullmatch(r"§\d+§", x)]
    return [(yy, kod, ad, tur, kimlik_once.get(kod)) for yy, kod, ad, tur in plan_ayristir(temiz)]


def konular(kok, kimlik):
    """Dersin hafta hafta konuları [(hafta, konu)] (ara sınav/final haftaları hariç); sayfa okunamazsa boş"""
    try:
        return _konular(kok, kimlik)
    except Exception:
        return []


def _konular(kok, kimlik):
    s = open(indir(f"{kok}/oibs/bologna/progCourseDetails.aspx?curCourse={kimlik}&lang=tr"), encoding="utf-8", errors="ignore").read()
    s = re.sub(r"<script.*?</script>|<style.*?</style>", "", s, flags=re.S | re.I)
    s = re.sub(r"<(td|th|tr|br|div|p)[^>]*>", " | ", s, flags=re.I)
    s = html.unescape(re.sub(r"<[^>]+>", " ", s))
    h = [x.strip() for x in re.sub(r"(\s*\|\s*)+", " | ", re.sub(r"\s+", " ", s)).split(" | ")]
    try:
        i = next(j for j in range(len(h) - 3) if h[j] == "Ders Konuları" and h[j + 1] == "Hafta")
    except StopIteration:
        return []
    out, j = [], i + 2
    while j < len(h) and h[j] in ("Konu", "Ön Hazırlık", "Dökümanlar", "Dokümanlar"):
        j += 1
    beklenen = 1
    while j < len(h) - 1:
        if h[j] == str(beklenen):
            konu = h[j + 1]
            if not re.fullmatch(r"\d{1,2}", konu):
                out.append((beklenen, konu))
            beklenen += 1
            j += 2
            if beklenen > 16:
                break
        else:
            j += 1
            if j - i > 400:
                break
    return [(w, k) for w, k in out if not re.search(r"ara ?sınav|arasınav|vize|final|yarıyıl sonu|genel sınav|midterm|bütünleme", k, re.I) and len(k) > 2]


def okul_isle(bolum, desen, universite, kok):
    try:
        return _okul_isle(bolum, desen, universite, kok)
    except Exception as e:
        return None, f"hata: {e}"


def _okul_isle(bolum, desen, universite, kok):
    yol = os.path.join(CIKTI, bolum, re.sub(r"[^a-z0-9]+", "-", sade(universite)) + ".json")
    if os.path.exists(yol):
        return yol, "önbellek"
    try:
        aday = [(sunit, ad) for _, sunit, ad in programlar(kok) if re.search(desen, sade(ad))]
    except Exception as e:
        return None, f"program listesi okunamadı: {e}"
    # normal öğretim, Türkçe; birden çok varsa ilk
    aday.sort(key=lambda x: (bool(re.search(r"ikinci|ii\. ?ogretim|ingilizce|english|uolp|mtok", sade(x[1]))), len(x[1])))
    if not aday:
        return None, "program yok"
    sunit, program = aday[0]
    url = f"{kok}/oibs/bologna/progCourses.aspx?lang=tr&curSunit={sunit}"
    plan = plan_kimlikli(hucreler_kimlikli(url))
    if len(plan) < 15:
        return None, f"plan kısa ({len(plan)})"
    dersler = []
    for yy, kod, ad, tur, kimlik in plan:
        dersler.append({"yy": yy, "kod": kod, "ad": ad, "tur": tur, "konular": konular(kok, kimlik) if kimlik else []})
    os.makedirs(os.path.dirname(yol), exist_ok=True)
    json.dump({"universite": universite, "program": program, "kaynak": url, "dersler": dersler}, open(yol, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    return yol, f"{len(dersler)} ders"


if __name__ == "__main__":
    bolum, desen = sys.argv[1], sys.argv[2]
    kokler = oibs_kokleri()
    with ThreadPoolExecutor(10) as ex:
        isler = {ex.submit(okul_isle, bolum, desen, uni, kok): uni for uni, kok in kokler.items()}
        for f in as_completed(isler):
            print(f"{isler[f]}: {f.result()[1]}", flush=True)
