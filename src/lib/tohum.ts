import type { Bolum, Ders, Fakulte, Mufredat } from "./tipler";

export const fakulteler: Fakulte[] = [
  { id: "muhendislik", ad: "Mühendislik Fakültesi", aciklama: "Bilgisayar, Elektrik-Elektronik, Makine, Endüstri ve İnşaat mühendisliği." },
];

export const bolumler: Bolum[] = [
  { id: "bilgisayar", fakulteId: "muhendislik", ad: "Bilgisayar Mühendisliği", ikon: "⌨" },
  { id: "elektrik-elektronik", fakulteId: "muhendislik", ad: "Elektrik-Elektronik Mühendisliği", ikon: "⚡" },
  { id: "makine", fakulteId: "muhendislik", ad: "Makine Mühendisliği", ikon: "⚙" },
  { id: "endustri", fakulteId: "muhendislik", ad: "Endüstri Mühendisliği", ikon: "▦" },
  { id: "insaat", fakulteId: "muhendislik", ad: "İnşaat Mühendisliği", ikon: "▲" },
];

const d = (
  bolumId: string, id: string, kod: string, ad: string, sinif: number, donem: "Güz" | "Bahar", konuBasliklari: string[],
): Ders => ({ id, bolumId, kod, ad, sinif, donem, konuBasliklari });

// Ortak 1. sınıf dersleri her bölüme eklenir
const ortak = (b: string, k: string): Ders[] => [
  d(b, `${b}-matematik-1`, `${k}101`, "Matematik I (Calculus I)", 1, "Güz",
    ["Fonksiyonlar", "Limit ve süreklilik", "Türev tanımı", "Türev kuralları", "Zincir kuralı", "Türev uygulamaları", "Belirsiz integral", "Belirli integral", "İntegral teknikleri", "İntegral uygulamaları"]),
  d(b, `${b}-fizik-1`, `${k}103`, "Fizik I (Mekanik)", 1, "Güz",
    ["Vektörler", "Tek boyutta hareket", "İki boyutta hareket", "Newton yasaları", "İş ve enerji", "Momentum", "Dönme hareketi", "Açısal momentum", "Denge", "Kütle çekimi"]),
  d(b, `${b}-matematik-2`, `${k}102`, "Matematik II (Calculus II)", 1, "Bahar",
    ["Diziler ve seriler", "Kuvvet serileri", "Taylor serisi", "Çok değişkenli fonksiyonlar", "Kısmi türev", "Gradyan", "Çok katlı integraller", "Kutupsal koordinatlar"]),
  d(b, `${b}-lineer-cebir`, `${k}104`, "Lineer Cebir", 1, "Bahar",
    ["Lineer denklem sistemleri", "Matrisler", "Determinant", "Vektör uzayları", "Lineer bağımsızlık", "Lineer dönüşümler", "Özdeğer ve özvektör", "Köşegenleştirme"]),
];

