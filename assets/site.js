
{
const ROOT=new URL('../',document.currentScript.src).href;
const CFG={ad:'Tıkır',kayit:'',giris:'',whatsapp:'',tel:'',eposta:'',kvkkapp:''};
const CTA_MSG=document.documentElement.lang==='en'?{kayit:'The sign-up link has not been added yet.',giris:'The sign-in link has not been added yet.',whatsapp:'The WhatsApp number has not been added yet.',tel:'The phone number has not been added yet.',eposta:'The email address has not been added yet.',kvkkapp:'The privacy page link has not been added yet.'}:{kayit:'Kayıt sayfasının adresi henüz eklenmedi.',giris:'Programa giriş adresi henüz eklenmedi.',whatsapp:'WhatsApp numarası henüz eklenmedi.',tel:'Telefon numarası henüz eklenmedi.',eposta:'E-posta adresi henüz eklenmedi.',kvkkapp:'Programdaki KVKK sayfasının adresi henüz eklenmedi.'};
const PAGE=document.documentElement.dataset.page||'';
/* çok sayfalı sürümde başka sayfaların öğeleri yoktur: eksik öğe için boş bir yer tutucu döner */
const NUL=document.createElement('div');
const $=(s,r=document)=>r.querySelector(s)||(PAGE?NUL:null),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const IC={yatak:'<path d="M3 19V6M3 15h18v4M21 15v-3a3 3 0 0 0-3-3h-7v6"/><circle cx="7" cy="11.5" r="2"/>',
 catal:'<path d="M7 3v8M5 3v4a2 2 0 0 0 4 0V3M7 11v10M17 21V3c-2 1-3.5 4-3.5 8h3.5"/>',
 kahve:'<path d="M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM16 10h2a2 2 0 0 1 0 4h-2M8 3v3M12 3v3"/>',
 bufe:'<path d="M3 9l2-5h14l2 5zM4 9v12h16V9M10 21v-6h4v6"/>',
 pasta:'<path d="M4 21h16M5 21v-7h14v7M5 17c2 1 3-1 5 0s3 1 5 0 3-1 4 0M12 14V9"/><circle cx="12" cy="6.5" r="1"/>',
 tekel:'<path d="M10 3h4M10 3v4l-2 3v11h8V10l-2-3V3M8 14h8"/>',
 sepet:'<path d="M3 9h18l-2 11H5zM8 9l3-6M16 9l-3-6M9 13v4M15 13v4"/>',
 giyim:'<path d="M8 3L3 6l2 4 3-1v12h8V9l3 1 2-4-5-3a4 4 0 0 1-8 0z"/>',
 tekno:'<path d="M5 5h14v10H5zM2 19h20"/>',
 aksesuar:'<circle cx="6" cy="14" r="3"/><circle cx="18" cy="14" r="3"/><path d="M9 14h6M3 14l2-6M21 14l-2-6"/>',
 kitap:'<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 21a2 2 0 0 1 2-2h13"/>',
 pati:'<circle cx="8" cy="8" r="1.8"/><circle cx="16" cy="8" r="1.8"/><circle cx="4.5" cy="12.5" r="1.8"/><circle cx="19.5" cy="12.5" r="1.8"/><path d="M12 12c-3 0-5 3-5 5.5a2 2 0 0 0 3 1.5c1-.5 3-.5 4 0a2 2 0 0 0 3-1.5c0-2.5-2-5.5-5-5.5z"/>',
 cicek:'<circle cx="12" cy="8" r="2"/><circle cx="12" cy="4.5" r="1.7"/><circle cx="15.5" cy="8" r="1.7"/><circle cx="8.5" cy="8" r="1.7"/><circle cx="12" cy="11.5" r="1.7"/><path d="M12 13.5V21M12 18c-2 0-3-1-4-3M12 17c2 0 3-1 4-3"/>',
 makas:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.5 7.5L20 18M8.5 16.5L20 6"/>',
 araba:'<path d="M3 16v-4l2-5h14l2 5v4zM3 12h18"/><circle cx="7.5" cy="16.5" r="2"/><circle cx="16.5" cy="16.5" r="2"/>',
 telefon:'<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
 aski:'<path d="M12 7a2 2 0 1 1 2-2M12 7v2L3 16h18l-9-7"/>',
 spor:'<path d="M6 7v10M3 9v6M18 7v10M21 9v6M6 12h12"/>',
 kutu:'<path d="M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10"/>',
 qr:'<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 14h2M14 18v2M18 18h2v2"/>',
 kisi:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
 yildiz:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
 takvim:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
 barkod:'<path d="M4 5v14M7 5v14M10 5v14M14 5v14M16 5v14M20 5v14"/>',
 ekip:'<circle cx="9" cy="8" r="3.5"/><path d="M2 20a7 7 0 0 1 14 0M16 4.5a3.5 3.5 0 0 1 0 7M18 13.5a7 7 0 0 1 4 6.5"/>',
 katman:'<path d="M12 3l9 5-9 5-9-5zM3 13l9 5 9-5"/>',
 kalkan:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4"/>',
 kilit:'<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
 liste:'<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
 cihaz:'<rect x="2" y="4" width="14" height="10" rx="1"/><rect x="17" y="8" width="5" height="12" rx="1"/><path d="M6 18h7"/>',
 grafik:'<path d="M3 20h18M6 20v-6M11 20V9M16 20v-9"/>',
 saat:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 hediye:'<rect x="3" y="8" width="18" height="13" rx="1"/><path d="M3 12h18M12 8v13M12 8C10 4 6 4 6 6.5S12 8 12 8zm0 0c2-4 6-4 6-1.5S12 8 12 8z"/>',
 tasi:'<path d="M4 7h13l-3-3M20 17H7l3 3"/>',
 dil:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
 bulut:'<path d="M7 18a4 4 0 0 1-.5-8 6 6 0 0 1 11.5 2 3 3 0 0 1 0 6z"/>',
 yazici:'<path d="M6 9V3h12v6M6 17H4v-6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v6h-2M6 14h12v7H6z"/>',
 ok:'<path d="M5 12h14M13 6l6 6-6 6"/>'
};
const ic=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${IC[n]}</svg>`;

/* ---- Veri ---- */
const SEK=[
 {ad:'Restoran / dönerci',g:0,ic:'catal',p:'restoran'},{ad:'Kafe',g:0,ic:'kahve',p:'kafe'},{ad:'Büfe',g:0,ic:'bufe'},{ad:'Pastane',g:0,ic:'pasta',p:'pastane'},{ad:'Tekel',g:0,ic:'tekel'},
 {ad:'Market',g:1,ic:'sepet',p:'market'},{ad:'Giyim / butik / ayakkabı',g:1,ic:'giyim',p:'giyim'},{ad:'Teknoloji mağazası',g:1,ic:'tekno'},{ad:'Aksesuar mağazası',g:1,ic:'aksesuar'},{ad:'Kırtasiye / kitapçı',g:1,ic:'kitap'},{ad:'Pet shop',g:1,ic:'pati'},{ad:'Çiçekçi',g:1,ic:'cicek'},
 {ad:'Berber / kuaför',g:2,ic:'makas',p:'berber'},{ad:'Oto yıkama / oto servis',g:2,ic:'araba',p:'oto-yikama'},{ad:'Telefon teknik servisi',g:2,ic:'telefon',p:'teknik-servis'},{ad:'Kuru temizleme / terzi / ayakkabı tamiri',g:2,ic:'aski'},{ad:'Spor salonu / pilates / stüdyo',g:2,ic:'spor'},{ad:'Otel / pansiyon',g:2,ic:'yatak',p:'otel'},
 {ad:'Diğer',g:3,ic:'kutu'}
];
const GRUP=[['Yeme-içme','Masa, garson, mutfak, QR menü ve paket servis tek sistemde.'],['Perakende','Barkodlu hızlı kasa, stok ve varyantlar.'],['Hizmet','Randevu, iş takibi, müşteri kartı.'],['Diğer','Genel satış ve stok.']];
const STRIP=[['Restoran','catal','restoran'],['Kafe','kahve','restoran'],['Market','sepet','market'],['Berber','makas','berber'],['Oto yıkama','araba','oto-yikama'],['Teknik servis','telefon','sektorler'],['Giyim','giyim','sektorler'],['+11 sektör','kutu','sektorler']];
const F6=[
 ['qr','Çok dilli QR menü','Misafir masadaki kodu okutur; menüyü 5 dilde görür, sipariş verir, garson çağırır, hesap ister.'],
 ['kisi','Garson uygulaması','Garson siparişi kendi telefonundan alır, yalnız kendi bölümünün masalarını görür. Sipariş mutfağa anında düşer.'],
 ['yildiz','Menü mühendisliği','Hangi yemeğin size para kazandırdığını görün; hangi ürün öne çıkmalı, hangisi menüden çıkmalı.',1],
 ['takvim','Randevu','Berber, kuaför ve stüdyolar için usta ve koltuk bazlı randevu, sıra ve geri çağırma.'],
 ['barkod','Barkodlu kasa','Tartılı ürün, IMEI\'li cihaz, karma ödeme ve hesap bölme. Kuyruk kısalır.'],
 ['ekip','Personel vardiyaları','Haftalık plan, günlük bölüm ataması, izin talepleri ve yoğun saat tahmini.',1]
];
const NEDEN=[
 ['19 sektöre özel panel','Her sektör kendi ekranlarını görür; size gereksiz menü kalabalığı yok.'],
 ['Menü mühendisliği','Hangi yemeğin size para kazandırdığını görürsünüz.'],
 ['Yoğun saat tahmini','Cuma akşamı kaç garson lazım, geçmiş satışlarınıza bakıp program söyler.'],
 ['Personelin kendi uygulaması','Vardiya, bölüm, izin talebi ve kontrol listesi personelin telefonunda.'],
 ['Çok dilli QR menü ve alerjen filtresi','Turistik bölgeler için 5 dil; misafir "şunları içermesin" diye süzer.'],
 ['Bekleme listesi ve sıra sayfası','Kapıdaki kalabalığı müşteri kaybetmeden yönetirsiniz; misafir sırasını telefondan izler.'],
 ['Hediye kartı','Yeni bir gelir kapısı; kodla her kasada, kısmen de kullanılır.'],
 ['Kolay geçiş','Eski programınızdaki ürün ve müşterileri, veresiye bakiyeleriyle, Excel ile tek seferde taşırsınız.'],
 ['Kurulum yok','Tarayıcıdan açılır; her cihazda aynı hesap.']
];
const SEC=[
 ['katman','İşletme verisi ayrı','Her işletmenin verisi diğerlerinden ayrıdır; başka bir işletmenin personeli sizin hiçbir verinizi göremez. Bu, her sürümde otomatik testlerle denenir.'],
 ['kalkan','Yetkiye göre erişim','Garson kasayı, kasiyer raporu, şube personeli başka şubeyi göremez. Yetkileri siz verirsiniz.'],
 ['kilit','Kişisel veriler şifreli','Müşteri adı, telefonu gibi bilgiler veritabanında şifreli saklanır (KVKK).'],
 ['liste','İşlem kaydı','Silinen, değiştirilen ve iade edilen her işlem, kimin yaptığıyla birlikte kayıtlıdır.'],
 ['kisi','İki adımlı doğrulama','Hesabınıza girişte ikinci bir doğrulama adımı açabilirsiniz.'],
 ['cihaz','Oturum yönetimi','Hangi cihazlarda oturumun açık olduğunu görür, istediğinizi uzaktan kapatırsınız.']
];
const SSS=[
 ['Kurulum gerekiyor mu?','Hayır. Program tarayıcıdan açılır. Yalnız fiş ve mutfak yazıcısı kullanacaksanız Windows bilgisayara küçük bir yazdırma aracı kurulur.','bas'],
 ['Ücretsiz deneme süresi ne kadar?','14 gün. Deneme süresince programı kendi ürünleriniz ve ekibinizle kullanırsınız; süre bitince size uygun paketi birlikte seçeriz.','ucret'],
 ['Eski programımdaki veriler taşınır mı?','Evet. Ürünlerinizi ve müşterilerinizi, veresiye bakiyeleriyle birlikte, Excel ya da CSV dosyasıyla tek seferde aktarabilirsiniz.','bas'],
 ['Hangi sektörlere uygun?','Restoran, kafe, market, berber ve oto yıkama başta olmak üzere 19 sektöre özel panel var. Her sektör kendi ekranlarını görür. Tamamı <a href="#sektorler">Sektörler</a> sayfasında.','bas'],
 ['Hangi cihazlarda çalışır?','Bilgisayar, tablet ve telefonda; güncel bir tarayıcı yeterli. Aynı hesapla her cihazdan girersiniz.','cihaz'],
 ['Fiş yazıcım çalışır mı?','Fiş ve mutfak yazıcılarına Windows yazdırma aracıyla doğrudan yazdırılır. Yazıcı modeliniz için bize <a href="#iletisim">sorabilirsiniz</a>.','cihaz'],
 ['Yazarkasa (ÖKC) ve e-Fatura desteği var mı?','Şu an yok. Yazarkasa bağlantısı ile e-Adisyon, e-Arşiv ve e-Fatura yol haritamızda.','cihaz'],
 ['İnternet kesilirse ne olur?','Program bulut tabanlıdır ve internet bağlantısıyla çalışır. Kesintiye karşı telefonunuzun mobil verisini ya da ikinci bir hattı yedek bağlantı olarak kullanmanızı öneririz. Kayıtlarınız sunucuda saklandığı için bağlantı gelince kaldığınız yerden devam edersiniz.','cihaz'],
 ['Personelim kendi telefonundan girebilir mi?','Evet. Herkes kendi yetkisiyle kendi telefonundan girer. Garson siparişi telefondan alır; personel vardiyasını, bölümünü ve günlük hedefini "Bugünüm" ekranında görür, izin ve vardiya değişimi isteyebilir.','ozel'],
 ['Birden fazla şubem var, kullanabilir miyim?','Evet. Şubelerinizi tek hesaptan yönetir, şube bazında yetki verir ve şubeleri karşılaştırırsınız. Başlangıç ve İşletme paketleri tek şube içindir; birden fazla şubesi olan işletmeler Zincir paketini kullanır.','ozel'],
 ['Yemek platformlarından gelen siparişler ekrana düşer mi?','Bunun için entegrasyon altyapısı var. Siparişlerin gelmesi için her platformda işletmenizin iş ortağı hesabı olması gerekir. Ayrıntılar için bize <a href="#iletisim">yazabilirsiniz</a>.','ozel'],
 ['Müşteri mesajları otomatik mi gider?','Hayır. Mesajlar WhatsApp bağlantısıyla gider ve her birini personeliniz tek dokunuşla kendisi gönderir.','ozel'],
 ['QR menü hangi dillerde?','Türkçe, İngilizce, Almanca, Rusça ve Arapça. Menüde 14 alerjen ve diyet etiketi var; misafir istemediği içerikleri süzebilir.','ozel'],
 ['Verilerim güvende mi?','Her işletmenin verisi ayrı tutulur, kişisel veriler şifreli saklanır, her işlem kimin yaptığıyla kayıtlıdır. Ayrıntılar <a href="#guvenlik">Güvenlik</a> sayfasında.','ucret'],
 ['Verilerim hangi ülkede saklanıyor?','<span data-cfg="sunucu">Verilerin Türkiye\'de barındırılması planlanıyor (KVKK).</span>','ucret'],
 ['Aboneliği nasıl sonlandırırım?','Taahhüt yoktur; bize yazmanız yeterli, aboneliğiniz dönem sonunda sona erer. Koşullar <a href="#kullanim-kosullari">Kullanım koşulları</a> sayfasında yer alacak.','ucret']
];
const SSG=[['','Tümü'],['bas','Başlarken'],['cihaz','Cihaz ve donanım'],['ozel','Özellikler'],['ucret','Ücret ve güvenlik']];
const FG=[
 {id:'kasa',ad:'Satış ve kasa',ic:'barkod',k:'market',l:['Hızlı satış ekranı ve barkodlu market kasası (tartılı ürün, IMEI\'li cihaz desteği)','Nakit, kart, havale, veresiye ve karma ödeme; hesap bölme; döviz ile tahsilat','Kasa açma ve kapama, gün sonu, kasa hareketleri, gider defteri','İade ve değişim, iade fişi (müşteriye bakiye olarak)','Müşteri ekranı: kasadaki ikinci ekranda sepet ve tutar','Fiş ve mutfak yazıcılarına doğrudan yazdırma (Windows yazdırma aracı)']},
 {id:'rest',ad:'Restoran ve kafe',ic:'catal',k:'restoran',l:['Sürükle-bırak masa planı; bahçe, teras, salon gibi bölümler; doluluk görünümü','Garson ekranı: garson telefondan sipariş alır, yalnız kendi bölümünün masalarını görür','Mutfak ekranı ve mutfak yazıcısı','QR menü, masadan QR sipariş, garson çağırma, hesap isteme','Rezervasyon ve bekleme listesi: tahmini süre, "masanız hazır" mesajı, misafirin sırasını izlediği sayfa','Paket servis, gel-al, kurye takibi, arayanı tanıma','Yemek platformu siparişlerinin aynı ekrana düşmesi için entegrasyon altyapısı (her platform için iş ortağı hesabı gerekir)','Komisyonsuz online sipariş sayfası: işletmenizin kendi linki']},
 {id:'qr',ad:'Çok dilli QR menü',ic:'dil',k:'qr',l:['Menü 5 dilde: Türkçe, İngilizce, Almanca, Rusça, Arapça','14 alerjen ve diyet etiketleri: vegan, vejetaryen, glütensiz, acı, helal, laktozsuz','Misafir "şunları içermesin" diye menüyü süzebilir']},
 {id:'hiz',ad:'Hizmet sektörleri',ic:'makas',k:'berber',l:['Berber ve kuaför: randevu, koltuk ve usta takibi, sıra, müşteri notları, uzun süredir gelmeyen müşteriye geri çağırma','Oto yıkama: bölme takibi, yıkamacı primleri, yıkama kartı, müşteriyi geri kazanma','Teknik servis: cihaz kabul, IMEI, iş takibi, müşteriye durum bağlantısı','Pastane: pasta siparişi ve üretim planı; çiçekçi: çiçek siparişleri']},
 {id:'stok',ad:'Stok ve ürün',ic:'kutu',k:'stok',l:['Ürün kataloğu, kategoriler, beden ve renk varyantları, toplu fiyat güncelleme','Reçete ile hammadde düşümü ve reçete maliyeti','Stok hareketleri, tedarikçiler, barkod etiketi','Eski programdan Excel/CSV ile ürün ve müşteri aktarımı (veresiye bakiyeleriyle)']},
 {id:'mus',ad:'Müşteri ve pazarlama',ic:'hediye',k:'musteri',l:['Müşteri kartları ve veresiye takibi','Sadakat puanı ve kampanyalar','Hediye kartı: satış, kısmi kullanım, bakiye takibi','WhatsApp bağlantısıyla müşteri mesajları: personel tek dokunuşla gönderir','Değerlendirme toplama']},
 {id:'per',ad:'Personel ve ekip',ic:'ekip',k:'personel',l:['Rol ve yetki: sahip, müdür, kasiyer, garson, mutfak; personele özel yetki','Haftalık vardiya planı, günlük bölüm ataması, otomatik dağıtım','Personelin telefonunda "Bugünüm": vardiya, bölüm, günlük satış, hedef','İzin ve vardiya değişim talepleri; fotoğraflı açılış ve kapanış kontrol listeleri','Yoğun saat tahmini: geçmiş satışlara göre kaç garson gerektiği','Personel performansı, puantaj ve maaş']},
 {id:'rap',ad:'Rapor, finans ve yönetim',ic:'grafik',k:'menu',l:['Günlük özet, satış raporları, ödeme yöntemine göre dağılım','Muhasebe ve KDV özeti, banka hesapları','Menü mühendisliği: hangi ürün kazandırıyor, hangisi menüden çıkmalı','Çoklu şube: şube bazlı yetki ve şube karşılaştırma','Takvim, duyurular, işlem kaydı (kim ne yaptı)']}
];
const SP={
 'restoran':{ad:'Restoran ve kafe',ic:'catal',k:'restoran',ph:'garson',h:'Restoran ve kafeler için adisyon programı',d:'Yoğun saatte garson mutfakla salon arasında koşar, sipariş karışır, hesap kâğıtta kalır. Kapıda bekleyen misafir sıkılıp gider; gün sonunda hangi yemeğin gerçekten kazandırdığını kimse bilmez.',c:['Sürükle-bırak masa planı: salon, bahçe, teras ve doluluk tek bakışta','Garson siparişi telefondan alır, mutfak ekranına ve yazıcısına anında düşer','QR menü 5 dilde; misafir masadan sipariş verir, garson çağırır, hesap ister','Rezervasyon ve bekleme listesi; misafir sırasını kendi telefonundan izler','Paket servis, gel-al, kurye takibi ve arayanı tanıma','Menü mühendisliği ile kâr etmeyen ürünü görürsünüz']},
 'berber':{ad:'Berber ve kuaför',ic:'makas',k:'berber',ph:'bugunum',h:'Berber ve kuaförler için randevu ve kasa programı',d:'Randevular defterde, telefon çalarken koltuktaki müşteri bekler. Hangi ustanın ne kadar iş yaptığı ay sonunda hesaplanır, uzun süredir gelmeyen müşteriyi kimse hatırlamaz.',c:['Usta ve koltuk bazlı randevu takvimi','Randevusuz gelenler için sıra (walk-in)','Müşteri notları: hangi kesim, hangi boya','Uzun süredir gelmeyen müşteriye tek dokunuşla geri çağırma mesajı','Usta performansı, puantaj ve prim','Hızlı satış, karma ödeme ve gün sonu']},
 'oto-yikama':{ad:'Oto yıkama ve oto servis',ic:'araba',k:'oto',ph:'gunsonu',h:'Oto yıkama ve oto servisler için iş takip programı',d:'Hangi araç hangi bölmede, ne zaman biter belli değil; müşteri sürekli sorar. Yıkamacı primleri ay sonunda tartışma olur, bir kez gelen müşteri bir daha dönmez.',c:['Bölme (bay) takibi: hangi araç nerede, hangi aşamada','Yıkamacı primleri otomatik hesaplanır','Yıkama kartı ile peşin paket satışı','Müşteriyi geri kazanma: uzun süredir gelmeyene mesaj','Hızlı satış, karma ödeme, gün sonu','Kim ne yaptı: her işlem kayıtlı']},
 'market':{ad:'Market',ic:'sepet',k:'market',ph:'gunsonu',h:'Marketler için barkodlu kasa ve stok programı',d:'Kasada kuyruk uzar, tartılı ürün ve veresiye defteri işi yavaşlatır. Stok sayımı bir gün sürer, hangi ürünün bittiğini raf boşalınca öğrenirsiniz.',c:['Barkodlu hızlı kasa ve tartılı ürün desteği','Nakit, kart, veresiye ve karma ödeme','Stok hareketleri, tedarikçiler, barkod etiketi','Toplu fiyat güncelleme','Müşteri ekranı: sepet ve tutar ikinci ekranda','Eski programdan ürün ve veresiye bakiyeleriyle Excel aktarımı']}
};
const VIEWS={
 yok:['Sayfa bulunamadı | Tıkır',''],
 ana:['Adisyon ve İşletme Yönetimi Programı | Tıkır','Restoran, kafe, market, berber ve oto yıkama için bulut adisyon ve hızlı satış programı. QR menü, barkodlu kasa, stok, personel ve raporlar tek ekranda. Kurulum yok.'],
 ozellikler:['Özellikler: Adisyon, QR Menü, Stok, Personel | Tıkır','Adisyon ve hızlı satış, masa planı, garson uygulaması, QR menü, randevu, barkodlu kasa, stok, veresiye, personel vardiyası ve raporlar: tüm özellikler tek sayfada.'],
 sektorler:['18 Sektöre Özel İşletme Programı | Tıkır','Restoran, kafe, pastane, market, butik, pet shop, çiçekçi, berber, oto yıkama ve teknik servis için hazır panel. Sektörünüzü seçin, program ona göre açılsın.'],
 restoran:['Restoran ve Kafe Adisyon Programı | Tıkır','Restoran ve kafeler için bulut adisyon programı: masa planı, garson telefondan sipariş, mutfak ekranı, QR menü, rezervasyon ve paket servis tek sistemde.'],
 berber:['Berber ve Kuaför Randevu Programı | Tıkır','Berber ve kuaförler için randevu ve kasa programı: koltuk ve usta takibi, sıra, müşteri notları ve uzun süredir gelmeyen müşteriyi geri çağırma.'],
 'oto-yikama':['Oto Yıkama Programı ve İş Takibi | Tıkır','Oto yıkama ve oto servisler için iş takip programı: bölme takibi, yıkamacı primleri, yıkama kartı, müşteriyi geri kazanma ve kasa tek ekranda.'],
 market:['Market Barkod ve Kasa Programı | Tıkır','Marketler için barkodlu hızlı satış programı: tartılı ürün, veresiye takibi, stok, barkod etiketi ve müşteri ekranı. Tarayıcıdan çalışır, kurulum yok.'],
 'qr-menu':['QR Menü ve Masadan QR Sipariş | Tıkır','5 dilde QR menü: Türkçe, İngilizce, Almanca, Rusça ve Arapça. 14 alerjen etiketi, masadan sipariş, garson çağırma ve hesap isteme; adisyonla aynı sistemde.'],
 fiyatlar:['Fiyatlar ve Paketler | Tıkır','Adisyon ve işletme programı paketleri: aylık ya da yıllık ödeme, şube ve personel sayınıza göre seçenekler. Önce ücretsiz deneyin, sonra karar verin.'],
 guvenlik:['Güvenlik ve KVKK | Tıkır','İşletme verisi ayrı tutulur, herkes yalnız yetkisi kadarını görür, kişisel veriler şifreli saklanır ve her işlem kimin yaptığıyla kayıt altına alınır.'],
 iletisim:['Demo İste ve İletişim | Tıkır','Demo isteyin, işletmenize ve sektörünüze uygun adisyon, kasa ve yönetim ekranlarını size gösterelim.'],
 kvkk:['KVKK Aydınlatma Metni | Tıkır','Tıkır KVKK aydınlatma metni: hangi kişisel verilerin hangi amaçla işlendiği ve 6698 sayılı Kanun kapsamındaki haklarınız.'],cerez:['Çerez Politikası | Tıkır','Tıkır çerez politikası: sitede hangi çerezlerin kullanıldığı, ne amaçla kullanıldığı ve çerezleri nasıl yönetebileceğiniz.'],'kullanim-kosullari':['Kullanım Koşulları | Tıkır','Tıkır kullanım koşulları: web sitesinin ve programın kullanımına ilişkin şartlar, taraflar ve sorumluluklar.']
};
const EXTRA={kafe:1,pastane:1,giyim:1,'teknik-servis':1,otel:1,rehber:1};
if(PAGE&&!VIEWS[PAGE])VIEWS[PAGE]=[document.title,''];
const BC={ozellikler:'Özellikler',sektorler:'Sektörler',restoran:'Restoran ve kafe',berber:'Berber ve kuaför','oto-yikama':'Oto yıkama',market:'Market','qr-menu':'QR menü',fiyatlar:'Fiyatlar',guvenlik:'Güvenlik',iletisim:'İletişim',kvkk:'KVKK',cerez:'Çerez politikası','kullanim-kosullari':'Kullanım koşulları'};



Object.assign(IC,{check:'<path d="M5 12.5l4.2 4.2L19 7"/>',gunes:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4 12H2M22 12h-2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5"/>',ay:'<path d="M20 14A8 8 0 1 1 10 4a6 6 0 0 0 10 10z"/>'});
const PH=new Set(['qr','garson','acilis','bugunum','gunsonu']);
const C={nv:'#132238',tl:'#0B948F',tlb:'#dff4f2',bg:'#F4F6FA',w:'#fff',ln:'#dde3ea',ink:'#132238',mut:'#6a7a8e',am:'#ee8f12',amb:'#fff0da',co:'#F06B5B',cob:'#ffe6e1',vi:'#6C63FF',vib:'#ebe9ff',sk:'#2E9BF0',skb:'#e2f1fe'};
function LGr(x,x0,y0,x1,y1,a,b){const g=x.createLinearGradient(x0,y0,x1,y1);g.addColorStop(0,a);g.addColorStop(1,b);return g}
function R(x,X,Y,w,h,r,f,s){x.beginPath();if(x.roundRect)x.roundRect(X,Y,w,h,r);else x.rect(X,Y,w,h);if(f){x.fillStyle=f;x.fill()}if(s){x.strokeStyle=s;x.lineWidth=1;x.stroke()}}
function T(x,s,X,Y,z,c,w,a){x.font=`${w||400} ${z}px Inter,system-ui,sans-serif`;x.fillStyle=c;x.textAlign=a||'left';x.fillText(s,X,Y)}
const NAV=['Satış','Masalar','Randevu','Ürünler','Müşteriler','Personel','Raporlar'];
function desk(x,title,act){
 x.fillStyle=C.bg;x.fillRect(0,0,640,400);
 x.fillStyle=LGr(x,0,0,96,400,'#162a4a','#0b5d63');x.fillRect(0,0,96,400);
 R(x,14,14,26,26,6,LGr(x,14,14,40,40,C.tl,C.sk));T(x,'T',27,32,13,'#fff',800,'center');T(x,'Tıkır',46,31,11,'#fff',700);
 NAV.forEach((n,i)=>{const y=62+i*30;if(i===act){R(x,8,y-16,80,24,6,'rgba(255,255,255,.13)');R(x,8,y-12,3,16,1.5,C.am)};T(x,n,18,y,10,i===act?'#fff':'#9fb0c4',i===act?600:400)});
 x.fillStyle=C.w;x.fillRect(96,0,544,44);x.fillStyle=C.ln;x.fillRect(96,44,544,1);
 T(x,title,112,28,14,C.ink,700);R(x,480,12,92,22,11,C.bg);T(x,'Şube: Merkez',526,27,9.5,C.mut,500,'center');
 x.beginPath();x.arc(604,23,11,0,7);x.fillStyle=LGr(x,593,12,615,34,C.co,C.am);x.fill();T(x,'AY',604,27,9,'#fff',700,'center');
}
function phone(x,title,bg){
 x.fillStyle=C.bg;x.fillRect(0,0,200,420);
 x.fillStyle=bg||LGr(x,0,0,200,64,C.tl,C.sk);x.fillRect(0,0,200,64);
 T(x,'09:41',16,20,9,'#fff',600);T(x,'●●● ▮',184,20,8,'#fff',600,'right');
 T(x,title,16,48,14,'#fff',700);
}
const DRAW={
 restoran(x){desk(x,'Masa planı',1);
  ['Salon','Bahçe','Teras'].forEach((t,i)=>{R(x,112+i*70,56,62,24,12,i?C.w:C.tl,i?C.ln:0);T(x,t,143+i*70,72,10,i?C.mut:'#fff',600,'center')});
  T(x,'Dolu 7 · Boş 3 · Hesap 2',624,72,10,C.mut,500,'right');
  const st=[1,1,0,2,1,0,1,1,2,0,1,1],am=['₺ 840','₺ 1.260','','₺ 2.110','₺ 395','','₺ 720','₺ 1.540','₺ 980','','₺ 260','₺ 615'];
  st.forEach((s,i)=>{const c=i%4,r=(i/4)|0,X=112+c*128,Y=92+r*98;
   R(x,X,Y,118,86,10,s===1?C.tlb:s===2?C.amb:C.w,s===1?'#9fd3d3':s===2?'#f3c98d':C.ln);
   T(x,'Masa '+(i+1),X+12,Y+24,12,C.ink,700);T(x,s===1?'Dolu':s===2?'Hesap istedi':'Boş',X+12,Y+42,10,s===2?'#9a5a00':s?C.tl:C.mut,500);
   if(am[i])T(x,am[i],X+106,Y+74,13,C.ink,700,'right');if(s===1)T(x,(10+i*7)%50+' dk',X+12,Y+74,10,C.mut,400)})},
 berber(x){desk(x,'Randevular · Bugün',2);
  const us=['Emre usta','Can usta','Selin'];us.forEach((u,i)=>{R(x,160+i*155,54,147,26,6,C.w,C.ln);T(x,u,233+i*155,71,11,C.ink,600,'center')});
  for(let h=0;h<8;h++){T(x,(10+h)+':00',112,102+h*37,10,C.mut,500);x.fillStyle=C.ln;x.fillRect(160,92+h*37,457,1)}
  [[0,0,1,'Saç + sakal','Murat B.'],[0,1.5,1,'Saç kesimi','Kerem T.'],[0,3,.5,'Sakal','Ali R.'],[0,5,1.5,'Damat tıraşı','Okan Y.'],[1,.5,1,'Saç kesimi','Burak S.'],[1,2,1,'Çocuk kesimi','Ege K.'],[1,4,1,'Saç + yıkama','Deniz A.'],[2,0,2,'Boya + fön','Zeynep Ç.'],[2,3,1,'Fön','Elif D.'],[2,5,1,'Kesim','Nazlı E.']].forEach(a=>{
   const X=164+a[0]*155,Y=94+a[1]*37,H=a[2]*37-4;R(x,X,Y,139,H,6,[C.tlb,C.vib,C.amb][a[0]]);x.fillStyle=[C.tl,C.vi,C.am][a[0]];x.fillRect(X,Y,3,H);
   T(x,a[3],X+10,Y+14,10,C.ink,600);if(H>24)T(x,a[4],X+10,Y+27,9,C.mut,400)})},
 oto(x){desk(x,'Bölmeler',0);
  [['Bölme 1','34 KLM 482','İç-dış yıkama','Köpük',.45,'Ali'],['Bölme 2','34 TRS 19','Detaylı temizlik','Kurulama',.8,'Hasan'],['Bölme 3','—','Boş','Sıradaki: 34 AB 771',0,''],['Bölme 4','06 NRS 208','Motor yıkama','Durulama',.6,'Mert']].forEach((b,i)=>{
   const X=112+(i%2)*260,Y=56+((i/2)|0)*166;R(x,X,Y,250,156,12,C.w,C.ln);
   T(x,b[0],X+16,Y+28,13,C.ink,700);R(x,X+150,Y+14,86,22,11,b[4]?C.tlb:C.bg);T(x,b[4]?'Çalışıyor':'Boş',X+193,Y+29,9.5,b[4]?C.tl:C.mut,600,'center');
   T(x,b[1],X+16,Y+62,18,C.ink,800);T(x,b[2],X+16,Y+84,11,C.mut,400);
   R(x,X+16,Y+106,218,8,4,C.bg);if(b[4])R(x,X+16,Y+106,218*b[4],8,4,C.tl);
   T(x,b[3],X+16,Y+136,11,C.ink,600);if(b[5])T(x,'Yıkamacı: '+b[5],X+234,Y+136,10,C.mut,400,'right')})},
 market(x){desk(x,'Hızlı satış',0);
  R(x,112,56,282,30,8,C.w,C.ln);T(x,'▮▮▯▮ Barkod okutun veya ürün arayın',124,75,10,C.mut,400);
  ['Ekmek','Süt 1 L','Domates (kg)','Yumurta 30','Ayran','Peynir','Çay 1 kg','Su 5 L','Makarna'].forEach((p,i)=>{const X=112+(i%3)*96,Y=96+((i/3)|0)*72;R(x,X,Y,88,62,8,C.w,C.ln);R(x,X+8,Y+8,20,20,5,i%2?C.tlb:C.amb);T(x,p,X+8,Y+44,10,C.ink,600);T(x,['₺ 15','₺ 38','₺ 42','₺ 189','₺ 18','₺ 245','₺ 310','₺ 45','₺ 29'][i],X+8,Y+56,9,C.mut,500)});
  R(x,406,56,218,332,12,C.w,C.ln);T(x,'Sepet',420,80,13,C.ink,700);
  [['Süt 1 L','x2','₺ 76'],['Domates','1,35 kg','₺ 56,70'],['Ekmek','x3','₺ 45'],['Yumurta 30','x1','₺ 189'],['Çay 1 kg','x1','₺ 310']].forEach((r,i)=>{const Y=110+i*30;T(x,r[0],420,Y,10.5,C.ink,500);T(x,r[1],420,Y+13,9,C.mut,400);T(x,r[2],610,Y,10.5,C.ink,600,'right')});
  x.fillStyle=C.ln;x.fillRect(420,268,190,1);T(x,'Toplam',420,294,12,C.mut,500);T(x,'₺ 676,70',610,296,20,C.ink,800,'right');
  R(x,420,312,92,34,8,C.tl);T(x,'Kart',466,334,12,'#fff',700,'center');R(x,518,312,92,34,8,C.nv);T(x,'Nakit',564,334,12,'#fff',700,'center');
  T(x,'Karma ödeme · Veresiye',515,368,9.5,C.tl,600,'center')},
 rapor(x){desk(x,'Günlük özet',6);
  [['Ciro','₺ 48.620','+12%'],['Fiş','312','+8%'],['Ortalama fiş','₺ 155','+4%']].forEach((k,i)=>{const X=112+i*174;R(x,X,56,164,74,10,C.w,C.ln);T(x,k[0],X+14,78,10,C.mut,500);T(x,k[1],X+14,110,20,C.ink,800);T(x,k[2],X+150,78,10,C.tl,700,'right')});
  R(x,112,142,340,246,10,C.w,C.ln);T(x,'Saatlere göre satış',126,164,11,C.ink,700);
  const v=[2,3,5,9,12,8,6,5,7,11,14,13,9,4];v.forEach((n,i)=>{const h=n*12;R(x,128+i*22.5,370-h,16,h,3,n>=12?LGr(x,0,370-h,0,370,C.co,C.am):LGr(x,0,370-h,0,370,C.sk,C.tl));if(i%3===0)T(x,(10+i)+'',136+i*22.5,382,8.5,C.mut,400,'center')});
  R(x,462,142,162,246,10,C.w,C.ln);T(x,'Ödeme yöntemi',476,164,11,C.ink,700);
  [['Kart',.58,C.tl],['Nakit',.27,C.vi],['Havale',.09,C.sk],['Veresiye',.06,C.am]].forEach((p,i)=>{const Y=190+i*48;T(x,p[0],476,Y,10,C.ink,500);T(x,Math.round(p[1]*100)+'%',610,Y,10,C.ink,700,'right');R(x,476,Y+8,134,7,3.5,C.bg);R(x,476,Y+8,134*p[1],7,3.5,p[2])})},
 personel(x){desk(x,'Vardiya planı · Bu hafta',5);
  const g=['Pzt','Sal','Çar','Per','Cum','Cmt','Paz'];g.forEach((d,i)=>T(x,d,226+i*57,70,10,C.mut,600,'center'));
  const p=[['Ayşe','Garson'],['Mehmet','Kasiyer'],['Elif','Garson'],['Hakan','Mutfak'],['Seda','Garson'],['Burak','Müdür']];
  p.forEach((s,r)=>{const Y=84+r*50;R(x,112,Y,512,42,8,C.w,C.ln);T(x,s[0],122,Y+18,11,C.ink,700);T(x,s[1],122,Y+32,9,C.mut,400);
   g.forEach((d,i)=>{const off=(r+i)%6===0;R(x,202+i*57,Y+9,49,24,6,off?C.bg:(r===0||r===2||r===4)?C.tlb:C.amb);T(x,off?'İzin':(i+r)%2?'16–24':'09–17',226+i*57,Y+25,9,off?C.mut:(r===0||r===2||r===4)?C.tl:'#9a5a00',600,'center')})});
  T(x,'Cuma 19:00–22:00 için tahmin: 5 garson',624,392,10,C.tl,700,'right')},
 menu(x){desk(x,'Menü mühendisliği',6);
  R(x,112,56,512,332,10,C.w,C.ln);const X0=150,Y0=72,W=456,H=280;
  [[C.tlb,'Yıldız: popüler ve kârlı',1,0],['#eef2f6','Emektar: popüler, kârı düşük',1,1],[C.amb,'Bilmece: kârlı, az satıyor',0,0],['#fbe9e7','Zayıf: menüden çıkabilir',0,1]].forEach(q=>{const qx=X0+(q[3]?0:W/2),qy=Y0+(q[2]?0:H/2);R(x,qx+2,qy+2,W/2-4,H/2-4,6,q[0]);T(x,q[1],qx+10,qy+18,9.5,C.ink,600)});
  [['Adana dürüm',.8,.85],['Mercimek',.7,.25],['Künefe',.35,.8],['Izgara köfte',.85,.65],['Sezar salata',.2,.7],['Mantı',.25,.2],['Ayran',.9,.35],['Kuzu tandır',.42,.86]].forEach(d=>{const px=X0+W-d[1]*W,py=Y0+H-d[2]*H;
   x.beginPath();x.arc(px,py,5,0,7);x.fillStyle=C.tl;x.fill();T(x,d[0],px+8,py+4,9.5,C.ink,600)});
  T(x,'← Satış adedi',X0+W,Y0+H+22,9,C.mut,500,'right');x.save();x.translate(128,Y0+H/2);x.rotate(-Math.PI/2);T(x,'Ürün başına kâr →',0,0,9,C.mut,500,'center');x.restore()},
 stok(x){desk(x,'Ürünler ve stok',3);
  R(x,112,56,512,332,10,C.w,C.ln);['Ürün','Varyant','Stok','Durum'].forEach((h,i)=>T(x,h,[128,300,440,540][i],80,10,C.mut,600));
  [['Spor ayakkabı','42 · Siyah','18','Yeterli'],['Spor ayakkabı','43 · Beyaz','3','Kritik'],['Keten gömlek','M · Bej','12','Yeterli'],['Keten gömlek','L · Mavi','2','Kritik'],['Kot pantolon','32/32','26','Yeterli'],['Deri kemer','95 cm','9','Yeterli'],['Sırt çantası','Tek ebat','0','Tükendi'],['Kaban','L · Lacivert','7','Yeterli']].forEach((r,i)=>{const Y=110+i*34;x.fillStyle=C.ln;x.fillRect(124,Y-20,488,1);
   T(x,r[0],128,Y,11,C.ink,600);T(x,r[1],300,Y,10.5,C.mut,400);T(x,r[2],440,Y,11,C.ink,700);const k=r[3]!=='Yeterli';R(x,536,Y-14,64,20,10,k?C.amb:C.tlb);T(x,r[3],568,Y,9.5,k?'#9a5a00':C.tl,600,'center')})},
 musteri(x){desk(x,'Müşteriler',4);
  [['Hülya K.','0532 *** ** 18',420,'₺ 0'],['Serkan D.','0505 *** ** 61',1280,'₺ 340'],['Gamze Ö.','0544 *** ** 07',95,'₺ 0'],['Tolga A.','0533 *** ** 92',760,'₺ 1.150']].forEach((m,i)=>{const X=112+(i%2)*260,Y=56+((i/2)|0)*100;
   R(x,X,Y,250,90,10,C.w,C.ln);x.beginPath();x.arc(X+28,Y+30,14,0,7);x.fillStyle=C.tlb;x.fill();T(x,m[0][0],X+28,Y+35,12,C.tl,700,'center');
   T(x,m[0],X+50,Y+28,12,C.ink,700);T(x,m[1],X+50,Y+43,9.5,C.mut,400);T(x,'Puan '+m[2],X+16,Y+74,10.5,C.tl,700);T(x,'Veresiye '+m[3],X+234,Y+74,10.5,m[3]==='₺ 0'?C.mut:'#9a5a00',600,'right')});
  R(x,112,262,512,126,10,C.w,C.ln);T(x,'Hediye kartı',128,286,12,C.ink,700);R(x,128,298,150,74,10,LGr(x,128,298,278,372,C.vi,C.co));T(x,'HEDİYE KARTI',140,320,9,'#ffe1f0',700);T(x,'₺ 500',140,350,20,'#fff',800);
  T(x,'Kalan bakiye: ₺ 320',300,322,11,C.ink,600);T(x,'Son kullanım: Merkez şube kasası',300,342,10,C.mut,400);T(x,'Kodla her kasada, kısmen kullanılabilir',300,362,10,C.mut,400)},
 qr(x){phone(x,'Menü',C.nv);
  ['TR','EN','DE','RU','AR'].forEach((l,i)=>{R(x,16+i*35,74,30,20,10,i?C.w:C.tl,i?C.ln:0);T(x,l,31+i*35,88,9,i?C.mut:'#fff',700,'center')});
  R(x,16,102,168,22,11,C.amb);T(x,'İçermesin: Gluten ×',26,117,9,'#9a5a00',600);
  [['Mercimek çorbası','₺ 95',['Vegan','Glütensiz']],['Izgara köfte','₺ 320',['Helal']],['Çoban salata','₺ 140',['Vegan']],['Adana kebap','₺ 360',['Acı','Helal']],['Sütlaç','₺ 110',['Vejetaryen']]].forEach((m,i)=>{const Y=134+i*54;R(x,16,Y,168,46,8,C.w,C.ln);
   T(x,m[0],26,Y+18,10,C.ink,700);T(x,m[1],174,Y+18,10,C.tl,700,'right');let tx=26;m[2].forEach(t=>{x.font='600 8px Inter,system-ui';const w=x.measureText(t).width+12;R(x,tx,Y+26,w,14,7,C.tlb);T(x,t,tx+6,Y+36,8,C.tl,600);tx+=w+4})});
  },
 garson(x){phone(x,'Masa 7 · Bahçe');
  [['Adana kebap','x2','₺ 720'],['Lahmacun','x3','₺ 390'],['Ayran','x4','₺ 160'],['Künefe','x1','₺ 185']].forEach((r,i)=>{const Y=80+i*44;R(x,16,Y,168,36,8,C.w,C.ln);T(x,r[0],26,Y+16,10,C.ink,700);T(x,r[1],26,Y+29,9,C.mut,400);T(x,r[2],174,Y+22,10,C.ink,700,'right')});
  R(x,16,262,168,30,8,C.tlb);T(x,'Not: Biri acısız',26,281,9.5,C.tl,600);
  T(x,'Toplam',16,322,10,C.mut,500);T(x,'₺ 1.455',184,324,16,C.ink,800,'right');
  R(x,16,340,168,38,10,C.tl);T(x,'Mutfağa gönder',100,364,11,'#fff',700,'center');T(x,'Hesap böl · Garson: Ayşe',100,398,8.5,C.mut,500,'center')},
 acilis(x){phone(x,'Açılış listesi');
  [['Kepenk ve ışıklar',1],['Kasa açılışı: ₺ 500',1],['Mutfak sıcaklık kontrolü',1],['Bahçe masaları silindi',0],['Vitrin dolduruldu',0],['Tuvalet kontrolü',0]].forEach((r,i)=>{const Y=78+i*46;R(x,16,Y,168,38,8,C.w,C.ln);
   R(x,24,Y+10,18,18,5,r[1]?C.tl:C.w,r[1]?0:'#b7c2cf');if(r[1])T(x,'✓',33,Y+23,11,'#fff',700,'center');T(x,r[0],50,Y+18,9,C.ink,600);T(x,r[1]?'Fotoğraf eklendi':'Fotoğraf bekliyor',50,Y+30,8,r[1]?C.tl:C.mut,500)});
  T(x,'3 / 6 tamamlandı · 08:52',100,370,9,C.mut,600,'center');R(x,16,380,168,6,3,'#e3e8ee');R(x,16,380,84,6,3,C.tl)},
 bugunum(x){phone(x,'Bugünüm');
  R(x,16,78,168,70,10,C.w,C.ln);T(x,'Vardiya',28,98,9,C.mut,500);T(x,'10:00 – 18:00',28,124,16,C.ink,800);T(x,'Bölüm: Bahçe',28,140,9,C.tl,600);
  R(x,16,158,80,64,10,C.w,C.ln);T(x,'Satışım',26,178,9,C.mut,500);T(x,'₺ 4.250',26,204,13,C.ink,800);
  R(x,104,158,80,64,10,C.w,C.ln);T(x,'Masa',114,178,9,C.mut,500);T(x,'14',114,204,13,C.ink,800);
  R(x,16,232,168,58,10,C.w,C.ln);T(x,'Günlük hedef',28,252,9,C.mut,500);T(x,'%71',172,252,9,C.tl,700,'right');R(x,28,264,144,8,4,C.bg);R(x,28,264,102,8,4,C.tl);
  R(x,16,300,168,34,8,C.amb);T(x,'Cumartesi izin talebiniz onaylandı',100,321,8.5,'#9a5a00',600,'center');
  R(x,16,344,168,34,8,C.w,C.ln);T(x,'Vardiya değişimi iste',100,365,9.5,C.tl,700,'center')},
 gunsonu(x){phone(x,'Gün sonu');
  [['Nakit','₺ 12.480'],['Kart','₺ 28.215'],['Havale','₺ 4.400'],['Veresiye','₺ 2.150'],['Gider','– ₺ 1.840']].forEach((r,i)=>{const Y=88+i*34;T(x,r[0],20,Y,10.5,C.ink,500);T(x,r[1],180,Y,10.5,i===4?'#b4432f':C.ink,700,'right');x.fillStyle=C.ln;x.fillRect(20,Y+12,160,1)});
  R(x,16,266,168,56,10,C.tlb);T(x,'Kasadaki nakit',28,286,9,C.tl,600);T(x,'₺ 11.140',28,310,16,C.ink,800);
  R(x,16,334,168,38,10,C.tl);T(x,'Kasayı kapat',100,358,11,'#fff',700,'center');T(x,'Günlük özet raporu hazır',100,394,8.5,C.mut,500,'center')}
};
function drawTo(c,k){const x=c.getContext('2d');const p=PH.has(k);x.setTransform(c.width/(p?200:640),0,0,c.height/(p?420:400),0,0);x.clearRect(0,0,640,420);(DRAW[k]||DRAW.restoran)(x)}
function paint(c){const w=c.clientWidth,h=c.clientHeight;if(!w||!h)return;const d=Math.min(window.devicePixelRatio||1,3);c.width=Math.round(w*d);c.height=Math.round(h*d);drawTo(c,c.dataset.k)}

const roS=new ResizeObserver(es=>es.forEach(e=>paint(e.target)));
function swap(c,k){if(!c||c.dataset.k===k)return;if(reduce){c.dataset.k=k;paint(c);return}c.classList.add('fade');setTimeout(()=>{c.dataset.k=k;paint(c);c.classList.remove('fade')},380)}
const arrow='<svg class="i" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

/* ---- anlatım: dört sektör ---- */
const SK=Object.keys(SP);
window.SC={drawTo,PH,p:0,step:0,heroEnd:.14,outro:.9,STEPS:SK.map(k=>[SP[k].k,SP[k].ph])};
const CAP={restoran:'Sürükle-bırak masa planı, telefondan sipariş ve mutfak ekranı tek sistemde.',berber:'Usta ve koltuk bazlı randevu, randevusuz gelenler için sıra ve müşteri notları.','oto-yikama':'Hangi araç hangi bölmede, hangi aşamada; yıkamacı primleri otomatik hesaplanır.',market:'Barkodlu hızlı kasa, tartılı ürün, veresiye ve stok takibi.'};
$('#stx').innerHTML=SK.map((k,i)=>`<p class="stp" data-i="${i}"><b>${SP[k].ad}.</b> ${CAP[k]} <a class="more" href="#${k}">Daha fazla bilgi</a></p>`).join('');
$('#dots').innerHTML=SK.map(()=>'<i><b></b></i>').join('');
const story=$('#story'),stage=$('#stage');let lastStep=-1;
function storyTick(){
 if(!story.offsetParent)return;
 const r=story.getBoundingClientRect(),tot=r.height-innerHeight,p=tot>0?Math.min(1,Math.max(0,-r.top/tot)):0;
 SC.p=p;const he=SC.heroEnd,q=Math.max(0,Math.min(1,(p-he)/(SC.outro-he)))*4,st=Math.min(3,Math.floor(q));SC.step=st;
 stage.classList.toggle('past',p>he*.45);stage.classList.toggle('out',p>SC.outro+.012);
 $$('.stp').forEach(e=>e.classList.toggle('on',p>he*.6&&+e.dataset.i===st));
 $$('#dots b').forEach((b,i)=>b.style.setProperty('--f',Math.min(1,Math.max(0,q-i))));
 if(st!==lastStep){lastStep=st;if(SC.setStep)SC.setStep(st);swap($('#fbc'),SC.STEPS[st][0])}
 if(SC.kick)SC.kick();
}

/* ---- bölümleri doldur ---- */
const NIC=['katman','grafik','saat','kisi','dil','takvim','hediye','tasi','bulut'];
$('#neden').innerHTML=NEDEN.map((n,i)=>`<div class="rv" style="--d:${(i%3)*.06}s">${ic(IC[NIC[i]]?NIC[i]:'check')}<h3>${n[0]}</h3><p>${n[1]}</p></div>`).join('');
$('#lockI').innerHTML=ic('kilit');
$('#sec4').innerHTML=SEC.slice(0,4).map((s,i)=>`<div class="rv" style="--d:${i*.06}s">${ic(s[0])}<h3>${s[1]}</h3><p>${s[2]}</p></div>`).join('');
$('#sec6').innerHTML=SEC.map((s,i)=>`<div class="card pad rv" style="--d:${(i%3)*.06}s"><div class="ico">${ic(s[0])}</div><h3>${s[1]}</h3><p class="mut">${s[2]}</p></div>`).join('');
$('#sss').innerHTML=SSS.map((q,i)=>`<details data-g="${q[2]||''}"><summary>${q[0]}</summary><div><p>${q[1]}</p></div></details>`).join('');
(()=>{const box=$('#sss'),inp=$('#fq'),chips=$('#fqc'),none=$('#fqn');let g='';
 const low=t=>t.toLocaleLowerCase('tr').normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/ı/g,'i');
 chips.innerHTML=SSG.map(x=>`<button type="button" data-fg="${x[0]}" aria-pressed="${x[0]===''}">${x[1]}</button>`).join('');
 function run(){const q=low(inp.value.trim());let n=0;
  box.querySelectorAll('details').forEach(d=>{const ok=(!g||d.dataset.g===g)&&(!q||low(d.textContent).includes(q));d.hidden=!ok;if(ok)n++;if(q&&ok&&!d.open&&n===1)d.open=true});
  none.hidden=n>0}
 inp.addEventListener('input',run);
 chips.addEventListener('click',e=>{const b=e.target.closest('[data-fg]');if(!b)return;g=b.dataset.fg;chips.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));run()});
})();
const CIH=[['cihaz','Bilgisayar, tablet, telefon','Güncel bir tarayıcı yeterli. Aynı hesapla kasadan, tabletten ya da telefondan girersiniz.'],
 ['yazici','Fiş ve mutfak yazıcısı','Windows yazdırma aracıyla fiş ve mutfak yazıcılarına doğrudan yazdırılır.'],
 ['barkod','Barkodlu kasa','Barkodla hızlı satış, tartılı ürünler ve IMEI\'li cihazlar. Ürünlerinize barkod etiketi de basarsınız.'],
 ['grafik','Müşteri ekranı','Kasadaki ikinci ekranda müşteri sepetini ve tutarı görür.'],
 ['kisi','Garsonun telefonu','Garson siparişi kendi telefonundan alır, yalnız kendi bölümünün masalarını görür.'],
 ['catal','Mutfak ekranı','Siparişler mutfaktaki ekrana ve mutfak yazıcısına anında düşer.']];
const QRT=[['dil','5 dilde menü','Türkçe, İngilizce, Almanca, Rusça ve Arapça. Misafir menüyü kendi dilinde açar.'],
 ['liste','14 alerjen ve diyet etiketi','Vegan, vejetaryen, glütensiz, acı, helal ve laktozsuz etiketleri.'],
 ['check','"Şunları içermesin" süzgeci','Alerjisi olan misafir istemediği içerikleri menüden süzer.'],
 ['qr','Masadan QR sipariş','Misafir siparişini masadaki QR koddan verir.'],
 ['kisi','Garson çağırma ve hesap isteme','Misafir tek dokunuşla garsonu çağırır ya da hesabı ister.'],
 ['bulut','Komisyonsuz online sipariş sayfası','İşletmenizin kendi linkiyle online sipariş alırsınız.']];
if($('#qrT'))$('#qrT').innerHTML=QRT.map((c,i)=>`<div class="rv" style="--d:${(i%3)*.06}s">${ic(c[0])}<h3>${c[1]}</h3><p>${c[2]}</p></div>`).join('');
$('#cihazT').innerHTML=CIH.map((c,i)=>`<div class="rv" style="--d:${(i%3)*.06}s">${ic(c[0])}<h3>${c[1]}</h3><p>${c[2]}</p></div>`).join('');
if(!$('#side').children.length)$('#side').innerHTML=FG.map(g=>`<button data-jump="fg-${g.id}">${g.ad}</button>`).join('');
const mac=k=>`<div class="mac"><div class="lid"><canvas class="scr" data-k="${k}"></canvas></div><div class="base"></div></div>`;
const iph=k=>`<div class="iph"><canvas class="scr" data-k="${k}"></canvas></div>`;
if(!$('#fgroups').children.length)$('#fgroups').innerHTML=FG.map(g=>`<div class="fb2" id="fg-${g.id}"><div class="rv"><div class="ico">${ic(g.ic)}</div><h2>${g.ad}</h2><ul class="list">${g.l.map(l=>`<li>${l}</li>`).join('')}</ul></div><div class="rv" style="--d:.08s">${PH.has(g.k)?`<div style="max-width:250px;margin:0 auto">${iph(g.k)}</div>`:mac(g.k)}<p class="shot">Örnek ekran, gerçek görüntüyle değiştirilecek.</p></div></div>`).join('');
$('#big4').innerHTML=SK.map((id,i)=>{const s=SP[id];return `<a href="#${id}" class="card rv" style="--d:${i*.06}s"><div class="ico">${ic(s.ic)}</div><h3>${s.ad}</h3><p>${s.c[0]}.</p><span class="lnk">Sayfaya git ${arrow}</span></a>`}).join('');
$('#groups').innerHTML=GRUP.map((g,gi)=>`<div class="grp"><h3 class="rv">${g[0]}</h3><p class="mut rv" style="margin:4px 0 0">${g[1]}</p><div class="g4">${SEK.filter(s=>s.g===gi).map((s,i)=>`<div class="card sc rv" style="--d:${(i%4)*.05}s"><div class="ico">${ic(s.ic)}</div><div><b>${s.ad}</b>${s.p?`<a href="#${s.p}">Ayrıntılı sayfa</a>`:`<span class="mut">Panel hazır</span>`}</div></div>`).join('')}</div></div>`).join('');
$('#f-sek').insertAdjacentHTML('beforeend',SEK.map(s=>`<option>${s.ad}</option>`).join(''));
$$('.sp').forEach(el=>{const s=SP[el.dataset.view];if(!s||el.children.length)return;el.innerHTML=`<section class="band phead"><div class="wrap two" style="align-items:center"><div><p class="crumb"><a href="#sektorler">Sektörler</a> / ${s.ad}</p><h1 class="rv" style="font-size:clamp(30px,3.6vw,46px)">${s.h}</h1><p class="lead rv">${s.d}</p><div class="row rv" style="margin-top:26px"><a class="btn b1" href="#" data-cta="kayit">Ücretsiz dene</a><a class="btn b2" href="#iletisim">Demo iste</a></div></div><div class="rv" style="--d:.1s"><div class="devs">${mac(s.k)}${iph(s.ph)}</div><p class="shot">Örnek ekranlar, gerçek görüntülerle değiştirilecek.</p></div></div></section>
<section class="band" style="padding-top:0"><div class="wrap"><div class="sh rv"><span class="eyebrow">Çözüm</span><h2>${s.ad} için neler var?</h2></div><div class="why">${s.c.map((c,i)=>`<div class="rv" style="--d:${(i%3)*.06}s"><h3>${ic('check')}<span>${c}</span></h3></div>`).join('')}</div></div></section>`});
function pk(){}

/* ---- site ayarları (assets/config.js) ---- */
Object.assign(CFG,window.SITE_CFG||{});window.__cfg=CFG;if(!CFG.kvkkEposta)CFG.kvkkEposta=CFG.eposta;
$$('[data-cfg]').forEach(e=>{const v=CFG[e.dataset.cfg];if(v)e.textContent=v});
$$('[data-cfg-wrap]').forEach(w=>{w.hidden=!CFG[w.dataset.cfgWrap]});
const CONTACT=(document.querySelector('[data-contact]')||{}).href||'/iletisim/';
$$('.tog button').forEach(b=>b.addEventListener('click',()=>{$$('.tog button').forEach(o=>o.setAttribute('aria-pressed',o.dataset.p===b.dataset.p));pk(b.dataset.p)}));
$$('.ad').forEach(e=>e.textContent=CFG.ad);

/* ---- bir gün ---- */
const DAY=[['acilis','09:00','Açılış','Kontrol listesi personelin telefonunda; her madde fotoğrafla işaretlenir, siz evden görürsünüz.'],['bugunum','10:00','Vardiya başı','Personel "Bugünüm" ekranında vardiyasını, bölümünü, günlük satışını ve hedefini görür.'],['garson','13:00','Öğle servisi','Garson siparişi telefondan alır; sipariş mutfak ekranına ve yazıcısına anında düşer.'],['gunsonu','23:00','Gün sonu','Kasa kapanır; nakit, kart, havale ve veresiye ayrı ayrı görünür, günlük özet hazırdır.']];
$('#tl').innerHTML=DAY.map((d,i)=>`<button role="tab" data-d="${i}" aria-selected="false"><span class="t">${d[1]}</span>${d[2]}<i></i></button>`).join('');
let dayI=0,dayT0=0,dayHold=0;
function setDay(i){dayI=i;dayT0=performance.now();$$('#tl button').forEach(l=>{const on=+l.dataset.d===i;l.classList.toggle('on',on);l.setAttribute('aria-selected',on);l.style.setProperty('--f',reduce?1:0)});$('#dcap').textContent=DAY[i][3];swap($('#dayPh'),DAY[i][0])}
$('#tl').addEventListener('click',e=>{const l=e.target.closest('button');if(l){dayHold=performance.now()+15000;setDay(+l.dataset.d)}});

/* ---- örnek arayüz parçaları ---- */
const LG=['TR','EN','DE','RU','AR'];
const FOOD={"corba": "<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\" focusable=\"false\"><defs><radialGradient id=\"fcorba\" cx=\".35\" cy=\".3\" r=\".9\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\".35\"/><stop offset=\"1\" stop-color=\"#fff\" stop-opacity=\"0\"/></radialGradient></defs><rect width=\"48\" height=\"48\" fill=\"#2b2420\"/><circle cx=\"24\" cy=\"25.5\" r=\"17\" fill=\"#000\" opacity=\".28\"/><circle cx=\"24\" cy=\"24\" r=\"17\" fill=\"#efe9df\"/><circle cx=\"24\" cy=\"24\" r=\"13\" fill=\"#e2902c\"/><circle cx=\"24\" cy=\"24\" r=\"13\" fill=\"url(#fcorba)\"/><path d=\"M15.5 21.5a9 9 0 0 1 6-5.5\" stroke=\"#f4b45c\" stroke-width=\"1.4\" fill=\"none\" stroke-linecap=\"round\"/><g fill=\"#a8321c\"><circle cx=\"27\" cy=\"22\" r=\".9\"/><circle cx=\"29.5\" cy=\"26\" r=\".8\"/><circle cx=\"25\" cy=\"28\" r=\".8\"/><circle cx=\"21\" cy=\"25\" r=\".7\"/></g><g fill=\"#5b8a3a\"><circle cx=\"22.5\" cy=\"20.5\" r=\"1\"/><circle cx=\"28\" cy=\"29\" r=\".9\"/></g><path d=\"M33 9.5a7 7 0 0 1 6.5 6.5L33 16z\" fill=\"#f2d14a\"/><path d=\"M33 11a5.4 5.4 0 0 1 5 5H33z\" fill=\"#f8e58a\"/></svg>", "kofte": "<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\" focusable=\"false\"><defs><radialGradient id=\"fkofte\" cx=\".35\" cy=\".3\" r=\".9\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\".35\"/><stop offset=\"1\" stop-color=\"#fff\" stop-opacity=\"0\"/></radialGradient></defs><rect width=\"48\" height=\"48\" fill=\"#22272b\"/><circle cx=\"24\" cy=\"25\" r=\"19\" fill=\"#000\" opacity=\".25\"/><circle cx=\"24\" cy=\"24\" r=\"19\" fill=\"#f1ece4\"/><circle cx=\"24\" cy=\"24\" r=\"15\" fill=\"#e8e1d6\"/><g><rect x=\"11\" y=\"16\" width=\"11\" height=\"7\" rx=\"3.5\" fill=\"#7a3f22\"/><rect x=\"24\" y=\"14\" width=\"11\" height=\"7\" rx=\"3.5\" fill=\"#6e3820\"/><rect x=\"13\" y=\"25\" width=\"11\" height=\"7\" rx=\"3.5\" fill=\"#83462a\"/><rect x=\"26\" y=\"23\" width=\"11\" height=\"7\" rx=\"3.5\" fill=\"#7a3f22\"/><g stroke=\"#3d1d0f\" stroke-width=\".9\" opacity=\".7\"><path d=\"M14 16.5v6M18 16.5v6M27 14.5v6M31 14.5v6M16 25.5v6M20 25.5v6M29 23.5v6M33 23.5v6\"/></g></g><path d=\"M14 36c5-2 13-2 19 0\" stroke=\"#3f7d2c\" stroke-width=\"3\" stroke-linecap=\"round\" fill=\"none\"/><circle cx=\"33\" cy=\"33\" r=\"3.6\" fill=\"#c8331f\"/><circle cx=\"33\" cy=\"33\" r=\"2\" fill=\"#e65b3f\"/></svg>", "lahmacun": "<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\" focusable=\"false\"><defs><radialGradient id=\"flahmacun\" cx=\".35\" cy=\".3\" r=\".9\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\".35\"/><stop offset=\"1\" stop-color=\"#fff\" stop-opacity=\"0\"/></radialGradient></defs><rect width=\"48\" height=\"48\" fill=\"#2a2522\"/><circle cx=\"24\" cy=\"25.5\" r=\"19\" fill=\"#000\" opacity=\".25\"/><circle cx=\"24\" cy=\"24\" r=\"19\" fill=\"#d79c5b\"/><circle cx=\"24\" cy=\"24\" r=\"17\" fill=\"#c98a49\"/><path d=\"M10.5 23c2-6 7-10 14-9.5 7 .5 12.5 5 12.5 11.5 0 6-5 11-12 11s-14-4-14.5-13z\" fill=\"#b0402a\"/><g fill=\"#8c2a1a\"><circle cx=\"18\" cy=\"21\" r=\"1.4\"/><circle cx=\"27\" cy=\"19\" r=\"1.2\"/><circle cx=\"30\" cy=\"27\" r=\"1.5\"/><circle cx=\"21\" cy=\"30\" r=\"1.3\"/><circle cx=\"24\" cy=\"25\" r=\"1\"/></g><g fill=\"#6aa043\"><path d=\"M20 24l2-1 .6 1.6z\"/><path d=\"M27 23l2.2.4-1 1.4z\"/><path d=\"M24 31l1.8-1 .4 1.8z\"/><path d=\"M16 27l1.5-1.3.6 1.7z\"/></g><circle cx=\"24\" cy=\"24\" r=\"17\" fill=\"url(#flahmacun)\"/></svg>", "sutlac": "<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\" focusable=\"false\"><defs><radialGradient id=\"fsutlac\" cx=\".35\" cy=\".3\" r=\".9\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\".35\"/><stop offset=\"1\" stop-color=\"#fff\" stop-opacity=\"0\"/></radialGradient></defs><rect width=\"48\" height=\"48\" fill=\"#26292d\"/><ellipse cx=\"24\" cy=\"26\" rx=\"19\" ry=\"17\" fill=\"#000\" opacity=\".28\"/><ellipse cx=\"24\" cy=\"24\" rx=\"19\" ry=\"17\" fill=\"#a85530\"/><ellipse cx=\"24\" cy=\"24\" rx=\"16\" ry=\"14\" fill=\"#f2e2c2\"/><g fill=\"#b8743a\" opacity=\".85\"><ellipse cx=\"20\" cy=\"20\" rx=\"5\" ry=\"3.4\"/><ellipse cx=\"28.5\" cy=\"26\" rx=\"4.6\" ry=\"3.2\"/><ellipse cx=\"22\" cy=\"29\" rx=\"3\" ry=\"2\"/></g><g fill=\"#8c4f22\"><ellipse cx=\"20\" cy=\"20\" rx=\"2.4\" ry=\"1.5\"/><ellipse cx=\"28.5\" cy=\"26\" rx=\"2.1\" ry=\"1.4\"/></g><ellipse cx=\"24\" cy=\"24\" rx=\"16\" ry=\"14\" fill=\"url(#fsutlac)\"/></svg>", "ayran": "<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\" focusable=\"false\"><defs><radialGradient id=\"fayran\" cx=\".35\" cy=\".3\" r=\".9\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\".35\"/><stop offset=\"1\" stop-color=\"#fff\" stop-opacity=\"0\"/></radialGradient></defs><rect width=\"48\" height=\"48\" fill=\"#1f3038\"/><ellipse cx=\"24\" cy=\"42\" rx=\"12\" ry=\"2.5\" fill=\"#000\" opacity=\".3\"/><path d=\"M14 9h20l-2.4 31a2 2 0 0 1-2 1.8H18.4a2 2 0 0 1-2-1.8z\" fill=\"#dfe8ee\" opacity=\".35\"/><path d=\"M15 15h18l-2.1 24.6a1.6 1.6 0 0 1-1.6 1.4H18.7a1.6 1.6 0 0 1-1.6-1.4z\" fill=\"#f7f8f6\"/><path d=\"M15 15h18l-.3 3.4H15.3z\" fill=\"#fff\"/><g fill=\"#e9ecea\"><circle cx=\"19\" cy=\"16.5\" r=\"1.3\"/><circle cx=\"23\" cy=\"16\" r=\"1.1\"/><circle cx=\"28\" cy=\"16.6\" r=\"1.4\"/></g><path d=\"M17 20l1.6 18.5\" stroke=\"#fff\" stroke-width=\"1.6\" stroke-linecap=\"round\" opacity=\".9\"/><path d=\"M30 6l-3 12\" stroke=\"#3f7d2c\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><ellipse cx=\"30.6\" cy=\"6.2\" rx=\"2.4\" ry=\"1.3\" fill=\"#5b9a3e\" transform=\"rotate(-30 30.6 6.2)\"/></svg>", "kahve": "<svg viewBox=\"0 0 48 48\" aria-hidden=\"true\" focusable=\"false\"><defs><radialGradient id=\"fkahve\" cx=\".35\" cy=\".3\" r=\".9\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\".35\"/><stop offset=\"1\" stop-color=\"#fff\" stop-opacity=\"0\"/></radialGradient></defs><rect width=\"48\" height=\"48\" fill=\"#2a2420\"/><circle cx=\"23\" cy=\"25.5\" r=\"17\" fill=\"#000\" opacity=\".28\"/><circle cx=\"23\" cy=\"24\" r=\"17\" fill=\"#ece6dc\"/><circle cx=\"23\" cy=\"24\" r=\"14\" fill=\"#dfd6c8\"/><rect x=\"33\" y=\"21.5\" width=\"8\" height=\"5\" rx=\"2.5\" fill=\"#f4f1ec\"/><circle cx=\"23\" cy=\"24\" r=\"11\" fill=\"#faf8f5\"/><circle cx=\"23\" cy=\"24\" r=\"9\" fill=\"#3a2214\"/><circle cx=\"23\" cy=\"24\" r=\"9\" fill=\"none\" stroke=\"#8a5a36\" stroke-width=\"2.2\"/><g fill=\"#a87449\" opacity=\".8\"><circle cx=\"20\" cy=\"22\" r=\"1\"/><circle cx=\"25\" cy=\"26.5\" r=\".8\"/><circle cx=\"26\" cy=\"21\" r=\".6\"/></g><rect x=\"5\" y=\"5\" width=\"7\" height=\"7\" rx=\"1.5\" fill=\"#e98fa8\"/><rect x=\"5\" y=\"5\" width=\"7\" height=\"7\" rx=\"1.5\" fill=\"#fff\" opacity=\".35\"/></svg>"};
const DISH=[[['Mercimek çorbası','Lentil soup','Linsensuppe','Чечевичный суп','شوربة العدس'],'₺ 95',['Vegan','Glütensiz'],'corba'],[['Izgara köfte','Grilled meatballs','Gegrillte Frikadellen','Котлеты на гриле','كفتة مشوية'],'₺ 320',['Helal'],'kofte'],[['Fırın sütlaç','Baked rice pudding','Gebackener Milchreis','Запечённый рисовый пудинг','أرز بالحليب بالفرن'],'₺ 120',['Vejetaryen'],'sutlac']];
$('#seg').innerHTML=LG.map((l,i)=>`<span class="${i?'':'on'}">${l}</span>`).join('');
$('#dishes').innerHTML=DISH.map(d=>`<div class="dish"><span class="pic" >${FOOD[d[3]]||''}</span><div><div class="nm">${d[0][0]}</div><div class="tg">${d[2].map(t=>`<em>${t}</em>`).join('')}</div></div><span class="pr">${d[1]}</span></div>`).join('')+'<p class="cap">Örnek ekran</p>';
let lg=0;
function nextLang(){lg=(lg+1)%LG.length;$$('#seg span').forEach((s,i)=>s.classList.toggle('on',i===lg));$$('#dishes .nm').forEach((n,i)=>{n.classList.add('out');setTimeout(()=>{n.textContent=DISH[i][0][lg];n.dir=LG[lg]==='AR'?'rtl':'ltr';n.classList.remove('out')},350)})}
const TK=[['Masa 7','2× Izgara köfte, 1× Ayran'],['Bahçe 3','1× Mercimek çorbası, 2× Çay'],['Paket servis','3× Lahmacun, 1× Şalgam'],['Masa 2','1× Fırın sütlaç, 2× Türk kahvesi'],['Teras 5','2× Tavuk şiş, 1× Çoban salata']];
let tkI=0;const tix=$('#tix');
function tk(t,min,w){return `<div class="tk"><div class="r1">${t[0]}<span>${min} dk</span></div><div class="it">${t[1]}</div><span class="st${w?' w':''}">${w?'Yeni':'Hazırlanıyor'}</span></div>`}
tix.innerHTML=[0,1,2].map(i=>tk(TK[i],[1,6,11][i],!i)).join('');tkI=3;
function nextTicket(){const el=document.createElement('div');el.innerHTML=tk(TK[tkI%TK.length],0,1);const n=el.firstChild;n.classList.add('enter');tix.prepend(n);tkI++;
 $$('.tk',tix).forEach((t,i)=>{if(i){const s=$('.st',t);s.textContent='Hazırlanıyor';s.classList.remove('w');const m=$('.r1 span',t);m.textContent=(parseInt(m.textContent)+4)+' dk'}});
 requestAnimationFrame(()=>requestAnimationFrame(()=>n.classList.remove('enter')));
 const all=$$('.tk',tix);if(all.length>4)all.slice(4).forEach(t=>t.remove())}
$('#me').innerHTML=`<div class="hdr"><b>Son 30 gün</b><span>Kâr ↑ · Satış →</span></div><svg class="ch" viewBox="0 0 300 190" aria-label="Menü mühendisliği örnek grafiği">
<line class="ax" x1="150" y1="6" x2="150" y2="170"/><line class="ax" x1="6" y1="88" x2="294" y2="88"/>
<text x="10" y="20">Bilmece</text><text x="290" y="20" text-anchor="end">Yıldız</text><text x="10" y="164">Zayıf</text><text x="290" y="164" text-anchor="end">Emektar</text>
<g fill="#087477"><circle cx="232" cy="40" r="6"/><circle cx="196" cy="62" r="5"/><circle cx="92" cy="50" r="5"/><circle cx="250" cy="128" r="6"/><circle cx="60" cy="140" r="4.5"/></g>
<text class="lb" x="222" y="58" text-anchor="end">Izgara köfte</text><text class="lb" x="102" y="68">Sütlaç</text><text class="lb" x="240" y="146" text-anchor="end">Lahmacun</text><text class="lb" x="70" y="132">Salata</text>
<text x="150" y="186" text-anchor="middle">Satış adedi</text></svg><p class="cap">Örnek ekran</p>`;
$('#aps').innerHTML=[['10:00','Murat B.','Saç + sakal · Emre usta','Geldi','g'],['11:30','Kerem T.','Saç kesimi · Can usta','Onaylandı',''],['13:00','Zeynep Ç.','Boya + fön · Selin','Onaylandı',''],['14:30','Okan Y.','Damat tıraşı · Emre usta','Sırada','g']].map(a=>`<div class="ap"><span class="h">${a[0]}</span><div><div style="font-weight:600">${a[1]}</div><div class="w">${a[2]}</div></div><span class="s ${a[4]}">${a[3]}</span></div>`).join('')+'<p class="cap">Örnek ekran</p>';
{const H=['11','12','13','14','15','16','17','18','19','20','21','22','23'],V=[3,5,7,6,3,2,3,5,8,10,9,6,3],F=[3,5,6,6,3,3,3,5,8,11,9,6,3];const x0=24,bw=(560-x0)/H.length;
 let s=`<div class="hdr"><b>Cuma</b><span>Satış adedi, saatlik</span></div><div class="fc">20:00 için örnek tahmin: <b>5 garson</b></div><svg class="ch" viewBox="0 0 560 190" aria-label="Yoğun saat tahmini örnek grafiği"><line class="ax" x1="${x0}" y1="160" x2="560" y2="160"/>`;
 V.forEach((v,i)=>{const h=v*12,x=x0+i*bw+6;s+=`<rect x="${x}" y="${160-h}" width="${bw-12}" height="${h}" rx="4" fill="${i===9?'#087477':'color-mix(in srgb,#087477 28%,transparent)'}"/><text x="${x+(bw-12)/2}" y="178" text-anchor="middle">${H[i]}</text>`});
 s+=`<polyline fill="none" stroke="#e98a0b" stroke-width="2" stroke-dasharray="5 5" points="${F.map((f,i)=>`${x0+i*bw+bw/2},${160-f*12}`).join(' ')}"/></svg><p class="cap">Kesikli çizgi: tahmin · Örnek ekran</p>`;$('#fc').innerHTML=s}
$('#me2').innerHTML=[['Vardiya','10:00 – 18:00'],['Bölüm','Salon · Bahçe'],['Bugünkü satış','₺ 6.840'],['Açılış listesi','6 / 6 tamam']].map(r=>`<div class="ap" style="grid-template-columns:minmax(0,1fr) auto"><span class="w" style="font-size:13px">${r[0]}</span><span style="font-weight:700">${r[1]}</span></div>`).join('')+'<p class="cap">Örnek ekran</p>';

/* ---- öne çıkanlar galerisi ---- */
const gal=$('#gal'),gb=$$('[data-gal]');
function galTick(){if(!gb.length)return;const m=gal.scrollWidth-gal.clientWidth;gb[0].disabled=gal.scrollLeft<8;gb[1].disabled=gal.scrollLeft>m-8}
gb.forEach(b=>b.addEventListener('click',()=>{const c=$('.gc',gal);const w=c?c.getBoundingClientRect().width+20:400;gal.scrollBy({left:+b.dataset.gal*w,behavior:reduce?'auto':'smooth'})}));
gal.addEventListener('scroll',galTick,{passive:true});
/* ---- sektör simgeleri ve karşılaştırma ---- */
$('#icons').innerHTML=SEK.map((s,i)=>{const p=s.p&&(SP[s.p]||EXTRA[s.p])&&!SEK.slice(0,i).some(o=>o.p===s.p);return p?`<a class="ix rv" href="#${s.p}" style="--d:${(i%6)*.04}s">${ic(s.ic)}<span>${s.ad}</span></a>`:`<div class="ix rv" style="--d:${(i%6)*.04}s">${ic(s.ic)}<span>${s.ad}</span></div>`}).join('');
$('#cmp').innerHTML=SK.map((k,i)=>{const s=SP[k];return `<div class="cc rv" style="--d:${i*.07}s"><div class="cs">${mac(s.k)}</div><h3>${s.ad}</h3><ul>${s.c.slice(0,3).map(c=>`<li>${c.split(/[:;]/)[0]}</li>`).join('')}</ul><a class="more" href="#${k}">Daha fazla bilgi</a></div>`}).join('');

/* ---- işlem kaydı ---- */
const LOG=[['Ayşe K.','Kasiyer','Adisyonda %10 indirim uyguladı · Masa 7'],['Mehmet Y.','Garson','Masa 4 siparişinden 1 ürünü iptal etti'],['Selin A.','Müdür','Gün içi kasa raporunu açtı'],['Can T.','Kasiyer','Nakit iade yaptı · ₺ 120,00'],['Emre D.','Sahip','Garson rolünün yetkilerini değiştirdi'],['Zeynep Ç.','Garson','Masa 2 hesabını böldü'],['Okan Y.','Mutfak','Siparişi hazır olarak işaretledi · Teras 5']];
let logI=0,logM=14*60+2;const lgEl=$('#lg');
const hm=m=>String(Math.floor(m/60)%24).padStart(2,'0')+':'+String(m%60).padStart(2,'0');
function logRow(){const e=LOG[logI%LOG.length];logI++;logM+=3+(logI*7)%5;const d=document.createElement('div');d.className='lr';d.innerHTML=`<span class="t">${hm(logM)}</span><div><b>${e[0]}</b><em>${e[1]}</em><p>${e[2]}</p></div>`;return d}
{const rows=[0,1,2,3].map(logRow).reverse();rows.forEach(r=>lgEl.append(r))}
function nextLog(){const d=logRow();d.classList.add('enter','new');lgEl.prepend(d);requestAnimationFrame(()=>requestAnimationFrame(()=>d.classList.toggle('enter',false)));setTimeout(()=>d.classList.toggle('new',false),1800);while(lgEl.children.length>5)lgEl.lastElementChild.replaceWith()}

/* ---- görünce belir, sayaç ---- */
const html=document.documentElement;let io=null;
function count(el){const n=+el.dataset.n;if(reduce){el.textContent=n;return}const t0=performance.now();const f=t=>{const p=Math.min(1,(t-t0)/1400);el.textContent=Math.round(n*(1-Math.pow(1-p,4)));if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)}
if(!reduce&&'IntersectionObserver' in window){html.classList.add('anim');io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');$$('[data-n]',e.target).forEach(count);io.unobserve(e.target)}}),{rootMargin:'0px 0px -6% 0px',threshold:.06});$$('.rv').forEach(el=>io.observe(el))}

/* ---- canlı deneme: hiçbir yere gönderilmez ---- */
const PM=[['Mercimek çorbası','Lentil soup',95,'corba'],['Izgara köfte','Grilled meatballs',320,'kofte'],['Lahmacun','Turkish flatbread',110,'lahmacun'],['Fırın sütlaç','Baked rice pudding',120,'sutlac'],['Ayran','Ayran',40,'ayran'],['Türk kahvesi','Turkish coffee',70,'kahve']];
const tl=n=>'₺ '+n.toLocaleString('tr-TR');
let pL=0,cart=PM.map(()=>0),tab=0,kn=0;
function pmDraw(){$('#pmenu').innerHTML=PM.map((d,i)=>`<div class="pi"><span class="pic" >${FOOD[d[3]]||''}</span><div><div class="nm">${d[pL]}</div><div class="pr">${tl(d[2])}</div></div><div class="qty"><button class="rm" data-q="${i}" data-d="-1" aria-label="${d[0]} azalt"${cart[i]?'':' hidden'}>−</button><b>${cart[i]||''}</b><button class="add" data-q="${i}" data-d="1" aria-label="${d[0]} ekle">+</button></div></div>`).join('');
 const t=cart.reduce((s,q,i)=>s+q*PM[i][2],0);$('#ptot').textContent=tl(t);$('#psend').disabled=!t}
pmDraw();
$('#pmenu').addEventListener('click',e=>{const b=e.target.closest('[data-q]');if(!b)return;const i=+b.dataset.q;cart[i]=Math.max(0,Math.min(9,cart[i]+ +b.dataset.d));pmDraw()});
$('#pseg').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;pL=+b.dataset.l;$$('#pseg button').forEach(o=>o.setAttribute('aria-pressed',o===b));pmDraw()});
function fly(from,to,txt,done){if(reduce||!from.animate){done();return}const a=from.getBoundingClientRect(),z=to.getBoundingClientRect();const f=document.createElement('div');f.className='fly';f.textContent=txt;document.body.append(f);
 const x0=a.left+a.width/2-50,y0=a.top,x1=z.left+20,y1=z.top+10;
 const an=f.animate([{transform:`translate(${x0}px,${y0}px) scale(1)`,opacity:1},{transform:`translate(${(x0+x1)/2}px,${Math.min(y0,y1)-80}px) scale(1.05)`,opacity:1,offset:.5},{transform:`translate(${x1}px,${y1}px) scale(.8)`,opacity:.2}],{duration:820,easing:'cubic-bezier(.5,0,.3,1)'});
 an.onfinish=()=>{f.replaceWith();done()}}
$('#psend').addEventListener('click',()=>{const items=cart.map((q,i)=>q?[q,PM[i][0]]:null).filter(Boolean);if(!items.length)return;
 const t=cart.reduce((s,q,i)=>s+q*PM[i][2],0);cart=PM.map(()=>0);pmDraw();kn++;const no=kn;
 fly($('#psend'),$('#kds'),'Masa 3 · '+items.reduce((s,x)=>s+x[0],0)+' ürün',()=>{
  const l=$('#kds'),em=$('.kds-e',l);if(em)em.replaceWith();
  const k=document.createElement('div');k.className='kt enter';k.innerHTML=`<div class="r1">Bahçe 3 · #${no}<span>şimdi</span></div><ul>${items.map(x=>`<li>${x[0]}× ${x[1]}</li>`).join('')}</ul><span class="st">Yeni</span>`;
  l.prepend(k);requestAnimationFrame(()=>requestAnimationFrame(()=>k.classList.toggle('enter',false)));
  const all=$$('.kt',l);if(all.length>4)all.slice(4).forEach(o=>o.replaceWith());
  $('#kcount').textContent=$$('.kt',l).length+' sipariş';
  tab+=t;$('#ktot').textContent=tl(tab);$('#kst').textContent='Masa açık';
  setTimeout(()=>{k.classList.add('prep');$('.st',k).textContent='Hazırlanıyor';$('.r1 span',k).textContent='1 dk'},2600);
  setTimeout(()=>{k.classList.remove('prep');k.classList.add('done');$('.st',k).textContent='Hazır';$('.r1 span',k).textContent='4 dk'},7000)})});
