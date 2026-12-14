/* ====== ŞİİRLER: her biri ` ` (ters tırnak) arasında, aralarda virgül var ====== */
const BOOK_TITLE = "Saudade";
const BOOK_SUB = "Yazan: Melih Demircan";
const poems = [
`Hayat güzel diyorlar,
seni nereden tanıyorlar?
Hayat zor diyorlar,
seni nasıl bilmiyorlar?
Ben sana boşuna hayatım demiyorum.
Nefesimi senden alıyorum,
kendimden sana veriyorum.
Ve bütün bunların sonunda,
biz hâlâ
yalnızca iki bedeniz.`,
`Ben seninle buluştuğum o sokağı
Birlikte yürüdüğümüz yağmurlu geceleri
Seninleyken aldığım yaşama sevincini
Sen yanımda olmadığında seni düşünerek baktığım o yıldızları
Her yerde olan o kokunu
Bana verdiğin huzuru sevdim
Seni değil…`,
`Seni bir kağıda anlattım
Katladım uçak yaptım
Rotası kalbimdi
Ne fırtınalar atlattı
Ama yolcusu hiç binmedi`,
`Fırtınalar sustu
ama ben
dönüş yolunu kaybettim

anlaşılmak için çırpınmadığım
bir yerdeyim şimdi
anlamlı günler
cebimde sonlanmış bir takvim gibi

hayat, evet
bir sanattır
ama yalnızca
bakan değil
görebilen gözlere

herkese yetişmeye çalışırken
kendimden düşürdüm adımlarımı
koşmak değilmiş meğer
kaçmakmış bu

acı geçiyor derler
oysa
acı geçmez
bedene yerleşir
anılar gibi

sevgi yaralar
azı karşıdakini
çoğu insanın kendini

kendime geç kaldım
şimdi
yaşadıklarım
hayatın bana bıraktığı
en ağır ders`,
`İnsan yalnız kalabilir mi?

Her daim yanında olandan
Bazen güldürüp bazen ağlatandan
En sevdiğinden, hiç sevmediğinden
Kimi zaman durdurandan
Kimi zaman harekete geçirenden
Hissettiğini sandığından
Aklından çıkaramadığından

İnsan yalnız kalabilir mi?

Bahsettiğim bir başkası değil,
Kendisi`,
`Evimin kapısı aralık
kilitlemedim

Yağmur içeri giriyor
dur demiyorum

Her damlasında izin var
ıslanmayı seviyorum

Ayakkabılarım iz bırakıyor
Koşmayı denemedim

Bu yağmur değil
benden taşan bir şeymiş…`,
`Düşünceler…
Kaldıramıyorum artık bu sancıları
Kafamın her yerinden dokunuyorlar bana
Hayatım bir defter gibi
Herkesin elinde siyah bir kalem
Kırmızı bir başlık atılmış sadece
“Kara kalem çalışması”`,
`Siyah beyazdı hayatım.

Ne zaman gördüm siyah gözlerini,
Beyaz gelinliğini…

Renkler birer birer hayatıma dahil oldu.
Yağmurlar dindi, bahar geldi.

Ben mi kördüm?
Gökkuşağını gördüm.

Bir de o mis kokun…
Toprak kokusu.

Sanki yağmurun bitmesini değil,
Senin gelmeni bekliyormuş.`,
`Seni gördüm baktığım yüzlerde
Sahi, söyler misin neden bu kalabalık
Tek sanardım kendimi biricik yüreğinde
Ben kalabalığı sevmem,
Selam söyle herkese`,
`Sevmeyi özledim
Bunu aşıkken yazıyorum
Yatağımı özledim
Bunu yatağımda yazıyorum
Evimi özledim
Bunu odamda yazıyorum
Nasıl, nerde yazdığımı değil
Kime, neden yazdığımı üzülüyorum`,
`Üzülüyor kavgadan
Bir zamanlar hissizlikten ölen adam
Bir çift göz
Dünya nüfusunu teke düşürdü
Biraz daha gül sanat için
Belki de bu dünyadaki
En büyük eseri
Sana olan aşkı kalacak
Nesiller okuyacak
Bir şiire dönüşecek
Tükenmez kalemle…`,
`Bana yastığın lazım
Gece kafanı koyduğunda düşlediklerini
Sabah uyandığında ilk düşündüklerini
Seni biraz daha tanımak için
Bana yorganın lazım
Gece nelerde korktuğunu
Sabah nelerden bıktığını
Sana iyi gelebilmek için
Bana sen lazım
Gecenle, sabahınla
Korkularınla, düşlerinle
Bir ömür boyunca`,
`Ellerim ellerine kavuştuğunda
içimde bir şey susturur zamanı
dün kalmaz, yarın bekler
ben ilk güne dönerim
seni yeniden öğrenmek için
tut beni
Hep kez
hep sevecekmiş gibi`,
`Saatler geriye akıyor
Akrep yelkovandan kaçıyor

Buzlu bir camın arkasında
Sabit bir aynada

Yabancılara benziyoruz
Hissedemiyoruz

Sesin bana gelmiyor
Ritimler kayboluyor

Aramızdaki mesafe
ölçülmüyor`,
`Cennetteyim sanki
bu duygu insana ait değil
içimden geçen her şey
fazla hafif, fazla yukarıda
bir kez daha yaklaş
son kez diyelim buna
ben yine
inandırırım seni`,
`Aynadaki kim?
Tutsak bir asker mi?
Yahut
Yerinde durmayan bir yolcu mu?
Zaman akıyor
Ayna buğulaşıyor
Siluet kayboluyor
Hatalarla dolu bir hayat
Soğuk bir beden
Maskeli bir yüz
Heykele dönüşüyor
Geçmiş yaşanamamışlıklarla
Gelecek yaşanamayacaklarla dolu
Aynadaki kim?`,
`Şehirde yoğun sükût 
Zaman pas tutmuş
İzini silebilecek bir silgi yok

Sebepsiz bir hareket kalmış içimde
Küllerin hala sıcak

Sevdamız 
Mukadder…`,
`Gözlerinin feri
Beni rehin bıraktı

Bahar çiçekleri erken açtı
Sesin dilruba 
ama suskun

Kavalındaki çentik
Çağırır mı 
geri…`,
`Sorma bir daha
Ne için seversin beni
Gözlerini anlatmaya yetmiyor dilim
Dudakların konuşurken gecikiyor sanki
Küçük bir hayvan olup 
Yuvamın olmasını istediğim
Gamzeni`,
`Senden sonra anladım
Sarılmak ne demek
İlk günümüzde
Havanın soğuk olmadığını
Senden sonra anladım
Yaşamanın insanı nasıl oyaladığını
Senden sonra anladım`,
`Güneş eve girmiyor gecenin derdinden
Bir umutsuz vakayım, adı konmamış
Çiçeklerim soldu boğazımın kuruluğundan
İçimde sustukça büyüyen bir yük var
Belki vicdan bir çözümdür
İnsan, ancak kabullenildiğinde iyileşir`,
`Uzun siyah bir perde
Arkasında eşsiz bir manzara
Gücüm mü yok
Yoksa yüzleşmekten mi korkuyorum?
Elim yetişmiyor…
Bilmemek unutamamaktan daha mı iyi
Yoksa bu bir bahane mi
Heyecanlandım…
Rüzgar aralıyor perdeyi
Galiba izin vereceğim
Değermiş…`,
`Derler ki öpülmez gözlerinden
Güneşi kıskandıran gözlere,
Yansımasında aşk olan gözlere,
Bana cenneti yaşatan gözlere,
Geyik gibi ürkek bakan gözlere…
Ben sana daha bakmaya kıyamıyorum
Badem gözlüm`,
`İçime attım yaşanmışlıkları ve yaşanmamışları
Ama öyle bir şey var ki
O sanki taşmış bir bardağa koyulan suyun son damlası
O sanki uçurumdaki ağacın son dalı
O sanki yaşanabilecekken yaşanamayanların hatırası`,
`Vedalar acıtır sadece kalanın yüreğini
Giden gitmiştir yakmıştır sevdasını yürüdüğü yolların asfaltlarında
Kalan düşmüştür dipsiz, karanlık, soğuk bir çukura
Ama gözleri gökyüzünde bakıyor aya doğru
Gidenin yoktur pusulası yürür kafası dalgın dalgın
Arar yeni bir dünya, yapar onun da günlerine gece
Kalanın artık günleri bir bilmece
Bu sevda artık tek kişilik bir imece`,
`Vedalar acıtır sadece kalanın yüreğini
Giden gitmiştir yakmıştır sevdasını yürüdüğü yolların asfaltlarında 
Kalan düşmüştür dipsiz, karanlık, soğuk bir çukura 
Ama gözleri gökyüzünde bakıyor aya doğru
Gidenin yoktur pusulası yürür kafası dalgın dalgın 
Arar yeni bir dünya, yapar onun da günlerine gece
Kalanın artık günleri bir bilmece
Bu sevda artık tek kişilik bir imece`,
`Seni bir kağıda anlattım
Katladım uçak yaptım
Rotası kalbimdi
Ne fırtınlar koptu
Ama yolcusu hep karadaydı`,
`Bilmezdim kuşların konuştuğunu
Dün gece kondu birisi pencereme
Oldu derman derdime
Seni görmüş…
Tek başına geçmekten korktuğun sokaklardan geçiyormuşsun artık
Sana verdiğim saati görmüş
Saniyeler takip etmiyormuş artık dakikaları
Anladım artık benim için zamanın durduğunu
Görüşürüz… bu, son umudumdu`,
`Sanrılardan bir dünya
Korkularla sarmalanmış
Sabırsızlıkla tutunmuş
Sorgularla dağılmış
Ruhunda mıdır insanın kötülük
Yoksa seçilir mi kötülük
İyinin olmadığı yerde
Kötü müyüm ben
Yoksa
Kötü olmak için çabalayan mı
Kabullenmek kendini
Yapabileceğin en iyi şey
Sevmemek ise…`,
`Bir deniz kenarı,

Hayal edebileceğimizden de uzakta,
Dünyanın sonu, ufkun ötesi.

Ama güneş sanki yanımda.

Dalgalar ne aşkımız kadar büyük,
Ne de sabrımız kadar küçük.

Kum taneleri kadar sarılsam sana,
Kumda bıraktığın izleri takip etsem.
Sen kaçsan, ben yakalasam…

Güneş günü bitirmiyor,
Ay aylarca bekliyor,
Seni böyle mutlu görmek için.`,
`Çocukluğumu özlüyorum
Sebeplerin bilinmezliği
Sonuçların umursanmayışı
O zaman dönememenin çaresizliği
Masumluğumu özlüyorum
Yazları beklediğim tatilleri
Kışları gitmek istemediğim okulu
Baharın müjdesini
Zamansızlığı özlüyorum
Geçmişimin acısızlığını
Yaşadığım anın kıymetini
Geleceğimin kaygısızlığını
Ben tekrar çocuk olmak istiyorum…`,
`Seni bekledim…
Papatyanın güneşi beklediği kadar
Susuzluktan ölen bir ağacın, suyu beklediği kadar
Bir martının vapuru beklediği kadar
Seni aradım…
Tüm çiçeklerin olduğu bahçede
Tüm deniz kızlarının arasında
Tüm kuşların göç ettiği yerde
Seni düşündüm…
Her yerde…`,
`Seni bekledim…
Papatyanın geceleri güneşi beklediği kadar
        Susuz bir ağacın, yağmuru beklediği  kadar
        Bir martının giden vapuru beklediği         kadar
Seni aradım…
Tüm çiçeklerin olduğu bahçede
Tüm deniz kızlarının arasında
Tüm kuşların göç ettiği yerde
Seni düşündüm…
Her zaman, her yerde…`,
`Bekliyor beni ufukta
Bakıyor gözleri, gel der gibi
Uzanıyor ellerim, hızlanıyor ayaklarım
Sonra uyandırıyor beni sancılarım
Saatler geçmiyor ki uyuyayım
Yeni bir güne de uyanmayayım`,
`Kasım ayını severim
Yağmurları dininceye kadar
Papatyayı severim
Seviyor çıkıncaya kadar
Hayatı severim
Ağlayıncaya kadar
Seni severim
Sonsuza kadar`,
`Hikayeler sıkıcı başlar
İlk önce karakterleri anlamaya çalışırsın
Sonra bir anda kendini olayın içinde bulursun
Sonu geldiğinde ise ne olup bitti anlamazsın
Bizim hikayemiz iki birbirini tanımayan kişiyle başladı
İki birbirini tanımayan kişi ile bitti…`,
`Sana bakamayacak kadar
Seni düşünemeyecek kadar
Sana sevdiğimi söyleyemeyecek kadar
Korkağım ben…
Seni sevecek kadar
Senin yokluğunla savaşacak kadar
Sensiz bir hayat sürecek kadar
Korkusuzum ben…`,
`Gitmem diyordun
Sana ne oldu ?
Git dedim
Bana ne oldu ?
Gidiyorum dedin
Bize ne oldu ?
Şimdi de burdasın
Size ne oldu ?`,
`Sensiz yalnızım
Sende yanmışım
Bu şehrin karı, kışıyım
Sessizliğin tek alkışıyım`,
`Sensiz yalnızım
Sende yanmışım
Bu şehrin karı kışıyım
Sessizliğin alkışıyım`,
`Her ihanetin anlamazsın nedenini
Ansızın gelir, bir kurşun gibi
Deler geçer savunmasız yüreğini
Güven kalkan olur
O bile beklemez o kurşunu
Sessizce, hareketsiz beklersin ölümü bekler gibi
Hissedersin her hücrene kadar hayatın gerçekliğini
Büyürsün belki, anlarsın kimseye güvenmemeni
Ancak yara izi de büyür seninle
Anlarsın artık tanıdıkların aslında onların sana tanıttıkları olduğunu
Güven bu sefer senin yaranı kanatan olur.`,
`Yorgun bu gençliğim
Karanlık gibi çöktü bu keder
Işık kiminde elinde bilinmez
Boğuyor beni yaşam ile bilinmezlik arasındaki ince ip
Düşünüyorum, ağlıyorum, gülüyorum
Yaşlanıyor fikirlerim tutmuyor artık duygu bastonlarım
Vurdu dün gece benliğim kendini
Bitirdi artık geleceğe dair ümidini`,
`Özümdür varlığın
insan vazgeçer mi kendinden
yokluğun
gün boyu içime batan ince bir diken
seni göremeyen gözlerim
neye yarar artık`,
`        Suçlusun
Beni sana mahkûm ettiğin için
Sevilebileceğime inandırdığın için
Aklımdan çıkmadığın için
Issız adamı öldürmen
Cezan:
        Benim seni sevmem`,
`Yelkovan yoruldu
akrep başladı

Nasıl bir serencam bu ?
Bitmeyen bir yolda
Adımların nereye düştüğü belirsiz

Rötarlı bir bekleyiş
Biliyorum…
Neyi peki?`,
`Neyim ben ?
9 yaşında bir çocuk mu, bu kadar hayatı seviyorum ?
25 yaşında bir genç mi, hayatımı yeni kuruyorum ?
40 yaşında mıyım, hayatımdan istediklerini almışım ?
70 yaşında mıyım, yalnızlığımla savaşıyorum ?
Kelebek gibiyim
Yarınım varmışçasına yaşayan
Yarınım yokmuşçasına düşünen
Yarınlarım bugünümü etkilemez
Bu ömür bana yetmez…`,
`Dönelim mi ilk güne
Sana baktığım yere
Dönüp baktım sana kaç kere
En çok da kokun elbette
Avuç içlerimiz terli
Heyecan…
Sönmüyor nereye gitsem
Sonsuz bir ateş gibi
Hemen güneş doğsun
Yine ilk defa göreceğim bugün seni`,
`Yine olmadı
Kelimeler neden saklanır?
Dilinin ucunda olan
Neden gözyaşıyla çıkar?
Bir kere daha denedim
Bin kere daha söyleyemedim
Tecrübem her gün sulanıyor
Her gün soluyor
Bahar gelmeyecek
Rüzgar savurup gidecek`,
`Düşünmek için sen mi gelmelisin aklıma
Hayalim yok başka
Umudum var sadece
Seninle yürüdüğümüz yolda
Ne yakacak kadar sıcak
Ne üşütecek kadar soğuk
Yürüdüğümüz yol
Koşmamıza değecek kadar`,
`Muhteşem bir ihtimalsin
Yarınım için
Muhteşem bir anısın 
Dünlerim için
Muhteşem bir sebepsin 
Yaşamak için`,
`Kavruk düşer şiirimin ilk kelimeleri dudaklarıma
Güzel eserlerimin tek ilham kaynağısın daima
Bundan sonra vazifem bakmak ruhunun inceliklerine
Her hayatta hep sana geleceğim yüreğimle
Her defasında şaşacağım bu esrarengiz bağımıza
Sorunlar savrulacak hayatımdan hep senin rüzgarınla
Kimsesiz evrenimde varlığın sessizce ebedileşir ruhumda`,
`Sonsuz gecenin ışığında aradım durdum nurunu
Ay gibi parladın yüzüme kalbim kör oldu
Aradım bahçelerde o gül kokunu
Sindi üstüme çıkmadı gönlümden tozu
Peşine düştüm bu güzel sesin buyruğunun
Kalbim sesini duymaz oldu
Söyle bana var mı artık bu sevdanın bir oluru`,
`Seni tanıyan birisiyle konuştum bugün
Konuşmasından akıyordu bin hüzün
Sordum seni anlattı derin derin
O iyi şu an mutlu dedi
Bilmiyordu sanki daha mutlu olduğumuz günleri
Sabrettim cümlelerin sonuna kadar
Nasıl bu denli seni tanımadan tanıyabilir
Özledim seni…
Bu delirmemin bir işareti….`,
`Karanlık saatlerde başlarım düş kurmaya
Ruhumun beslediği duygular sarar düşümün yolunu
Karanlık, ıssız bir odadan ilerlerim gökyüzüne doğru
Yıldızlar aydınlatmaya çalışsa da yolumu benim güneşim daha doğmamıştır
Artık gelmen gerek, asıl yıldızım`,
`Uyumak istemez insan uyanmak istemediği sabaha
Aynı karamsarlık, aynı tatsızlık
Uyanmak istemez insan uyuyamayacağı gecenin gündüzüne
Aynı dert aynı keder…
Güneşin ışığı hayatı hatırlatır, ayın ışığı dertlerini anlatır`,
`İnanma gökyüzüne
Hayat ne bu kadar mutlu mavi
Ne de bu kadar karamsar karanlık
Hayat gün batımı gibidir
Anlayamazsın mutlu musun karamsar mı ?`,
`Sevmezdim kalem tutmayı
Şimdi masamda açık tüm kalem uçları
Denemiştim şiir yazmayı eskiden
Bırakmıştım, bulamamıştım senin gibi bir neden
Anlatıyor dertlerimi kelimeler, sonunu bitiremediğim cümleler`,
`Bakma bana, bakarken sana
Ben seni sensiz izlemek istiyorum
Korkuyorum o gözlerinden
Verecek bana zamansız ümit
Hissediyorsun biliyorum seni düşündüğümü
Bıraktın bana gecenin yükünü`,
`Sırada ne var
Geriye kalan günlerime neyi feda etmeliyim
Doymak bilmeyen bir mutluluk
Fedakarsızlık dolu bir cep
Satın alabileceğim yalnızca karamsarlık
Mutsuzluğumdan vefa istiyorum
Her gün aynı eve girmek istemiyorum
Ama her zaman aynı yüzü görüyorum`,
`Nihayet dedi
Dünya, yıldızlar, evren
Tanıdılar
Bu yalan hayatta doğru kişiler
Kötülüğün içinde ki iyiler
Kalabalıktaki yalnızlar
Bizden bahsediyorlar sevgilim
Başardık`,
`Yazıyor… yazıyor…
Sevginin katilini
Neden sevmediğini
Nasıl terk ettiğini
Savunmasız birini nasıl öldürdüğünü
Ona inanan maktulun kime benzediğini
Cezası, başka birisini sevmek`,
`Üzmedi hiç kimse senin kadar beni
Sevemedim, sevdiğim gibi seni
Unutamadım, unutturamadım bizi
Her gün yüzüme vuruyorlar sizi
Sevmişsin güya benden fazla onu
En çok bana bu dokundu…`,
`Kanamam durmuyor
Kapatamıyor hiçbir yara bandı
Bilemez yokluğunla sınanmamışlar
Bilemezler güneşin doğmadığını ayın batmadığını göremeyenler
Bilemezler hayatına yarım devam etmek zorunda olmayanlar
Geri dön…
Sen benim ilk şansım son nefesim tek hayatım`,
`Bir gemi hayal ediyorum rıhtımda
Sen, ben ve martılar
Mutluyuz, umutluyuz sonsuza kadar
Gitsek, gezsek, sarılsak uyanıncaya kadar
Biliyorum çünkü bu bir rüya
Uyanmak istemiyorum sensiz yeni bir sabaha daha`,
`Bir gemi hayal ediyorum rıhtımda
Sen, ben ve tanımadığım insanlar
Mutluyuz, umutluyuz okyanuslar kadar
Gitsek, gezsek ve sarılsak uyanıncaya kadar
Biliyorum çünkü bu bir rüya
Uyanmak istemiyorum sensiz yeni bir sabaha`,
`Dinlediğim her şarkı sadece bana çalıyor
Okuduğum her kitap benimle konuşuyor
Yürüdüğüm sokakların sonu kapalı
Sanma ki görmezden geliyorum
Tanrım söyle bana bu nasıl bir yalnızlık`,
`Betimlesem seni
Yeter mi kelimelerin ederi
Eskiler eskiden güzeldi
Yeniler,eski olacağı için üzüyordu`,
`Ruhum bir çiçek gibi narin, bir çiçek gibi dikenli
Dokunsalar solacağım
Dokunsalar batacağım
Dokunsalar… Ağlayacağım…
Akan her göz yaşım bana verilen sevgi
Ağlamam kısa sürede bitti`,
`Bu mısralar seni bana hatırlatıyor
Söyle bana, seni benden kim koruyor
Yazdıkça, okudukça acıtıyor
Kelimelerin her hecesi…`,
`Düşünüyorum her gece yalnızlığımı
Umutsuzca bakışlarımı
Gözlerimden kimse anlayamıyor
Gülen gözlerimin arkasındaki korkaklığı
Bedenim taşıyor ölü bir ruhu
Kaldıramıyorum artık, yok mu bir oluru ?`,
`Sabrediyorum…
Yorgun bedenimin yenik düşmemesi için
Yalnızlığımı bir gün yenebilmek için
Kaderle anlaşmam için
Dayanamıyorum…
Gözlerim doluyor, dudaklarım kuruyor, bacaklarım bu bedeni taşıyamıyor artık
Artık bu beden sadece bana bir yükmüş gibi hissediyorum
Vazgeçiyorum…
Dik durmaktan, insanlara yalan gülümsemelerimden, sahta dostluklardan
Hayata şimdi başlıyorum !`,
`Belki kaç kez geçtin yanımdan
Belki kaç kez gördü bu gözler seni
Ağlayarak geçtin yanımdan anlatmadın bana
Ya da gülerek geçtin gülümsedin bana da
Kalabalıktan göremedin belki beni
Ya da yalnızlığımdan umursamadım kimseyi
Neredesin bulamıyorum seni
Artık çık karşıma, tanıyayım seni`,
`Kaç gece daha oturacağız seninle yoldaşım
Sorguluyorum artık sabahları olmayışını
Niçin sen de terk edersin beni senin yüzünden olmayan sabahlarda
Niçin acıtırsın canımı yanımdan ayrılmadığın gecelerde
Bacaklarım taşıyamıyor artık bu yükü
Bedenim sensizliğe olan inanca küstü
Yoldaşım bırak beni sensiz gideyim bu hayat denilen yolda
Korkarım sanıyorsun biliyorum
Olacak yanımda seni unutturacak birisi
Yalnızlığım elveda, yoldaşım artık başka birisi`,
`Giymiş yine kırmızı şapkasını
Boynunda sümbüllü mor atkısı
Söyle bana sevgili
Var mı senin için sevgimin bir anlamı?`,
`Şiirlerin hepsi senin için
Bitmez cümlelerin sonu niçin?
Kelimelerin anlamı fazla derin
Ama anlamsız gelir niçin?
Olsaydı bu yolun sonu kesin
Yine gelmezdin niçin?
Sensiz geceler bana serin
Isıtmazsın yüreğimi niçin?
Ruhuma ilmek ilmek işledin
Bu bana ağır geldi niçin?`,
`Hüzünlü bir ruh, mutlu bir beden
Kayboluyorum ben derinden
Yankılanan yardım çığlıklarım
Uzanan son dalımda kırıldı
Kabulleniyorum ıssız bekleyişimin sonsuzluğunu
Kanadı kırılmış bir kuş gibi
Terk edilmiş savunmasız birisi gibi
Çaresiz… Güçsüz… Umutsuz…`,
`Bekler beni sevda biletli tren
Kalmadı cebimde alacak para
Sanırsam bu sana bir veda
Kaçırdım belki son şansı
Kavuşamamaktan arttı bu kalp ağrısı`,
`Yüzün kalbinin aynasıdır
Parlar bütün semalar boyunca
Gözlerin güler, neşen gibi
Saçların dalgalı, anlatılamayacak bir okyanus gibi`,
`Olacaklar bekliyor, sensiz olmayacakları
Olmayacakları oldurmalı
Olacakları susturmamalı
Olduralım olmayanları
Belki anlar olanlar olmayanları`,
`Kimi yakın kimi uzak
En yakının bile bazen tuzak
Sevilen vurur hançeri
Seven taşır derdi, çilesi
Aşk, dostluk yalan
Her zaman duvara dayan
Kalmaz hiçbir şey kendinden başka
Güvenmen tek yer ayna`,
`Uzun zamandır açılmasını beklediğim kapı
Anahtarı kayıp olmalı
Diğer tarafında umut
Yaşanacaklar soyut
Arkamdan koşturan hayat`,
`Sebebini aradığım, içimde büyüyen bir beklenti  (Ne)
Bu soruyu bana soran tek kişi kendim  (Kim)
Bulamam henüz, durduğum yerin yerini  (Nerede)
Anlayacağım her şeyi, geldiğinde vakti  (Ne zaman)
Belirsiz, sessiz ve sabırla beklenen bir hâl  (Nasıl)
Çünkü sonuna varmak istediğim bir hayal  (Niçin)`,
`Her düşünüşümde seni
Terk ediyorum benliğimi
Vardır kavuşamamamızın bir hikmeti
Üzülme bu gece terk edecek endişelerim beni`
];
/* ================================================================== */

