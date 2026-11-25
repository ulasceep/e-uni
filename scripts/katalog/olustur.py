#!/usr/bin/env python3
"""Üniversite ve bölüm kataloğunu üretir: src/lib/katalog.ts

Kaynak: YÖK Atlas 2025 program ve üniversite adları (kaynak/ klasörü,
github.com/FerhatCengz/TR-YOK-ATLAS-DATA-JSON). Çalıştırma: python3 scripts/katalog/olustur.py
"""
import json, re, pathlib

KOK = pathlib.Path(__file__).parent
CIKTI = KOK.parent.parent / "src" / "lib" / "katalog.ts"

def oku(ad):
    return [x["value"].strip() for x in json.load(open(KOK / "kaynak" / ad, encoding="utf-8"))]

TR = str.maketrans({"ç": "c", "ğ": "g", "ı": "i", "ö": "o", "ş": "s", "ü": "u", "â": "a", "î": "i", "û": "u", "İ": "i", "Ç": "c", "Ğ": "g", "Ö": "o", "Ş": "s", "Ü": "u", "Â": "a"})

def slug(s):
    s = s.translate(TR).lower()
    return re.sub(r"[^a-z0-9]+", "-", s).strip("-")

def tr_kucuk(s):
    return s.replace("I", "ı").replace("İ", "i").lower()

def tr_buyuk_ilk(w):
    if not w:
        return w
    ilk = w[0]
    ilk = {"i": "İ", "ı": "I"}.get(ilk, ilk.upper())
    return ilk + w[1:]

KISALTMA = {"TOBB", "TED", "MEF", "KTO", "OSTİM", "SANKO"}
KUCUK_KAL = {"ve"}

def baslik(s):
    s = re.sub(r"\s+", " ", s.strip())
    kelimeler = []
    for w in s.split(" "):
        if w in KISALTMA:
            kelimeler.append("OSTİM" if w == "OSTİM" else w)
            continue
        parcalar = []
        for i, p in enumerate(w.split("-")):
            k = tr_kucuk(p)
            if k in KUCUK_KAL:
                parcalar.append(k)
            elif i > 0 and k in {"i"}:  # Bezm-i Âlem
                parcalar.append(k)
            else:
                parcalar.append(tr_buyuk_ilk(k))
        kelimeler.append("-".join(parcalar))
    return " ".join(kelimeler)

# ---------------- Üniversiteler ----------------
KKTC = {"ADA KENT", "AKDENİZ KARPAZ", "ARKIN YARATICI SANATLAR VE TASARIM", "BAHÇEŞEHİR KIBRIS", "DOĞU AKDENİZ", "GİRNE AMERİKAN",
        "GİRNE", "KIBRIS AMERİKAN", "KIBRIS BATI", "KIBRIS İLİM", "KIBRIS SAĞLIK VE TOPLUM BİLİMLERİ", "LEFKE AVRUPA",
        "RAUF DENKTAŞ", "ULUSLARARASI FİNAL", "ULUSLARARASI KIBRIS", "YAKIN DOĞU"}
YURTDISI = {"AZERBAYCAN DEVLET PEDAGOJİ", "AZERBAYCAN DİLLER", "AZERBAYCAN TIP", "BAKÜ DEVLET", "HOCA AHMET YESEVİ ULUSLARARASI TÜRK-KAZAK",
            "KIRGIZİSTAN-TÜRKİYE MANAS", "ULUSLARARASI SARAYBOSNA", "ULUSLARARASI BALKAN"}

unis = []
gorulen = set()
for u in oku("university.json"):
    if u in gorulen:
        continue
    gorulen.add(u)
    kok = re.sub(r"\s*ÜNİVERSİTESİ$", "", u)
    grup = "kktc" if kok in KKTC else "yurtdisi" if kok in YURTDISI else "turkiye"
    unis.append({"ad": baslik(u), "grup": grup})
