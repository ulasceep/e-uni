#!/bin/bash
# Bir dersin bir haftasını üretir: yazar → bağımsız denetçi (yama) → icerik:kontrol → commit + push
# Kullanım: bash scripts/neon/hafta.sh <bolum-klasoru> <ders.json> <hafta-no>
# Çıkış: 0 yüklendi, 1 başarısız, 3 uygun model kotası yok (kuyruk durur)
set -uo pipefail
S=$(cd "$(dirname "$0")" && pwd); R=$(cd "$S/../.." && pwd); N=$R/.neon
BK=$(cd "$1" && pwd); BOLUM=$(cat $BK/ad.txt)
mkdir -p $N/is $N/log $N/durum
source $S/model.sh

# Görev başına model adayları (soldaki önce denenir; kota yoksa sıradakine geçilir)
YAZARLAR=${YAZARLAR_ZORLA:-"A:gemini-4-neon-high"}   # Claude Code (C) kullanıcı isteğiyle kapalı
MUFREDATCI="A:gemini-4-neon-medium B:claude-sonnet-5-5-high"
DUZELTICI="B:claude-sonnet-5-5-low A:gemini-4-neon-low"
denetciler(){  # yazarla aynı model kendi yazdığını denetlemez; denetim yama olduğu için Opus ucuzdur
  case $1 in
    A:*)                 echo "B:claude-opus-5-5-high" ;;
    *sonnet*)            echo "B:claude-opus-5-5-high A:gemini-4-neon-high" ;;
    *)                   echo "A:gemini-4-neon-high B:claude-sonnet-5-5-high" ;;
  esac
}

