# 1. Hafta: İşletim Sistemine Giriş ve Yapısı

## kolay

? coktan
İşletim sisteminin temel görevi hangisidir?
- Yalnızca dosya düzenlemek
* Donanım kaynaklarını yönetmek ve uygulamalara ortak, güvenli bir çalışma ortamı sağlamak
- Yalnızca internete bağlanmak
- Program derlemek
- Kullanıcı arayüzü tasarlamak
> İşletim sistemi bir kaynak yöneticisi ve donanım üzerinde bir soyutlama katmanıdır.

? coktan
Çekirdek (kernel) nedir?
- Kullanıcının çalıştırdığı ilk uygulama
* İşletim sisteminin her zaman bellekte bulunan ve ayrıcalıklı modda çalışan çekirdek kısmı
- Bir donanım bileşeni
- Grafik arayüz
- Derleyici
> Diğer sistem programları ve uygulamalar çekirdeğin hizmetlerini kullanır.

? coktan
Sistem çağrısı (system call) nedir?
- Bir donanım arızası
* Kullanıcı programının çekirdekten hizmet istemek için kullandığı programlama arayüzü
- Bir derleyici komutu
- Bir kullanıcı fonksiyonu
- Ağ bağlantısı
> Örneğin read, write, fork, open.

? coktan
Kullanıcı modu ile çekirdek modu ayrımının amacı nedir?
- Programları hızlandırmak
* Ayrıcalıklı komutların yalnızca işletim sistemince çalıştırılmasını sağlayarak sistemi hatalı veya kötü niyetli programlardan korumak
- Bellek kullanımını azaltmak
- Ekran çözünürlüğünü ayarlamak
- Dosyaları sıkıştırmak
> Mod biti donanımda tutulur.

? coktan
Bir G/Ç aygıtı işini bitirdiğinde CPU ya bunu genellikle nasıl bildirir?
- CPU yu kapatarak
* Kesme (interrupt) üreterek
- Belleği silerek
- Programı sonlandırarak
- Ekrana yazı yazarak
> CPU mevcut işini bırakıp ilgili kesme işleyicisine geçer.

? dy
printf gibi bir kütüphane fonksiyonu, sonunda write gibi bir sistem çağrısı kullanabilir.
= doğru
> Kütüphaneler sistem çağrılarını sarmalar ve tamponlama gibi ek iş yapar.

? dy
Kullanıcı modundaki bir program ayrıcalıklı bir komutu doğrudan çalıştırabilir.
= yanlış
> Donanım bunu yakalar (trap) ve kontrol işletim sistemine geçer.

? klasik
Bir kullanıcı programının read() sistem çağrısı yapmasından sonucun programa dönmesine kadar geçen adımları kullanıcı/çekirdek modu geçişleriyle açıklayınız.
= 1) Program kütüphane fonksiyonu read() ı çağırır; kütüphane sistem çağrı numarasını ve parametreleri yazmaçlara koyar. 2) Özel bir komut (trap/syscall) çalıştırılır; donanım mod bitini çekirdek moduna çevirir ve kontrolü sistem çağrısı işleyicisine aktarır. 3) Çekirdek, numaraya göre sistem çağrı tablosundan ilgili fonksiyonu bulur, parametreleri doğrular ve işlemi yapar (gerekirse proses G/Ç için bekletilir). 4) Sonuç yazmaca konur, mod kullanıcı moduna döner ve program trap tan sonraki komuttan devam eder. Puanlama: trap ve mod geçişi (4), çağrı tablosu ve doğrulama (3), dönüş (3).
> Parametre doğrulaması çekirdeğin güvenliği için kritiktir.

## orta

? coktan
Monolitik çekirdeğin mikroçekirdeğe göre avantajı nedir?
* Bileşenler aynı adres alanında olduğundan çağrılar hızlıdır (daha az mesajlaşma ve mod geçişi)
- Daha güvenli ve hata yalıtımı daha iyidir
- Çekirdek kodu daha küçüktür
- Sürücüler kullanıcı modunda çalışır
- Genişletmek daha kolaydır
> Mikroçekirdekte hizmetler kullanıcı modunda çalışır ve mesajla haberleşir; bu ek maliyet getirir.