let wt;$('#pcall').addEventListener('click',()=>{const w=$('#wtr');w.innerHTML=ic('kisi')+'<span>Garson çağrıldı · Bahçe, masa 3</span>';w.hidden=false;clearTimeout(wt);wt=setTimeout(()=>{w.hidden=true},4200)});

/* ---- panel kurucu ---- */
const KMOD={0:['Masa planı','Garson uygulaması','Mutfak ekranı ve yazıcı','Çok dilli QR menü','Paket servis',['Menü mühendisliği',1]],1:['Barkodlu hızlı kasa','Tartılı ürün','Stok ve varyantlar','Veresiye ve karma ödeme','Tedarikçiler ve barkod etiketi'],2:['Randevu takvimi','Randevusuz gelenler için sıra','Müşteri kartı ve notlar','İş takibi'],3:['Hızlı satış','Stok takibi','Müşteri kartı']};
const KSP={'oto-yikama':['Bölme takibi','Aşama aşama iş takibi','Yıkamacı primleri','Yıkama kartı ile paket satışı','Müşteri kartı'],berber:['Usta ve koltuk bazlı randevu','Randevusuz gelenler için sıra','Müşteri notları','Hizmet ve ürün satışı']};
const KEK=[['Gün sonu kasa özeti','Raporlar'],['Personel rolleri ve yetkiler','Vardiya planı','İşlem kaydı','Raporlar'],['Personel rolleri ve yetkiler','Vardiya planı','Personelin kendi ekranı','İşlem kaydı','Raporlar']];
const KEKN=['tek kişilik','2–5 kişilik','6 kişi ve üzeri'];
let kS=0,kE=1;
$('#ksek').innerHTML=SEK.map((s,i)=>`<button role="radio" aria-checked="${i?'false':'true'}" data-s="${i}">${ic(s.ic)}${s.ad}</button>`).join('');
function kur(){const s=SEK[kS],base=(s.p&&KSP[s.p])||KMOD[s.g],list=[...base,...KEK[kE]];if(kE===2&&s.g===0)list.splice(base.length+3,0,['Yoğun saat tahmini',1]);
 const scr=s.p==='oto-yikama'?'oto':s.p==='berber'||s.g===2?'berber':s.g===0?'restoran':'market';swap($('#kscr'),scr);
 $('#kh').textContent=`${s.ad}: ${list.length} modül hazır.`;$('#ksub').textContent=`${KEKN[kE]} bir ekip için önerilen kurulum. Kayıttan sonra istediğinizi açıp kapatabilirsiniz.`;
 $('#kmods').innerHTML=list.map((m,i)=>{const n=Array.isArray(m);return `<li style="--i:${i}">${ic('check')}<span>${n?m[0]:m}${n?' <span class="new">Yeni</span>':''}</span></li>`}).join('')}
