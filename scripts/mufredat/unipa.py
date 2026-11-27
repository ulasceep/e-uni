#!/usr/bin/env python3
"""
UNIPA "Eğitim Kataloğu / Bologna" (ebs.<okul>.edu.tr, ubys.<okul>.edu.tr) kullanan üniversitelerden
bölüm ders planını resmi sistemin kendi veri servisinden çeker.

  python3 scripts/mufredat/unipa.py <kök-adres> "<Üniversite adı (katalogdaki gibi)>" <kısa-ad> [program-adı-deseni]

Servisler (sitenin kendi sayfasının kullandığı uçlar):
  POST /AIS/Common/Helper/GetUnitProgramDataSource           → birim/program ağacı
  POST /AIS/OutcomeBasedLearning/Home/SearchCurriculumDetail → programın öğretim planı (dersler + seçmeli havuzları)
"""
import json, re, subprocess, sys, os
sys.path.insert(0, os.path.dirname(__file__))
from arastirma import plan_yaz, kucuk
from oibs import baslik

LISANS = 10602


def post(url, govde):
    r = subprocess.run(["curl", "-sS", "-m", "90", "-L", "-X", "POST", "-H", "Content-Type: application/json",
                        "-A", "Mozilla/5.0 (X11; Linux x86_64) e-uni-mufredat", "-d", json.dumps(govde), url],
                       capture_output=True, text=True)
    return json.loads(r.stdout)


def kok_bul(kok):
    """ebs.<okul> çoğu zaman ubys.<okul>'a yönlenir; son adresi döndürür"""
    r = subprocess.run(["curl", "-sS", "-m", "30", "-L", "-o", "/dev/null", "-w", "%{url_effective}", kok], capture_output=True, text=True)
    m = re.match(r"(https?://[^/]+)", r.stdout or kok)
    return m.group(1) if m else kok.rstrip("/")


def programlar(kok):
    return post(f"{kok}/AIS/Common/Helper/GetUnitProgramDataSource",
                {"criter": {"DontUsePrivilage": True, "GetOnlyActiveForBologna": True, "ShowOnlyUnitSingleProgram": True}})


def sade(s):
    return kucuk(s or "").translate(str.maketrans("üğşçö", "ugsco"))


def program_sec(agac, desen=r"^bilgisayar muhendisligi\b"):
    """Bölümün lisans programları: programın adı ya da bağlı olduğu bölüm desene uyar (ör. ÇOMÜ'de program adı
    "Lisans - Normal Öğretim", bölüm "Bilgisayar Mühendisliği Bölümü"). Türkçe, birinci öğretim olan önce gelir."""
    by = {x["tId"]: x for x in agac}
    aday = []
    for x in agac:
        if not x.get("IsAcademicProgram"):
            continue
        ad, ust = sade(x["Name"]), sade(by.get(x.get("tParentId"), {}).get("Name"))
        derece = x.get("EducationQualificatinDegree")
        if derece in (10603, 10604, 10605) or re.search(r"lisansustu|yuksek lisans|tezli|doktora|onlisans|enstitu", ad + " " + sade(x.get("FullAcademicProgramName"))):
            continue
        if derece not in (10601, 10602, None):
            continue
        if not (re.search(desen, ad) or (re.search(desen, ust) and re.search(r"^lisans|normal ogretim|^bilgisayar", ad))):
            continue
        if re.search(r"ikinci ogretim|\(i\.?o\.?\)|\bio\b|uzaktan", ad):
            continue
        aday.append(x)
    aday.sort(key=lambda x: (x.get("EducationQualificatinDegree") != LISANS, bool(re.search(r"ingilizce|english|\(ing", sade(x["Name"]))), len(x["Name"])))
    return aday


def plan_cek(kok, prog):
    v = post(f"{kok}/AIS/OutcomeBasedLearning/Home/SearchCurriculumDetail",
             {"apid": prog["AcademicProgramId"], "apIdStr": prog["EncryptedAcademicProgramId"], "curId": None, "curIdStr": ""})
    detay = v.get("CurriculumDetails") or []
    if not detay:
        return None, None
    d = detay[0]
    return d, d.get("CurriculumCources") or []