? coktan
Kesme (interrupt) ile trap (yazılım kesmesi/istisna) arasındaki fark nedir?
- Fark yoktur
* Kesme dış donanımdan asenkron gelir; trap çalışan programın kendisinden (hata veya sistem çağrısı) senkron oluşur
- Trap yalnızca donanımdan gelir
- Kesme yalnızca kullanıcı modunda oluşur
- Trap çekirdeği kapatır
> Örneğin sıfıra bölme ve sistem çağrısı birer trap tır.

? coktan
Zamanlayıcı (timer) kesmesinin işletim sistemi için önemi nedir?
- Saati göstermek
* Bir programın CPU yu süresiz tutmasını engelleyerek kontrolün düzenli olarak işletim sistemine dönmesini sağlamak
- Disk hızını artırmak
- Belleği temizlemek
- Ağ paketlerini saymak
> Kesintili (preemptive) zamanlama zamanlayıcıya dayanır.

? coktan
DMA (doğrudan bellek erişimi) neden kullanılır?
- CPU yu hızlandırmak için
* Büyük veri aktarımlarında her bayt için CPU yu meşgul etmeden aygıt ile bellek arasında blok aktarımı yapmak için
- Kesmeleri kapatmak için
- Sanal bellek için
- Dosya sistemi için
> Aktarım sonunda tek bir kesme üretilir.

? coktan
Hangisi bir sistem çağrısı kategorisi değildir?
- Proses kontrolü (fork, exit)
- Dosya yönetimi (open, read)
- Aygıt yönetimi (ioctl)
- İletişim (pipe, socket)
* Derleyici optimizasyonu
> Derleyici optimizasyonu çekirdek hizmeti değildir.

? dy
Linux un yüklenebilir çekirdek modülleri, monolitik çekirdeğe çalışma anında işlev eklemeye olanak tanır.
= doğru
> Sürücüler sistemi yeniden başlatmadan yüklenebilir.

? dy
Mikroçekirdek mimarisinde dosya sistemi ve aygıt sürücüleri genellikle çekirdek modunda çalışır.
= yanlış
> Mikroçekirdekte bu hizmetler kullanıcı modundaki sunucu süreçlerdir.

? klasik
Monolitik, katmanlı ve mikroçekirdek işletim sistemi yapılarını avantaj ve dezavantajlarıyla karşılaştırınız; her biri için bir örnek veriniz.
= Monolitik: tüm hizmetler tek çekirdek adres alanında; avantaj: hızlı (doğrudan fonksiyon çağrısı); dezavantaj: bir sürücü hatası tüm sistemi çökertebilir, bakımı zor. Örnek: Linux, geleneksel UNIX. Katmanlı: her katman yalnızca alttakini kullanır; avantaj: tasarım ve hata ayıklama kolay; dezavantaj: katmanları tanımlamak zor, her katman geçişi ek maliyet. Örnek: THE sistemi. Mikroçekirdek: çekirdekte yalnızca IPC, temel zamanlama ve bellek yönetimi; diğer hizmetler kullanıcı modunda; avantaj: güvenilirlik, genişletilebilirlik; dezavantaj: mesajlaşma maliyeti. Örnek: Mach, QNX, MINIX 3. Puanlama: her yapı için açıklama, artı/eksi ve örnek (3 + 3 + 3), karşılaştırma özeti (1).
> Modern sistemler çoğu zaman melezdir (ör. macOS XNU, Windows).

## zor

? coktan
Bir sistem çağrısına parametreler hangi yollarla aktarılabilir?
- Yalnızca yazmaçlarla
* Yazmaçlarla, bellekte bir blok (tablo) adresiyle veya yığın üzerinden
- Yalnızca dosyaya yazılarak
- Yalnızca ağ üzerinden
- Parametre aktarılamaz
> Parametre sayısı fazla ise blok adresi yazmaçla iletilir.

