# 3. Hafta: Thread'ler

## kolay

? coktan
Thread (iş parçacığı) nedir?
- Ayrı bir program dosyası
* Bir proses içindeki bağımsız yürütme birimi; kendi program sayacı, yazmaçları ve yığını vardır
- Bir donanım çekirdeği
- Bir dosya tanımlayıcısı
- Bir sistem çağrısı
> Bir prosesin birden çok thread i aynı adres alanını paylaşır.

? coktan
Aynı prosesin thread leri hangisini PAYLAŞMAZ?
- Kod bölümü
- Global veriler
- Heap
- Açık dosyalar
* Yığın (stack) ve yazmaçlar
> Her thread in kendi yığını ve CPU durumu vardır.

? coktan
Thread oluşturmanın proses oluşturmaya göre avantajı nedir?
* Daha az kaynak gerektirir ve daha hızlıdır; thread ler arasında veri paylaşımı kolaydır
- Daha güvenlidir
- Ayrı adres alanı sağlar
- Senkronizasyon gerektirmez
- Daha fazla bellek kullanır
> Adres alanı kopyalanmaz; bağlam değiştirme de daha ucuzdur.

? coktan
POSIX te yeni bir thread oluşturan fonksiyon hangisidir?
- fork()
* pthread_create()
- exec()
- thread_new()
- clone_proc()
> Bitmesini beklemek için pthread_join() kullanılır.

? coktan
Çok thread li bir web sunucusunun avantajı nedir?
- Her istek için yeni proses oluşturur
* Bir thread bir istemci için G/Ç beklerken diğer thread ler başka istemcilere hizmet verebilir
- Senkronizasyona gerek kalmaz
- Bellek hiç kullanılmaz
- Yalnızca tek çekirdekte çalışır
> Yanıt verebilirlik (responsiveness) artar.

? dy
Tek çekirdekli bir sistemde çok thread li bir program eşzamanlılık (concurrency) sağlayabilir ama gerçek paralellik sağlayamaz.
= doğru
> Thread ler sırayla çalışır; aynı anda yürütme için birden çok çekirdek gerekir.

? dy
Bir thread in global bir değişkende yaptığı değişiklik aynı prosesin diğer thread lerinden görünmez.
= yanlış
> Global veriler paylaşılır; bu yüzden senkronizasyon gerekir.

? klasik
Proses ve thread kavramlarını; adres alanı, oluşturma maliyeti, iletişim ve hata yalıtımı açısından karşılaştırınız.
= Adres alanı: prosesler ayrı adres alanlarına sahiptir; thread ler prosesin adres alanını paylaşır. Oluşturma maliyeti: proses oluşturmak (sayfa tabloları, PCB, kaynaklar) pahalıdır; thread yalnızca yığın ve TCB gerektirir, ucuzdur. İletişim: prosesler IPC (pipe, paylaşılan bellek, mesaj) kullanır; thread ler doğrudan ortak bellekten haberleşir (senkronizasyon gerekir). Hata yalıtımı: bir proses çökerse diğerleri etkilenmez; bir thread geçersiz bellek erişimiyle çökerse tüm proses çöker. Puanlama: dört ölçüt (4 × 2,5).
> Tarayıcıların sekmeleri ayrı proseslerde çalıştırması hata yalıtımı içindir.

## orta

? coktan
Çoka-bir (many-to-one) thread modelinin dezavantajı nedir?
- Çok fazla çekirdek thread i oluşturur
* Bir kullanıcı thread i bloklayan bir sistem çağrısı yaparsa tüm proses bloke olur ve thread ler çok çekirdekte paralel çalışamaz
- Thread yönetimi çekirdekte yapılır
- Çok yavaş thread oluşturur
- Hiçbir dezavantajı yoktur
> Linux ve Windows bire-bir (one-to-one) model kullanır.

? coktan
Programın %80 i paralelleştirilebiliyorsa 4 çekirdekte Amdahl yasasına göre en fazla hızlanma nedir?
- 4
- 3,2
* 2,5
- 2
- 1,8
> 1 / (0,2 + 0,8/4) = 1 / 0,4 = 2,5.

? coktan
Programın %80 i paralelleştirilebiliyorsa sonsuz sayıda çekirdekle elde edilebilecek en fazla hızlanma nedir?
- Sonsuz
* 5
- 8
- 10
- 4
> 1 / 0,2 = 5. Seri kısım hızlanmayı sınırlar.

? coktan
Aşağıdaki programda ana thread ekrana ne yazdırır?
```
int sayac = 0;
void *arttir(void *a) { sayac += 5; return NULL; }
int main() {
    pthread_t t;
    pthread_create(&t, NULL, arttir, NULL);
    pthread_join(t, NULL);
    printf("%d\n", sayac);
    return 0;
}
```
- 0
* 5
- 10
- Belirsiz
- Derleme hatası
> Global değişken paylaşılır ve join thread in bitmesini bekler.

? coktan
Veri paralelliği ile görev paralelliği arasındaki fark nedir?
* Veri paralelliğinde aynı işlem verinin farklı parçalarına uygulanır; görev paralelliğinde farklı işlemler (görevler) paralel yürütülür
- Veri paralelliği yalnızca GPU da yapılır
- Görev paralelliği senkronizasyon gerektirmez
- İkisi aynıdır
- Veri paralelliği thread kullanmaz
> Örnek: dizinin iki yarısının toplanması veri paralelliğidir.

? dy
Thread havuzu (thread pool), her istek için yeni thread oluşturma maliyetini azaltır ve eşzamanlı thread sayısını sınırlar.
= doğru
> Thread ler önceden oluşturulur ve işler kuyruktan alınır.

