# claude -p stream-json çıktısından: yanıt metnini stdout'a yazar, abonelik kullanımını (5 saatlik / 7 günlük) dosyaya kaydeder
import sys, json
yol = sys.argv[1]; metin = ''; pencere = None
for satir in sys.stdin:
    try: o = json.loads(satir)
    except Exception: metin += satir; continue
    if o.get('type') == 'rate_limit_event':
        pencere = o.get('rate_limit_info', {}).get('unifiedWindows') or pencere
    elif o.get('type') == 'result':
        metin = o.get('result') or metin
        if o.get('is_error'): metin = 'rate limit / hata: ' + str(o.get('result'))[:500]
if pencere: json.dump(pencere, open(yol, 'w'))
sys.stdout.write(metin)