function kPick(box,attr,v){$$('button',box).forEach(b=>b.setAttribute('aria-checked',+b.dataset[attr]===v))}
$('#ksek').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;kS=+b.dataset.s;kPick($('#ksek'),'s',kS);kur()});
$('#kek').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;kE=+b.dataset.e;kPick($('#kek'),'e',kE);kur()});
$('#kdemo').addEventListener('click',()=>{const sel=$('#f-sek');if(sel)sel.value=SEK[kS].ad});
kur();

/* ---- önce / sonra kaydırıcısı ---- */
const ba=$('#ba'),baR=$('#baR');
const baSet=v=>ba.style.setProperty('--x',v+'%');
baR.addEventListener('input',()=>{baHint=true;baSet(baR.value)});
let baHint=false;
if(!reduce&&'IntersectionObserver' in window){const o=new IntersectionObserver(es=>{if(es[0].isIntersecting&&!baHint){baHint=true;o.disconnect();const t0=performance.now();const f=t=>{const p=Math.min(1,(t-t0)/2200);const v=50+Math.sin(p*Math.PI*2)*22*(1-p);baSet(v.toFixed(1));baR.value=Math.round(v);if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)}},{threshold:.6});o.observe(ba)}

/* ---- yapışkan deneme çubuğu ve çıkış kartı ---- */
const sbar=$('#sbar'),exitC=$('#exitC');let sbOff=false,exitDone=false;const t0=performance.now();
function sbTick(){if(sbOff||exitC.classList.contains('on')){sbar.classList.remove('on');return}
 const hidePage=cur==='iletisim'||['kvkk','cerez','kullanim-kosullari'].includes(cur);
 const cta=$('#ctab'),ft=$('footer');const ctaIn=(cta.offsetParent&&cta.getBoundingClientRect().top<innerHeight)||ft.getBoundingClientRect().top<innerHeight;
 let past;if(cur==='ana'){const r=story.getBoundingClientRect();past=r.bottom<innerHeight*.9}else past=scrollY>360;
 const on=!hidePage&&past&&!ctaIn;sbar.classList.toggle('on',on);sbar.toggleAttribute('inert',!on)}