J=$(realpath "$2"); NN=$(printf %02d $((10#$3)))
oku(){ python3 -c "import json;d=json.load(open('$J'));print($1)"; }
KL=$(oku "d['klasor']"); SLUG=$(basename $KL); AD=$(oku "d['ad']"); KONU=$(oku "d['haftalar'][$((10#$NN))-1]")
D=$N/is/$SLUG-$NN; L=$N/log/$SLUG-$NN.log
MD=$N/mufredat/$SLUG.json; mkdir -p $N/mufredat   # yeni dersin müfredatı ilk hafta yüklenene kadar depo dışında bekler
log(){ echo "[$(date +%H:%M:%S)] $*" >> $L; }
BAS=$(date +%s)
durum(){  # panel için anlık durum: aşama + model
  python3 - "$N/durum/$SLUG-$NN.json" "$1" "${2:-}" <<PY
import json,sys,time
json.dump({"ekip":"${EKIP:-Ana ekip}","ders":"""$AD""","slug":"$SLUG","hafta":int("$NN"),"konu":"""$KONU""","asama":sys.argv[2],
 "model":sys.argv[3],"baslangic":$BAS,"guncel":int(time.time())},open(sys.argv[1],"w"),ensure_ascii=False)
PY
}

# Yazılmış ama denetlenmemiş taslak varsa yeniden yazdırma
[ -f $D/TASLAK ] || rm -rf $D; mkdir -p $D; : > $L
cp $BK/YAZIM.md $D/; cp $R/icerik/README.md $D/BICIM.md
log "başladı: $AD $NN ($KONU)"; durum "basladi"

# --- Yeni ders: önce 14 haftalık müfredat (ders başına bir kez) ---
(
  flock 8
  if [ ! -f $R/$KL/ders.json ] && [ ! -f $MD ]; then
    durum "mufredat"
    M=$N/is/$SLUG-mufredat; rm -rf $M; mkdir -p $M
    cat > $M/istem.txt <<EOF
Aşağıdaki DERS bilgisindeki ders için 14 haftalık müfredatı yaz. Biçim: JSON dizi, 14 öğe, her öğe {"hafta": n, "baslik": "...", "altKonular": [4-8 madde], "ogrenmeHedefleri": [3-5 madde]}. baslik DERS'teki haftalar listesinin o haftasıyla aynı konu olsun (yazım düzeltilebilir, anlam değişmez; '(devamı)' ise 'Konu (devamı)' yaz). ogrenmeHedefleri DERS'teki ciktilar ile uyumlu olsun. Yerleşik ders kitabı bilgisine sadık kal. Yanıtın YALNIZCA geçerli JSON dizisi olsun, başka hiçbir metin yazma.
DERS:
$(cat $J)
EOF
    cagir "$MUFREDATCI" $M/istem.txt $M/cikti.txt || exit 3
    log "müfredat: $KULLANILAN"
    python3 - $J $M/cikti.txt $MD <<'PY' >> $L 2>&1
import json,sys,os
d=json.load(open(sys.argv[1])); t=open(sys.argv[2]).read(); m=json.loads(t[t.find('['):t.rfind(']')+1])
assert len(m)==14 and all(x['hafta']==i+1 and x['baslik'] and 4<=len(x['altKonular'])<=8 and 3<=len(x['ogrenmeHedefleri'])<=5 for i,x in enumerate(m)), "müfredat biçimi hatalı"
os.makedirs(os.path.dirname(sys.argv[3]),exist_ok=True)
json.dump({"dersler":d["dersler"],"mufredat":m,"kismi":True},open(sys.argv[3],'w'),ensure_ascii=False,indent=2)
print("müfredat yazıldı")
PY
  fi
) 8>$N/is/.$SLUG.kilit
case $? in 3) log "müfredat için kota yok"; durum "kota-bekliyor"; exit 3;; esac
[ -f $R/$KL/ders.json ] && MDY=$R/$KL/ders.json || MDY=$MD
[ -f $MDY ] || { log "HATA: müfredat oluşturulamadı"; durum "basarisiz"; exit 1; }
python3 -c "import json;print(json.dumps(json.load(open('$MDY'))['mufredat'][$((10#$NN))-1],ensure_ascii=False,indent=1))" > $D/MUFREDAT-HAFTA.json
# Aynı dersin diğer haftalarındaki soru kökleri (tekrar olmasın)
for f in $R/$KL/hafta-*.md; do [ -f "$f" ] && [ "$(basename $f)" != "hafta-$NN.md" ] && awk '/^\? /{getline; print FILENAME": "$0}' $f; done | sed "s#$R/$KL/##" > $D/ONCEKI-SORULAR.txt

# --- 1) Yazım ---
if [ ! -f $D/TASLAK ]; then
  durum "yazim" "$(echo $YAZARLAR | cut -d' ' -f1)"
  cat > $D/istem-yaz.txt <<EOF
Aşağıdaki YAZIM.md kılavuzunu baştan sona oku ve birebir uygula; biçim için BICIM.md'ye bak. Ders: $AD. Hafta: $((10#$NN)). Konu: $KONU. Bu haftanın müfredatı MUFREDAT-HAFTA.json'da (altKonular ve ogrenmeHedefleri'nin hepsini işle). İki dosya yaz: not-$NN.md (2500-4000 kelime, öğrencinin anlayacağı, eksiksiz ders notu) ve hafta-$NN.md (# $((10#$NN)). Hafta: başlık; ## kolay, ## orta, ## zor; her bölümde en az 8 coktan/dy sorusu; toplam en az 20 klasik soru bölümlere dağıtılmış). ONCEKI-SORULAR.txt'deki soruları tekrar etme. Sayısal her sonucu adım adım yeniden hesaplayarak doğrula.
Yanıtını şu biçimde ver, başka hiçbir şey yazma:
===DOSYA: not-$NN.md===
(notun tamamı)
===DOSYA: hafta-$NN.md===
(soru dosyasının tamamı)
===SON===

=== YAZIM.md ===
$(cat $D/YAZIM.md)
=== BICIM.md ===
$(cat $D/BICIM.md)
=== MUFREDAT-HAFTA.json ===
$(cat $D/MUFREDAT-HAFTA.json)
=== ONCEKI-SORULAR.txt ===
$(cat $D/ONCEKI-SORULAR.txt)
EOF
  cagir "$YAZARLAR" $D/istem-yaz.txt $D/yaz.txt || { log "yazım için kota yok"; durum "kota-bekliyor"; exit 3; }
  log "yazım bitti: $KULLANILAN"
  python3 $S/ayir.py $D/yaz.txt $D >> $L 2>&1
  [ -s $D/not-$NN.md ] && [ -s $D/hafta-$NN.md ] || { log "HATA: dosyalar yazılmadı"; tail -5 $D/yaz.txt >> $L; durum "basarisiz"; exit 1; }
  echo "$KULLANILAN" > $D/YAZAN; touch $D/TASLAK
else
  log "kayıtlı taslak kullanılıyor ($(cat $D/YAZAN 2>/dev/null))"
fi

# --- 2) Bağımsız denetim: yalnızca düzeltme yamaları (az token) ---
DENETCI=$(denetciler "$(cat $D/YAZAN 2>/dev/null || echo A:)")
durum "denetim" "$(echo $DENETCI | cut -d' ' -f1)"
cat > $D/istem-denet.txt <<EOF
Sen bağımsız ve titiz bir $BOLUM eğitimi denetçisisin. Aşağıdaki not-$NN.md ve hafta-$NN.md dosyalarını satır satır denetle:
(1) bilimsel/tıbbi yanlış ya da güncel olmayan bilgi, (2) çoktan seçmelide birden fazla savunulabilir şık ya da yanlış işaretlenmiş doğru cevap, (3) açıklama (>) ile cevabın çelişmesi, (4) notta işlenmeyen bilginin sorulması, (5) sayısal sonuçlar (adım adım yeniden hesapla), (6) anlaşılırlık: öğrencinin anlamakta zorlanacağı uzun/karmaşık cümle, açıklanmamış terim, (7) uydurma istatistik, kaynak, madde numarası, (8) müfredattaki (MUFREDAT-HAFTA.json) bir alt konunun eksik kalması, (9) doğru şıkların harf dağılımının dengesiz olması.
DOSYALARI YENİDEN YAZMA. Yalnızca düzeltilecek yerler için yama ver:
===YAMA: <dosya-adı>===
<<<<ESKİ
(dosyadan BİREBİR kopyalanmış, dosyada yalnızca bir kez geçen 1-8 satır)
====
(yerine gelecek metin)
>>>>
Bir yamada birden çok <<<<ESKİ blok olabilir. Eksik alt konu için ilgili bölümün son satırını ESKİ olarak alıp yeni paragrafı ekle. Biçimi (BICIM.md) bozma.
En sonda ===RAPOR=== satırından sonra yaptığın düzeltmeleri kısaca listele; sorun yoksa yalnızca "===RAPOR===\nSorun bulunmadı" yaz. ===RAPOR=== satırı ZORUNLU.

=== MUFREDAT-HAFTA.json ===
$(cat $D/MUFREDAT-HAFTA.json)
=== BICIM.md ===
$(cat $D/BICIM.md)
=== not-$NN.md ===
$(cat $D/not-$NN.md)
=== hafta-$NN.md ===
$(cat $D/hafta-$NN.md)
EOF
cagir "$DENETCI" $D/istem-denet.txt $D/denetim.txt || { log "denetim için kota yok, taslak saklandı"; durum "kota-bekliyor"; exit 3; }
DA=$(python3 $S/yama.py $D/denetim.txt $D 2>&1); log "denetim ($KULLANILAN): $DA"
# Denetimi tamamlanmayan hafta asla yüklenmez
echo "$DA" | grep -q "RAPOR VAR" || { log "HATA: denetim tamamlanmadı, taslak saklandı"; tail -3 $D/denetim.txt >> $L; durum "basarisiz"; exit 1; }

# --- 2b) Beyaz tahtadaki her adıma "ne yapıldı, neden" satırı (zorunlu yazım kuralı; ::'li tahtalara dokunmaz) ---
durum "aciklama" "A:gemini-4-neon-low"
(cd $R && node --no-warnings $S/neden.mjs 2 $D/not-$NN.md $D/hafta-$NN.md) >> $L 2>&1
case $? in 0) ;; 3) log "adım açıklaması için kota yok, taslak saklandı"; durum "kota-bekliyor"; exit 3;; *) log "HATA: adım açıklamaları eksik, taslak saklandı"; durum "basarisiz"; exit 1;; esac