const STACK_MAX = 16; // px, sayfa destesinin en kalın hali
const book = document.getElementById('book');
const pages = [];

const esc = s => s.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));

// Şiirin uzunluğuna göre yazı boyutu (uzun şiir = küçük yazı)
function fontSize(text) {
  let w = 0;
  text.split('\n').forEach(l => { w += l.trim() ? Math.max(1, Math.ceil(l.length / 40)) : 0.6; });
  return w <= 16 ? 4.8 : w <= 20 ? 4.2 : w <= 24 ? 3.6 : 3.0;
}

function add(html, hard) {
  const d = document.createElement('div');
  d.className = 'page';
  if (hard) d.dataset.density = 'hard';
  d.innerHTML = html;
  book.appendChild(d);
  pages.push(d);
}

// Kapak, ön kapak içi, şiir sayfaları, (gerekirse boş sayfa), arka kapak
add(`<div class="cover"><div class="orn">✦ ✦ ✦</div><h1>${esc(BOOK_TITLE)}</h1><div class="orn">❦</div><div class="sub">${esc(BOOK_SUB)}</div></div>`, true);
add(`<div class="paper"></div>`);
poems.forEach((p, i) => {
  const fs = fontSize(p);
  add(`<div class="paper"><div class="orn">❦</div><p style="--fs:${fs}" data-base-fs="${fs}">${esc(p.trim())}</p><div class="num">${i + 1}</div></div>`);
});
if ((pages.length + 1) % 2 !== 0) add(`<div class="paper"></div>`);   // toplam sayfa çift olmalı
add(`<div class="cover"><div class="orn">❦</div></div>`, true);