export const dersler: Ders[] = [
  ...ortak("bilgisayar", "MAT"),
  d("bilgisayar", "programlamaya-giris", "BIL101", "Programlamaya Giriş", 1, "Güz",
    ["Algoritma kavramı", "Değişkenler ve veri tipleri", "Koşullar", "Döngüler", "Fonksiyonlar", "Diziler", "Stringler", "Pointer'lar", "Struct", "Dosya işlemleri"]),
  d("bilgisayar", "veri-yapilari", "BIL203", "Veri Yapıları", 2, "Güz",
    ["Algoritma analizi ve Big-O", "Diziler", "Bağlı listeler", "Yığın (Stack)", "Kuyruk (Queue)", "Özyineleme", "Ağaçlar", "İkili arama ağacı", "AVL ağaçları", "Heap", "Hash tabloları", "Graflar", "Graf gezinme (BFS/DFS)", "Sıralama algoritmaları"]),
  d("bilgisayar", "ayrik-matematik", "BIL201", "Ayrık Matematik", 2, "Güz",
    ["Önermeler mantığı", "Yüklem mantığı", "İspat yöntemleri", "Kümeler", "Fonksiyonlar", "Tümevarım", "Sayma", "Permütasyon-kombinasyon", "Bağıntılar", "Graf teorisi"]),
  d("bilgisayar", "nesneye-yonelik", "BIL204", "Nesneye Yönelik Programlama", 2, "Bahar",
    ["Sınıf ve nesne", "Kapsülleme", "Kalıtım", "Çok biçimlilik", "Soyut sınıflar", "Arayüzler", "İstisna yönetimi", "Generic yapılar", "Koleksiyonlar", "Tasarım desenleri"]),
  d("bilgisayar", "algoritmalar", "BIL301", "Algoritma Analizi", 3, "Güz",
    ["Asimptotik notasyon", "Böl ve fethet", "Master teoremi", "Dinamik programlama", "Açgözlü algoritmalar", "Graf algoritmaları", "En kısa yol", "Minimum yayılan ağaç", "NP-tamlık"]),
  d("bilgisayar", "isletim-sistemleri", "BIL303", "İşletim Sistemleri", 3, "Güz",
    ["İşletim sistemi yapısı", "Prosesler", "Thread'ler", "CPU zamanlama", "Senkronizasyon", "Deadlock", "Bellek yönetimi", "Sanal bellek", "Dosya sistemleri"]),
  d("bilgisayar", "veritabani", "BIL304", "Veritabanı Yönetim Sistemleri", 3, "Bahar",
    ["Veri modelleri", "ER diyagramları", "İlişkisel model", "İlişkisel cebir", "SQL temelleri", "Join ve alt sorgular", "Normalizasyon", "İndeksleme", "Transaction ve ACID"]),

  ...ortak("elektrik-elektronik", "MAT"),
  d("elektrik-elektronik", "devre-analizi-1", "EEM201", "Devre Analizi I", 2, "Güz",
    ["Temel kavramlar", "Ohm ve Kirchhoff yasaları", "Düğüm gerilimleri", "Çevre akımları", "Thevenin-Norton", "Süperpozisyon", "Kondansatör ve bobin", "RC ve RL devreleri", "RLC devreleri"]),
  d("elektrik-elektronik", "elektronik-1", "EEM203", "Elektronik I", 2, "Güz",
    ["Yarı iletkenler", "Diyotlar", "Diyot uygulamaları", "BJT", "BJT kutuplama", "FET", "Küçük sinyal analizi", "Yükselteçler"]),
  d("elektrik-elektronik", "sinyaller-sistemler", "EEM204", "Sinyaller ve Sistemler", 2, "Bahar",
    ["Sinyal türleri", "Sistem özellikleri", "LTI sistemler", "Konvolüsyon", "Fourier serisi", "Fourier dönüşümü", "Laplace dönüşümü", "Örnekleme"]),
  d("elektrik-elektronik", "elektromanyetik", "EEM301", "Elektromanyetik Alan Teorisi", 3, "Güz",
    ["Vektör analizi", "Coulomb yasası", "Gauss yasası", "Elektrik potansiyel", "Dielektrikler", "Manyetostatik", "Biot-Savart", "Maxwell denklemleri"]),

  ...ortak("makine", "MAT"),
  d("makine", "statik", "MAK201", "Statik", 2, "Güz",
    ["Kuvvet sistemleri", "Moment", "Denge", "Kafes sistemler", "Çerçeveler", "Sürtünme", "Ağırlık merkezi", "Atalet momenti"]),
  d("makine", "dinamik", "MAK202", "Dinamik", 2, "Bahar",
    ["Parçacık kinematiği", "Parçacık kinetiği", "İş-enerji", "İmpuls-momentum", "Rijit cisim kinematiği", "Rijit cisim kinetiği"]),
  d("makine", "termodinamik-1", "MAK203", "Termodinamik I", 2, "Güz",
    ["Temel kavramlar", "Saf maddeler", "Enerji ve iş", "Birinci yasa - kapalı sistem", "Birinci yasa - açık sistem", "İkinci yasa", "Entropi", "Çevrimler"]),
  d("makine", "mukavemet", "MAK204", "Mukavemet", 2, "Bahar",
    ["Gerilme", "Şekil değiştirme", "Eksenel yükleme", "Burulma", "Eğilme", "Kesme", "Gerilme dönüşümü", "Burkulma"]),

  ...ortak("endustri", "MAT"),
  d("endustri", "olasilik", "END201", "Olasılık", 2, "Güz",
    ["Olasılık aksiyomları", "Koşullu olasılık", "Bayes teoremi", "Rastgele değişkenler", "Kesikli dağılımlar", "Sürekli dağılımlar", "Beklenen değer", "Ortak dağılımlar"]),
  d("endustri", "yoneylem-1", "END301", "Yöneylem Araştırması I", 3, "Güz",
    ["Modelleme", "Grafik çözüm", "Simpleks yöntemi", "İki aşamalı yöntem", "Dualite", "Duyarlılık analizi", "Ulaştırma problemi", "Atama problemi"]),
  d("endustri", "uretim-planlama", "END302", "Üretim Planlama ve Kontrol", 3, "Bahar",
    ["Talep tahmini", "Toplu planlama", "MRP", "Stok kontrol", "EOQ modelleri", "Çizelgeleme", "Kapasite planlama"]),

  ...ortak("insaat", "MAT"),
  d("insaat", "yapi-statigi", "INS301", "Yapı Statiği I", 3, "Güz",
    ["İzostatik sistemler", "Kesit tesirleri", "Kafes sistemler", "Üç mafsallı sistemler", "Tesir çizgileri", "Virtüel iş", "Deplasman hesabı"]),
  d("insaat", "zemin-mekanigi", "INS302", "Zemin Mekaniği", 3, "Bahar",
    ["Zemin özellikleri", "Sınıflandırma", "Kompaksiyon", "Permeabilite", "Efektif gerilme", "Konsolidasyon", "Kayma direnci"]),
  d("insaat", "akiskanlar-mekanigi", "INS204", "Akışkanlar Mekaniği", 2, "Bahar",
    ["Akışkan özellikleri", "Hidrostatik", "Kaldırma kuvveti", "Akışkan kinematiği", "Bernoulli", "Momentum denklemi", "Boyut analizi", "Boru akımları"]),
];

