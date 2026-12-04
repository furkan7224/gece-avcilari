(function(){
const t=(tr,en)=>({tr,en});
const R=(a,b)=>["radio",t(a,b)], D=(a,b)=>["demon",t(a,b)], C=(a,b)=>["chant",t(a,b)];
const c=(x,y,a,b,r1,r2)=>({p:[x,y],t:t(a,b),r:t(r1,r2)});
const TN={flare:t("İşaret fişeği","Flare"),salt:t("Tuz fişeği","Rock salt"),water:t("Kutsal su","Holy water"),borax:t("Boraks","Borax")};
const H={};

H.vampir={
 n:t("Vampir","Vampire"),
 place:t("BRAŞOV, ROMANYA · TERK EDİLMİŞ KİLİSE","BRASOV, ROMANIA · ABANDONED CHURCH"),
 title:t("Kanlı Ayin","Bloodied Mass"),
 letter:t("“Kardeşim Emil dağ yolunda kayboldu. Cesedi bulundu, boynunda iki delik vardı. Köylüler geceleri o eski kiliseden ışık çıktığını söylüyor. Lütfen gidin.”","“My brother Emil vanished on the mountain road. They found his body with two holes in his neck. Villagers say lights burn in that old church at night. Please go.”"),
 from:t("— Mira, Emil'in ablası","— Mira, Emil's older sister"),
 locA:t("I · KİLİSE NEFİ","I · CHURCH NAVE"),
 locB:t("II · KRİPTA","II · THE CRYPT"),
 clues:[
  c(400,1210,"Devrilmiş sıranın dibinde kurumuş kan izleri. Bir ceset buradan sürüklenmiş.","Dried blood at the foot of a toppled pew. A body was dragged from here.","Sürüklenme izi sunağa gidiyor. Tek bir kurban değil bunlar.","The drag marks lead to the altar. This was not just one victim."),
  c(130,820,"Sunakta erimiş mumlar ve yarım kalmış bir ayin kitabı. Sayfalar kanla yapışmış.","Melted candles on the altar and a half-read missal. The pages are stuck with blood.","Mumlar taze. Biri bugün buradaydı, belki hâlâ buradadır.","These candles are fresh. Someone was here today. Maybe still is."),
  c(610,640,"Kırık vitrayın altında ay ışığında parlayan bir kolye: Emil'in kolyesi.","Under the shattered window, a pendant glints in the moonlight: Emil's.","Kolye kopmuş. Son anlarına dair elimizdeki tek şey bu.","Torn off. It's all we have of his last moments."),
 ],
 tool:"flare",toolN:TN.flare,
 fin:{k:"swipe",stunN:t("Ölü kanı","Dead man's blood"),bladeN:t("Pala","Machete")},
 V:{
  arrive:R("İçerideyim. Nef bomboş ama hava buz gibi. Feneri gezdir, iz bırakmışlardır.","I'm inside. The nave is empty but freezing. Sweep your light, they left traces."),
  reveal:D("Kapıyı kim açtı? Sofra kurulmuş sanıyordum.","Who opened the door? I thought dinner was served."),
  chase:R("Kriptaya indi! Sürü orada uyuyor olmalı. Yavaş ve sessiz ilerle.","He ran down to the crypt! The nest must sleep there. Slow and quiet."),
  stalk:R("Mumlar sönünce yaklaşıyor. Işıktayken fişeği çak, yakın tut.","He closes in when the candles die. Hit him with the flare while he's lit."),
  taunt:D("Kanın sıcak, ne güzel. Yakında soğuyacak.","Your blood is warm. How lovely. It won't be for long."),
  fin:R("Ölü kanını sür, sersemlesin! Sonra palayla boynundan, tek hamlede!","Hit him with the dead man's blood, stun him! Then the machete, one clean swing!"),
  death:D("Yüzyıllar... bir gecede mi biter...","Centuries... ending in one night..."),
  win:R("Kafası gitti. Sürü dağıldı. Çık oradan, güneş doğmadan.","He's down. The nest is broken. Get out before sunrise.")
 },
 end:t("Emil'in kolyesi ablasına ulaştı. Kilisenin çanı o gece son kez çaldı.","Emil's pendant reached his sister. That night, the church bell rang one last time.")
};

H.kurt={
 n:t("Kurt Adam","Werewolf"),
 place:t("ONTARIO, KANADA · GÖL KENARI KAMPI","ONTARIO, CANADA · LAKESIDE CAMP"),
 title:t("Dolunay Kampı","Full Moon Camp"),
 letter:t("“Kız kardeşim hafta sonu göl kenarında kamp yapmaya gitti. Dönmedi. Polis bir ceset buldu; göğsü açılmış, kalbi yokmuş. Dolunay yine doğuyor. Onu bulan her ne ise durdurun.”","“My sister went camping by the lake for the weekend. She never came back. Police found a body with its chest torn open, the heart gone. The full moon rises again. Stop whatever did this.”"),
 from:t("— Jenny, kayıp kampçının kız kardeşi","— Jenny, the missing camper's sister"),
 locA:t("I · KAMP ALANI","I · CAMPGROUND"),
 locB:t("II · ORMAN AÇIKLIĞI","II · FOREST CLEARING"),
 clues:[
  c(430,1230,"Devrilmiş soğutucunun yanında lime lime bir ceket. Kollarından kan damlıyor.","A shredded jacket beside the overturned cooler. Blood still drips from the sleeves.","Bu kampçı kaçamamış. Kesikler çok derin, bir hayvan işi gibi.","This camper never got away. The cuts are deep. Looks like an animal."),
  c(160,880,"Yırtık çadırın içinde bir telefon. Son video: ağaçların arasında iki sarı göz.","A phone inside the torn tent. Last video: two yellow eyes between the trees.","Hayvan dedim ama gözler yanlış yükseklikte. Yani iki ayak üstünde yürüyor.","I said animal, but those eyes are too high. It walks on two legs."),
  c(620,700,"Sönmüş ateşin yanında yarı yenmiş bir kalp, kuma gömülmüş.","By the dead fire, a half-eaten heart pushed into the sand.","Kalbi alıp yemiş. Dolunayda dönüşen bir şey var burada.","Took the heart and ate it. Something here changes with the full moon."),
 ],
 tool:"flare",toolN:TN.flare,
 fin:{k:"aim",wp:"heart",gunN:t("Gümüş mermili tabanca","Silver-loaded pistol")},
 V:{
  arrive:R("Kamp harabe. Eşyalar öylece bırakılmış. Feneri gezdir, ne olduğunu görelim.","The camp is wrecked. Everything just dropped. Sweep your light, let's see what happened."),
  reveal:D("Bu orman benim. Siz buraya ait değilsiniz.","This forest is mine. You don't belong here."),
  chase:R("Ormana daldı! İzini kaybetme, yakında ay tam tepeye çıkacak.","Into the woods! Don't lose him. The moon is almost overhead."),
  stalk:R("Karanlıkta yaklaşıyor. Fişeği ışık varken at, gözlerini kör et.","He closes in through the dark. Fire the flare while there's light, blind him."),
  taunt:D("Kalbin hızlı atıyor. Ne güzel koku.","Your heart is racing. What a lovely scent."),
  fin:R("Basılı tut, nişan al. Kalbine gümüş. İki isabet, daha fazlası yok.","Hold and aim. Silver to the heart. Two hits, no more chances."),
  death:D("Ay... neden bu kadar soğuk...","The moon... why is it so cold..."),
  win:R("Bitti. Yine bir insana dönüştü, zavallı. Jenny'ye haber vereceğim.","It's over. He's a man again, poor soul. I'll call Jenny.")
 },
 end:t("Ay battı, orman sessizleşti. Jenny'nin kız kardeşi huzur buldu.","The moon set and the forest fell silent. Jenny's sister can rest.")
};

H.ruh={
 n:t("İntikamcı Ruh","Vengeful Spirit"),
 place:t("MAINE, ABD · VİKTORYA DÖNEMİ KONAĞI","MAINE, USA · VICTORIAN MANOR"),
 title:t("Konağın Gölgesi","Shadow of the Manor"),
 letter:t("“Konağı yeni aldık. Üç haftada üç kişi öldü: işçi, emlakçı, sonra kocam. Hepsi aynı koridorda bulundu. Kızım geceleri merdivende bir kadınla konuştuğunu söylüyor.”","“We just bought the manor. Three weeks, three dead: a workman, the agent, then my husband. All found in the same hallway. My daughter says she talks to a woman on the stairs at night.”"),
 from:t("— Clara Whitmore, yeni ev sahibi","— Clara Whitmore, the new owner"),
 locA:t("I · KONAK KORİDORU","I · MANOR HALLWAY"),
 locB:t("II · TERK EDİLMİŞ MEZARLIK","II · OVERGROWN CEMETERY"),
 clues:[
  c(380,1180,"Halının üzerinde ıslak ayak izleri. Merdivenin dibinde biter, sonra yok olur.","Wet footprints on the carpet. They end at the foot of the stairs, then vanish.","Evde su yok ama izler ıslak. Soğuk da giderek artıyor.","No water in the house, yet the prints are wet. And it's getting colder."),
  c(150,760,"Aile portrelerinden birinin yüzü kazınmış. Altında: “Eleanor, 1893”.","One family portrait has its face scratched out. Below it: “Eleanor, 1893.”","Biri bu kadını silmeye çalışmış. Büyük bir sır var burada.","Someone tried to erase her. There's a secret here."),
  c(600,950,"Duvar kâğıdının arkasında tırnaklarla kazınmış yazı: “Beni gömdüler.”","Behind the peeling wallpaper, scratched by nails: “They buried me.”","Gömdüler... Cesedi evin yakınında bir yerde. Kemikleri bulmalıyız.","Buried... Her body is near the house. We need to find the bones."),
 ],
 tool:"salt",toolN:TN.salt,
 fin:{k:"burn",what:t("kemikler","the bones"),salt:true},
 V:{
  arrive:R("Koridor buz gibi. Ben soğuğu hissediyorum, sen ışığı gezdir. İz ara.","This hallway is freezing. I feel the cold, you sweep the light. Find traces."),
  reveal:D("Evimden çıkın. Ben hâlâ buradayım.","Get out of my house. I am still here."),
  chase:R("Dağıldı ama gitmedi. Cesedi mezarlıkta. Kemiklerini bulmalıyız.","She scattered, not gone. Her body's in the cemetery. We need her bones."),
  stalk:R("Karanlıkta belirir. Tuz fişeğini ışıkta at, dağılsın, sonra kemikleri kazarız.","She appears in the dark. Fire rock salt in the light to scatter her, then we dig."),
  taunt:D("Tuz beni durdurmaz. Sadece sinirlendirir.","Salt won't stop me. It only makes me angry."),
  fin:R("Mezar açık. Tuzu serp, çakmağı yukarı fırlat! Kemikler yansın!","The grave is open. Salt the bones, flick the lighter up! Let them burn!"),
  death:D("Işık... sonunda... ışık...","Light... at last... light..."),
  win:R("Kül oldu. Ev artık sessiz. Clara kızıyla güvenle yaşayabilir.","Ash. The house is quiet now. Clara and her daughter will be safe.")
 },
 end:t("Eleanor'un kemikleri kül oldu. Konak ilk kez huzur içinde uyudu.","Eleanor's bones turned to ash. For the first time, the manor slept in peace.")
};

H.ayna={
 n:t("Ayna Ruhu","Mirror Spirit"),
 place:t("VERMONT, ABD · ESKİ KIZ YATILI OKULU","VERMONT, USA · OLD GIRLS' BOARDING SCHOOL"),
 title:t("Üç Kez Söyle","Say It Three Times"),
 letter:t("“Kız kardeşim okul harabesine gizlice girmiş, aynaya bir isim fısıldamış. İki gün sonra gözlerinden kanayarak ölü bulundu. Arkadaşları da aynı oyunu oynamıştı. Hâlâ aynalara bakmaya korkuyorum.”","“My sister sneaked into the old school ruins and whispered a name to a mirror. Two days later she was found dead, bleeding from the eyes. Her friends played the same game. I'm afraid of mirrors now.”"),
 from:t("— Hannah, bir kurbanın ablası","— Hannah, a victim's sister"),
 locA:t("I · YATILI OKULU LAVABOSU","I · SCHOOL WASHROOM"),
 locB:t("II · TOZLU ÇATI KATI","II · DUSTY ATTIC"),
 clues:[
  c(350,1250,"Islak fayansta ayna kırığı. Parçanın içinde başka bir yüz var.","A shard of mirror on the wet tiles. A different face looks back from it.","Kırığa bakma! Yansıman yerinde değil.","Don't look into it! Your reflection is wrong."),
  c(140,640,"Lavabonun üstündeki çatlak aynalardan birinde kanlı parmak izleri.","On one of the cracked mirrors above the sinks, bloody fingerprints.","Elleri içeriden yapışmış gibi. Biri aynanın öbür tarafında kalmış.","Like hands pressed from the inside. Someone is trapped on the other side."),
  c(620,900,"Sararmış bir okul defteri: “Çatı katındaki büyük ayna kimseyi affetmez.”","A yellowed school notebook: “The big mirror in the attic forgives no one.”","Çatı katı. Asıl ayna orada. Ruhu buna bağlamışlar.","The attic. That's the real mirror. The spirit is bound to it."),
 ],
 tool:"salt",toolN:TN.salt,
 fin:{k:"smash",what:t("ayna","the mirror"),n:5},
 V:{
  arrive:R("Lavabo buz gibi. Lamba titriyor. Aynalara doğrudan bakma, ışığı gezdir.","The washroom is freezing, the lamp flickers. Don't stare at the mirrors, sweep the light."),
  reveal:D("Adımı çağırdın. Şimdi günahlarını göster bana.","You called my name. Now show me your sins."),
  chase:R("Yok oldu ama çatı katına çekildi. Bağlı olduğu ayna orada olmalı.","She's gone, but she was pulled to the attic. Her mirror must be there."),
  stalk:R("Karanlıkta yansımalarda dolaşır. Işıktayken tuz at, onu yavaşlat.","She moves in reflections in the dark. Hit her with salt in the light."),
  taunt:D("Gözlerini kapatsan da seni görüyorum.","Close your eyes. I still see you."),
  fin:R("Aynayı parçala! Çatlaklara dokun, hepsini kır. Demiri kullan!","Smash the mirror! Tap every crack until it shatters. Use the iron!"),
  death:D("Hayır! Yansımam... Ben nereye gidiyorum...","No! My reflection... where am I going..."),
  win:R("Ayna paramparça. Gözlerim yanıyor ama bitti. Hannah'a söyle, rahat etsin.","The mirror's in pieces. My eyes burn but it's done. Tell Hannah she can rest.")
 },
 end:t("Kırık cam parçaları yere döküldü. Okulun aynaları ilk kez sadece gerçeği yansıttı.","The shards fell to the floor. For the first time, the school's mirrors showed only what was real.")
};

H.kavsak={
 n:t("Kavşak İblisi","Crossroads Demon"),
 place:t("KANSAS, ABD · TOZLU KAVŞAK","KANSAS, USA · DUSTY CROSSROADS"),
 title:t("On Yıllık Borç","The Ten-Year Debt"),
 letter:t("“Babam on yıl önce bir kavşakta bir şeye söz vermiş. Dün gece çiftlikte görünmeyen bir hayvan onu parçaladı. Çitlerde pençe izleri var. Anlaşmanın vadesi dolmuş. Kimse bizi kurtaramaz mı?”","“Ten years ago my father made a promise at a crossroads. Last night something unseen tore him apart on the farm. There are claw marks in the fences. The deal came due. Can no one save us?”"),
 from:t("— Walt Hendricks, çiftçinin oğlu","— Walt Hendricks, the farmer's son"),
 locA:t("I · KAVŞAK","I · THE CROSSROADS"),
 locB:t("II · ESKİ AMBAR","II · OLD BARN"),
 clues:[
  c(420,1220,"Toprak yolun tam kavşağında küçük bir çukur. İçinde bir kutu, mühürlenmiş.","A shallow hole at the very center of the dirt crossing. A sealed box lies in it.","İşte anlaşma kutusu. İçinde kemik, mezar toprağı, kara bir tüy.","The deal box. Bone, grave dirt, a black feather."),
  c(130,780,"Çitin tahtalarında derin pençe izleri ve kan. Etraf boş.","Deep claw marks across the fence boards, with blood. Nothing around.","Hiçbir şey görünmüyor ama izler taze. Cehennem köpekleri çevrede.","Nothing visible, but the marks are fresh. Hellhounds are close."),
  c(610,620,"Ölü ağacın dibinde kırmızı tebeşirle çizilmiş bir sembol, yarı silinmiş.","At the base of the dead tree, a symbol in red chalk, half erased.","Bir kapan işareti. Onu çevirip içeri çekmemiz lazım.","A trap sigil. We can turn it and pull the demon in."),
 ],
 tool:"water",toolN:TN.water,
 fin:{k:"ritual",
  call:C("Anlaşma sahibi, adınla çağırıyorum: gel ve borcunu tahsil et.","Keeper of the deal, I call you by name: come and collect."),
  lines:[
   {l:"Exorcizamus te, omnis spiritus immunde.",tr:"Seni kovuyoruz, ey her pis ruh.",en:"We cast you out, every unclean spirit."},
   {l:"Omnis incursio infernalis adversarii.",tr:"Cehennem düşmanının her saldırısı.",en:"Every assault of the infernal adversary."},
   {l:"Ergo, draco maledicte, discede.",tr:"Öyleyse lanetli ejderha, çekil.",en:"Therefore, accursed dragon, depart."},
   {l:"Ad inferos redi in aeternum.",tr:"Sonsuza dek cehenneme dön.",en:"Return to hell forever."}],
  react:[D("Bu sözlere güvenme. Hepsi duyuldu.","Don't trust those words. We've heard them all."),D("Canımı yakıyorsun, avcı.","You're hurting me, hunter."),D("Hayır... bırak beni!","No... let me go!"),D("Köpeklerim seni bulacak!","My hounds will find you!")]},
 V:{
  arrive:R("Kavşakta yalnızız. Sis kalın. Feneri gezdir, anlaşmadan kalan her şeyi bul.","We're alone at the crossroads. Thick fog. Sweep your light, find anything left of the deal."),
  reveal:D("Bir ruh için on yıl. Güzel anlaşmaydı.","Ten years for a soul. A fair deal."),
  chase:R("Ambara kaçtı! Köpekleri peşine saldı. Kutsal suyu hazır tut.","He fled to the barn! He sent the hounds after us. Keep the holy water ready."),
  stalk:R("Karanlıkta köpekleri hissediyorum. Kutsal suyu ışıkta at, ona dokun.","I can feel the hounds in the dark. Use holy water in the light, make it hurt."),
  taunt:D("Kutsal su kaşınır, ama bitirmez.","Holy water itches. It won't end me."),
  fin:R("Kapan çizildi, içeri çek. Şimdi ayini oku. Sözleri hatasız söyle.","The trap's drawn, pull him in. Now the rite. Say every word true."),
  death:D("Sözleşme... bozuldu... Yukarıdakiler duymasın...","The contract... broken... don't let them hear..."),
  win:R("Kapan sönüyor. Borç silindi. Walt'a söyle, çiftlik artık onların.","The trap is fading. The debt is wiped. Tell Walt the farm is theirs again.")
 },
 end:t("Kavşaktaki çukur toprakla kapandı. Hendricks ailesinin borcu silindi.","The hole at the crossroads closed with dirt. The Hendricks family's debt was erased.")
};

H.wendigo={
 n:t("Wendigo","Wendigo"),
 place:t("ALBERTA, KANADA · KUZEY ORMANLARI","ALBERTA, CANADA · NORTHERN WOODS"),
 title:t("Kar Altındaki Açlık","Hunger Under Snow"),
 letter:t("“Dört arkadaş yürüyüşe çıktı, yalnızca telsiz sesi döndü. Biri kardeşimin sesiyle yardım istiyor ama o hâlâ ormanda. Ranger, aramayı bıraktı. Siz bırakmayın.”","“Four friends went hiking. Only a radio voice came back. It begs for help in my brother's voice, but he's still out there. The ranger gave up searching. Please don't.”"),
 from:t("— Dale, kayıp yürüyüşçünün kardeşi","— Dale, the lost hiker's brother"),
 locA:t("I · ORMAN PATİKASI","I · FOREST TRAIL"),
 locB:t("II · KAYALIK MAĞARA","II · ROCKY CAVE DEN"),
 clues:[
  c(410,1180,"Yırtılmış çadır ve dağılmış sırt çantaları. Kimse eşyalarını almamış.","A torn tent and scattered backpacks. No one took their gear.","Bunu yırtan insan değil. Çantalar bile açılmamış, onlar bir an içinde alınmış.","A person didn't tear this. The packs weren't even opened. They were taken in seconds."),
  c(150,720,"Ağaç gövdesinde bir metre yüksekte derin pençe izleri. Kabuk kan kokuyor.","Deep claw marks a meter high on a trunk. The bark smells of blood.","Bu kadar yükseğe uzanıyorsa çok uzun boylu. Ve çok ağır.","To reach that high, it's tall. And heavy."),
  c(620,1010,"Karın üzerinde yarı gömülü çıplak ayak izleri. Kemikli, uzun parmaklı.","Half-buried barefoot prints in the snow. Bony, long-fingered.","İzler ormanın derinine gidiyor. Mağarası orada olmalı.","The prints lead deeper into the woods. His den must be there."),
 ],
 tool:"flare",toolN:TN.flare,
 fin:{k:"burn",what:t("o","it"),salt:false},
 V:{
  arrive:R("Kamp yağmalanmış. Sesleri duyuyor musun? Telsizde insan sesi vardı, ona güvenme.","The camp is ransacked. Hear that? A human voice on the radio. Don't trust it."),
  reveal:D("Yardım edin... buradayım... lütfen...","Help me... I'm here... please..."),
  chase:R("Mağaraya girdi. Avlarını orada saklıyor. Sessiz ol, o taklit eder.","Into the cave. He stores his prey there. Stay quiet, he mimics."),
  stalk:R("Karanlıkta yaklaşıyor. Fişeği ışıkta ona dokundur. Alevden korkuyor.","He closes in the dark. Touch him with the flare in the light. He fears flame."),
  taunt:D("Sesini çok beğendim. Yine söyle.","I like your voice. Say it again."),
  fin:R("Ateş tek çare. Çakmağı yukarı fırlat, ona ver. Başka hiçbir şey işe yaramaz.","Fire's the only way. Flick the lighter up, throw it. Nothing else works."),
  death:D("Aç... hep aç... bu açlık...","Hungry... always hungry... this hunger..."),
  win:R("Yandı. Mağarada kemikler var. Dale'e haber vermem gerek.","He's burned. There are bones in the cave. I have to tell Dale.")
 },
 end:t("Kuzey ormanları yüzyıllar sonra ilk kez sessizleşti. Dale kardeşini yasla da olsa evine götürecek.","After centuries, the northern woods fell silent. Dale will bring his brother home, even in grief.")
};

H.cin={
 n:t("Cin","Djinn"),
 place:t("PHOENIX, ARİZONA · TERK EDİLMİŞ DEPO","PHOENIX, ARIZONA · ABANDONED WAREHOUSE"),
 title:t("Mutlu Rüya","The Happy Dream"),
 letter:t("“Annem depoda bulundu, yüzünde bir gülümseme ve vücudunda tek damla kan yok. Beş kişi daha aynı şekilde öldü. Hepsi gülüyordu. Bu doğal değil.”","“My mother was found in a warehouse, a smile on her face and not a drop of blood in her body. Five others died the same way. All of them were smiling. This isn't natural.”"),
 from:t("— Rosa, kurbanın kızı","— Rosa, the victim's daughter"),
 locA:t("I · DEPO KORİDORLARI","I · WAREHOUSE AISLES"),
 locB:t("II · DEPO BODRUMU","II · WAREHOUSE BASEMENT"),
 clues:[
  c(380,1240,"Devrilmiş sandıkların arasında kurumuş bir kan lekesi ve bir çift ayakkabı.","Between toppled crates, a dried bloodstain and a pair of shoes.","Ayakkabılar yan yana, düzgün. Kurban kaçmamış, sakince yatmış.","Shoes side by side. The victim didn't run. They lay down calmly."),
  c(140,860,"Raf kenarında mavi mürekkeple çizilmiş bir dövme deseni, tazece.","On the shelf edge, a tattoo pattern in blue ink, still wet.","Mavi dövmeler... Bir cin. Dokunduğu kişiyi rüyaya sokup kanını içiyor.","Blue tattoos... a djinn. He puts people in a dream and drinks their blood."),
  c(620,720,"Tavandan sarkan lambanın altında bir bileklik: üzerinde “Hep mutlu ol, Ana”.","Under the hanging lamp, a bracelet: “Be happy always, Mom.”","Bunu bile bırakmışlar. Rüya ne kadar derinse o kadar çok çekilir.","Even this was left behind. The deeper the dream, the more it drains."),
 ],
 tool:"flare",toolN:TN.flare,
 fin:{k:"stab",bladeN:t("Kuzu kanlı gümüş bıçak","Lamb's-blood silver knife")},
 V:{
  arrive:R("Depo çok sessiz. Tavandaki lambadan başka ışık yok. Feneri gezdir, dikkat et.","The warehouse is eerily quiet. No light but that one lamp. Sweep carefully."),
  reveal:D("Uyu sevgilim. Seni acıdan alıp götüreyim.","Sleep, dear one. Let me take you from your pain."),
  chase:R("Bodruma indi! Hasta yatakları var orada. Dokunursa rüyaya düşersin.","He went to the basement! Hospital beds down there. One touch and you'll dream."),
  stalk:R("Yeşil ışıkta yaklaşır. Işıktayken fişeği çak, dokunmasına izin verme.","He drifts in the green light. Flare him in the light. Don't let him touch you."),
  taunt:D("Rüya senin için hazır. Yatağın sıcak.","Your dream is ready. Your bed is warm."),
  fin:R("Kuzu kanlı gümüş bıçak. Halkayı zamanında yakala, tam isabet.","Silver knife dipped in lamb's blood. Catch the ring on time, strike true."),
  death:D("Rüyanın sonu... güzel bir rüyaydı...","The end of the dream... it was a pretty one..."),
  win:R("Bitti, uyanıyorum. Rosa'ya söyle, annesi artık acı çekmiyor.","It's over, I'm waking up. Tell Rosa her mother's not in pain."),
 },
 end:t("Mavi dövmeler soldu. Rosa'nın annesi gülümseyerek değil, huzurla yatıyor.","The blue tattoos faded. Rosa's mother rests, not smiling, but at peace.")
};

H.kitsune={
 n:t("Kitsune","Kitsune"),
 place:t("TOKYO, JAPONYA · ARKA SOKAK","TOKYO, JAPAN · BACK ALLEY"),
 title:t("Yağmurda Bir Tilki","A Fox in the Rain"),
 letter:t("“Arkadaşım arka sokakta ölü bulundu. Kafatasının arkasında küçük bir delik vardı. Yedi kişi aynı şekilde öldü. Polis çözemiyor. Gecenin birinde tilki kuyruklu bir kadın gördüm.”","“My friend was found dead in a back alley. A small hole in the back of his skull. Seven people died the same way. The police have no answers. One night I saw a woman with a fox's tail.”"),
 from:t("— Kenji, iş arkadaşı","— Kenji, a coworker"),
 locA:t("I · YAĞMURLU SOKAK","I · RAINY ALLEY"),
 locB:t("II · ŞİNTO TAPINAĞI","II · SHINTO SHRINE"),
 clues:[
  c(400,1230,"Islak asfaltta ince bir kan şeridi ve tilki kıllarından bir tutam.","On the wet asphalt, a thin ribbon of blood and a tuft of fox fur.","Kıl sıcak. Az önce buradan geçmiş.","The fur is warm. She just passed through."),
  c(180,740,"Satış makinesinin ışığında yere yapışmış bir şemsiye ve bir cüzdan.","In the vending machine glow, an umbrella and a wallet glued to the ground.","Cüzdan açılmamış. Cinayet soygun için değil, beyin için.","Wallet untouched. This wasn't robbery, it was for the brain."),
  c(600,950,"Neon tabelanın altındaki duvarda tilki kafası şeklinde bir tılsım.","On the wall under the neon, a talisman shaped like a fox's head.","Bu bir tapınak tılsımı. Tapınak yakın olmalı.","A shrine charm. There must be a shrine nearby."),
 ],
 tool:"flare",toolN:TN.flare,
 fin:{k:"stab",bladeN:t("Bıçak","Knife")},
 V:{
  arrive:R("Yağmur dinmiyor. Neon ışıkları gözümü yoruyor. Feneri gezdir, ayak izi ara.","The rain won't stop. Neon is straining my eyes. Sweep your light for tracks."),
  reveal:D("Bu sokak benim. Beynini nezaketle isterim.","This alley is mine. I'll ask for your brain politely."),
  chase:R("Tapınağa kaçtı! Sisin içinde kuyruğunu gördüm. Dikkatli ol, kandırır.","She ran to the shrine! I saw a tail in the mist. Careful, she tricks."),
  stalk:R("Işık sönünce görünmez olur. Fişeği ışıkta çak, yakalansın.","She vanishes when the light dies. Flare her when lit, pin her down."),
  taunt:D("Hızlısın ama tilki daha hızlı.","You're quick. The fox is quicker."),
  fin:R("Kalbine saplayacağız. Halka daralınca tam zamanında dokun!","We strike for the heart. Tap the ring as it tightens!"),
  death:D("Sadece yaşamak istedim...","I only wanted to live..."),
  win:R("Bitti. Tapınak sessiz. Kenji'ye söyle, arkadaşı rahat etti.","Done. The shrine is quiet. Tell Kenji his friend can rest.")
 },
 end:t("Yağmur durdu, neon tabelalar bir an için soldu. Arka sokakta artık kimse kaybolmayacak.","The rain stopped and the neon signs dimmed for a moment. No one else will vanish in that alley.")
};

H.sekil={
 n:t("Şekil Değiştiren","Shapeshifter"),
 place:t("CHICAGO, ABD · KANALİZASYON VE BANLİYÖ","CHICAGO, USA · SEWER AND SUBURB"),
 title:t("Yüz Kopyası","Face Copy"),
 letter:t("“Kocam banka soyuldu diye tutuklandı, ama o gece benimle evdeydi. Güvenlik kamerasında gözleri parlıyordu. İki masum adam aynı şekilde hapiste. Biri onların yüzüyle dolaşıyor.”","“My husband was arrested for a bank robbery, but he was home with me that night. On camera his eyes glowed. Two innocent men are in jail the same way. Someone is wearing their faces.”"),
 from:t("— Nora Pike, tutuklu adamın karısı","— Nora Pike, the jailed man's wife"),
 locA:t("I · KANALİZASYON TÜNELİ","I · SEWER TUNNEL"),
 locB:t("II · BANLİYÖ OTURMA ODASI","II · SUBURBAN LIVING ROOM"),
 clues:[
  c(420,1250,"Yürüme yolunda kalın, jöle gibi bir kabuk. Sanki bir deri çıkarılmış.","A thick, jelly-like husk on the walkway. Like a skin that's been shed.","Eski derisini burada bırakmış. İnsan biçimindeydi.","He left his old skin here. It's human-shaped."),
  c(140,880,"Duvara yığılmış kıyafetler. Cebinde bir ehliyet var, fotoğraf bulanık.","Clothes piled against the wall. A license in the pocket, the photo blurred.","Hepsi farklı bedenden. Çok kişiyi taklit etmiş.","Different sizes. He's copied many people."),
  c(620,720,"Tuğla kemerin altında suya düşmüş bir kamera. Lens parlıyor.","Under the brick arch, a camera dropped in the water. The lens glows.","Gözleri kamerada parlıyor. Böylece tanıyabiliriz.","His eyes flash on camera. That's how we can tell."),
 ],
 tool:"flare",toolN:TN.flare,
 fin:{k:"aim",wp:"heart",gunN:t("Gümüş mermi","Silver rounds")},
 V:{
  arrive:R("Burası kokuyor. Yürüme yolu dar, su derin. Feneri gezdir, iz ara.","It stinks. The walkway's narrow, the water deep. Sweep your light, find traces."),
  reveal:D("Ben kimseyim. Ben herkesim.","I am nobody. I am everyone."),
  chase:R("Evlere kaçtı! Birinin yüzünü almış olabilir. Kimseye güvenme.","He ran to the houses! He may be wearing someone's face. Trust no one."),
  stalk:R("Yüzlerini değiştirir. Işıktayken fişeği çak, gerçek yüzünü açsın.","He changes faces. Flare him in the light, force his real one out."),
  taunt:D("Yüzün güzel. Onu ödünç alabilir miyim?","Nice face. May I borrow it?"),
  fin:R("Kalbine gümüş. Basılı tut, nişan al, iki isabet.","Silver to the heart. Hold, aim, two hits."),
  death:D("Hiçbir yüz... bana kalmadı...","No face... left for me..."),
  win:R("Gerçek yüzü bu. Nora'nın kocası serbest kalacak.","That's his real face. Nora's husband will go free.")
 },
 end:t("Kamerada artık yalnızca insanlar var. Nora'nın kocası eve döndü.","Only people appear on camera now. Nora's husband came home.")
};

H.gul={
 n:t("Gulyabani","Ghoul"),
 place:t("NEW ORLEANS, ABD · ESKİ MEZARLIK","NEW ORLEANS, USA · OLD CEMETERY"),
 title:t("Açık Mezarlar","Open Graves"),
 letter:t("“Mezarlıkta onlarca mezar açılmış. Büyükannemin tabutu boş. Bekçi, geceleri bir adamın kemik çiğnediğini söylüyor. Sonra bekçi de kayboldu.”","“Dozens of graves in the cemetery have been opened. My grandmother's coffin is empty. The caretaker said a man chews bones at night. Then the caretaker vanished too.”"),
 from:t("— Marcel, torunu","— Marcel, her grandson"),
 locA:t("I · MEZARLIK","I · THE CEMETERY"),
 locB:t("II · TAŞ MEZAR ODASI","II · STONE MAUSOLEUM"),
 clues:[
  c(380,1230,"Açık mezarın yanında çiğnenmiş kemikler ve çürümüş bir kefen.","Beside an open grave, gnawed bones and a rotting shroud.","Hepsi dişlenmiş. Bir insan bunu yapmaz.","All gnawed. A person wouldn't do this."),
  c(160,740,"Eğri bir mezar taşının dibinde taze bir ayak izi. Çürük et kokuyor.","At the foot of a crooked headstone, a fresh footprint. It reeks of rot.","Taze iz. Hâlâ kazıyor olabilir.","Fresh. He may still be digging."),
  c(600,980,"Çamurda bekçinin feneri. Camı kırık, kan lekeli.","In the mud, the caretaker's lantern. Glass broken, bloodied.","Bekçi son kurban. Biz çok geç kaldık.","The caretaker was the latest victim. We're too late for him."),
 ],
 tool:"flare",toolN:TN.flare,
 fin:{k:"aim",wp:"head",gunN:t("Pompalı","Shotgun")},
 V:{
  arrive:R("Mezarlık sisle dolu. Her yerde açık mezar. Feneri gezdir, ceset var mı bak.","The cemetery is thick with fog. Open graves everywhere. Sweep your light for bodies."),
  reveal:D("Yeni et. Sıcak ve taze.","New meat. Warm and fresh."),
  chase:R("Mezar odasına girdi! Taşların arasında saklanıyor. Kafasına dikkat et.","He ran into the mausoleum! Hiding among the stones. Watch the head."),
  stalk:R("Mumların arasından yaklaşıyor. Işıktayken fişeği çak, yavaşlasın.","He's coming through the candles. Flare him in the light, slow him down."),
  taunt:D("Dişlerimi unutma. Kemiklerine bayılırım.","Don't forget my teeth. I love bones."),
  fin:R("Pompalıyı kaldır, kafasına nişan al. İki isabet, kaçırma.","Raise the shotgun, aim for the head. Two hits, don't miss."),
  death:D("Toprak... beni çağırıyor...","The earth... calling me back..."),
  win:R("Bitti. Marcel'e söyle, büyükannesini tekrar gömelim.","It's over. Tell Marcel we'll rebury his grandmother.")
 },
 end:t("Mezarlar yeniden kapandı, taş ve toprak sessizleşti. Marcel büyükannesinin başında dua etti.","The graves were closed again. Marcel prayed over his grandmother's resting place.")
};

H.striga={
 n:t("Striga","Striga"),
 place:t("PRAG, ÇEKYA · ÇOCUK HASTANESİ","PRAGUE, CZECHIA · CHILDREN'S HOSPITAL"),
 title:t("Beslenme Saati","Feeding Time"),
 letter:t("“Servisteki çocuklar tek tek hastalanıyor ama tahlilde bir şey çıkmıyor. Gece vardiyasında bir hemşire koridorda bir kadın gördü. Sonra kendi kızım da hastalandı. Yardım edin.”","“Kids on the ward are falling sick one by one, but nothing shows in the tests. A night nurse saw a woman in the corridor. Then my own daughter got sick. Please help.”"),
 from:t("— Dr. Petra Novak, hastane doktoru","— Dr. Petra Novak, hospital physician"),
 locA:t("I · HASTANE KORİDORU","I · HOSPITAL CORRIDOR"),
 locB:t("II · ÇOCUK SERVİSİ","II · CHILDREN'S WARD"),
 clues:[
  c(420,1220,"Yerdeki su birikintisinde küçük ayak izleri. Çocukların değil, bir yetişkinin.","In a puddle on the floor, small prints. Not a child's, an adult's.","Çocuk gibi izler, ama çok hafif. Yetişkin bu kadar küçük olmaz.","Small, like a child's. But too light. Adults aren't this small."),
  c(150,860,"Tekerlekli sandalyede unutulmuş bir hasta bileziği. Ad silinmiş.","A hospital wristband left on a wheelchair. The name is scratched out.","Bileziği biri koparmış. Çocuk acele edip gizlemek istemiş.","Someone tore it off. The child tried to hide it."),
  c(630,700,"Flüoresan lambanın altında duvarda tırnak izleri, yukarıdan aşağıya.","Under the buzzing fluorescents, scratches on the wall, running top to bottom.","Tavandan inen bir şey. Yaratık duvarda yürüyor olabilir.","Something came down from the ceiling. It might walk the walls."),
 ],
 tool:"flare",toolN:TN.flare,
 fin:{k:"stab",bladeN:t("Kutsanmış demir","Blessed iron")},
 V:{
  arrive:R("Koridor boş, lambalar titriyor. Feneri gezdir, bir çocuk sesi gelirse tepki verme.","Empty corridor, flickering lights. Sweep your light, ignore any child's voice."),
  reveal:D("Küçük ışıkları severim. Çok parlıyor.","I like small lights. They burn so bright."),
  chase:R("Servise kaçtı! Çocukların yataklarına gidiyor. Hızlı ol!","She went to the ward! She's heading for the children's beds. Hurry!"),
  stalk:R("Karanlıkta yaklaşıyor. Fişeği ışıkta ona dokundur, çocuklardan uzak tut.","She comes in the dark. Touch her with the flare in the light, keep her from the kids."),
  taunt:D("Aç kaldım. Bu çocuk yeter.","I'm starving. This child will do."),
  fin:R("Beslenirken savunmasız. Tam o anı yakala, kutsanmış demiri sapla!","She's vulnerable only while feeding. Catch that moment, drive the blessed iron in!"),
  death:D("Hayat... benden çekiliyor...","Life... draining from me..."),
  win:R("Çocuklar iyileşiyor. Petra, kızına sarıl.","The kids are recovering. Petra, hold your daughter.")
 },
 end:t("Servisteki çocuklar sabaha doğru iyileşmeye başladı. Petra kızını kucakladı.","By dawn the children on the ward began to recover. Petra held her daughter close.")
};

H.degisen={
 n:t("Değişken","Changeling"),
 place:t("OHIO, ABD · BANLİYÖ EVİ","OHIO, USA · SUBURBAN HOME"),
 title:t("Yabancı Çocuk","A Stranger's Child"),
 letter:t("“Oğlum bir hafta önce değişti. Bana yabancıymış gibi bakıyor, geceleri odasından fısıltılar geliyor. Ben de gün geçtikçe zayıflıyorum. Komşu çocuğu da aynı şeyi yaşıyor.”","“My son changed a week ago. He looks at me like a stranger, whispers come from his room at night. And I grow weaker each day. A neighbor's child is going through the same.”"),
 from:t("— Beth Carter, yorgun bir anne","— Beth Carter, an exhausted mother"),
 locA:t("I · ÇOCUK ODASI","I · KIDS' BEDROOM"),
 locB:t("II · TOZLU BODRUM","II · DUSTY BASEMENT"),
 clues:[
  c(430,1230,"Yerdeki oyuncakların arasında bir ayıcık. Gözlerinden biri yok, diğeri sürekli bakıyor.","Among floor toys, a teddy bear. One eye missing, the other seems to stare.","Oyuncaklar yerinde ama çocuk yok. Odada yaşayan başka biri var.","The toys are here but the child isn't. Someone else lives in this room."),
  c(130,860,"Açık dolap kapısının içinde ince bir kabuk. Saçlar ve süt kokusu.","Inside the open closet, a thin husk. Hair and a smell of milk.","Cildini döküyor. Bu bir çocuk değil.","It sheds skin. This isn't a child."),
  c(620,720,"Gece lambasının altında küçük bir kâğıt: “Anneme söyleme.”","Under the night light, a small note: “Don't tell Mom.”","Çocuk yazıyor olabilir. Gerçek çocuk hâlâ saklı olabilir.","A child wrote it. The real one might still be hidden."),
 ],
 tool:"flare",toolN:TN.flare,
 fin:{k:"burn",what:t("anne","the mother"),salt:false},
 V:{
  arrive:R("Oda çok sessiz. Gece lambası titriyor. Feneri gezdir, bir iz bulalım.","The room is too quiet. The night light flickers. Sweep your light, find something."),
  reveal:D("Anne beni seviyor. Anne bana verecek.","Mama loves me. Mama will give me everything."),
  chase:R("Bodruma indi! Yuvası orada. Gerçek çocuklar da orada olabilir.","He went to the basement! The nest is there. The real kids may be too."),
  stalk:R("Karanlıkta yaklaşır. Işıktayken fişeği çak, onu yavaşlat.","He comes in the dark. Flare him in the light, slow him down."),
  taunt:D("Annem. Hep beni seçecek.","My mother. She'll always choose me."),
  fin:R("Yuvanın ortasındaki anneyi yakacağız. Çakmağı yukarı fırlat, yavrular da gider.","We burn the mother at the center of the nest. Flick the lighter, the young go too."),
  death:D("Anne... yanıyorum...","Mama... I'm burning..."),
  win:R("Çocuk yuvada, canlı. Beth, oğluna git.","The boy is in the nest, alive. Beth, go to your son.")
 },
 end:t("Gerçek çocuklar eve döndü. Beth oğlunu uzun uzun kucakladı.","The real children came home. Beth held her son for a long, long time.")
};

H.cadi={
 n:t("Cadı","Witch"),
 place:t("SALEM, MASSACHUSETTS · ESKİ EV","SALEM, MASSACHUSETTS · OLD HOUSE"),
 title:t("Kanlı Muska","Bloody Hex"),
 letter:t("“Komşum bizimle kavga ettikten sonra eşim kan ve böcek kusmaya başladı. Evinin duvarlarına garip semboller çizilmiş. İki gün içinde iki kişi daha öldü. Bu bir büyü.”","“After a fight with our neighbor, my wife began vomiting blood and insects. Strange symbols are carved on her house walls. Two more died within two days. This is a hex.”"),
 from:t("— Tom Hale, hasta kadının kocası","— Tom Hale, the sick woman's husband"),
 locA:t("I · OTURMA ODASI","I · LIVING ROOM"),
 locB:t("II · ÇATI ATÖLYESİ","II · ATTIC WORKSHOP"),
 clues:[
  c(380,1220,"Zemindeki tebeşir çemberin içinde yanmış otlar ve kuru bir kurbağa.","In a chalk circle on the floor, burned herbs and a dried frog.","Bir lanet çemberi. Kimi hedef aldıysa onun kanıyla beslemiş.","A curse circle. Fed with the blood of whoever was targeted."),
  c(150,820,"Çivide sarkan küçük bez torba. İçinde saç, diş ve kemik parçası.","A small cloth bag hanging from a nail. Hair, a tooth, a bone shard inside.","Muska. Bunları bulup yok etmeliyiz. Her biri büyünün bir parçası.","A hex bag. We find and destroy them all. Each is a piece of the spell."),
  c(620,640,"Duvara kazınmış semboller, kan gibi koyu kırmızı mumlarla çevrili.","Symbols carved in the wall, ringed by blood-red candles.","Hepsi çatı katına işaret ediyor. Kaynak orada.","All of them point to the attic. That's the source."),
 ],
 tool:"salt",toolN:TN.salt,
 fin:{k:"smash",what:t("muskalar","the hex bags"),n:3},
 V:{
  arrive:R("Mumlar yanıyor ama kimse yok. Semboller gözümü yakıyor. Feneri gezdir.","Candles lit, nobody here. Those symbols burn my eyes. Sweep your light."),
  reveal:D("Evime izinsiz girmek ölümle biter.","Entering my house uninvited ends in death."),
  chase:R("Çatı katına çekildi! Büyü atölyesi orada. Muskalarını bulmalıyız.","She retreated to the attic! Her workshop is there. We need her hex bags."),
  stalk:R("Karanlıkta fısıldıyor. Işıktayken tuz çak, büyüsü zayıflasın.","She whispers in the dark. Salt her in the light, weaken the spell."),
  taunt:D("Muskalarımı bulamazsın. Çok fazlalar.","You won't find my charms. There are too many."),
  fin:R("Muskaları parçala, hepsine dokun. Büyü bozulunca o da ölümlü.","Smash the hex bags, tap them all. Once the spell breaks, she's mortal."),
  death:D("Güç... benden kopuyor!","The power... is leaving me!"),
  win:R("Muskalar yandı. Tom'un karısı iyileşecek.","The bags are burned. Tom's wife will recover.")
 },
 end:t("Büyü bozuldu. Tom'un karısı sabaha doğru gözlerini açtı.","The hex broke. Tom's wife opened her eyes by morning.")
};

H.wraith={
 n:t("Hortlak","Wraith"),
 place:t("WEST VIRGINIA, ABD · TERK EDİLMİŞ AKIL HASTANESİ","WEST VIRGINIA, USA · ABANDONED ASYLUM"),
 title:t("Eski Hastalar","Old Patients"),
 letter:t("“Üç adam aynı hafta öldü. Hepsi çocukken o akıl hastanesinde yatmıştı. Kendi aynama bakmaktan korkuyorum, ben de oradaydım. Bir şey bizi birer birer avlıyor.”","“Three men died the same week. All were patients in that asylum as children. I'm afraid to look in my own mirror. I was there too. Something is hunting us one by one.”"),
 from:t("— Leonard, hayatta kalan eski hasta","— Leonard, a surviving former patient"),
 locA:t("I · HASTANE KORİDORU","I · ASYLUM CORRIDOR"),
 locB:t("II · TEDAVİ ODASI","II · TREATMENT ROOM"),
 clues:[
  c(400,1240,"Yerde tekerlekli sandalye izi. Tekerlek lekeli, kanla ıslak.","Wheelchair tracks on the floor. The wheel is smeared, wet with blood.","Sandalyeyi biri itmiş ama kimse görünmüyor.","Someone pushed it, but no one is in sight."),
  c(150,880,"Açık hücre kapısının içinde duvara yazılmış: “O dinlemiyor, o yiyor.”","Inside an open cell, scrawled on the wall: “He doesn't listen, he feeds.”","Hasta yazmış. Yaratık akıl hastalarının beyin sıvısıyla besleniyor.","A patient wrote it. The creature feeds on the madness itself."),
  c(620,680,"Koridorun sonunda çatlak bir ayna. İçinde bir yüz var, çürümüş, gülüyor.","At the corridor's end, a cracked mirror. A face in it, decayed, grinning.","Gerçek yüzü aynada. Gümüşle öldürülür.","His true face is in the mirror. Silver kills him."),
 ],
 tool:"flare",toolN:TN.flare,
 fin:{k:"aim",wp:"heart",gunN:t("Gümüş mermi","Silver rounds")},
 V:{
  arrive:R("Koridor harabe. Lamba yanıp sönüyor. Feneri gezdir, tuhaf bir şey görürsen söyle.","The corridor's in ruins, the light flickering. Sweep your light, tell me what you see."),
  reveal:D("Delilik güzel yemektir. Sen de çok akıllısın.","Madness is a fine meal. You look sane. A shame."),
  chase:R("Tedavi odasına kaçtı! Aynada yüzünü gördük. Orada yakalarız.","He's in the treatment room! We saw his face in the mirror. We catch him there."),
  stalk:R("Işıkla sönerken yaklaşır. Fişeği çak, aynaya bakma.","He closes in as the light dies. Flare him, don't look in the mirror."),
  taunt:D("Aklını kaybetmeni bekliyorum.","I'm waiting for you to lose your mind."),
  fin:R("Gümüş mermiyle kalbine. Nişan al, iki isabet. Elini titretme.","Silver to his heart. Aim, two hits. Steady your hand."),
  death:D("Aç... aç... bu açlık...","Hungry... hungry... this hunger..."),
  win:R("Çürük yüz kayboldu. Leonard artık aynaya bakabilir.","The rotten face is gone. Leonard can look in a mirror again.")
 },
 end:t("Akıl hastanesi sessizliğe gömüldü. Leonard uzun zamandır ilk kez aynaya baktı.","The asylum fell silent. For the first time in years, Leonard looked in a mirror.")
};

H.siren={
 n:t("Siren","Siren"),
 place:t("MAINE, ABD · BALIKÇI LİMANI","MAINE, USA · FISHING HARBOR"),
 title:t("Kayıp Sevgili","The Lost Beloved"),
 letter:t("“Üç balıkçı sevdiklerine saldırdı. Biri karısını boğmaya çalıştı, biri çocuğunu. Hepsi, ‘o beni çağırdı’ diyor. Limanda sisli gecelerde bir kadın şarkısı duyuluyor.”","“Three fishermen attacked those they loved. One tried to drown his wife, another his son. All say, ‘she called me.’ On foggy nights a woman's song drifts over the harbor.”"),
 from:t("— Kaptan Joe, liman şefi","— Captain Joe, harbor master"),
 locA:t("I · LİMAN İSKELESİ","I · HARBOR DOCKS"),
 locB:t("II · TEKNE BARINAĞI","II · BOAT SHED"),
 clues:[
  c(420,1230,"Islak iskele tahtalarında deniz yosunu ve uzun saç telleri.","On the wet planks, seaweed and long strands of hair.","Bu saçlar insana ait değil. Rengi sürekli değişiyor.","This hair isn't human. The color keeps changing."),
  c(150,820,"Halat yığınının üzerinde bir kolye: içinde kayıp bir kadının fotoğrafı.","On the coiled rope, a locket with a photo of a missing woman.","Bu fotoğraf kurbanın eşi. Yaratık onu taklit ediyor.","That's the victim's wife. The creature is copying her."),
  c(620,660,"Kapalı bar tabelasının altında deniz suyundan ıslak bir ayak izi ve tuzlu kan.","Under the closed bar sign, a wet footprint of seawater and salty blood.","Yaratık içeri girip çıkmış. Barınak çok yakın.","It came and went. The boat shed is nearby."),
 ],
 tool:"flare",toolN:TN.flare,
 fin:{k:"stab",bladeN:t("Bronz hançer","Bronze dagger")},
 V:{
  arrive:R("Sis çok yoğun. Tek ses dalga sesi. Feneri gezdir, kulaklarına güvenme.","The fog is thick. The only sound is waves. Sweep your light, don't trust your ears."),
  reveal:D("Gel bana, özlediğin kişi buradayım.","Come to me. I'm the one you've missed."),
  chase:R("Barınağa kaçtı! Çok dikkatli ol, sevdiğin birinin yüzüyle gelebilir.","She fled to the boat shed! Be careful, she may wear a loved one's face."),
  stalk:R("Işıktayken fişeği çak. Salyasına dokunma, seni bağlar.","Flare her in the light. Don't touch her spit, it binds you."),
  taunt:D("Beni bırakma. Beni özlemiştin.","Don't leave me. You missed me."),
  fin:R("Bronz hançer. Halkayı doğru anda yakala, tam isabet!","Bronze dagger. Catch the ring at the right instant, strike true!"),
  death:D("Yalnızlık... yine yalnız...","Alone... alone again..."),
  win:R("Şarkı kesildi. Joe, limanda artık kimse boğulmayacak.","The song has stopped. Joe, no one will drown in this harbor now.")
 },
 end:t("Liman bir daha sis içinde şarkı duymadı. Balıkçılar ailelerine döndü.","The harbor never heard that song in the fog again. The fishermen returned to their families.")
};

H.banshi={
 n:t("Banşi","Banshee"),
 place:t("COUNTY CLARE, İRLANDA · SİSLİ ARAZİ","COUNTY CLARE, IRELAND · MISTY MOOR"),
 title:t("Çığlık","The Wail"),
 letter:t("“Eski konak ailemden kaldı. Her ölümden önce arazide bir kadın çığlığı duyuluyor. Amcam dün gece çığlığı duydu, sabaha kadar delirdi, öldü. Sıra bende.”","“The old manor has been in my family for generations. Before every death, a woman's wail rises across the moor. My uncle heard it last night and was raving by morning. He died. I'm next.”"),
 from:t("— Siobhan O'Neill, konağın son varisi","— Siobhan O'Neill, the manor's last heir"),
 locA:t("I · SİSLİ ARAZİ","I · THE MISTY MOOR"),
 locB:t("II · HARABE KONAK SALONU","II · RUINED MANOR HALL"),
 clues:[
  c(400,1230,"Çimende ıslak bir kadın ayak izi. Sis içinde, bir yönde, yavaşça sürükleniyor.","In the grass, a woman's wet footprints, dragging slowly through the mist.","Ayak izleri konağa gidiyor. İçeride bekliyor.","The prints lead to the manor. She waits inside."),
  c(150,860,"Taş duvarın dibinde saç tokası ve tiz bir çığlıktan kırılmış cam parçaları.","At the foot of the stone wall, a hairpin and glass shards, shattered by a shriek.","Sesten kırılmış cam. Güçlü bir çığlık.","Glass broken by sound alone. A powerful scream."),
  c(620,720,"Ufukta konak harabesi, tek penceresinde titrek bir ışık.","On the horizon, the manor ruin, a single window with a trembling light.","Işık orada yanıyor. Çığlık oradan geliyor.","That light, that's where the wail comes from."),
 ],
 tool:"salt",toolN:TN.salt,
 fin:{k:"stab",bladeN:t("Altın hançer","Gold dagger")},
 V:{
  arrive:R("Bozkırdaki sis kemiklerime işliyor. Sessizce ilerle, feneri gezdir.","The moor's fog bites to the bone. Move quietly, sweep your light."),
  reveal:D("Ölüm yakın. Adın duyuldu.","Death is near. Your name was heard."),
  chase:R("Konağa çekildi! Büyük salonda bekliyor. Kulaklarını tıka.","She's in the manor! Waiting in the great hall. Block your ears."),
  stalk:R("Çığlığı yakınlaşıyor. Işıktayken tuz çak, onu sustur.","Her scream's getting close. Hit her with salt in the light to silence her."),
  taunt:D("Çığlığımı duyan hep ölür.","All who hear my wail die."),
  fin:R("Altın hançer. Halkayı tam zamanında yakala, tek şansımız.","Gold dagger. Catch the ring in time, it's our only chance."),
  death:D("Çığlık... sustu... artık sessizlik...","The wail... has ended... silence at last..."),
  win:R("Susuyor. Siobhan, ölüm artık kapında beklemiyor.","It's silent. Siobhan, death no longer waits at your door.")
 },
 end:t("Arazide uzun zamandır ilk kez rüzgâr duyuldu. Siobhan'ın ailesi huzur buldu.","For the first time in ages, only wind crossed the moor. Siobhan's family found peace.")
};

H.pagan={
 n:t("Pagan Tanrısı","Pagan God"),
 place:t("NEBRASKA, ABD · MISIR TARLASI","NEBRASKA, USA · CORNFIELD"),
 title:t("Hasat Bedeli","Harvest Price"),
 letter:t("“Kasabamız her yıl hasat festivalinde bereketli bir ürün alır. Her yıl bir kişi kaybolur, kimse sormaz. Bu yıl oğlum seçildi. Lütfen, kasabaya zarar vermeden onu kurtarın.”","“Our town gets a rich harvest every year at the festival. And every year someone vanishes, and no one asks. This year they chose my son. Please save him.”"),
 from:t("— Dolores, kasabanın öğretmeni","— Dolores, the town's teacher"),
 locA:t("I · HASAT FESTİVALİ","I · HARVEST FESTIVAL"),
 locB:t("II · KUTSAL AĞAÇLIK","II · SACRED GROVE"),
 clues:[
  c(400,1230,"Mısır sıralarının arasında bir tırpan ve kuru kan. Kurban sürüklenmiş.","Between corn rows, a sickle and dried blood. A victim dragged away.","Sürüklenme izi tarlanın derinine gidiyor. Kimse peşinden gitmemiş.","The drag marks run deep into the field. No one followed."),
  c(140,860,"Festival kabininde kâğıt fenerler ve bir isim listesi. Beş isim çizilmiş, altıncısı oğul.","In the festival booth, paper lanterns and a list. Five names crossed out, the sixth is the son.","Liste yıllardır tutulmuş. Kasaba biliyor.","The list's been kept for years. The town knows."),
  c(620,720,"Boş korkuluk direğinin dibinde yaprak, yağ ve mumdan bir sunu.","At the base of the empty scarecrow pole, an offering of leaves, grease and wax.","Sunu hâlâ sıcak. Tanrı yakındaydı.","The offering's still warm. The god was near."),
 ],
 tool:"flare",toolN:TN.flare,
 fin:{k:"stab",bladeN:t("Herdem yeşil kazık","Evergreen stake")},
 V:{
  arrive:R("Kimse yok ama fenerler yanıyor. Mısır sıraları çok sık. Dikkatli gez.","No one around, but the lanterns burn. Corn rows are dense. Move carefully."),
  reveal:D("Her yıl bir bedel. Bu yıl sen de dahilsin.","Every year a price. This year, you're included."),
  chase:R("Kutsal ağaçlığa çekildi! Çocuk orada. Kazığı hazır tut.","He's in the sacred grove! The boy's there. Keep the stake ready."),
  stalk:R("Işıkla sönerken yaklaşıyor. Fişeği çak, onu uzak tut.","He closes as the light fades. Flare him, hold him back."),
  taunt:D("Unutulmuş tanrı bile olsa tanrıyım.","Forgotten or not, I am still a god."),
  fin:R("Herdem yeşil kazık. Halkayı tam zamanında yakala, kalbine!","The evergreen stake. Catch the ring in time, into his chest!"),
  death:D("Beni anan kalmadı...","No one left to remember me..."),
  win:R("Bitti. Çocuk güvende. Dolores, oğluna sarıl.","It's over. The boy's safe. Dolores, hug your son.")
 },
 end:t("Hasat festivali bir daha kan istemedi. Kasaba ilk kez bedelsiz ekin biçti.","The harvest festival asked for no more blood. For the first time, the town reaped without a price.")
};

H.leviathan={
 n:t("Leviathan","Leviathan"),
 place:t("NEW JERSEY, ABD · ENDÜSTRİYEL LİMAN","NEW JERSEY, USA · INDUSTRIAL DOCKS"),
 title:t("Kara Su","Black Tide"),
 letter:t("“Gece vardiyasında iki işçi kayboldu, geriye yalnızca siyah yağlı bir sıvı kaldı. Üçüncü işçi bana ‘iyiyim’ dedi ama kimseyi tanımıyordu. Bir şey bizim aramızda yürüyor.”","“Two night-shift workers vanished, leaving only black, oily liquid. A third told me he was fine, but he knew nobody. Something is walking among us.”"),
 from:t("— Frank Doyle, liman amiri","— Frank Doyle, dock foreman"),
 locA:t("I · LİMAN SAHASI","I · DOCK YARD"),
 locB:t("II · ENDÜSTRİYEL BODRUM","II · INDUSTRIAL BASEMENT"),
 clues:[
  c(400,1230,"Yerde kara yağlı sıvı birikintisi. Kokusu çürümüş yumurta gibi.","A puddle of black oily liquid on the ground. It smells like rotten eggs.","Bu sıvı kendi kendine hareket ediyor. Canlı gibi.","It's moving on its own. Like it's alive."),
  c(150,860,"Konteynerin köşesinde işçi kaskı. İçi kara çamurla dolu.","In the corner of a container, a hard hat full of black sludge.","İşçi eriyip gitmiş. Kimse ona dokunmasın.","The worker melted away. Nobody touch it."),
  c(630,700,"Turuncu ışığın altında duvara kazınmış garip semboller.","Under the orange light, strange symbols carved into the wall.","Çok eski bir dil. Yaratık çok eski.","A very old language. The creature is very old."),
 ],
 tool:"borax",toolN:TN.borax,
 fin:{k:"swipe",stunN:t("Boraks","Borax"),bladeN:t("Pala","Machete")},
 V:{
  arrive:R("Liman sessiz. Ortalık yağ kokuyor. Feneri gezdir, sıvıya basma.","The docks are silent. Everything reeks of oil. Sweep your light, don't step in the liquid."),
  reveal:D("Ben en eskisiyim. Hepinizi yerim.","I am the oldest. I will eat all of you."),
  chase:R("Bodrum katına indi! Kapılar zincirli. Boraksı hazır tut.","He went to the basement! The doors are chained. Keep the borax ready."),
  stalk:R("Karanlıkta yaklaşır. Işıktayken boraksı ona at, yanacak.","He closes in the dark. Throw borax in the light, he'll burn."),
  taunt:D("Yüzünü beğendim. Onu taşıyacağım.","I like your face. I'll wear it."),
  fin:R("Boraksla sersemlet, sonra boynundan yatay kaydır, pala ile!","Stun him with borax, then swipe across his neck with the machete!"),
  death:D("Yeniden... uyanacağız...","We will... wake again..."),
  win:R("Kara su çekiliyor. Frank, vardiya bu gece güvende.","The black tide recedes. Frank, the shift is safe tonight.")
 },
 end:t("Limandaki kara su çekildi. Vardiya sabahı işçiler yerlerini tanıdı.","The black tide at the docks drained away. At shift change the workers knew one another again.")
};

H.raksasa={
 n:t("Rakşasa","Rakshasa"),
 place:t("NEW MEXICO, ABD · GEZGİN SİRK","NEW MEXICO, USA · TRAVELING CIRCUS"),
 title:t("Perdenin Ardı","Behind the Curtain"),
 letter:t("“Sirk şehre gelince üç kişi ölü bulundu, hepsi gösteriden sonra. Davetsiz giremeyen bir şey, birinin kılığında içeri girmiş. Kim olduğunu bilmiyoruz. Sirkte hepimiz birbirimize bakıyoruz.”","“When the circus came to town, three people were found dead, all after the show. Something that can't enter uninvited wore someone's face to get in. We don't know who. We all look at each other now.”"),
 from:t("— Mara, sirk soytarısı","— Mara, circus clown"),
 locA:t("I · SİRK ÇADIRI GİRİŞİ","I · CIRCUS TENT ENTRANCE"),
 locB:t("II · SAHNE ARKASI","II · BACKSTAGE"),
 clues:[
  c(400,1230,"Tentenin girişinde çizgili bir bilet. Üzerinde kanlı bir avuç izi.","At the tent entrance, a striped ticket with a bloody palm print.","Bilet davet demek. Biri onu içeri çağırmış.","A ticket means an invitation. Someone invited it in."),
  c(150,860,"Boş tribünlerde unutulmuş şeker pamuğu. Üzerinde bir ısırık izi, çok büyük.","On the empty bleachers, a cotton candy with a bite mark, too large.","Isırık büyük ve dişleri sivri. İnsan değil.","The bite's big and the teeth are pointed. Not human."),
  c(620,720,"Ampul ışığının altında yerde pirinç bir tüy ve garip bir yüzük.","Under the string lights, a brass feather and a strange ring on the ground.","Pirinç. Bu yaratığı pirinç öldürür.","Brass. Brass can kill this thing."),
 ],
 tool:"flare",toolN:TN.flare,
 fin:{k:"stab",bladeN:t("Pirinç hançer","Brass dagger")},
 V:{
  arrive:R("Sirk bomboş. Ama sanki her gölge seni izliyor. Feneri gezdir.","The circus is empty. But every shadow feels like it's watching. Sweep your light."),
  reveal:D("Davet ettiniz. Ben sadece geldim.","You invited me. I only came."),
  chase:R("Sahne arkasına kaçtı! Kostümlerin arasında. Kimin kılığında bilmiyoruz.","He ran backstage! Among the costumes. We don't know whose face he wears."),
  stalk:R("Işıkla sönerken görünmez olur. Fişeği çak, ortaya çıksın.","He turns invisible as the light dies. Flare him, make him show."),
  taunt:D("Gösteri henüz bitmedi.","The show isn't over yet."),
  fin:R("Pirinç hançer. Halkayı tam zamanında yakala, kalbine!","Brass dagger. Catch the ring in time, strike the heart!"),
  death:D("Perde... iniyor...","The curtain... is falling..."),
  win:R("Perde indi. Mara, sirk güvende.","Curtain's down. Mara, the circus is safe.")
 },
 end:t("Sirkin ışıkları söndü, çadır sessizleşti. Gösteri bu gece sona erdi.","The circus lights went out and the tent fell silent. Tonight, the show was over.")
};

H.rugaru={
 n:t("Rugaru","Rugaru"),
 place:t("LOUISIANA, ABD · YOL KENARI LOKANTASI","LOUISIANA, USA · ROADSIDE DINER"),
 title:t("Doymayan Adam","The Man Who Couldn't Stop Eating"),
 letter:t("“Lokantanın aşçısı ayda bir kez doymak bilmeden yemek yiyor. Soğuk hava deposunda en son kasaba delikanlısı kayboldu. Kan lekeleri var. Aşçı artık bir insan gibi görünmüyor.”","“The diner's cook eats without ever being full, once a month. The last town boy vanished near the walk-in freezer. There's blood. The cook hardly looks like a man anymore.”"),
 from:t("— Betty, lokanta garsonu","— Betty, the diner waitress"),
 locA:t("I · LOKANTA MUTFAĞI","I · DINER KITCHEN"),
 locB:t("II · SOĞUK HAVA DEPOSU","II · WALK-IN FREEZER"),
 clues:[
  c(400,1230,"Çelik tezgâhın altında yenmiş kemikler ve bulaşık bezinde kan.","Under the steel counter, gnawed bones and blood on a dish rag.","Kemikler et değil, insan. Kim bunu burada yiyor?","Those aren't beef bones. They're human. Who's eating here?"),
  c(150,880,"Asılı tavaların arkasında yırtılmış bir önlük ve çok sayıda kemik.","Behind the hanging pans, a torn apron and many bones.","Aşçının önlüğü. Yırtılmış, sanki içinden bir şey çıkmış.","The cook's apron. Torn, as if something burst out."),
  c(630,700,"Neon ışık yanıp sönerken pencerede bir silüet. Çok büyük.","As the neon flickers, a silhouette in the window. Very large.","Dışarıda büyük bir şey var. Dikkat et.","Something big outside. Be careful."),
 ],
 tool:"flare",toolN:TN.flare,
 fin:{k:"burn",what:t("o","it"),salt:false},
 V:{
  arrive:R("Mutfak kan kokuyor. Tavalar sallanıyor. Feneri gezdir, ne yediğini bulalım.","The kitchen smells of blood. Pans swing. Sweep your light, find what he's eating."),
  reveal:D("Aç. Çok aç. Biraz et var mı?","Hungry. So hungry. Got any meat?"),
  chase:R("Soğuk hava deposuna girdi! Orada saklıyor. Yakında seni de saklar.","He went into the freezer! He stores meat there. He'll store you too."),
  stalk:R("Işıkla sönerken yaklaşır. Fişeği çak, yavaşlat, ama onu bitiremez.","He closes in as the light dies. Flare him, slow him. But it won't end him."),
  taunt:D("Doymuyorum. Kemiklerini bile yerim.","Never full. I'll eat your bones too."),
  fin:R("Ateş. Çakmağı yukarı fırlat, ona ver. Başka işe yaramaz.","Fire. Flick the lighter up and throw it. Nothing else works."),
  death:D("Çok aç... şimdi... yanıyor...","So hungry... now... burning..."),
  win:R("Yandı. Betty, mutfağı kapat, bir daha açma.","He's burned. Betty, shut the kitchen, don't reopen it.")
 },
 end:t("Soğuk hava deposu boşaldı, lokanta sonsuza dek kapandı. Betty ilk kez rahat uyudu.","The freezer is empty and the diner closed for good. Betty slept soundly for the first time.")
};

H.vetala={
 n:t("Vetala","Vetala"),
 place:t("LAS VEGAS, ABD · KUMARHANE","LAS VEGAS, USA · CASINO"),
 title:t("İkiz Kazanan","The Twin Winners"),
 letter:t("“Kumarhanede üç adam felçli bulundu, boyunlarında zehir izleri vardı. Kameralar hepsinde iki ikiz kadın gösteriyor. Kimse onları kapıdan girerken görmedi.”","“Three men were found paralyzed in the casino with poison marks at their necks. Cameras show twin women every time. No one saw them walk in.”"),
 from:t("— Vince, kumarhane güvenlik şefi","— Vince, casino security chief"),
 locA:t("I · KUMARHANE SALONU","I · CASINO FLOOR"),
 locB:t("II · LÜKS OTEL SÜİTİ","II · LUXURY HOTEL SUITE"),
 clues:[
  c(400,1240,"Rulet masasının yanında devrilmiş bir sandalye ve şampanya kadehi.","Beside the roulette table, an overturned chair and a champagne glass.","Kadeh iki tane. Biri öbürü gibi bir kadınla içmiş.","Two glasses. He was drinking with a woman, and her twin."),
  c(150,880,"Slot makinesinin üzerinde boyun yaralarından kan. Küçük, çift diş izleri.","On a slot machine, blood from neck wounds. Two small fang marks.","Çift diş izleri. Zehirle felç ediyorlar.","Paired fang marks. They paralyze with venom."),
  c(630,700,"Işıklı bir kapının yanında ikiz kadın fotoğrafı, aynı gülüş.","Next to a glowing door, a photo of twin women with the same smile.","Aynı gülüş. İkisi birlikte avlanıyor.","Same smile. They hunt as a pair."),
 ],
 tool:"flare",toolN:TN.flare,
 fin:{k:"aim",wp:"heart",gunN:t("Gümüş mermi","Silver rounds")},
 V:{
  arrive:R("Salon boş ama makineler yanıp sönüyor. Feneri gezdir, ikizleri ara.","The floor's empty but the machines still blink. Sweep your light, look for the twins."),
  reveal:D("Bahse girer misin? Kaybedersen bizimsin.","Care to bet? Lose, and you're ours."),
  chase:R("Otel süitine çıktılar! Biri öbürünü korur. Hızlı hareket et.","They went up to the suite! One covers the other. Move fast."),
  stalk:R("Karanlıkta çift yaklaşır. Işıktayken fişeği çak, birini yavaşlat.","They come as a pair in the dark. Flare one in the light to slow her."),
  taunt:D("İkimiz var, sen tek. Matematik acımasız.","There are two of us and one of you. The math is cruel."),
  fin:R("Gümüş mermiyle kalbine. Basılı tut, nişan al, iki isabet.","Silver to the heart. Hold, aim, two hits."),
  death:D("Kız kardeşim... yalnız bırakma...","Sister... don't leave me alone..."),
  win:R("İkisi de düştü. Vince, salonu açabilirsin.","Both are down. Vince, you can reopen the floor.")
 },
 end:t("Kumarhanede makineler sustu, kasalar sessizleşti. Vegas'ın ışıkları bir an için söndü.","The casino machines went quiet. For a moment, the Vegas lights dimmed.")
};

H.krokota={
 n:t("Krokota","Crocotta"),
 place:t("MONTANA, ABD · ISSIZ KIR YOLU","MONTANA, USA · LONELY COUNTRY ROAD"),
 title:t("Ölü Ses","Dead Voice"),
 letter:t("“Dört kişi, ölmüş akrabalarından telefon aldıktan sonra evden çıkıp kayboldu. Büyükannemden ‘gel, seni bekliyorum’ diye telefon aldım. O kırk yıl önce öldü.”","“Four people left home and vanished after getting calls from dead relatives. I got a call from my grandmother saying ‘come, I'm waiting.’ She died forty years ago.”"),
 from:t("— Ellie, telefonu çalan torun","— Ellie, the granddaughter who got the call"),
 locA:t("I · KIR YOLU VE TELEFON KULÜBESİ","I · COUNTRY ROAD AND PHONE BOOTH"),
 locB:t("II · TERK EDİLMİŞ ÇİFTLİK MUTFAĞI","II · ABANDONED FARMHOUSE KITCHEN"),
 clues:[
  c(400,1230,"Çalışan kırmızı telefon kulübesinin altında yerde ahize sallanıyor.","Under the glowing red booth, the receiver dangles from its cord.","Kulübeden kimse aramamış. Ahize kendi kendine çalıyor.","No one called from the booth. The receiver rings itself."),
  c(150,860,"Yol kenarındaki çitin dibinde bir çift ayakkabı, yan yana.","By the roadside fence, a pair of shoes side by side.","Kurbanlar ayakkabılarını çıkarıp gitmiş. Rüya gibi.","Victims took their shoes off and walked away. Dreamlike."),
  c(620,720,"Telefon direğinde yeni yapışmış kan, ve tüy dökülmüş bir kürk parçası.","On the telephone pole, fresh blood and a tuft of mangy fur.","Hayvan kürkü. Yaratık yarı hayvan.","Animal fur. The creature is half-beast."),
 ],
 tool:"flare",toolN:TN.flare,
 fin:{k:"stab",bladeN:t("Bıçak (enseye)","Knife (to the nape)")},
 V:{
  arrive:R("Yol karanlık, sis çökmüş. Telefon kulübesi tek ışık. Feneri gezdir.","The road's dark, fog rolling in. The booth is the only light. Sweep yours."),
  reveal:D("Gel evladım. Büyükanne seni bekliyor.","Come, child. Grandma is waiting."),
  chase:R("Çiftlik evine kaçtı! Mutfakta bir telefon çalıyor, cevap verme.","He ran to the farmhouse! A phone rings in the kitchen. Don't answer."),
  stalk:R("Sesleri taklit eder. Işıktayken fişeği çak, sesine kulak verme.","He mimics voices. Flare him in the light, don't listen to his voice."),
  taunt:D("Sesim tanıdık geliyor, değil mi?","My voice sounds familiar, doesn't it?"),
  fin:R("Ensesinden bıçakla. Halkayı doğru zamanda yakala, tek şans.","Knife to the nape. Catch the ring at the right moment, one shot."),
  death:D("Ses... kayboluyor...","The voice... fading..."),
  win:R("Telefon sustu. Ellie, büyükannen artık rahat.","The phone's quiet. Ellie, your grandmother can finally rest.")
 },
 end:t("Telefon bir daha çalmadı. Ellie, büyükannesinin gerçek sesini yalnızca hatıralarında dinledi.","The phone never rang again. Ellie heard her grandmother's true voice only in memory.")
};

H.peri={
 n:t("Peri","Fae"),
 place:t("GALLER, BİRLEŞİK KRALLIK · ESKİ ORMAN","WALES, UNITED KINGDOM · ANCIENT WOODS"),
 title:t("Çalınan İlk Doğan","The Stolen Firstborn"),
 letter:t("“Köyde ilk doğan çocuklar teker teker kayboluyor. Kayboldukları gecelerde ormanda ılık ışıklar yanıyormuş. Kızım ilk doğanımdı. Üç gece önce ışıkları takip etti.”","“In our village, firstborn children vanish one by one. On those nights warm lights glow in the forest. My daughter was my firstborn. Three nights ago she followed the lights.”"),
 from:t("— Gwen Rees, köylü anne","— Gwen Rees, a village mother"),
 locA:t("I · IŞIKLI ORMAN","I · THE GLOWING WOOD"),
 locB:t("II · SİSLİ AÇIKLIK","II · MISTY GLADE"),
 clues:[
  c(400,1230,"Mantar halkasının içinde ince bir kız çocuğu terliği. Işıldıyor.","Inside the mushroom ring, a small girl's slipper. It glows faintly.","Terlik kızına ait. Hâlâ sıcak.","It's her daughter's slipper. Still warm."),
  c(150,860,"Ağaç gövdesinde kazınmış garip bir halka. İçinde çocuk saç teli.","Carved into a trunk, a strange ring. A strand of a child's hair is caught in it.","Fae işareti. Soğuk demirle bozulur.","A fae mark. Cold iron breaks it."),
  c(630,700,"Ateşböcekleri arasında yerde minik bir kemik düdük. Sessizce çalıyor.","Among the fireflies, a tiny bone whistle on the ground. It plays softly by itself.","Müziği dinleme. Zaman burada çarpık işliyor.","Don't listen to the music. Time bends here."),
 ],
 tool:"salt",toolN:TN.salt,
 fin:{k:"stab",bladeN:t("Soğuk demir","Cold iron")},
 V:{
  arrive:R("Her yerde ılık ışık var. Zamanın kaybolduğunu hissediyorum. Feneri gezdir.","Warm light everywhere. I can feel time slipping. Sweep your light."),
  reveal:D("İlk doğan bizimdir. Hep böyle olmuştur.","The firstborn belong to us. They always have."),
  chase:R("Sisli açıklığa kaçtı! Kızı oradadır. Taşlara dokunma.","She fled to the misty glade! The girl's there. Don't touch the stones."),
  stalk:R("Işıkla sönerken yaklaşır. Tuz fişeğiyle onu geri it.","She closes as the light dies. Push her back with salt."),
  taunt:D("Zaman burada senin değil. Ben onu çalarım.","Time isn't yours here. I steal it."),
  fin:R("Soğuk demir. Halkayı tam zamanında yakala, yüreğine!","Cold iron. Catch the ring in time, into her heart!"),
  death:D("Demir... acıtıyor... bırak...","Iron... it burns... let go..."),
  win:R("Kız güvende. Gwen, kızına koş.","The girl's safe. Gwen, run to your daughter.")
 },
 end:t("Orman ışıkları söndü, köyün ilk doğanları evlerine döndü. Gwen kızını bir daha bırakmadı.","The woodland lights went out and the village's firstborn came home. Gwen never let her daughter go again.")
};

H.zombi={
 n:t("Dirilen Ölü","Revenant"),
 place:t("PENNSYLVANIA, ABD · KÜÇÜK KASABA","PENNSYLVANIA, USA · SMALL TOWN"),
 title:t("Geri Dönen","The One Who Returned"),
 letter:t("“Kocam üç ay önce öldü, onu kendi ellerimle gömdüm. Dün gece sokakta onu gördüm. Çürüyordu, ama yürüyordu. Bir komşu da onu gördü. Sonra komşu öldü.”","“My husband died three months ago and I buried him with my own hands. Last night I saw him on the street. He was rotting, but walking. A neighbor saw him too. Then the neighbor died.”"),
 from:t("— Ruth Daniels, yaslı dul","— Ruth Daniels, a grieving widow"),
 locA:t("I · KASABA CADDESİ","I · TOWN STREET"),
 locB:t("II · EV BODRUMU","II · HOME BASEMENT"),
 clues:[
  c(400,1240,"Terk edilmiş arabanın yanında çamurlu ayak izleri. Biri sürüklenerek yürümüş.","Muddy footprints beside the abandoned car. Someone walked dragging a leg.","Bu iz yeni ölü. Çürük et kokuyor.","This is a fresh dead one. Smells of rotting flesh."),
  c(150,860,"Kapalı dükkânın camında kanlı el izi. Parmakları eksik.","On a closed shop window, a bloody handprint. Fingers missing.","Parmaklar çürümüş. Zamanla vahşileşecek.","The fingers have rotted. He'll get wilder with time."),
  c(630,720,"Titreyen sokak lambasının altında gömü toprağı ve mezar kefeni.","Under the flickering streetlight, grave dirt and burial cloth.","Mezardan çıkmış. Kara büyüyle çağrılmış.","Out of the grave. Raised by black magic."),
 ],
 tool:"flare",toolN:TN.flare,
 fin:{k:"aim",wp:"head",gunN:t("Tabanca","Pistol")},
 V:{
  arrive:R("Kasaba sessiz. Sokak lambası titriyor. Feneri gezdir, ceset kokusu alıyorum.","Town's quiet. The streetlight flickers. Sweep your light, I smell rot."),
  reveal:D("Ruth... eve geldim...","Ruth... I came home..."),
  chase:R("Bodruma indi! Ev tanıdık. Onu orada kıstırırız.","He went down to the basement! He knows the house. We corner him there."),
  stalk:R("Karanlıkta yaklaşır. Işıktayken fişeği çak, yavaşlasın.","He comes in the dark. Flare him in the light, slow him."),
  taunt:D("Neden kaçıyorsun? Seni özledim.","Why run? I missed you."),
  fin:R("Kafasına nişan al. Basılı tut, iki isabet.","Aim for the head. Hold, two hits."),
  death:D("Ruth... artık uyuyabilirim...","Ruth... now I can sleep..."),
  win:R("Bitti. Ruth, onu bu kez huzurla gömelim.","It's over. Ruth, let's bury him in peace this time.")
 },
 end:t("Ruth kocasını ikinci kez, bu kez huzurla uğurladı. Kasaba sessizce uyudu.","Ruth buried her husband a second time, now in peace. The town slept quietly.")
};

window.HSC=H;
})();