// Sol sayfalar tek indeks (1,3,5..), sağ sayfalar çift indeks (2,4,6..)
pages.forEach((p, i) => {
  const paper = p.querySelector('.paper');
  if (paper) paper.classList.add(i % 2 === 1 ? 'L' : 'R');
  if (paper) {  // her sayfaya farklı leke konumu
    const r = (a, b) => (a + Math.random() * (b - a)).toFixed(0) + '%';
    paper.style.setProperty('--sx', r(0, 100)); paper.style.setProperty('--sy', r(0, 100));
    paper.style.setProperty('--x1', r(10, 90)); paper.style.setProperty('--y1', r(10, 90));
    paper.style.setProperty('--x2', r(10, 90)); paper.style.setProperty('--y2', r(10, 90));
  }
});

const flip = new St.PageFlip(book, {
  width: 500, height: 700, size: 'stretch',
  minWidth: 260, maxWidth: 520, minHeight: 360, maxHeight: 720,
  showCover: true, maxShadowOpacity: .55, drawShadow: true,
  flippingTime: 900, usePortrait: true, mobileScrollSupport: false
});
flip.loadFromHTML(pages);

// Sayfa destesi: okunan taraf kalınlaşır, kalan taraf incelir
function updateStacks(current) {
  const total = pages.length;
  const readFrac = Math.min(1, current / (total - 1));
  const leftPx = (readFrac * STACK_MAX).toFixed(1) + 'px';
  const rightPx = ((1 - readFrac) * STACK_MAX).toFixed(1) + 'px';
  pages.forEach(p => {
    const paper = p.querySelector('.paper');
    if (!paper) return;
    paper.style.setProperty('--edge', paper.classList.contains('L') ? leftPx : rightPx);
  });
}
updateStacks(0);

