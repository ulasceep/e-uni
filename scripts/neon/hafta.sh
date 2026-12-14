#!/bin/bash
# Bir dersin bir haftasını yazar: yazar model → bağımsız denetçi model → icerik:kontrol → commit + push
# Kullanım: bash scripts/neon/hafta.sh <bolum-klasoru> <ders.json> <hafta-no>
#   örnek: bash scripts/neon/hafta.sh scripts/neon/bolumler/hemsirelik scripts/neon/bolumler/hemsirelik/dersler/anatomi.json 9
set -uo pipefail
S=$(cd "$(dirname "$0")" && pwd); R=$(cd "$S/../.." && pwd); N=$R/.neon
BK=$(cd "$1" && pwd); BOLUM=$(cat $BK/ad.txt); shift
mkdir -p $N/is $N/log
AGY="$HOME/.local/bin/agy --model gemini-4-neon-high --sandbox --print-timeout 2400s"
AGYD="$HOME/.local/bin/agy --model claude-opus-5-5-high --sandbox --print-timeout 2400s"
# Model seçimi: Neon yazar, Opus denetler. Gereken kota yoksa çık (kod 3 → kuyruk durur, kota yenilenince devam)
kota(){ $HOME/.local/bin/agy usage 2>/dev/null | awk -F'\t' -v m="$1" '$0 ~ "^"m && /Five Hour/{gsub("%","",$3); print $3}'; }
GK=$(kota Gemini); CK=$(kota Claude)
# Neon dosya yazmaz; çıktıyı ===DOSYA: ad=== işaretleriyle verir, ayir.py dosyalara böler
AYIR="python3 $S/ayir.py"
J=$(realpath "$1"); NN=$(printf %02d $((10#$2)))
KL=$(python3 -c "import json;print(json.load(open('$J'))['klasor'])")
SLUG=$(basename $KL)
AD=$(python3 -c "import json;print(json.load(open('$J'))['ad'])")
KONU=$(python3 -c "import json;print(json.load(open('$J'))['haftalar'][$((10#$NN))-1])")
D=$N/is/$SLUG-$NN; L=$N/log/$SLUG-$NN.log
log(){ echo "[$(date +%H:%M:%S)] $*" >> $L; }
# Önceki denemeden yazılmış (denetlenmemiş) taslak varsa yeniden yazdırma, yalnızca denetle
[ -f $D/TASLAK ] || rm -rf $D; mkdir -p $D; : > $L
[ -f $D/TASLAK ] || [ "${GK:-0}" -ge 10 ] || { log "Neon kotası dolu, bekleniyor"; exit 3; }
YAZAR="Neon (denetim Opus)"
# Taslağı Opus yazdıysa denetçi Neon olur (kimse kendi yazdığını denetlemez)
if [ -f $D/YAZAN-OPUS ]; then AGYD="$AGY"; YAZAR="Opus taslağı (denetim Neon)"; KK=$GK; else KK=$CK; fi
[ "${KK:-0}" -ge 10 ] || { log "denetçi modelin kotası dolu, bekleniyor"; exit 3; }
cp $BK/YAZIM.md $D/; cp $R/icerik/README.md $D/BICIM.md; cp $J $D/DERS.json
log "başladı: $AD $NN ($KONU) — yazar: $YAZAR"

# Yeni ders: önce müfredat (ders başına bir kez, kilitle)
(
  flock 8
  if [ ! -f $R/$KL/ders.json ]; then
    M=$N/is/$SLUG-mufredat; rm -rf $M; mkdir -p $M; cp $BK/YAZIM.md $J $M/; mv $M/$(basename $J) $M/DERS.json
    (cd $M && $AGY -p "Aşağıdaki DERS bilgisindeki ders için 14 haftalık müfredatı yaz. Biçim: JSON dizi, 14 öğe, her öğe {\"hafta\": n, \"baslik\": \"...\", \"altKonular\": [4-8 madde], \"ogrenmeHedefleri\": [3-5 madde]}. baslik DERS.json'daki haftalar listesinin o haftasıyla aynı konu olsun (yazım düzeltilebilir, anlam değişmez; '(devamı)' ise 'Konu (devamı)' yaz). ogrenmeHedefleri DERS.json'daki ciktilar ile uyumlu olsun. Yerleşik ders kitabı bilgisine sadık kal. Yanıtın YALNIZCA geçerli JSON dizisi olsun, başka hiçbir metin yazma.
DERS:
$(cat $J)" > $M/cikti.txt 2>&1)
    python3 -c "
import re,sys;t=open('$M/cikti.txt').read();a=t.find('[');b=t.rfind(']');open('$M/mufredat.json','w').write(t[a:b+1])"
    python3 - $J $M/mufredat.json $R/$KL/ders.json <<'EOF' >> $L 2>&1
import json,sys,os
d=json.load(open(sys.argv[1])); m=json.load(open(sys.argv[2]))
assert len(m)==14 and all(x['hafta']==i+1 and x['baslik'] and 4<=len(x['altKonular'])<=8 and 3<=len(x['ogrenmeHedefleri'])<=5 for i,x in enumerate(m)), "müfredat biçimi hatalı"
os.makedirs(os.path.dirname(sys.argv[3]),exist_ok=True)
json.dump({"dersler":d["dersler"],"mufredat":m,"kismi":True},open(sys.argv[3],'w'),ensure_ascii=False,indent=2)
print("müfredat yazıldı")
EOF
  fi
) 8>$N/is/.$SLUG.kilit
[ -f $R/$KL/ders.json ] || { log "HATA: müfredat oluşturulamadı"; exit 1; }
python3 -c "
import json;m=json.load(open('$R/$KL/ders.json'))['mufredat'][$((10#$NN))-1];print(json.dumps(m,ensure_ascii=False,indent=1))" > $D/MUFREDAT-HAFTA.json
# Aynı dersin önceki soruları (tekrar olmasın)
for f in $R/$KL/hafta-*.md; do [ -f "$f" ] && [ "$(basename $f)" != "hafta-$NN.md" ] && awk '/^\? /{getline; print FILENAME": "$0}' $f; done | sed "s#$R/$KL/##" > $D/ONCEKI-SORULAR.txt

GOREVYAZ="Aşağıdaki YAZIM.md kılavuzunu baştan sona oku ve birebir uygula; biçim için aşağıdaki BICIM.md'ye bak. Ders: $AD. Hafta: $((10#$NN)). Konu: $KONU. Bu haftanın müfredatı MUFREDAT-HAFTA.json dosyasında (altKonular ve ogrenmeHedefleri'nin hepsini işle). İki dosya yaz: not-$NN.md (2500-4000 kelime, anlaşılır ve eksiksiz ders notu) ve hafta-$NN.md (# $((10#$NN)). Hafta: başlık; ## kolay, ## orta, ## zor; her bölümde en az 8 coktan/dy sorusu; toplam en az 20 klasik soru bölümlere dağıtılmış). ONCEKI-SORULAR.txt'deki soruları tekrar etme. Sayısal her sonucu adım adım yeniden hesaplayarak doğrula."
EK="Yanıtını şu biçimde ver, başka hiçbir şey yazma:
===DOSYA: not-$NN.md===
(notun tamamı)
===DOSYA: hafta-$NN.md===
(soru dosyasının tamamı)
===SON==="
MALZEME="
=== YAZIM.md ===
$(cat $D/YAZIM.md)
=== BICIM.md ===
$(cat $D/BICIM.md)
=== MUFREDAT-HAFTA.json ===
$(cat $D/MUFREDAT-HAFTA.json)
=== ONCEKI-SORULAR.txt ===
$(cat $D/ONCEKI-SORULAR.txt)"
if [ ! -f $D/TASLAK ]; then
(cd $D && $AGY -p "$GOREVYAZ
$EK
$MALZEME" > $D/yaz.txt 2>&1); log "yazım bitti (çıkış $?)"
$AYIR $D/yaz.txt $D >> $L 2>&1
[ -s $D/not-$NN.md ] && [ -s $D/hafta-$NN.md ] || { log "HATA: dosyalar yazılmadı"; tail -5 $D/yaz.txt >> $L; exit 1; }
touch $D/TASLAK
else log "kayıtlı taslak kullanılıyor (yeniden yazılmadı)"; fi

DENETLE="Sen bağımsız ve titiz bir $BOLUM eğitimi denetçisisin. Aşağıdaki not-$NN.md ve hafta-$NN.md dosyalarını YAZIM.md'ye göre satır satır denetle ve bulduğun her sorunu düzelt: (1) tıbbi/bilimsel yanlış ya da güncel olmayan bilgi, (2) çoktan seçmelide birden fazla savunulabilir şık ya da yanlış işaretlenmiş doğru cevap, (3) açıklama (>) ile cevabın çelişmesi, (4) notta işlenmeyen bilginin sorulması, (5) sayısal sonuçlar (adım adım yeniden hesapla), (6) anlaşılırlık: uzun ve karmaşık cümleleri sadeleştir, açıklanmamış terimi açıkla, (7) uydurma istatistik, kaynak, madde numarası. Doğru şıkların harf dağılımı dengeli değilse şık sırasını değiştir. Biçimi bozma. Dosyaların DÜZELTİLMİŞ TAMAMINI ver (kısaltma yapma), ardından ===RAPOR=== satırından sonra yaptığın düzeltmeleri kısaca listele."
(cd $D && $AGYD -p "$DENETLE
${EK/===SON===/===RAPOR===
(düzeltme listesi)}
=== YAZIM.md ===
$(cat $D/YAZIM.md)
=== BICIM.md ===
$(cat $D/BICIM.md)
=== not-$NN.md ===
$(cat $D/not-$NN.md)
=== hafta-$NN.md ===
$(cat $D/hafta-$NN.md)" > $D/denetim.txt 2>&1); log "denetim bitti (çıkış $?)"
DA=$($AYIR $D/denetim.txt $D 2>&1); echo "$DA" >> $L
# Denetimden geçmeyen hafta asla yüklenmez
echo "$DA" | grep -q "not-$NN.md" && echo "$DA" | grep -q "hafta-$NN.md" || { log "HATA: denetim yapılamadı, taslak saklandı"; tail -3 $D/denetim.txt >> $L; exit 1; }


# Biçim denetimi ve yükleme (sırayla)
for deneme in 1 2 3; do
  (
    flock 9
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
    # başarısız: dosyaları geri al, hatayı Neon'a ver
    rm -f $KL/not-$NN.md $KL/hafta-$NN.md
    echo "$OUT" > $D/hatalar.txt; [ "$K" -lt 20 ] && echo "hafta-$NN.md içinde $K klasik soru var, en az 20 olmalı" >> $D/hatalar.txt
    exit 1
  ) 9>$N/is/.git.kilit
  [ -f $D/sonuc ] && { log "YÜKLENDİ"; exit 0; }
  log "kontrol hatası (deneme $deneme): $(head -c 600 $D/hatalar.txt)"
  [ $deneme -eq 3 ] && break
  (cd $D && $AGYD -p "Aşağıdaki hafta-$NN.md dosyasında biçim denetleyicisi şu hataları verdi (satır numaraları dosyadaki konumu gösterir; 'aynı soru iki kez' hatasında bu haftadaki soruyu ONCEKI-SORULAR'dakilerden farklı yeni bir soruyla değiştir). BICIM.md kurallarına göre yalnızca bu hataları düzelt ve dosyanın tamamını ver (aşağıdaki kopyada satır numaraları yalnızca bilgi içindir; çıktıya satır numarası YAZMA).
HATALAR:
$(cat $D/hatalar.txt)
Yanıt biçimi (başka bir şey yazma):
===DOSYA: hafta-$NN.md===
(dosyanın tamamı)
===SON===
=== BICIM.md ===
$(cat $D/BICIM.md)
=== ONCEKI-SORULAR.txt ===
$(cat $D/ONCEKI-SORULAR.txt)
=== hafta-$NN.md ===
$(cat -n $D/hafta-$NN.md)" > $D/duzelt$deneme.txt 2>&1)
  $AYIR $D/duzelt$deneme.txt $D >> $L 2>&1
done
log "BAŞARISIZ"; exit 1