# YÖK Atlas listesinde yer almayan ama öğrencisi olan kurumlar (kendi sınavıyla öğrenci alanlar, yeni kurulanlar, KKTC kampüsleri)
EK_UNIVERSITELER = [
    ("Milli Savunma Üniversitesi", "turkiye"),
    ("Jandarma ve Sahil Güvenlik Akademisi", "turkiye"),
    ("Polis Akademisi", "turkiye"),
    ("Türk-Japon Bilim ve Teknoloji Üniversitesi", "turkiye"),
    ("Kıbrıs Sosyal Bilimler Üniversitesi", "kktc"),
    ("Orta Doğu Teknik Üniversitesi Kuzey Kıbrıs Kampusu", "kktc"),
    ("İstanbul Teknik Üniversitesi KKTC Eğitim-Araştırma Yerleşkeleri", "kktc"),
]
mevcut = {u["ad"] for u in unis}
for ad, grup in EK_UNIVERSITELER:
    if ad not in mevcut:
        unis.append({"ad": ad, "grup": grup})
unis.sort(key=lambda x: x["ad"].translate(TR).lower())

# ---------------- Bölümler ----------------
EK = re.compile(r"\s*\((Fakülte|Yüksekokul|M\.T\.O\.K\.|Açıköğretim)\)\s*$")
lisans = oku("lisans.json")
onlisans = oku("on-lisans.json")

# YÖK Atlas lisans listesi puan türüne göre sıralı gelir: SAY → EA → SÖZ → DİL → özel yetenek
sinirlar = [("lisans-say", "Zootekni"), ("lisans-ea", "Yönetim Bilişim Sistemleri"), ("lisans-soz", "Zaza Dili ve Edebiyatı"), ("lisans-dil", "Yunan Dili ve Edebiyatı")]
def lisans_alani(i):
    for alan, son in sinirlar:
        if i <= lisans.index(son):
            return alan
    return "lisans-oy"

ESKI = {"Bilgisayar Mühendisliği": "bilgisayar", "Elektrik-Elektronik Mühendisliği": "elektrik-elektronik", "Makine Mühendisliği": "makine",
        "Endüstri Mühendisliği": "endustri", "İnşaat Mühendisliği": "insaat"}

def ikon(ad):
    kurallar = [("Öğretmenliği", "✎"), ("Mühendisliği", "⚙"), ("Hemşirelik", "✚"), ("Tıp", "✚"), ("Diş", "✚"), ("Eczacılık", "✚"), ("Sağlık", "✚"),
                ("Fizyoterapi", "✚"), ("Ebelik", "✚"), ("Veteriner", "✚"), ("Dili", "❝"), ("Tercüman", "❝"), ("Edebiyat", "❝"), ("Hukuk", "⚖"), ("Adalet", "⚖"),
                ("Mimar", "▲"), ("Tasarım", "✦"), ("Sanat", "✦"), ("Müzik", "♪"), ("Bilgisayar", "⌨"), ("Yazılım", "⌨"), ("Bilişim", "⌨"), ("Yapay Zek", "⌨"),
                ("Web", "⌨"), ("Siber", "⌨"), ("İşletme", "▦"), ("Ekonomi", "▦"), ("İktisat", "▦"), ("Muhasebe", "▦"), ("Finans", "▦"), ("Bankacılık", "▦"),
                ("Turizm", "✈"), ("Pilotaj", "✈"), ("Havacılık", "✈"), ("Uçak", "✈"), ("Tarih", "⌛"), ("Arkeoloji", "⌛"), ("Tarım", "❀"), ("Ziraat", "❀"),
                ("Bitki", "❀"), ("Gıda", "❀"), ("Spor", "◎"), ("Antrenör", "◎"), ("Matematik", "∑"), ("İstatistik", "∑"), ("Fizik", "⚛"), ("Kimya", "⚗"),
                ("Biyoloji", "❦"), ("Psikoloji", "☺"), ("İletişim", "☏"), ("Medya", "☏"), ("Gazetecilik", "☏")]
    for k, i in kurallar:
        if k in ad:
            return i
    return "◆"