# --- 3) Biçim denetimi ve yükleme (sırayla, en fazla 3 deneme) ---
for deneme in 1 2 3; do
  durum "kontrol"
  (
    flock 9
    [ -f $R/$KL/ders.json ] || { mkdir -p $R/$KL; cp $MD $R/$KL/ders.json; }
    cp $D/not-$NN.md $D/hafta-$NN.md $R/$KL/
    cd $R
    K=$(grep -c '^? klasik' $KL/hafta-$NN.md)
    OUT=$(timeout 180 npm run -s icerik:kontrol -- $SLUG 2>&1 | grep -E "✗" )
    if [ -z "$OUT" ] && [ "$K" -ge 20 ]; then
      n=$(ls $KL | grep -c '^hafta-')
      if [ "$n" -ge 14 ]; then python3 -c "
import json;p='$KL/ders.json';d=json.load(open(p));d.pop('kismi',None);json.dump(d,open(p,'w'),ensure_ascii=False,indent=2)"; fi
      node scripts/icerik/ortak-harita.mjs > /dev/null 2>&1
      git add $KL src/lib/ortakIcerik.json
      git commit -qm "$BOLUM: $AD $((10#$NN)). hafta

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>" -- $KL src/lib/ortakIcerik.json
      for i in 1 2 3 4; do git push -q origin main 2>/dev/null && break; sleep $((i*5)); git pull -q --rebase origin main; done
      echo TAMAM > $D/sonuc; exit 0
    fi
    rm -f $KL/not-$NN.md $KL/hafta-$NN.md
    git ls-files --error-unmatch $KL/ders.json >/dev/null 2>&1 || rm -rf $KL   # ilk hafta geçmediyse boş ders depoya girmesin
    echo "$OUT" > $D/hatalar.txt; [ "$K" -lt 20 ] && echo "hafta-$NN.md içinde $K klasik soru var, en az 20 olmalı (eksik klasik soruları uygun bölümlere ekle)" >> $D/hatalar.txt
    exit 1
  ) 9>$N/is/.git.kilit
  [ -f $D/sonuc ] && { log "YÜKLENDİ ($(( ($(date +%s)-BAS)/60 )) dk)"; durum "yuklendi"; exit 0; }
  log "kontrol hatası (deneme $deneme): $(head -c 600 $D/hatalar.txt)"
  [ $deneme -eq 3 ] && break
  durum "duzeltme" "$(echo $DUZELTICI | cut -d' ' -f1)"
  cat > $D/istem-duzelt.txt <<EOF
