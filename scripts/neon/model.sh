# Model yönlendirici (hafta.sh içinden source edilir).
# Üç ayrı kota havuzu:
#   A = Antigravity Gemini (Neon, Carbon...)   B = Antigravity Claude (Opus, Sonnet)
#   C = Claude Code aboneliği (claude -p)
# cagir <aday-listesi> <istem-dosyası> <çıktı-dosyası>  → kullanılan adayı $KULLANILAN'a yazar
# Aday biçimi: havuz:model   ör. A:gemini-4-neon-high  B:claude-opus-5-5-high  C:opus
AGYBIN=$HOME/.local/bin/agy
KOTA=$N/kota; mkdir -p $KOTA

havuz_acik(){   # 0 = kullanılabilir
  local h=$1 f=$KOTA/$1
  # 429 alınan havuz, bayrak süresi dolana kadar kapalı
  [ -f $f ] && [ $(date +%s) -lt $(cat $f) ] && return 1
  case $h in
    A|B) local ad=Gemini; [ $h = B ] && ad=Claude
         local k=$($AGYBIN usage 2>/dev/null | awk -F'\t' -v m="$ad" '$0 ~ "^"m && /Five Hour/{gsub("%","",$3); print $3}')
         [ "${k:-0}" -ge 5 ] ;;
    C) # Claude Code aboneliği: sohbet için en az %10 pay bırak (yeni iş %80'in üstünde başlamaz)
       local cj=$KOTA/C.json
       if [ ! -f $cj ] || [ $(( $(date +%s) - $(stat -c %Y $cj) )) -gt 600 ]; then
         (cd /tmp && timeout 90 claude -p --output-format stream-json --verbose --model haiku "ok" 2>/dev/null) | python3 $S/cdurum.py $cj >/dev/null
       fi
       python3 -c "
import json,sys,time;d=json.load(open(sys.argv[1]));t=time.time()
f=d.get('five_hour',{});s=d.get('seven_day',{})
dolu=(f.get('utilization',0)>=0.80 and t<f.get('resetsAt',0)) or (s.get('utilization',0)>=0.85 and t<s.get('resetsAt',0))
sys.exit(1 if dolu else 0)" $cj 2>/dev/null ;;
  esac
}

havuz_kapat(){ echo $(( $(date +%s) + ${2:-3600} )) > $KOTA/$1; }

cagir(){
  local adaylar=$1 istem=$2 cikti=$3 a h m
  for a in $adaylar; do
    h=${a%%:*}; m=${a#*:}
    havuz_acik $h || continue
    # panel: bu aşamada çalışan modeli yaz
    [ -n "${SLUG:-}" ] && [ -f $N/durum/$SLUG-$NN.json ] && python3 -c "
import json,time,sys;p=sys.argv[1];d=json.load(open(p));d['model']=sys.argv[2];d['guncel']=int(time.time());json.dump(d,open(p,'w'),ensure_ascii=False)" $N/durum/$SLUG-$NN.json "$a"
    case $h in
      A|B) (cd $(dirname $istem) && $AGYBIN --model $m --sandbox --print-timeout 2400s -p "$(cat $istem)") > $cikti 2>&1 ;;
      C)   (cd $(dirname $istem) && timeout 2400 claude -p --output-format stream-json --verbose --model $m < $istem) 2>&1 \
             | python3 $S/cdurum.py $KOTA/C.json > $cikti ;;
    esac
    if grep -qiE 'RESOURCE_EXHAUSTED|usage limit|rate.?limit|quota' $cikti && [ $(wc -c < $cikti) -lt 3000 ]; then
      havuz_kapat $h 3600; continue      # kota doldu: havuzu 1 saat kapat, sıradaki adaya geç
    fi
    KULLANILAN=$a; return 0
  done
  KULLANILAN=; return 3                  # hiçbir aday kullanılamadı
}
