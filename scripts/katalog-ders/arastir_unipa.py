#!/usr/bin/env python3
"""
UNIPA (ubys.<okul>.edu.tr) kullanan üniversitelerden bölüm ders planı (yalnızca ders listesi; haftalık konu yok).
Kataloğa hangi derslerin gireceğini belirleyen okul sayımına katkı verir; konu başlıkları OİBS kaynaklarından gelir.

  python3 scripts/katalog-ders/arastir_unipa.py <bolum-id> "<program adı deseni (sade, regex)>"
Çıktı: /tmp/katalog-arastirma/<bolum>/unipa-<okul>.json
"""
import glob, json, os, re, sys
from concurrent.futures import ThreadPoolExecutor, as_completed
sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "mufredat"))
from arastirma import KOK  # noqa: E402
import unipa  # noqa: E402

CIKTI = "/tmp/katalog-arastirma"
AGAC = "/tmp/unipa-agac"
os.makedirs(AGAC, exist_ok=True)


def kokler():
    k = {}
    for f in glob.glob(os.path.join(KOK, "icerik/okul-mufredatlari/bilgisayar/*.json")):
        j = json.load(open(f, encoding="utf-8"))
        m = re.match(r"(https?://ubys\.[^/]+)/AIS/", j["kaynak"])
        if m:
            k[j["universite"]] = m.group(1)
    ek = os.path.join(os.path.dirname(__file__), "unipa-ek-kokler.json")
    if os.path.exists(ek):
        for u, kk in json.load(open(ek, encoding="utf-8")).items():
            k.setdefault(u, kk)
    return k


def agac(kok):
    yol = os.path.join(AGAC, re.sub(r"\W+", "_", kok) + ".json")
    if os.path.exists(yol):
        return json.load(open(yol, encoding="utf-8"))
    a = unipa.programlar(kok)
    json.dump(a, open(yol, "w", encoding="utf-8"))
    return a


def dersler(c):
    out = []
    for x in c:
        yy = x.get("SemesterNo")
        if not yy or not 1 <= yy <= 8:
            continue
        if x.get("Course"):
            out.append({"yy": yy, "kod": (x["Course"].get("Code") or "").strip(), "ad": (x["Course"].get("Name") or "").strip(), "tur": "Z", "konular": []})
        havuz = x.get("ElectivePool") or {}
        if havuz and not re.search(unipa.HAVUZ_ATLA, unipa.sade(havuz.get("Name") or "")):
            for h in havuz.get("CurriculumElectivePoolCourses") or havuz.get("ElectivePoolCourses") or []:
                k = h.get("Course") or {}
                if k.get("Name"):
                    out.append({"yy": yy, "kod": (k.get("Code") or "").strip(), "ad": k["Name"].strip(), "tur": "S", "konular": []})
    return [d for d in out if d["ad"] and not re.search(unipa.YER_TUTUCU, unipa.sade(d["ad"])) or d["tur"] == "Z"]


def okul(bolum, desen, universite, kok):
    yol = os.path.join(CIKTI, bolum, "unipa-" + re.sub(r"[^a-z0-9]+", "-", unipa.sade(universite)) + ".json")
    if os.path.exists(yol):
        return "önbellek"
    try:
        aday = unipa.program_sec(agac(kok), desen)
        if not aday:
            return "program yok"
        d, c = unipa.plan_cek(kok, aday[0])
        l = dersler(c or [])
        if len(l) < 15:
            return f"plan kısa ({len(l)})"
        os.makedirs(os.path.dirname(yol), exist_ok=True)
        json.dump({"universite": universite, "program": aday[0].get("FullAcademicProgramName") or aday[0]["Name"],
                   "kaynak": f"{kok}/AIS/OutcomeBasedLearning/Home/Index", "dersler": l}, open(yol, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
        return f"{len(l)} ders"
    except Exception as e:
        return f"hata: {e}"


if __name__ == "__main__":
    bolum, desen = sys.argv[1], sys.argv[2]
    k = kokler()
    with ThreadPoolExecutor(6) as ex:
        isler = {ex.submit(okul, bolum, desen, u, kk): u for u, kk in k.items()}
        for f in as_completed(isler):
            print(f"{isler[f]}: {f.result()}", flush=True)
