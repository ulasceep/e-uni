#!/bin/bash
# Panel verisi: işçiler, aşamalar, kotalar, ders ilerlemesi → .neon/panel.json
S=$(cd "$(dirname "$0")" && pwd); R=$(cd "$S/../.." && pwd); N=$R/.neon
BK=$(cd "${1:-$S/bolumler/hemsirelik}" && pwd)
$HOME/.local/bin/agy usage 2>/dev/null > $N/kota.txt
python3 - "$N" "$R" "$BK" <<'PY'
import json,glob,os,sys,time,re
N,R,BK=sys.argv[1:]; now=int(time.time())
k={}
for l in open(f"{N}/kota.txt"):
    p=l.rstrip('\n').split('\t')
    if len(p)>=3: k[('A' if p[0].startswith('Gemini') else 'B')+('5s' if 'Five' in p[1] else 'hafta')]={"kalan":int(p[2].rstrip('%') or 0),"yenilenme":p[3] if len(p)>3 else ""}
import datetime
try:
    cj=json.load(open(f"{N}/kota/C.json"))
    for key,w in (("C5s","five_hour"),("Chafta","seven_day")):
        x=cj.get(w,{}); k[key]={"kalan":round(100-100*x.get("utilization",0)),"yenilenme":datetime.datetime.utcfromtimestamp(x.get("resetsAt",0)).strftime("%Y-%m-%dT%H:%M:%SZ")}
except Exception: pass
havuz={}
for h in "ABC":
    f=f"{N}/kota/{h}"; kap=os.path.exists(f) and now<int(open(f).read().strip() or 0)
    havuz[h]={"kapali_bitis":int(open(f).read()) if kap else 0}
isler=[]
for f in glob.glob(f"{N}/durum/*.json"):
    d=json.load(open(f))
    if d["asama"] not in ("yuklendi","basarisiz") and now-d["guncel"]<3*3600: isler.append(d)
isler.sort(key=lambda d:d["baslangic"])
olay=[]
for f in glob.glob(f"{N}/log/*-??.log"):
    for l in open(f):
        m=re.match(r'\[(\d\d:\d\d:\d\d)\] (YÜKLENDİ|BAŞARISIZ|HATA.*)',l)
        if m: olay.append({"saat":m[1],"is":os.path.basename(f)[:-4],"olay":m[2][:80],"t":os.path.getmtime(f)})
olay.sort(key=lambda o:o["t"],reverse=True)
dersler=[]
for f in glob.glob(f"{BK}/dersler/*.json"):
    d=json.load(open(f)); kl=f"{R}/{d['klasor']}"
    dersler.append({"ad":d["ad"],"yy":d["yy"],"bitti":len(glob.glob(kl+"/hafta-*.md"))})
dersler.sort(key=lambda d:(d["yy"],d["ad"]))
kuy=open(f"{N}/log/kuyruk.out").read().strip().splitlines()[-1] if os.path.exists(f"{N}/log/kuyruk.out") else ""
json.dump({"guncel":now,"kota":k,"havuz":havuz,"isler":isler,"olaylar":[{x:o[x] for x in ("saat","is","olay")} for o in olay[:12]],
  "dersler":dersler,"durdu":os.path.exists(f"{N}/DUR"),"kuyruk":kuy,"bolum":open(f"{BK}/ad.txt").read().strip()},
  open(f"{N}/panel.json","w"),ensure_ascii=False)
PY
cat $N/panel.json
