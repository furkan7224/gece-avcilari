(function(){
const t=(tr,en)=>({tr,en});
const R=(a,b)=>["radio",t(a,b)], D=(a,b)=>["demon",t(a,b)], C=(a,b)=>["chant",t(a,b)];
const c=(x,y,a,b,r1,r2)=>({p:[x,y],t:t(a,b),r:t(r1,r2)});
const H={};
window.HSC=window.HSC||{};

H.toplayici={
 n:t("Toplayıcı","The Reaper"),
 place:t("TOLEDO, OHIO · GENEL HASTANE","TOLEDO, OHIO · GENERAL HOSPITAL"),
 title:t("Ölmeyen Hastalar","The Patients Who Won't Die"),
 letter:t("“Yoğun bakımdaki üç hasta günlerdir ölmüyor. Monitörler düz çizgi gösteriyor ama nabızları atıyor. Geceleri koridorda uzun, siyah bir gölge dolaşıyor. Hemşireler çalışmayı reddediyor.”","“Three patients in our ICU haven't died in days. The monitors show flat lines, yet they still have pulses. At night a tall black shape walks the corridor. The nurses refuse to work.”"),
 from:t("— Dana, gece vardiyası hemşiresi","— Dana, night-shift nurse"),
 locA:t("I · YOĞUN BAKIM KORİDORU","I · ICU CORRIDOR"),
 locB:t("II · HASTANE MORGU","II · HOSPITAL MORGUE"),
 clues:[
  c(420,1210,"Devrilmiş sedyenin altında kırağı tutmuş zemin. Ayak izleri yok, yalnızca sürüklenme.","Frost on the floor under an overturned gurney. No footprints, only a long drag mark.","Yazın ortasında kırağı. Ölümün habercisi buradan geçmiş.","Frost in midsummer. Death's herald passed through here."),
  c(130,860,"Bir monitörün ekranına parmakla yazılmış tek kelime: “BORÇ”.","One monitor screen has a single word traced by a finger: “DEBT”.","Borç. Bu şey kaderi bozulmuş ruhları topluyor.","Debt. This thing collects souls whose fate was broken."),
  c(620,640,"Hasta yatağının başında siyah bir tüy ve buz gibi soğuk bir parça gümüş toz.","At the head of a patient's bed, a black feather and a pinch of ice-cold silver dust.","Tüy Kara Sefer'in. Toplayıcı onun elleri.","The feather is the Angel of Death's. The Reaper is his hands."),
 ],
 tool:"salt",toolN:t("Tuz fişeği","Rock salt"),
 fin:{k:"aim",wp:"heart",gunN:t("Gümüş mermi","Silver rounds")},
 V:{
  arrive:R("Yoğun bakımdayım. Monitörler düz çizgi ama hastalar ölmüyor. Feneri gezdir.","I'm in the ICU. Monitors flatline but nobody dies. Sweep your light."),
  reveal:D("Defterde adın yoktu. Ama olacak.","Your name wasn't in the ledger. It will be."),
  chase:R("Morga kaçtı! Soğuk odada köşeye sıkıştırırız. Tuzu hazır tut.","It fled to the morgue! We'll corner it in the cold. Keep the salt ready."),
  stalk:R("Işıklar titreyince yaklaşıyor. Işıktayken tuz fişeğini at, yüzünü yakar.","It closes in when the lights flicker. Hit it with rock salt while lit, it burns."),
  taunt:D("Kader bozuldu. Ben yalnızca düzeltiyorum.","Fate was broken. I merely mend it."),
  fin:R("Basılı tut, nişan al. Gümüş mermiyi kalbine sık, iki kez!","Hold and aim. Silver into its heart, twice!"),
  death:D("Efendim… bunu… duyacak…","My master… will hear… of this…"),
  win:R("Toplayıcı buhar oldu. Yere bir tırpan parçası düştü. Al ve çık.","The Reaper is mist. A scythe shard dropped. Grab it and get out.")
 },
 end:t("Hastanenin monitörleri aynı anda bip sesi verdi. Üç hasta o gece huzurla gitti; yerde soğuk bir tırpan parçası kaldı.","Every monitor in the hospital beeped at once. The three patients passed peacefully that night; a cold scythe shard lay on the floor.")
};

H.sefer={
 n:t("Kara Sefer","The Angel of Death"),
 place:t("LAWRENCE, KANSAS · YAĞMURLU CADDE VE MEZARLIK","LAWRENCE, KANSAS · RAINY STREET AND CEMETERY"),
 title:t("Son Hesap","The Final Reckoning"),
 letter:t("“Lawrence'ta saat tam 03.17'de durdu. Her saat, her telefon. Sokakta yağmurda ıslanmayan siyah tüyler var. Mezarlıktaki melek heykelinin gözleri bana bakıyor. Lütfen, biri bir şey yapsın.”","“In Lawrence every clock stopped at exactly 3:17. Every watch, every phone. There are black feathers in the street that the rain won't wet. The stone angel in the cemetery watches me. Please, someone do something.”"),
 from:t("— Rita, kapanmış lokantanın sahibi","— Rita, owner of the closed diner"),
 locA:t("I · YAĞMURLU CADDE","I · THE RAINY STREET"),
 locB:t("II · MEZARLIK","II · THE CEMETERY"),
 clues:[
  c(430,1240,"Islak asfaltta ıslanmayan bir yığın siyah tüy. Ortası yanık gibi kararmış.","On the wet asphalt, a heap of black feathers the rain doesn't touch. Their centers are scorched.","Bu tüyler dünyaya ait değil. Ona yaklaşıyoruz.","These feathers are not of this world. We're getting close."),
  c(140,840,"Lokantanın camında duran saat 03.17'de donmuş. Saniye ibresi hâlâ titriyor.","The clock in the diner window is frozen at 3:17. The second hand still trembles.","Zamanı durdurmuş. Kendi evinde bizi bekliyor.","He stopped time itself. He's waiting for us on his own turf."),
  c(620,610,"Sokak lambasının altında kar gibi beyaz bir tüy ve mavi bir ışık lekesi.","Beneath the streetlight, a snow-white feather and a smear of blue light.","Beyaz tüy… melek ışığı. Bu bize yol gösteriyor olabilir.","A white feather… angel light. It may be pointing us the way."),
 ],
 tool:"flare",toolN:t("İşaret fişeği","Flare"),
 fin:{k:"stab",bladeN:t("Tırpan parçası","Scythe shard")},
 V:{
  arrive:R("Cadde bomboş, yağmur durmuyor. Her saat 03.17'de. Feneri gezdir, ne bıraktığını bulalım.","Street's empty, rain won't stop. Every clock reads 3:17. Sweep your light, find what he left."),
  reveal:D("Bir isim borçlusunuz, avcılar. Ödeme zamanı.","You owe a name, hunters. Time to pay."),
  chase:R("Mezarlığa çekildi! Melek heykelinin yanında. Yavaş ve temkinli git.","He's pulled back to the cemetery! By the angel statue. Slow and careful."),
  stalk:R("Mumlar sönünce yaklaşıyor. Işıktayken fişeği çak; ışıktan nefret ediyor.","He closes in when the candles die. Hit him with the flare while lit; he hates light."),
  taunt:D("Işık sönecek. Ben ise hep burada olacağım.","The light will fail. I will always be here."),
  fin:R("Tırpan parçasını al! Halka daralınca tam zamanında sapla!","Take the scythe shard! Stab exactly when the ring closes in!"),
  death:D("Beni bağlayabilirsiniz… ama yok edemezsiniz.","You can bind me… but you can't unmake me."),
  win:R("Tırpanı ışığa dağıldı. Saatler yeniden işliyor. Bitti. Bu gece.","His scythe scattered into light. The clocks are running again. It's over. For tonight.")
 },
 end:t("Saatler sabaha doğru yeniden çalışmaya başladı. Lawrence'ta yağmur dindi; ölüm yalnızca beklemeye çekildi.","Toward morning the clocks began to run again. The rain over Lawrence stopped; Death had only gone back to waiting.")
};

H.tazi={
 n:t("Cehennem Tazısı","Hellhound"),
 place:t("BUTTE, MONTANA · ÇİFTLİK AVLUSU VE AMBAR","BUTTE, MONTANA · FARMHOUSE YARD AND BARN"),
 title:t("Süresi Dolanlar","The Ones Whose Time Is Up"),
 letter:t("“Komşumuz Earl'ün arazisinde geceleri gözle görünmeyen bir şey dolaşıyor. Köpeklerimiz sustu, kapının eşiği pençe izleriyle dolu. Earl yıllar önce bir kavşakta ne yaptığını hiç anlatmadı.”","“Something unseen prowls our neighbor Earl's land at night. Our dogs have gone silent, and the porch is covered in claw marks. Earl never told anyone what he did at a crossroads years ago.”"),
 from:t("— Joan, komşu çiftçi","— Joan, the neighboring farmer"),
 locA:t("I · ÇİFTLİK AVLUSU","I · FARMYARD"),
 locB:t("II · ESKİ AMBAR","II · OLD BARN"),
 clues:[
  c(410,1230,"Kamyonetin kaportasında üç paralel, derin pençe izi. Boya kabarmış, metal erimiş.","Three deep parallel claw marks on the truck's hood. The paint is blistered, the metal melted.","Bu pençe metali eritiyor. Sıradan bir hayvan değil.","These claws melt metal. No ordinary animal."),
  c(150,820,"Kırık çitin dibinde yanmış çimen ve kömürleşmiş bir köpek tasması.","Scorched grass at the foot of the broken fence, and a charred dog collar.","Kükürt kokusu. Cehennem tazısı. Görünmez, ama koku yalan söylemez.","Sulfur stink. A hellhound. Invisible, but the smell doesn't lie."),
  c(610,600,"Verandanın kapısında kırmızı bir mühür: Earl'ün anlaşmasının son günü.","On the porch door, a red seal: the last day of Earl's deal.","Anlaşma süresi dolmuş. O yüzden geldi. Ambara girip tuz çemberi çizelim.","His deal's expired. That's why it came. Let's get into the barn and lay a salt ring."),
 ],
 tool:"salt",toolN:t("Tuz fişeği","Rock salt"),
 fin:{k:"stab",bladeN:t("Kadim hançer","Ancient dagger")},
 V:{
  arrive:R("Avluda yalnızız ama bir şey bizi izliyor. Çitler parçalanmış. Feneri gezdir.","We're alone in the yard but something is watching. The fences are torn apart. Sweep your light."),
  reveal:D("Kokunu aldım. Süren doldu.","I've caught your scent. Your time is up."),
  chase:R("Ambara girdi! Tuzdan çember çiz, içinde bekle. Çizgiyi geçemez.","It's in the barn! Lay a salt ring, wait inside. It can't cross the line."),
  stalk:R("Karanlıkta hırıltısını duyuyorum. Işıkta tuz fişeği at; gözleri yanacak.","I hear it growling in the dark. Fire rock salt in the light; it'll burn its eyes."),
  taunt:D("Tuz çizgisi kalıcı değil. Sabrım var.","The salt line won't last. I'm patient."),
  fin:R("Sersemledi! Kadim hançeri hazırla, halka daralınca saplayacaksın!","It's stunned! Ready the ancient dagger, stab as the ring tightens!"),
  death:D("Efendim… anlaşma… sona erdi…","Mistress… the deal… has ended…"),
  win:R("Tazı küle döndü. Çiftlik sessiz. Earl'ün borcu bir kez daha ödenmedi.","The hound's ash. The farm is quiet. Earl's debt is one less to collect.")
 },
 end:t("Butte'ta çiftliklerin köpekleri o gece yeniden havladı. Pençe izleri sabaha kadar solup gitti.","That night the farm dogs of Butte barked again. By dawn the claw marks had faded.")
};

H.lilit={dem:1,
 n:t("Kavşak Kraliçesi Lilit","Lilith, Queen of the Crossroads"),
 place:t("NEW ORLEANS, LOUISIANA · KAVŞAK VE HARABE ŞAPEL","NEW ORLEANS, LOUISIANA · CROSSROADS AND RUINED CHAPEL"),
 title:t("Kraliçenin Düşüşü","The Queen's Fall"),
 letter:t("“Kapı açık. En fazla bir saat dayanır. Sözleşme Lilit'in boynundaki madalyonda; yakarsanız bütün anlaşmalar kül olur. Dikkat edin, çocuklar, o hepinizin zayıf noktasını biliyor.”","“The gate is open. It holds one hour at most. The contract is in the medallion around Lilith's neck; burn it and every deal turns to ash. Be careful, kids, she knows each of your weak spots.”"),
 from:t("— Ruth, yaşlı avcı","— Ruth, the old hunter"),
 locA:t("I · KIRMIZI AYLI KAVŞAK","I · CROSSROADS UNDER THE RED MOON"),
 locB:t("II · HARABE ŞAPEL","II · RUINED CHAPEL"),
 clues:[
  c(420,1220,"Toprağa yarı gömülü teneke bir kutu. İçinde kemik, mezar toprağı ve kırmızı bir mühür.","A tin box half buried in the dirt. Bone, grave dirt and a red seal inside.","Anlaşma kutusu. Burası onun asıl kavşağı.","A deal box. This is her real crossroads."),
  c(140,800,"Ölü ağacın gövdesine çivilenmiş binlerce sözleşme. Hepsi kanla imzalı.","Thousands of contracts nailed to the dead tree. Every one signed in blood.","Bunların her biri bir ruh. Hepsini bırakmayacağız.","Each one is a soul. We're not leaving them here."),
  c(620,630,"Toprağa kırmızı tebeşirle çizilmiş yarım bir şeytan kapanı sembolü.","A half-drawn devil's trap symbol in red chalk on the ground.","Biri burayı kapan için hazırlamış. Şapelde tamamlayalım.","Someone prepared this for a trap. Let's finish it in the chapel."),
 ],
 tool:"water",toolN:t("Kutsal su","Holy water"),
 fin:{k:"ritual",
  call:C("Lilit, Kavşak Kraliçesi, adınla çağırıyorum: gel ve borcunu öde.","Lilith, Queen of the Crossroads, I call you by name: come and pay your debt."),
  lines:[
   {l:"In nomine Domini nostri Jesu Christi,",tr:"Rabbimiz İsa Mesih'in adıyla,",en:"In the name of our Lord Jesus Christ,"},
   {l:"praecipio tibi, spiritus nequam: recede a loco hoc.",tr:"sana emrediyorum, kötü ruh: bu yerden çekil.",en:"I command you, wicked spirit: depart from this place."},
   {l:"Chirographum pacti tui dissolvo et deleo.",tr:"Anlaşma senedini çözüyor ve siliyorum.",en:"I dissolve and erase the writ of your pact."},
   {l:"Cede, regina inferni; non est tibi potestas hic.",tr:"Çekil, cehennemin kraliçesi; burada hiçbir gücün yok.",en:"Yield, queen of hell; you have no power here."},
   {l:"Redi in infernum, et ne ultra animas decipias.",tr:"Cehenneme dön ve bir daha ruhları aldatma.",en:"Return to hell, and deceive souls no more."}],
  react:[D("Bu adı ağzına alamazsın!","You may not speak that name!"),D("Hiçbir yere gitmiyorum!","I'm going nowhere!"),D("Hayır! Sözleşmeler benim!","No! The contracts are mine!"),D("Bunun bedelini ödeyeceksin!","You will pay for this!"),D("Kahrolsun… hepiniz…","Damn you… all of you…")]},
 V:{
  arrive:R("Kavşaktayız. Kırmızı ay, ölü ağaç. Bu onun toprağı. Feneri gezdir, sözleşmeleri bul.","We're at the crossroads. Red moon, dead tree. This is her ground. Sweep your light, find the contracts."),
  reveal:D("Geldiniz. Cehennemin kapısını sizin için açık tuttum.","You came. I kept hell's gate open just for you."),
  chase:R("Şapele çekildi! Orada kapanı çizeceğiz. Kutsal su hazır olsun.","She retreated to the chapel! We'll draw the trap there. Keep holy water ready."),
  stalk:R("Mumlar titreyince yaklaşıyor. Işıktayken kutsal suyu at; canını yakar.","She closes in as the candles flicker. Throw holy water while lit; it hurts her."),
  taunt:D("Kutsal su güzel, ama ben Lilit'im.","Holy water is lovely, but I am Lilith."),
  callrep:D("Adımı bilen bir avcı. Etkileyici. Bedelini bilir misin?","A hunter who knows my name. Impressive. Do you know the price?"),
  win:R("Madalyon yandı, bütün sözleşmeler kül oldu. Kapı kapanıyor. Çıkalım!","The medallion burned, every contract is ash. The gate is closing. Let's go!")
 },
 end:t("Madalyon alev aldı ve binlerce sözleşme küle döndü. Kavşaktaki kutu o gece toprağa gömüldü.","The medallion caught fire and thousands of contracts turned to ash. That night the box at the crossroads was buried.")
};
H.lilit.V.call=H.lilit.fin.call;

H.golge={dem:1,
 n:t("Yüzü Olmayan İblis","The Faceless Demon"),
 place:t("BURLINGTON, VERMONT · YOL KENARI MOTELİ","BURLINGTON, VERMONT · ROADSIDE MOTEL"),
 title:t("Gölgenin Teğmeni","The Shadow's Lieutenant"),
 letter:t("“Hastaneden dönen misafirlerim tek tek değişiyor. Gözleri bomboş bakıyor, geceleri aynı cümleyi tekrarlıyor. Odalardan birinde yüzü olmayan koyu takım elbiseli biri duruyor. Yardım edin.”","“Guests coming back from the hospital change one by one. Their eyes go blank and they repeat the same sentence at night. In one room stands a man in a dark suit with no face. Help me.”"),
 from:t("— Hank, motel sahibi","— Hank, the motel owner"),
 locA:t("I · MOTEL OTOPARKI","I · MOTEL PARKING LOT"),
 locB:t("II · 9 NUMARALI ODA","II · ROOM 9"),
 clues:[
  c(430,1230,"Yanıp sönen VACANCY tabelasının altında siyah bir duman izi ve ıslak bir takım elbise parçası.","Under the flickering VACANCY sign, a trail of black smoke and a scrap of wet suit cloth.","Duman yerde sürünüyor. Bu iblisin teğmeni burada.","The smoke crawls along the ground. The demon's lieutenant is here."),
  c(130,800,"Açık kapının eşiğinde tebeşirle çizilmiş bir işaret ve bir tutam saç.","A chalk mark on the threshold of the open door, and a lock of hair.","Biri onu kapana çekmeye çalışmış. Başaramamış.","Someone tried to trap him here. They failed."),
  c(620,620,"Kırık aynanın kenarında yüzsüz bir silüet çizimi. Yüzü yerine siyah bir leke.","On the edge of a broken mirror, a sketch of a faceless figure. A black smear where the face should be.","Yüz yok, ad yok. Bunun efendisini zayıflatmak için önce bunu bitirmeliyiz.","No face, no name. We have to finish him to weaken his master."),
 ],
 tool:"water",toolN:t("Kutsal su","Holy water"),
 fin:{k:"ritual",
  call:C("Yüzsüz olan, efendinin gölgesi: adın olmasa da seni çağırıyorum, gel!","Faceless one, shadow of your master: nameless as you are, I call you. Come!"),
  lines:[
   {l:"Exorcizo te, immundissime spiritus,",tr:"Seni kovuyorum, en murdar ruh,",en:"I cast you out, most unclean spirit,"},
   {l:"sine facie, sine nomine, sine requie,",tr:"yüzsüz, adsız, huzursuz olan,",en:"faceless, nameless, restless one,"},
   {l:"in nomine Patris, et Filii, et Spiritus Sancti.",tr:"Baba'nın, Oğul'un ve Kutsal Ruh'un adıyla.",en:"In the name of the Father, and of the Son, and of the Holy Spirit."},
   {l:"Discede ab hoc loco et ab his hominibus.",tr:"Bu yerden ve bu insanlardan çekil.",en:"Depart from this place and from these people."},
   {l:"Revertere in tenebras exteriores.",tr:"Dış karanlıklara geri dön.",en:"Return to the outer darkness."}],
  react:[D("Yüzümü mü arıyorsun? Bulamazsın.","Looking for my face? You'll never find it."),null,D("Bu dualar bana işlemez.","Those prayers don't touch me."),D("Efendim… beni… duyuyor mu?","Master… can you… hear me?"),D("Hayır… dumanım… dağılıyor!","No… my smoke… it's tearing apart!")]},
 V:{
  arrive:R("Telsizden ben. Otoparkta kimse yok, tabela titriyor. Feneri gezdir, ona dair iz bul.","Over the radio. Nobody in the lot, the sign is shaking. Sweep your light, find traces of him."),
  reveal:D("Yüzüm yok. Ama seninkini çok seviyorum.","I have no face. But I do love yours."),
  chase:R("9 numaralı odaya girdi! Orada kapanı çizeceğiz. Kutsal su yanında olsun.","He's in room 9! We'll draw the trap there. Keep holy water close."),
  stalk:R("Neon sönünce yaklaşıyor. Işıktayken kutsal suyu at; dumanı çizilir.","He moves when the neon dies. Throw holy water while it's lit; his smoke tears."),
  taunt:D("Kutsal su beni gıdıklıyor. Devam et.","Holy water tickles me. Go on."),
  callrep:D("Adım yok. Ama beni çağırdın. Cesaretin güzel.","I have no name. Yet you called me. Brave."),
  win:R("Duman dağıldı. Teğmen gitti; efendisi şimdi biraz daha zayıf. Çık oradan.","The smoke cleared. The lieutenant's gone; his master is a little weaker. Get out of there.")
 },
 end:t("Motelin tabelası bir kez daha yanıp söndü ve ardından sustu. Misafirler sabaha kadar kendilerine geldi.","The motel sign flickered once more and went dark. By morning the guests had come back to themselves.")
};
H.golge.V.call=H.golge.fin.call;

H.esir={dem:1,
 n:t("Ele Geçirilmiş Ortak","The Possessed Partner"),
 place:t("SALEM, MASSACHUSETTS · KİLİSE OTOPARKI VE BODRUM","SALEM, MASSACHUSETTS · CHURCH PARKING AND BASEMENT"),
 title:t("Kardeşimi Geri Ver","Give Me Back My Brother"),
 letter:t("“Sana kartpostal atacağımı söylemiştim. Arka yüzü boş; çünkü yazacak bir şey kalmadı. Her şeyin başladığı kilisedeyim. Gel, avcı. Yalnız gel.”","“I told you I'd send a postcard. The back is blank, because there's nothing left to say. I'm at the church where it all began. Come, hunter. Come alone.”"),
 from:t("— Kartpostalın arkasında imza yok","— There is no signature on the postcard"),
 manN:t("ORTAĞIN","YOUR PARTNER"),
 locA:t("I · KİLİSE OTOPARKI","I · CHURCH PARKING GARAGE"),
 locB:t("II · KİLİSE BODRUMU","II · CHURCH BASEMENT"),
 clues:[
  c(420,1230,"Boş otoparkta tek başına duran siyah araba. Anahtar kontakta, radyo hâlâ ortağının sevdiği şarkıyı çalıyor.","A lone black car in the empty garage. The key is in the ignition, the radio still plays your partner's favorite song.","Bu onun arabası. Ortağın kendi arabasını bırakıp gitmiş.","This is the car. Your partner left it behind."),
  c(140,830,"Direğin dibinde kanlı bir deri ceket ve yarım bir kovma ayini sayfası.","At the foot of a pillar, a bloodied leather jacket and half a page of an exorcism rite.","Ceket ortağının. Sayfa da onun el yazısıyla. Hâlâ içeride bir yerde direniyor.","The jacket is your partner's. The page is in their handwriting. Still fighting in there."),
  c(630,610,"Duvara kanla yazılmış bir not: “Ya ben, ya dünya.” Altında küçücük bir ek: “Vazgeçme.”","A message in blood on the wall: “Me or the world.” Under it, in tiny letters: “Don't give up.”","İki farklı el yazısı. Biri iblis, öteki ortağın. Onu kurtarabiliriz.","Two different handwritings. One's the demon's, the other your partner's. We can save them."),
 ],
 tool:"water",toolN:t("Kutsal su","Holy water"),
 fin:{k:"ritual",
  call:C("Ortağım! Beni duy, ben buradayım. Gözlerini aç ve geri dön!","My partner! Hear me, I'm here. Open your eyes and come back!"),
  lines:[
   {l:"Exorcizo te, omnis spiritus immunde,",tr:"Seni kovuyorum, ey her murdar ruh,",en:"I cast you out, every unclean spirit,"},
   {l:"in nomine Dei Patris omnipotentis,",tr:"her şeye gücü yeten Baba Tanrı'nın adıyla,",en:"in the name of God the Father almighty,"},
   {l:"ut exeas et fugias ab hoc plasmate Dei.",tr:"Tanrı'nın bu yaratığından çıkıp kaç.",en:"that you depart and flee from this creature of God."},
   {l:"Audi ergo et time, Satana, inimice fidei.",tr:"Öyleyse dinle ve kork, Şeytan, imanın düşmanı.",en:"Hear, then, and fear, Satan, enemy of the faith."},
   {l:"Belphegor, daemon, discede ab hoc famulo Dei.",tr:"Belphegor, iblis, Tanrı'nın bu kulundan çekil.",en:"Belphegor, demon, depart from this servant of God."},
   {l:"Recede, et redde nobis socium nostrum.",tr:"Çekil ve ortağımızı bize geri ver.",en:"Withdraw, and give us back our partner."}],
  react:[D("Güzel dua. Ama bu bedeni ben seçtim.","Nice prayer. But I chose this body."),null,D("Çıkmıyorum! Burası benim evim!","I'm not leaving! This is my home!"),D("Seni bırakmayacak mı sandın? Aptal.","Did you think they'd let go? Fool."),D("O adı söyleme! Söyleme!","Don't say that name! Don't!"),D("Hayır… o benim… o BENİM!","No… they're mine… they're MINE!")]},
 V:{
  arrive:R("Başka bir avcıyım, telsizden. Otopark boş. Siyah araba orada. Feneri gezdir, ortağından iz bul.","Another hunter, on the line. Empty garage, one black car. Sweep your light, find traces of your partner."),
  reveal:D("Geldin. Sevgi ne kadar aptalca bir zayıflık.","You came. Love is such a foolish weakness."),
  chase:R("Bodruma indi! Orada kapanı çizeceğiz. Kutsal su yanında olsun; öldürme, kurtar!","He went down to the basement! We'll draw the trap there. Holy water ready; save, don't kill!"),
  stalk:R("Mumlar titreyince yaklaşıyor. Işıktayken kutsal suyu at. Beden ona ait, canına dikkat.","He closes in when the candles flicker. Throw holy water while lit. The body isn't his; careful."),
  taunt:D("Dene bakalım. Onu kendi elinle mi yakacaksın?","Go on. Will you burn them with your own hands?"),
  callrep:D("Ortağın artık yok. Yalnızca ben varım.","Your partner is gone. Only I remain."),
  man:["man",t("Seni… duydum. Hep duydum. Yapabilirsin… devam et.","I… heard you. I always heard you. You can do it… keep going.")],
  win:R("Kara duman çıktı, kapanda yandı. Ortağın nefes alıyor. Yanına git, yavaşça.","The black smoke left and burned in the trap. Your partner is breathing. Go to them, gently.")
 },
 end:t("Kara duman kapanda yandı. Ortağın uzun süre bir şey demedi; sonra yalnızca “Sesini duydum” dedi.","The black smoke burned in the trap. Your partner said nothing for a long time; then only: “I heard your voice.”")
};
H.esir.V.call=H.esir.fin.call;

H.azazel={dem:1,
 n:t("Mühür Bekçisi Azazel","Azazel, Keeper of the Seals"),
 place:t("LAWRENCE, KANSAS · MEZARLIK ALTINDAKİ KADİM TAPINAK","LAWRENCE, KANSAS · ANCIENT TEMPLE BENEATH THE CEMETERY"),
 title:t("Yedinci Mühür","The Seventh Seal"),
 letter:t("“Yedinci mühür Lawrence'ta. Toprak çatlıyor, altından sarı bir ışık sızıyor. Azazel size bir teklif sunacak. Hepimiz bu ana kadar geldik; şimdi seçim sizin.”","“The seventh seal lies in Lawrence. The ground is cracking, yellow light seeping from below. Azazel will make you an offer. We have all come to this moment; now the choice is yours.”"),
 from:t("— Sariel","— Sariel"),
 locA:t("I · KADİM HARABE","I · ANCIENT RUIN"),
 locB:t("II · MÜHÜR TAPINAĞI","II · TEMPLE OF THE SEAL"),
 clues:[
  c(430,1220,"Kırık sütunun dibinde yere oyulmuş altı mühür. Altısı da çatlak, sarı ışık sızıyor.","Six seals carved into the ground at the foot of a broken pillar. All six cracked, yellow light leaking out.","Altı mühür kırılmış. Yalnızca biri kaldı, bu.","Six seals broken. Only one left: this one."),
  c(150,830,"Bir taş levhada kadim bir yazı: “Bekçi beklemez, hazırlar.”","On a stone slab, an ancient inscription: “The keeper does not wait. He prepares.”","Azazel yalnızca beklemiyor. Hazırlanıyor. Acele edelim.","Azazel isn't just waiting. He's preparing. Let's hurry."),
  c(620,600,"Yere saplanmış yanık bir mızrak ve etrafında donmuş altın damlacıkları.","A scorched spear embedded in the ground, with frozen golden droplets around it.","Eski bir savaşın izi. Melek ışığı ona zarar verir.","Remnants of an old war. Angel light hurts him."),
 ],
 tool:"water",toolN:t("Kutsal su","Holy water"),
 fin:{k:"ritual",
  call:C("Azazel, Mühür Bekçisi, adınla çağırıyorum: çık ve yüzleş!","Azazel, Keeper of the Seals, I call you by name: come forth and face me!"),
  lines:[
   {l:"Azazel, custos sigilli, in nomine Dei vivi te adjuramus,",tr:"Azazel, mührün bekçisi, yaşayan Tanrı'nın adıyla sana yemin ettiriyoruz,",en:"Azazel, keeper of the seal, in the name of the living God we adjure you,"},
   {l:"per sigillum septimum et per lumen angelorum,",tr:"yedinci mühür ve meleklerin ışığı adına,",en:"by the seventh seal and by the light of the angels,"},
   {l:"ut cesses a ruina mundi et a ruptione sigillorum.",tr:"dünyanın yıkımından ve mühürlerin kırılmasından vazgeç.",en:"that you cease the ruin of the world and the breaking of the seals."},
   {l:"Cede et recede, princeps tenebrarum.",tr:"Çekil ve geri dön, karanlığın prensi.",en:"Yield and withdraw, prince of darkness."},
   {l:"Claude portas abyssi, et sigillum sit firmum in aeternum.",tr:"Uçurumun kapılarını kapat; mühür sonsuza dek sağlam olsun.",en:"Close the gates of the abyss, and let the seal stand firm forever."},
   {l:"Ad abyssum redi, et ne ultra ascendas.",tr:"Uçuruma dön ve bir daha yükselme.",en:"Return to the abyss, and rise no more."}],
  react:[D("Bu adı çok uzun zamandır kimse söylemedi.","No one has spoken that name in a very long time."),D("Mühürler benim. Kıyamet benim.","The seals are mine. The end is mine."),D("Dünya yanacak! Hiçbir şey durduramaz!","The world will burn! Nothing can stop it!"),null,D("Hayır! Kapıyı kapatma!","No! Don't close the gate!"),D("Yüzyıllar… yeniden… uyuyacak mıyım?","Centuries… must I sleep… again?")]},
 V:{
  arrive:R("Telsizdeyim. Taş sütunlar, çatlak mühürler. Hava altın gibi titriyor. Feneri gezdir.","On the radio. Stone pillars, cracked seals. The air shimmers like gold. Sweep your light."),
  reveal:D("Yedi mühür, yedi nefes. Sonuncusunu ben alacağım.","Seven seals, seven breaths. I'll take the last."),
  chase:R("Tapınağın içine çekildi! Orada büyük mührün üstünde ayin okuyacağız. Kutsal su hazır.","He's pulled back into the temple! We'll read the rite over the great seal. Holy water ready."),
  stalk:R("Mangallar sönünce yaklaşıyor. Işıktayken kutsal suyu at; altın çatlakları yanar.","He closes in when the braziers die. Throw holy water while lit; his golden cracks burn."),
  taunt:D("Su bana yetmez. Ama devam et, eğlenceli.","Water won't end me. But go on, it's amusing."),
  callrep:D("Adımı çağıran ölümlü. Gelirim; ama bedelini sen ödersin.","A mortal calls my name. I'll come; but you'll pay the price."),
  win:R("Altın ışık söndü. Yedinci mühür kapandı. Dünya nefes alıyor. İyi iş.","The golden light is out. The seventh seal is closed. The world can breathe. Good work.")
 },
 end:t("Yedinci mühür sonsuza dek kapandı. Lawrence'ın toprağı bir kez daha sessizleşti; gökyüzünde ilk şafak göründü.","The seventh seal closed for good. The soil of Lawrence fell silent once more; the first dawn broke across the sky.")
};
H.azazel.V.call=H.azazel.fin.call;

H.albasti={
 n:t("Albastı","Albasti"),
 place:t("ERZURUM · DAĞ KÖYÜ","ERZURUM · MOUNTAIN VILLAGE"),
 title:t("Al Karısı","The Red Hag"),
 letter:t("“Gelinimiz kırk gün dolmadan solmaya başladı. Geceleri beşiğin başında uzun sarı saçlı bir kadın görüyor. Atların yeleleri sabaha örülmüş oluyor. Ocağımıza sahip çıkın.”","“Our bride began to wither before her forty days were up. At night she sees a woman with long yellow hair by the cradle. By morning the horses' manes are braided. Protect our hearth.”"),
 from:t("— Hatice, köyün muhtarının karısı","— Hatice, the village headman's wife"),
 locA:t("I · LOHUSA ODASI","I · THE NEW MOTHER'S ROOM"),
 locB:t("II · KÖY AHIRI","II · VILLAGE STABLE"),
 clues:[
  c(200,880,"Beşiğin içinde bir tutam uzun, sarı saç. Saman gibi kuru ve buz gibi soğuk.","A tuft of long yellow hair in the cradle. Dry as straw and ice cold.","Sarı saç… Albastı. Lohusaların ciğerini çalan al karısı.","Yellow hair… Albasti. The red hag who steals the livers of new mothers."),
  c(620,520,"Pencere pervazında ters dönmüş çıplak ayak izleri. Topuklar öne bakıyor.","Bare footprints on the windowsill, turned backward. The heels point forward.","Ayakları ters. Kaçarken izi bizi yanıltmaya çalışacak.","Its feet are backward. When it runs, the trail will try to fool us."),
  c(230,720,"Beşiğe bağlı kırmızı kurdeleler kopmuş, nazar boncuğu çatlamış.","The red ribbons tied to the cradle are torn, the evil-eye bead cracked.","Al bağı kopmuş. Ahıra gidelim; atları örüyorsa oradadır.","The red charm is broken. To the stable; if it's braiding manes, it's there."),
 ],
 tool:"iron",toolN:t("Demir çivi","Iron nail"),
 fin:{k:"stab",bladeN:t("Demir iğne","Iron needle")},
 V:{
  arrive:R("Lohusa odasındayım. Gelin bayılmış, bebek ağlıyor. Feneri gezdir.","I'm in the new mother's room. The bride has fainted, the baby is crying. Sweep your light."),
  reveal:D("Kırk gün dolmadı. Ciğeri benim.","The forty days aren't up. Her liver is mine."),
  chase:R("Ahıra kaçtı! Demir çiviyi hazır tut; albastı demirden korkar.","It fled to the stable! Keep the iron nail ready; albasti fear iron."),
  stalk:R("Atlar kişniyor. Işıkta görünce demir çiviyle dokun ona.","The horses are screaming. When it's in the light, touch it with the iron nail."),
  taunt:D("Demirin seni ne kadar korur, avcı?","How long will your iron protect you, hunter?"),
  fin:R("Atılacak! Demir iğneyi eteğine sapla; saplanırsa bağlanır!","It's going to lunge! Pin the iron needle to its shift; once pinned, it's bound!"),
  death:D("İğne… iğneyi çıkar… kulun olurum…","The needle… pull out the needle… I'll serve you…"),
  win:R("Albastı küle döndü. Gelinin yüzüne renk geldi. Köy kadınları ocağı yaktı.","The albasti is ash. Color returns to the bride's face. The village women light the hearth.")
 },
 end:t("O gece köyde ilk kez bebek ağlaması ninniye döndü. Gülsüm Nine kapıya yeni bir al kurdele bağladı.","That night, for the first time, the baby's crying turned into a lullaby. Grandma Gülsüm tied a new red ribbon to the door.")
};
H.karakoncolos={
 n:t("Karakoncolos","Karakoncolos"),
 place:t("KARS · ZEMHERİ GECESİ","KARS · DEAD OF WINTER"),
 title:t("Zemheri Sesi","The Voice in the Frost"),
 letter:t("“Zemheri girdi girmez sokaklarda biri adımızı seslenmeye başladı. Annemin sesiyle. Cevap veren kapıyı açtı ve sabah donmuş bulundu. Şimdi sıra bizde.”","“As soon as the deep winter set in, someone began calling our names in the streets. In my mother's voice. Whoever answered opened the door and was found frozen by morning. Now it's our turn.”"),
 from:t("— Ayaz, fırıncının oğlu","— Ayaz, the baker's son"),
 locA:t("I · KARLI SOKAK","I · SNOWY STREET"),
 locB:t("II · DONMUŞ DEĞİRMEN","II · FROZEN MILL"),
 clues:[
  c(400,1150,"Karda iri, pençeli izler. Her adımda kar erimiş, sonra yeniden donmuş.","Huge clawed tracks in the snow. At each step the snow melted, then froze again.","Pençe izi ama iki ayak üstünde. Karakoncolos bu.","Clawed tracks, but on two feet. It's Karakoncolos."),
  c(150,650,"Bir kapının önünde yarım kalmış bir cümle karla yazılmış: “KARA…”","In front of a door, a half-finished word written in snow: “KARA…”","Sorusuna içinde “kara” geçen bir sözle cevap vermezsen seni götürür.","If you don't answer its question with a word containing “kara”, it takes you."),
  c(650,800,"Çeşmenin buzunda tırnak izleri ve yünlü bir atkı. Sahibi yok.","Claw scratches in the fountain's ice and a woolen scarf. No owner.","Değirmene doğru sürüklenmiş. Meşaleyi hazırla; ateşten korkar.","Dragged toward the mill. Get the torch ready; it fears fire."),
 ],
 tool:"flare",toolN:t("Meşale","Torch"),
 fin:{k:"burn",what:t("onu","it"),salt:false},
 V:{
  arrive:R("Kars, zemheri. Sokaklar bomboş, eksi otuz. Biri adımı fısıldıyor. Feneri gezdir.","Kars, dead of winter. Empty streets, thirty below. Something is whispering my name. Sweep your light."),
  reveal:D("Kara kış mı, kara kazan mı? Cevap ver, avcı.","Black winter or black cauldron? Answer me, hunter."),
  chase:R("Değirmene kaçtı! Cevap vermedin, iyi. Meşaleyi yak.","It ran to the mill! You didn't answer, good. Light the torch."),
  stalk:R("Kar fırtınası lambayı söndürüyor. Işıkta görünce meşaleyle dokun.","The blizzard keeps killing the lamp. When it's in the light, touch it with the torch."),
  taunt:D("Ateşin söner. Kar hep kalır.","Your fire dies. The snow always stays."),
  fin:R("Yere düştü, buzu eriyor! Çakmağı yukarı fırlat, yak onu!","It's down, its frost is melting! Flick the lighter up, burn it!"),
  death:D("Zemheri… biter… ama ben… dönerim…","The deep winter… ends… but I… return…"),
  win:R("Karakoncolos buhar olup gitti. Kars'ta bacalar yeniden tütüyor.","Karakoncolos is steam. The chimneys of Kars are smoking again.")
 },
 end:t("Ertesi sabah çocuklar sokakta kardan adam yaptı. Kimse adını seslenen bir sesi duymadı.","The next morning children built snowmen in the street. Nobody heard a voice calling their name.")
};
H.tepegoz={
 n:t("Tepegöz","Tepegoz"),
 place:t("KAPADOKYA · PERİBACALARI","CAPPADOCIA · FAIRY CHIMNEYS"),
 title:t("Tek Gözlü Dev","The One-Eyed Giant"),
 letter:t("“Dede Korkut'ta yazan masal sanırdık. Ama sürülerimiz yok oluyor, çobanlarımız dönmüyor. Bekçimiz tepenin ardında tek bir kırmızı gözün parladığını gördü.”","“We thought the tale in Dede Korkut was just a story. But our flocks are vanishing and our shepherds don't come back. Our watchman saw a single red eye glowing beyond the hill.”"),
 from:t("— Oğuz, Göreme'de çoban","— Oğuz, a shepherd in Göreme"),
 locA:t("I · ÇOBAN KAMPI","I · SHEPHERD CAMP"),
 locB:t("II · DEVİN MAĞARASI","II · THE GIANT'S CAVE"),
 clues:[
  c(620,1220,"Toprağa gömülmüş devasa bir ayak izi. İnsan ayağının dört katı.","A massive footprint pressed into the earth. Four times a man's foot.","Bu ayak dev bir şeyin. Tepegöz masal değilmiş.","This foot belongs to a giant. Tepegoz isn't a fairy tale."),
  c(560,1050,"Devrilmiş kazanın içinde yarı kemirilmiş koyun kemikleri.","Half-gnawed sheep bones inside the overturned cauldron.","Günde iki koyun, iki adam isterdi. Masaldaki gibi.","Two sheep and two men a day, it demanded. Just like the tale."),
  c(200,880,"Çadırın direğinde kanla çizilmiş bir ok işareti ve “GÖZ” kelimesi.","An arrow drawn in blood on the tent pole and the word “EYE”.","Basat gibi yapacağız: derisini hiçbir şey kesmez, tek zayıf yeri gözü.","We do it like Basat: nothing cuts its skin, its only weak spot is the eye."),
 ],
 tool:"fire",toolN:t("Kızgın şiş","Red-hot spit"),
 fin:{k:"aim",wp:"head",gunN:t("Basat'ın oku","Basat's arrows"),need:2},
 V:{
  arrive:R("Çoban kampı. Ateş sönmek üzere, her yer kemik. Feneri gezdir.","The shepherd camp. The fire is dying, bones everywhere. Sweep your light."),
  reveal:D("İnsancık. Sürüm azaldı. Sen tamamlarsın.","Little man. My flock grew thin. You'll fill it."),
  chase:R("Mağarasına girdi! İçeride ateş var; şişi kızdır.","It went into its cave! There's a fire inside; heat the spit."),
  stalk:R("Meşaleler sönüyor. Işıkta görünce kızgın şişle dokun ona.","The torches are dying. When it's in the light, touch it with the red-hot spit."),
  taunt:D("Derimi kılıç kesmez. Neyin var avcı?","No sword cuts my skin. What do you have, hunter?"),
  fin:R("Tek gözünü göreceksin! Basat'ın okuyla nişan al, iki kez gözüne!","You'll see its single eye! Aim with Basat's arrows, twice into the eye!"),
  death:D("Gözüm… gözüm… Basat… yine mi sen…","My eye… my eye… Basat… you again…"),
  win:R("Tepegöz yıkıldı. Mağaranın derinliklerinde yüz yıllık bir zincir koptu.","Tepegoz has fallen. Deep in the cave, a chain a hundred years old snapped.")
 },
 end:t("Göreme'de çobanlar sürülerini yeniden otlattı. Gülsüm Nine, Dede Korkut'un kitabını kapattı: “Masallar da bazen avcı ister.”","The shepherds of Göreme graze their flocks again. Grandma Gülsüm closes the Book of Dede Korkut: “Sometimes tales need hunters too.”")
};

Object.assign(window.HSC,H);
})();