$('.sb-x',sbar).addEventListener('click',()=>{sbOff=true;sbTick()});
function exitClose(){exitC.classList.remove('on');exitC.toggleAttribute('inert',true);sbTick()}
$$('[data-exit]',exitC).forEach(b=>b.addEventListener('click',exitClose));
if(matchMedia('(pointer:fine)').matches)document.addEventListener('mouseout',e=>{if(exitDone||e.relatedTarget||e.clientY>2||performance.now()-t0<15000||cur==='iletisim')return;exitDone=true;exitC.toggleAttribute('inert',false);exitC.classList.add('on');sbTick()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&exitC.classList.contains('on'))exitClose()});

/* ---- kartlarda imleci izleyen ışık ---- */
if(window.matchMedia&&matchMedia('(hover:hover)').matches)document.addEventListener('pointermove',e=>{const t=e.target&&e.target.closest&&e.target.closest('.gc,.tiles>div');if(!t)return;const b=t.getBoundingClientRect();t.style.setProperty('--mx',(e.clientX-b.left).toFixed(0)+'px');t.style.setProperty('--my',(e.clientY-b.top).toFixed(0)+'px')},{passive:true});
/* ---- v9: kişiselleştirme, zaman hesabı, ekran yakından ---- */
const PKS={
 restoran:{w:'Restoranınız',sp:'restoran',t:'Siparişler masadan mutfağa anında düşer.',s:'Restoran / dönerci',ph:'garson'},
 kafe:{w:'Kafeniz',sp:'restoran',t:'Misafir QR menüden kendi dilinde sipariş verir.',s:'Kafe',ph:'qr'},
 market:{w:'Marketiniz',sp:'market',t:'Barkodlu kasada kuyruk kısalır, veresiye ekranda.',s:'Market',ph:'gunsonu'},
 berber:{w:'Berberiniz',sp:'berber',t:'Randevu defterden takvime geçer, sıra kayıtta durur.',s:'Berber / kuaför',ph:'bugunum'},
 oto:{w:'Oto yıkamanız',sp:'oto-yikama',t:'Hangi araç hangi bölmede, tek bakışta.',s:'Oto yıkama / oto servis',ph:'gunsonu'}};