const hint = document.getElementById('hint');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const tocBtn = document.getElementById('toc-btn');
const fsBtn = document.getElementById('fs-btn');
const tocModal = document.getElementById('toc-modal');
const tocBackdrop = document.getElementById('toc-backdrop');
const tocClose = document.getElementById('toc-close');
const tocSearch = document.getElementById('toc-search');
const tocList = document.getElementById('toc-list');
const tocCount = document.getElementById('toc-count');

const lastPage = pages.length - 1;
let currentPage = 0;

function fitPaper(paper){
  const p = paper.querySelector('p');
  if (!p || paper.clientHeight < 300) return;
  let fs = Number(p.dataset.baseFs || 4.8);
  p.style.setProperty('--fs', fs);
  p.style.lineHeight = '';
  const maxH = paper.clientHeight * 0.72;
  while (p.scrollHeight > maxH && fs > 2.4) {
    fs = +(fs - 0.15).toFixed(2);
    p.style.setProperty('--fs', fs);
    if (fs <= 3.0) p.style.lineHeight = '1.38';
  }
}

function fitVisiblePoems(){
  requestAnimationFrame(() => {
    pages.forEach(pg => {
      const paper = pg.querySelector('.paper');
      if (paper && paper.clientHeight > 0) fitPaper(paper);
    });
  });
}