YER_TUTUCU = r"seçmeli|secmeli|elective|yabancı dil|yabanci dil|foreign language|ingilizce|english|almanca|fransızca"
HAVUZ_AL = r"teknik|bölüm|bolum|alan|mesleki|meslek|department|technical|program"
HAVUZ_ATLA = r"yabancı|yabanci|sosyal|serbest|üniversite|universite|ortak|kültür|kultur|foreign|social|free|non-?technical|beden|güzel sanat"


def ad_anahtari(ad):
    """Aynı dersin farklı kodlu sürümlerini tek saymak için ("Java - I" = "Java I", "İleri Sql" = "İleri SQL")"""
    k = re.sub(r"[\s\-_.]+", " ", kucuk(ad)).strip()
    return re.sub(r" (1|i)$", " i", re.sub(r" (2|ii)$", " ii", k))


def onek(kod):
    m = re.match(r"[A-Za-zÇĞİÖŞÜçğıöşü]+", kod.strip())
    return kucuk(m.group(0)) if m else ""


def satirlar(dersler):
    zorunlu, secmeli, goruldu, adlar = [], [], set(), set()
    for c in dersler:
        yy = c.get("SemesterNo")
        if not yy or not 1 <= yy <= 8:
            continue
        if c.get("Course"):
            k = c["Course"]
            kod, ad = (k.get("Code") or "").strip(), (k.get("Name") or "").strip()
            if not kod or not ad or (kod, ad) in goruldu:
                continue
            goruldu.add((kod, ad)); adlar.add(ad_anahtari(ad))
            zorunlu.append((yy, kod, baslik(ad), "Z"))
        elif c.get("ElectivePool"):
            h = c["ElectivePool"]
            hn = kucuk(h.get("Name") or "")
            if re.search(HAVUZ_ATLA, hn) or not re.search(HAVUZ_AL, hn):
                continue
            for pc in h.get("ElectivePoolCourses") or []:
                k = pc.get("Course") or pc
                kod, ad = (k.get("Code") or "").strip(), (k.get("Name") or "").strip()
                ad = re.sub(r"\s*\(\s*(TS|BS|TSD|AS)\s*-?\s*\d*\s*\)\s*$", "", ad, flags=re.I).strip()
                if not kod or not ad or (kod, ad) in goruldu or ad_anahtari(ad) in adlar or re.search(YER_TUTUCU, kucuk(ad)):
                    continue
                goruldu.add((kod, ad)); adlar.add(ad_anahtari(ad))
                secmeli.append((yy, kod, baslik(ad), "S"))
    # Seçmeli havuzlarına çoğu okulda kampüsün tüm dersleri girer: yalnızca bölümün kendi ders kodlarıyla
    # (zorunlu derslerde en az 3 kez geçen önek, ör. BİL/BLM/CENG) açılan seçmeliler alınır
    from collections import Counter
    say = Counter(onek(k) for _, k, _, _ in zorunlu)
    bolum_onekleri = {o for o, n in say.items() if n >= 3 and o not in ("tdi", "ati", "ata", "tur", "yd", "isg", "mat", "fiz", "kim")}
    secmeli = [x for x in secmeli if onek(x[1]) in bolum_onekleri]
    return zorunlu + secmeli


def calistir(kok, universite, kisa, desen=None, bolum="bilgisayar"):
    kok = kok_bul(kok)
    liste = program_sec(programlar(kok), desen or r"^bilgisayar muhendisligi\b")
    if not liste:
        print(f"✗ {universite}: lisans programı bulunamadı ({kok})")
        return None
    for prog in liste:
        detay, dersler = plan_cek(kok, prog)
        if not dersler:
            continue
        s = satirlar(dersler)
        if len({x[0] for x in s}) < 8 or len(s) < 20:
            print(f"… {universite}: {prog['Name']} planı eksik ({len(s)} ders), sıradaki deneniyor")
            continue
        plan = detay.get("Name") or None
        return plan_yaz(kisa, universite, prog["Name"], f"{kok}/AIS/OutcomeBasedLearning/Home/Index", plan, s, bolum)
    print(f"✗ {universite}: plan alınamadı ({kok})")
    return None


if __name__ == "__main__":
    calistir(*sys.argv[1:])