? coktan
Bir kullanıcı programı sonsuz döngüye girerse tek işlemcili, kesintili (preemptive) bir sistemde ne olur?
- Sistem tamamen kilitlenir
* Zamanlayıcı kesmesi kontrolü çekirdeğe verir; diğer prosesler çalışmaya devam eder
- Program otomatik silinir
- Bilgisayar yeniden başlar
- Disk biçimlendirilir
> Kesintisiz (cooperative) sistemlerde ise program CPU yu bırakmadıkça diğerleri çalışamaz.

? coktan
Önyükleme (boot) sürecinde ilk çalışan kod genellikle nedir?
- Kullanıcı kabuğu
* Kalıcı bellekteki (ROM/flash) ürün yazılımı (BIOS/UEFI) ve ardından önyükleyici (bootloader)
- Web tarayıcısı
- Çekirdek modülleri
- Sayfa tablosu
> Önyükleyici çekirdeği belleğe yükler ve kontrolü ona verir.

? coktan
Sanallaştırmada tip 1 (bare-metal) hipervizör ne demektir?
- Bir uygulama olarak ana işletim sisteminin üzerinde çalışır
* Doğrudan donanım üzerinde çalışır ve misafir işletim sistemlerine sanal makineler sunar
- Yalnızca konteyner çalıştırır
- Yalnızca emülatördür
- Donanım gerektirmez
> Örnek: VMware ESXi, Xen. Tip 2 örneği: VirtualBox.

? coktan
Konteynerler (ör. Docker) sanal makinelerden temel olarak nasıl ayrılır?
- Her konteynerin kendi çekirdeği vardır
* Konteynerler ana makinenin çekirdeğini paylaşır ve ad alanları/cgroups ile yalıtılır
- Konteynerler donanımı emüle eder
- Konteynerler daha fazla bellek kullanır
- Aralarında fark yoktur
> Bu yüzden daha hafif ama çekirdek düzeyinde daha az yalıtılmıştır.

? dy
Sistem çağrısı yapmak sıradan bir fonksiyon çağrısından daha maliyetlidir.
= doğru
> Mod geçişi, yazmaç kaydetme ve parametre doğrulaması ek maliyet getirir.

? dy
Kesme vektör tablosu, kullanıcı programlarının doğrudan değiştirebileceği bir yapıdır.
= yanlış
> Korunan çekirdek belleğindedir; değiştirilebilseydi her program çekirdeği ele geçirebilirdi.

? klasik
Çift modlu (dual-mode) çalışma, zamanlayıcı ve bellek koruması mekanizmalarının birlikte işletim sistemini nasıl koruduğunu açıklayınız. Her biri olmasaydı nasıl bir sorun ortaya çıkardı?
= Çift mod: ayrıcalıklı komutlar (G/Ç, kesme yönetimi, zamanlayıcı ayarı) yalnızca çekirdek modunda çalışır; olmasaydı bir program doğrudan diske yazıp diğer kullanıcıların verilerini bozabilirdi. Zamanlayıcı: belirli aralıklarla kesme üreterek kontrolü işletim sistemine geri verir; olmasaydı sonsuz döngüdeki bir program CPU yu sonsuza kadar tutabilirdi. Bellek koruması (taban/sınır yazmaçları veya sayfa tabloları): her proses yalnızca kendi adres alanına erişir; olmasaydı bir program çekirdeğin veya başka prosesin belleğini okuyup değiştirebilirdi (ör. kesme vektörünü değiştirmek). Üçü birlikte: koruma ayarlarını değiştiren komutlar ayrıcalıklı olduğundan, kullanıcı programı korumayı kapatamaz. Puanlama: üç mekanizma ve olmaması hâlindeki sorun (3 × 3), birlikte çalışma (1).
> Bu mekanizmalar donanım desteği olmadan güvenilir biçimde sağlanamaz.