function updateUI(current){
  currentPage = current;
  updateStacks(current);
  fitVisiblePoems();
  hint.textContent = (current === 0) ? 'Köşeden tutup çevir' : `Sayfa ${current} / ${lastPage}`;
  prevBtn.disabled = current <= 0;
  nextBtn.disabled = current >= lastPage;
  tocList.querySelectorAll('.toc-item').forEach(btn => {
    btn.classList.toggle('active', Number(btn.dataset.page) === current);
  });
}

addEventListener('resize', fitVisiblePoems);
document.fonts?.ready.then(fitVisiblePoems);

function renderTOC(filter = ''){
  const q = filter.trim().toLocaleLowerCase('tr');
  tocList.innerHTML = '';
  let shown = 0;
  poems.forEach((p, i) => {
    const firstLine = (p.trim().split('\n').find(l => l.trim()) || '').trim();
    const num = String(i + 1);
    const matches = !q || num.includes(q) || p.toLocaleLowerCase('tr').includes(q);
    if (!matches) return;
    shown++;
    const li = document.createElement('li');
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'toc-item' + (currentPage === i + 2 ? ' active' : '');
    btn.dataset.page = String(i + 2);
    btn.innerHTML = `<span class="toc-num">${num}.</span><span class="toc-preview">${esc(firstLine)}</span>`;
    btn.onclick = () => {
      flip.turnToPage(i + 2);
      closeTOC();
    };
    li.appendChild(btn);
    tocList.appendChild(li);
  });
  if (!shown) {
    const empty = document.createElement('li');
    empty.className = 'toc-empty';
    empty.textContent = 'Eşleşen şiir bulunamadı.';
    tocList.appendChild(empty);
  }
  tocCount.textContent = q ? `${shown} / ${poems.length} şiir` : `Toplam ${poems.length} şiir`;
}