const PCH=[['restoran','Restoran','catal'],['kafe','Kafe','kahve'],['market','Market','sepet'],['berber','Berber','makas'],['oto','Oto yıkama','araba'],[0,'Teknik servis','telefon','teknik-servis'],[0,'Giyim','giyim','giyim'],[0,'+11 sektör','kutu']];
let pkSel=null;
const pch=$('#pchips');
if(pch){pch.innerHTML=PCH.map(([k,a,i,u])=>k?`<button role="tab" data-pk="${k}" aria-selected="false">${ic(i)}<span>${a}</span></button>`:`<a href="#${u||'sektorler'}">${ic(i)}<span>${a}</span></a>`).join('');
 pch.addEventListener('click',e=>{const b=e.target.closest('button[data-pk]');if(b)pickSek(b.dataset.pk,true)})}
function pickSek(k,user){const P=PKS[k],S=SP[P.sp];pkSel=user?k:pkSel;
 $$('#pchips button').forEach(b=>{const on=b.dataset.pk===k;b.setAttribute('aria-selected',on);b.classList.toggle('on',on)});
 const box=$('#pbox');if(!box)return;
 box.innerHTML=`<div class="pgrid"><div class="ptx"><p class="eyebrow">${S.ad}</p><h3 class="pt">${P.t}</h3><p class="pd">${S.d}</p><ul class="pl">${S.c.slice(0,4).map(c=>`<li>${ic('check')}<span>${c}</span></li>`).join('')}</ul><div class="row"><a class="btn b1" href="#" data-cta="kayit">Ücretsiz dene</a><a class="btn b2" href="#iletisim" data-psek="${P.s}">Demo iste</a><a class="more" href="#${P.sp}">${S.ad} sayfası</a></div></div><div class="pdev"><div class="pglow" aria-hidden="true"></div>${mac(S.k)}<div class="pph">${iph(P.ph)}</div></div></div>`;
 box.classList.remove('pin');void box.offsetWidth;box.classList.add('pin');
 requestAnimationFrame(()=>$$('canvas.scr',box).forEach(c=>{roS.observe(c);paint(c)}));
 if(user){rwStop=true;setRw(P.w);const ks=SEK.findIndex(x=>x.ad===P.s);if(ks>=0&&$('#ksek')){kS=ks;kPick($('#ksek'),'s',kS);kur()}const sel=$('#f-sek');if(sel)sel.value=P.s}}