Aşağıdaki hafta-$NN.md dosyasında biçim denetleyicisi şu hataları verdi (satır numaraları konumu gösterir; 'aynı soru iki kez' hatasında bu haftadaki soruyu ONCEKI-SORULAR'dakilerden farklı yeni bir soruyla değiştir). BICIM.md kurallarına göre YALNIZCA bu hataları düzelt. Dosyayı yeniden yazma; yama ver:
===YAMA: hafta-$NN.md===
<<<<ESKİ
(dosyadan BİREBİR, satır numarası OLMADAN, dosyada bir kez geçen metin)
====
(yeni metin)
>>>>
En sonda ===RAPOR=== satırı ZORUNLU.
HATALAR:
$(cat $D/hatalar.txt)
=== BICIM.md ===
$(cat $D/BICIM.md)
=== ONCEKI-SORULAR.txt ===
$(cat $D/ONCEKI-SORULAR.txt)
=== hafta-$NN.md (satır numaralı kopya) ===
$(cat -n $D/hafta-$NN.md)
EOF
  cagir "$DUZELTICI" $D/istem-duzelt.txt $D/duzelt$deneme.txt || { log "düzeltme için kota yok"; durum "kota-bekliyor"; exit 3; }
  log "düzeltme ($KULLANILAN): $(python3 $S/yama.py $D/duzelt$deneme.txt $D 2>&1 | head -1)"
done
log "BAŞARISIZ"; durum "basarisiz"; exit 1