? dy
Çok thread li bir proseste bir thread fork() çağırırsa POSIX e göre çocuk proseste her zaman tüm thread ler kopyalanır.
= yanlış
> POSIX te çocuk yalnızca fork çağıran thread i içerir.

? klasik
Bir dizinin elemanlarının toplamını 2 thread ile hesaplayan bir C (pthread) programının iskeletini yazınız: her thread dizinin yarısını toplasın, ana thread sonuçları birleştirsin. Neden ortak bir toplam değişkeni yerine ayrı kısmi toplamlar kullanılmalıdır?
= int A[N]; long kismi[2]; void *topla(void *arg) { int id = *(int *)arg; long s = 0; for (int i = id * N / 2; i < (id + 1) * N / 2; i++) s += A[i]; kismi[id] = s; return NULL; } main: pthread_t t[2]; int id[2] = {0, 1}; for i: pthread_create(&t[i], NULL, topla, &id[i]); for i: pthread_join(t[i], NULL); toplam = kismi[0] + kismi[1]. Gerekçe: her iki thread ortak bir değişkene toplam += A[i] yaparsa bu oku-değiştir-yaz işlemi atomik olmadığından yarış durumu oluşur ve güncellemeler kaybolabilir; ayrı kısmi toplamlar paylaşımı ortadan kaldırır ve kilit maliyetini önler. Puanlama: thread fonksiyonu ve aralık (4), create/join (3), yarış durumu gerekçesi (3).
> Her thread e ayrı id değişkeninin adresi verilmelidir; döngü değişkeninin adresini vermek yarış yaratır.

## zor

? coktan
Programın paralel kısmı p, çekirdek sayısı N olmak üzere 3 kat hızlanma için 4 çekirdekte p en az ne olmalıdır?
- 0,75
* 8/9 ≈ 0,889
- 0,9
- 0,67
- 0,5
> 1 / ((1 − p) + p/4) = 3 ⇒ 1 − 3p/4 = 1/3 ⇒ p = 8/9.

? coktan
Thread e özgü veri (thread-local storage) ne işe yarar?
- Thread ler arasında veri paylaşmaya
* Her thread in aynı isimle kendi ayrı kopyasına sahip olduğu global benzeri veri sağlamaya
- Yığını büyütmeye
- Thread leri sonlandırmaya
- Kilit yerine kullanılmaya
> Örneğin errno her thread için ayrıdır.

? coktan
Ertelenmiş (deferred) thread iptali ile asenkron iptal arasındaki fark nedir?
* Ertelenmiş iptalde thread yalnızca iptal noktalarında kendi kendini sonlandırır; asenkron iptalde hemen sonlandırılır ve kaynaklar tutarsız kalabilir
- Asenkron iptal daha güvenlidir
- Ertelenmiş iptal thread i hiç sonlandırmaz
- İkisi aynıdır
- Asenkron iptal yalnızca proseslerde vardır
> POSIX varsayılanı ertelenmiş iptaldir.

? coktan
Linux ta thread ler nasıl uygulanır?
- Yalnızca kullanıcı kütüphanesiyle, çekirdek bilmez
* clone() sistem çağrısıyla; hangi kaynakların paylaşılacağı bayraklarla belirlenen görevler (task) olarak
- Ayrı bir thread çekirdeğiyle
- Yalnızca fork ile
- Linux thread desteklemez
> Linux proses ve thread i ayırmaz; ikisi de task_struct tır.

? coktan
Gustafson yasası Amdahl yasasından farklı olarak neyi varsayar?
- Paralel kısmın sabit olduğunu
* Problem boyutunun çekirdek sayısıyla büyüdüğünü; bu yüzden ölçeklenen hızlanmanın çekirdek sayısıyla neredeyse doğrusal artabileceğini
- Seri kısmın sıfır olduğunu
- Çekirdek sayısının sabit olduğunu
- Hızlanmanın hiçbir zaman 1 i geçmediğini
> Amdahl sabit problem boyutunu varsayar.

? dy
Kullanıcı düzeyi thread lerde bağlam değiştirme çekirdeğe geçmeden yapılabildiği için genellikle daha hızlıdır.
= doğru
> Ancak çekirdek bu thread leri ayrı zamanlayamaz.

? dy
Amdahl yasasına göre çekirdek sayısını iki katına çıkarmak çalışma süresini her zaman yarıya indirir.
= yanlış
> Seri kısım değişmediği için kazanç her zaman yarıdan azdır (seri kısım sıfır değilse).

? klasik
Bir programın çalışma süresinin %30 u seri, %70 i paralelleştirilebilir. (a) 2, (b) 8 çekirdekte Amdahl hızlanmasını, (c) sonsuz çekirdekteki üst sınırı hesaplayınız ve sonucu yorumlayınız.
= Hızlanma S(N) = 1 / (0,3 + 0,7/N). (a) N = 2: 1 / (0,3 + 0,35) = 1 / 0,65 ≈ 1,54. (b) N = 8: 1 / (0,3 + 0,0875) = 1 / 0,3875 ≈ 2,58. (c) N → ∞: 1 / 0,3 ≈ 3,33. Yorum: 8 çekirdekte verim 2,58 / 8 ≈ %32 dir; çekirdek eklemenin getirisi hızla azalır. Performansı artırmak için önce seri kısmı küçültmek gerekir. Puanlama: formül (2), üç hesap (3 × 2), yorum (2).
> Gerçekte senkronizasyon ve iletişim maliyeti hızlanmayı daha da azaltır.