if(pch)pickSek('restoran',false);
document.addEventListener('click',e=>{const a=e.target.closest('[data-psek]');if(a){const sel=$('#f-sek');if(sel)sel.value=a.dataset.psek;if(PAGE&&PAGE!=='iletisim')a.href='/iletisim/?sektor='+encodeURIComponent(a.dataset.psek)}});
if(PAGE==='iletisim'){const q=new URLSearchParams(location.search).get('sektor'),sel=$('#f-sek');if(q&&sel&&[...sel.options].some(o=>o.value===q||o.text===q))sel.value=q}
/* başlıkta dönen işletme adı */
const RW=['İşletmeniz','Restoranınız','Kafeniz','Marketiniz','Berberiniz','Oto yıkamanız'];let rwI=0,rwStop=false;const rwEl=$('#rw');
function setRw(x){if(!rwEl||rwEl.textContent===x)return;if(reduce){rwEl.textContent=x;return}rwEl.classList.add('o');setTimeout(()=>{rwEl.textContent=x;rwEl.classList.remove('o');rwEl.classList.add('i');requestAnimationFrame(()=>requestAnimationFrame(()=>rwEl.classList.remove('i')))},320)}
if(rwEl&&!reduce)setInterval(()=>{if(rwStop||document.hidden||scrollY>innerHeight)return;rwI=(rwI+1)%RW.length;setRw(RW[rwI])},2600);
/* zaman hesabı */
function calc(){const m=+$('#cm').value,d=+$('#cd').value,hm=m*d*52/12/60,yd=m*d*52/60/8;
 $('#cmo').textContent=m>=60?`${Math.floor(m/60)} sa${m%60?' '+m%60+' dk':''}`:`${m} dk`;$('#cdo').textContent=`${d} gün`;
 $('#crh').textContent=Math.round(hm).toLocaleString('tr-TR');$('#crs').textContent=`Yılda yaklaşık ${Math.round(yd).toLocaleString('tr-TR')} tam iş günü.`;
 for(const el of [$('#cm'),$('#cd')])el.style.setProperty('--v',((el.value-el.min)/(el.max-el.min)*100).toFixed(1)+'%')}