// AI anahtarı olmadan da site dolu görünsün diye hazır örnek müfredat
export const ornekMufredatlar: Mufredat[] = [
  {
    dersId: "veri-yapilari",
    kaynak: "ornek",
    olusturulma: "2026-11-23T00:00:00.000Z",
    haftalar: [
      { hafta: 1, baslik: "Giriş ve Algoritma Analizi", altKonular: ["Veri yapısı kavramı", "Zaman/alan karmaşıklığı", "Big-O, Ω, Θ"], ogrenmeHedefleri: ["Bir algoritmanın karmaşıklığını hesaplayabilmek"] },
      { hafta: 2, baslik: "Diziler", altKonular: ["Statik/dinamik diziler", "Çok boyutlu diziler", "Amortize analiz"], ogrenmeHedefleri: ["Dinamik dizi büyütme maliyetini açıklayabilmek"] },
      { hafta: 3, baslik: "Bağlı Listeler", altKonular: ["Tek yönlü", "Çift yönlü", "Dairesel liste"], ogrenmeHedefleri: ["Ekleme/silme işlemlerini kodlayabilmek"] },
      { hafta: 4, baslik: "Yığın (Stack)", altKonular: ["Push/Pop", "Dizi ve liste ile gerçekleme", "Infix-postfix dönüşümü"], ogrenmeHedefleri: ["Postfix ifade değerlendirebilmek"] },
      { hafta: 5, baslik: "Kuyruk (Queue)", altKonular: ["Dairesel kuyruk", "Öncelikli kuyruk kavramı", "Deque"], ogrenmeHedefleri: ["Dairesel kuyruğu gerçekleyebilmek"] },
      { hafta: 6, baslik: "Özyineleme", altKonular: ["Taban durum", "Özyineleme ağacı", "Kuyruk özyinelemesi"], ogrenmeHedefleri: ["Özyinelemeli çözümün karmaşıklığını bulabilmek"] },
      { hafta: 7, baslik: "Vize Tekrarı", altKonular: ["1-6. hafta özeti", "Örnek problemler"], ogrenmeHedefleri: ["Vize konularını bütüncül değerlendirebilmek"] },
      { hafta: 8, baslik: "Ağaçlar", altKonular: ["Terminoloji", "İkili ağaç", "Preorder/Inorder/Postorder"], ogrenmeHedefleri: ["Ağaç gezinme çıktısını üretebilmek"] },
      { hafta: 9, baslik: "İkili Arama Ağacı", altKonular: ["Arama", "Ekleme", "Silme (3 durum)"], ogrenmeHedefleri: ["BST üzerinde silme yapabilmek"] },
      { hafta: 10, baslik: "Dengeli Ağaçlar (AVL)", altKonular: ["Denge faktörü", "Tekli/çiftli döndürme"], ogrenmeHedefleri: ["Ekleme sonrası AVL dengelemesi yapabilmek"] },
      { hafta: 11, baslik: "Heap ve Öncelikli Kuyruk", altKonular: ["Min/Max heap", "Heapify", "Heap sort"], ogrenmeHedefleri: ["Diziden heap inşa edebilmek"] },
      { hafta: 12, baslik: "Hash Tabloları", altKonular: ["Hash fonksiyonu", "Zincirleme", "Açık adresleme", "Yük faktörü"], ogrenmeHedefleri: ["Çakışma çözüm yöntemlerini karşılaştırabilmek"] },
      { hafta: 13, baslik: "Graflar", altKonular: ["Komşuluk matrisi/listesi", "BFS", "DFS"], ogrenmeHedefleri: ["BFS/DFS ziyaret sırasını bulabilmek"] },
      { hafta: 14, baslik: "Sıralama Algoritmaları", altKonular: ["Insertion/Selection", "Merge sort", "Quick sort", "Karşılaştırma"], ogrenmeHedefleri: ["Algoritmaları karmaşıklık açısından karşılaştırabilmek"] },
    ],
  },
];
