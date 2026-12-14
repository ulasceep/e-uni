#!/bin/bash
# Kuyruğun durumu: yüklenen, başarısız, süren haftalar ve kota
S=$(cd "$(dirname "$0")" && pwd); R=$(cd "$S/../.." && pwd); N=$R/.neon
echo "Yüklenen: $(grep -l YÜKLENDİ $N/log/*-??.log 2>/dev/null | wc -l)"
echo "Başarısız:"; grep -l BAŞARISIZ $N/log/*-??.log 2>/dev/null | xargs -rn1 basename
echo "Sürenler:"; for f in $N/log/*-??.log; do grep -qE 'YÜKLENDİ|BAŞARISIZ|HATA' $f || echo "  $(basename $f .log): $(tail -1 $f | cut -c1-100)"; done
[ -e $N/DUR ] && echo "Kuyruk DURDURULDU (.neon/DUR)"
$HOME/.local/bin/agy usage 2>/dev/null