if($('#cm')){$('#cm').addEventListener('input',calc);$('#cd').addEventListener('input',calc);calc()}
/* ekran yakından */
const zm=$('#zm'),zb=$('#zoomb');let zmLast=null,zTab=0;
function zSet(i){zTab=i;$$('.zmt button').forEach(b=>b.setAttribute('aria-selected',+b.dataset.z===i));$('.zl',zm).hidden=i!==0;$('.zp',zm).hidden=i!==1;requestAnimationFrame(()=>$$('canvas.scr',zm).forEach(c=>{if(c.offsetParent)paint(c)}))}
function zOpen(){const st=(SC.STEPS&&SC.STEPS[SC.step||0])||['restoran','garson'];$('#zmL').dataset.k=st[0];$('#zmP').dataset.k=st[1];zmLast=document.activeElement;zm.toggleAttribute('inert',false);zm.classList.add('on');document.documentElement.classList.add('zmo');zSet(0);setTimeout(()=>{const x=$('[data-zx]',zm);if(x)x.focus()},60)}
function zClose(){if(!zm.classList.contains('on'))return;zm.classList.remove('on');zm.toggleAttribute('inert',true);document.documentElement.classList.remove('zmo');if(zmLast&&zmLast.focus)zmLast.focus()}
if(zm&&zb){zb.addEventListener('click',zOpen);zm.addEventListener('click',e=>{if(e.target===zm||e.target.closest('[data-zx]'))zClose();const b=e.target.closest('.zmt button');if(b)zSet(+b.dataset.z)});document.addEventListener('keydown',e=>{if(e.key==='Escape')zClose()});roS.observe($('#zmL'));roS.observe($('#zmP'))}
/* sıralı görünme: .stg içindeki öğelere gecikme */
$$('.stg').forEach(g=>[...g.children].forEach((c,i)=>c.style.setProperty('--sd',(i*.09).toFixed(2)+'s')));
/* ---- yönlendirme ---- */
const toast=$('#toast');let tt;
function say(m){toast.textContent=m;toast.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>toast.classList.remove('on'),3800)}
document.addEventListener('click',e=>{
 const a=e.target.closest('[data-cta]');if(a){const k=a.dataset.cta;if(!CFG[k]){e.preventDefault();if(k!=='kvkkapp')location.href=CONTACT}}
 const j=e.target.closest('[data-jump]');if(j){const t=document.getElementById(j.dataset.jump);if(t){if(SC.lenis)SC.lenis.scrollTo(t,{offset:-88});else t.scrollIntoView({behavior:reduce?'auto':'smooth'})}$$('.side button').forEach(b=>b.classList.toggle('on',b===j))}});
