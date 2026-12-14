# Neon çıktısını ===DOSYA: ad=== işaretlerinden dosyalara böler; yalnız not-NN.md / hafta-NN.md adlarını kabul eder
import re,sys,os
t=open(sys.argv[1]).read(); hedef=sys.argv[2]
parcalar=re.split(r'^===DOSYA: ((?:not|hafta)-\d\d\.md)===\s*$',t,flags=re.M)
yazilan=[]
for i in range(1,len(parcalar),2):
    ad=parcalar[i]; govde=re.split(r'^===(?:SON|RAPOR|DOSYA:.*)===\s*$',parcalar[i+1],flags=re.M)[0].strip('\n')
    if len(govde)>500:
        open(os.path.join(hedef,ad),'w').write(govde+'\n'); yazilan.append(f"{ad} ({len(govde.split())} kelime)")
print("ayrıldı:",", ".join(yazilan) or "HİÇBİRİ")