bolumler = []
idler = set()
def ekle(ad, alan, duzey):
    taban = EK.sub("", ad).strip()
    bid = ESKI.get(taban) if duzey == "lisans" and taban in ESKI else slug(taban) + ("-onlisans" if duzey == "onlisans" else "")
    if bid in idler:
        return
    idler.add(bid)
    bolumler.append({"id": bid, "fakulteId": alan, "ad": taban, "ikon": ikon(taban), "duzey": duzey})

for i, ad in enumerate(lisans):
    ekle(ad, lisans_alani(i), "lisans")
# YÖK Atlas listesinde bulunmayan bazı özel yetenek programları
for ad in ["Müzik Öğretmenliği", "Resim-İş Öğretmenliği", "Resim", "Heykel", "Seramik", "Tiyatro"]:
    ekle(ad, "lisans-oy", "lisans")
# Kendi sınavıyla öğrenci alan kurumların programları
for ad in ["Güvenlik Bilimleri"]:
    ekle(ad, "lisans-ea", "lisans")
for ad in onlisans:
    ekle(ad, "onlisans", "onlisans")
# Listede bulunamayan programlar için yer tutucular: öğrenci "Bölümüm listede yok" deyip adını yazar,
# yönetim panelindeki istek listesinden kataloğa eklenir.
bolumler.append({"id": "diger-lisans", "fakulteId": "lisans-ea", "ad": "Diğer lisans programı", "ikon": "◇", "duzey": "lisans"})
bolumler.append({"id": "diger-onlisans", "fakulteId": "onlisans", "ad": "Diğer önlisans programı", "ikon": "◇", "duzey": "onlisans"})

bolumler.sort(key=lambda b: (b["fakulteId"], b["ad"].translate(TR).lower()))
alanlar = [
    ("lisans-say", "Lisans · Sayısal", "Mühendislik, sağlık, fen ve tarım bilimleri (4-6 yıl)"),
    ("lisans-ea", "Lisans · Eşit Ağırlık", "Hukuk, iktisat, işletme, eğitim ve sosyal bilimler (4 yıl)"),
    ("lisans-soz", "Lisans · Sözel", "Edebiyat, tarih, iletişim ve ilahiyat (4 yıl)"),
    ("lisans-dil", "Lisans · Dil", "Yabancı dil, edebiyat ve mütercim-tercümanlık (4 yıl)"),
    ("lisans-oy", "Lisans · Özel Yetenek", "Müzik, güzel sanatlar ve sahne sanatları (4 yıl)"),
    ("onlisans", "Önlisans (2 yıllık)", "Meslek yüksekokulu programları"),
]

def js(o):
    return json.dumps(o, ensure_ascii=False)

satirlar = [
    "// OTOMATİK ÜRETİLDİ: scripts/katalog/olustur.py — elle düzenlemeyin.",
    "// Kaynak: YÖK Atlas 2025 üniversite ve program adları.",
    'import type { Bolum, Fakulte } from "./tipler";',
    "",
    "export type Universite = { ad: string; grup: \"turkiye\" | \"kktc\" | \"yurtdisi\" };",
    "",
    "export const alanlar: Fakulte[] = [",
    *[f"  {{ id: {js(a)}, ad: {js(b)}, aciklama: {js(c)} }}," for a, b, c in alanlar],
    "];",
    "",
    "export const katalogBolumleri: Bolum[] = [",
    *[f"  {{ id: {js(b['id'])}, fakulteId: {js(b['fakulteId'])}, ad: {js(b['ad'])}, ikon: {js(b['ikon'])}, duzey: {js(b['duzey'])} }}," for b in bolumler],
    "];",
    "",
    "export const universiteler: Universite[] = [",
    *[f"  {{ ad: {js(u['ad'])}, grup: {js(u['grup'])} }}," for u in unis],
    "];",
    "",
]
CIKTI.write_text("\n".join(satirlar), encoding="utf-8")
print(f"{len(unis)} üniversite, {len(bolumler)} bölüm ({sum(b['duzey']=='lisans' for b in bolumler)} lisans, {sum(b['duzey']=='onlisans' for b in bolumler)} önlisans) → {CIKTI}")