$$('[data-cta]').forEach(a=>{const k=a.dataset.cta,u=CFG[k];if(!u)return;a.href=k==='whatsapp'?'https://wa.me/'+u.replace(/\D/g,''):k==='tel'?'tel:'+u:k==='eposta'?'mailto:'+u:u;if(/^https?:/.test(a.href)){a.target='_blank';a.rel='noopener noreferrer'}});
const hdr=$('#hdr'),bur=$('#burger'),lnav=$('#lnav'),lnc=$('#lnc');
lnc.addEventListener('click',()=>{const o=lnav.classList.toggle('open');lnc.setAttribute('aria-expanded',o)});
bur.addEventListener('click',()=>{const o=hdr.classList.toggle('open');bur.setAttribute('aria-expanded',o)});
let ticking=false;
const prog=$('#prog');
function onScroll(){if(ticking)return;ticking=true;requestAnimationFrame(()=>{ticking=false;lnav.classList.toggle('sc',scrollY>44);const m=document.documentElement.scrollHeight-innerHeight;prog.style.setProperty('--pr',m>0?(scrollY/m).toFixed(4):0);storyTick();sbTick()})}
addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',()=>{galTick();onScroll()});
let cur=PAGE||'ana';
function go(first){
 if(!first&&!reduce&&document.startViewTransition){document.startViewTransition(()=>show(false));return}show(first)}
function show(first){
 let v=PAGE||location.hash.slice(1);if(!VIEWS[v]){let id='';try{id=decodeURIComponent(v)}catch(e){}const el=id&&document.getElementById(id);v=!v?'ana':(el&&!el.closest('[data-view]'))?cur:(el?(el.closest('[data-view]').dataset.view):'yok')}cur=v;
 $$('[data-view]').forEach(s=>s.classList.toggle('on',s.dataset.view===v));
 $('#ctab').style.display=(v==='iletisim'||['kvkk','cerez','kullanim-kosullari'].includes(v))?'none':'';
 document.title=VIEWS[v][0];if(VIEWS[v][1])$('meta[name=description]').setAttribute('content',VIEWS[v][1]);
 $$('nav.main a, .lnav-l a').forEach(a=>{const h=a.getAttribute('href').replace(/^[#\/]+|\/$/g,'')||'ana';if(h===v||(h==='sektorler'&&(SP[v]||(EXTRA[v]&&v!=='rehber'))))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 hdr.classList.remove('open');bur.setAttribute('aria-expanded','false');lnav.classList.remove('open');lnc.setAttribute('aria-expanded','false');
 if(!first){if(SC.lenis)SC.lenis.scrollTo(0,{immediate:true,force:true});window.scrollTo(0,0)}
 if(v==='ana')galTick();exitClose();
 requestAnimationFrame(()=>{$$(`[data-view="${v}"] canvas.scr`).forEach(c=>{roS.observe(c);paint(c)});onScroll()});
}
if(!PAGE)addEventListener('hashchange',()=>go(false));
/* çok sayfalı sürüm: sayfa içi #bağlantıları gerçek adreslere çevir (betikle sonradan eklenenler dahil) */
if(PAGE){const fix=root=>{(root.querySelectorAll?root:document).querySelectorAll('a[href^="#"]').forEach(a=>{const h=a.getAttribute('href').slice(1);if((VIEWS[h]||EXTRA[h])&&h!=='yok')a.setAttribute('href',h==='ana'?ROOT+'index.html':ROOT+h+'/index.html')})};fix(document);new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(n=>{if(n.nodeType===1){if(n.matches&&n.matches('a[href^="#"]'))fix(n.parentNode||document);else fix(n)}}))).observe(document.body,{childList:true,subtree:true})}
/* ---- içeriğe geç bağlantısı: adresi değiştirmeden ana içeriğe odaklanır ---- */
$('[data-skip]').addEventListener('click',e=>{e.preventDefault();const v=$(`[data-view="${cur}"]`)||$('#main');const t=v.querySelector('h1,h2')||v;t.setAttribute('tabindex','-1');t.focus()});
/* ---- ekranda görünmeyen arka plan hareketlerini durdur ---- */
if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(x=>x.target.classList.toggle('ps',!x.isIntersecting)),{rootMargin:'120px'});$$('.aur,.vivid,.dk').forEach(el=>io.observe(el))}

/* ---- demo formu: doğrula, ayardaki kanaldan gönder ---- */
(()=>{const f=$('#frm');if(!f)return;const q=new URLSearchParams(location.search).get('paket');
 if(q){const h=document.createElement('input');h.type='hidden';h.name='paket';h.value=q;f.appendChild(h);const n=document.createElement('p');n.className='pksel';n.textContent='Seçilen paket: '+({baslangic:'Başlangıç',isletme:'İşletme',zincir:'Zincir'}[q]||q);f.prepend(n)}
 f.addEventListener('submit',async e=>{e.preventDefault();
 const ad=$('#f-ad').value.trim(),is=$('#f-is').value.trim(),sek=$('#f-sek').value,tel=$('#f-tel').value.replace(/[\s()-]/g,''),kv=$('#f-kvkk').checked;
 let m='';if(ad.length<2)m='Lütfen adınızı yazın.';else if(is.length<2)m='Lütfen işletmenizin adını yazın.';else if(!sek)m='Lütfen sektörünüzü seçin.';else if(!/^(\+90|0)?5\d{9}$/.test(tel))m='Lütfen geçerli bir cep telefonu yazın (05xx xxx xx xx).';else if(!kv)m='Devam etmek için KVKK aydınlatma metnini onaylayın.';
 $('#ferr').textContent=m;if(m)return;
 const txt=`Demo talebi\nAd: ${ad}\nİşletme: ${is}\nSektör: ${sek}\nTelefon: ${tel}`+(q?`\nPaket: ${q}`:'');
 const b=f.querySelector('button[type=submit]');b.disabled=true;
 try{if(CFG.form){const r=await fetch(CFG.form,{method:'POST',headers:{Accept:'application/json'},body:new FormData(f)});if(!r.ok)throw 0}
  else if(CFG.whatsapp)window.open('https://wa.me/'+CFG.whatsapp.replace(/\D/g,'')+'?text='+encodeURIComponent(txt),'_blank','noopener');
  else if(CFG.eposta)location.href='mailto:'+CFG.eposta+'?subject='+encodeURIComponent('Demo talebi')+'&body='+encodeURIComponent(txt);
  else throw 0;
  $('#fok').style.display='block';f.reset()}catch(_){$('#ferr').textContent='Gönderilemedi. Lütfen biraz sonra tekrar deneyin.'}
 b.disabled=false})})();

/* ---- sakin zamanlayıcılar (yalnız ana sayfa görünürken) ---- */
let tick5=0;
function clock(now){requestAnimationFrame(clock);if(cur!=='ana'||document.hidden)return;
 const D=8000;if(!reduce){const f=Math.min(1,(now-dayT0)/D);$$('#tl button.on').forEach(l=>l.style.setProperty('--f',f));if(f>=1&&now>dayHold)setDay((dayI+1)%DAY.length)}
 if(!reduce&&now-tick5>4600){tick5=now;nextLang();if(Math.floor(now/4600)%2)nextTicket();else nextLog()}}
go(true);setDay(0);requestAnimationFrame(clock);
/* yumuşak kaydırma: yüklenemezse normal kaydırma sürer */
/* kaydırma tarayıcının kendi kaydırmasıdır; ek kütüphane yok */
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{$$('[data-view].on canvas.scr').forEach(paint)});
}

;(()=>{document.querySelectorAll('form.lead-f').forEach(f=>{const msg=f.querySelector('.lf-msg');
 const q=new URLSearchParams(location.search).get('paket');if(q){const h=document.createElement('input');h.type='hidden';h.name='plan';h.value=q;f.appendChild(h)}
 f.addEventListener('submit',async e=>{e.preventDefault();const C=window.__cfg||{},v=n=>(f.elements[n]&&f.elements[n].value||'').trim();
 const ok=v('name').length>1&&(v('phone').replace(/\D/g,'').length>6||/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v('email')))&&f.elements.privacy.checked;
 msg.className='lf-msg';if(!ok){msg.textContent=f.dataset.err;msg.classList.add('bad');return}
 const txt=['Demo / quote request ('+f.dataset.lang+')','Name: '+v('name'),'Business: '+v('business'),'Country: '+v('country'),'Phone: '+v('phone'),'Email: '+v('email'),q?'Plan: '+q:'',v('message')].filter(Boolean).join('\n');
 const b=f.querySelector('button');b.disabled=true;
 try{if(C.form){const r=await fetch(C.form,{method:'POST',headers:{Accept:'application/json'},body:new FormData(f)});if(!r.ok)throw 0}
  else if(C.whatsapp)window.open('https://wa.me/'+C.whatsapp.replace(/\D/g,'')+'?text='+encodeURIComponent(txt),'_blank','noopener');
  else if(C.eposta)location.href='mailto:'+C.eposta+'?subject='+encodeURIComponent('Tıkır request')+'&body='+encodeURIComponent(txt);
  else throw 0;
  msg.textContent=f.dataset.ok;msg.classList.add('good');f.reset()}catch(_){msg.textContent=f.dataset.fail;msg.classList.add('bad')}
 b.disabled=false})});
 document.addEventListener('click',e=>{document.querySelectorAll('details.langs[open]').forEach(d=>{if(!d.contains(e.target))d.removeAttribute('open')})});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')document.querySelectorAll('details.langs[open]').forEach(d=>d.removeAttribute('open'))})})();

;(()=>{const C=window.__cfg||{};document.querySelectorAll('[data-cfg]').forEach(e=>{const v=C[e.dataset.cfg];if(v)e.textContent=v});document.querySelectorAll('[data-cfg-wrap]').forEach(w=>{w.hidden=!C[w.dataset.cfgWrap]})})();