function openTOC(){
  renderTOC(tocSearch.value);
  tocModal.hidden = false;
  tocBtn.setAttribute('aria-expanded', 'true');
  tocSearch.focus();
}

function closeTOC(){
  tocModal.hidden = true;
  tocBtn.setAttribute('aria-expanded', 'false');
}

flip.on('flip', e => updateUI(e.data));
updateUI(0);

prevBtn.onclick = () => flip.flipPrev();
nextBtn.onclick = () => flip.flipNext();
tocBtn.onclick = () => tocModal.hidden ? openTOC() : closeTOC();
tocClose.onclick = closeTOC;
tocBackdrop.onclick = closeTOC;
tocSearch.oninput = () => renderTOC(tocSearch.value);

const fsIconEnter = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/></svg>';
const fsIconExit  = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3"/></svg>';
fsBtn.onclick = () => {
  if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
  else document.exitFullscreen?.();
};
document.addEventListener('fullscreenchange', () => {
  fsBtn.innerHTML = document.fullscreenElement ? fsIconExit : fsIconEnter;
});

addEventListener('keydown', e => {
  if (!tocModal.hidden) {
    if (e.key === 'Escape') closeTOC();
    return;
  }
  if (e.key === 'ArrowRight') flip.flipNext();
  if (e.key === 'ArrowLeft')  flip.flipPrev();
  if (e.key === 'Home') flip.turnToPage(0);
  if (e.key === 'End')  flip.turnToPage(lastPage);
});

let touchX = 0, touchY = 0;
book.addEventListener('touchstart', e => {
  if (e.touches.length !== 1) return;
  touchX = e.touches[0].clientX;
  touchY = e.touches[0].clientY;
}, { passive: true });
book.addEventListener('touchend', e => {
  if (!tocModal.hidden || e.changedTouches.length !== 1) return;
  const dx = e.changedTouches[0].clientX - touchX;
  const dy = e.changedTouches[0].clientY - touchY;
  if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.5) {
    if (dx < 0) flip.flipNext();
    else flip.flipPrev();
  }
}, { passive: true });