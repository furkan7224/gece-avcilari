(function(){
const t=(tr,en)=>({tr,en});const R=(a,b)=>["radio",t(a,b)],D=(a,b)=>["demon",t(a,b)];
window.HSC=window.HSC||{};
window.HSC.iblis={dem:1,
 n:t("İblis","Demon"),
 place:t("DETROIT, MICHIGAN · TERK EDİLMİŞ FABRİKA","DETROIT, MICHIGAN · ABANDONED FACTORY"),
 title:t("Gece Bekçisi","The Night Watchman"),
 letter:t("“Kocam Frank üç gecedir eve gelmedi. Kameralarda gözleri simsiyahtı. Polis ‘sarhoştur’ diyor. Lütfen… onu geri getirin.”","“My husband Frank hasn't come home in three nights. On the cameras his eyes were pitch black. The police say he's drunk. Please… bring him back.”"),
 from:t("— Marie, bekçinin karısı","— Marie, the watchman's wife"),
 manN:t("BEKÇİ FRANK","FRANK, THE WATCHMAN"),
 locA:t("I · ANA KORİDOR","I · MAIN AISLE"),locB:t("II · MAKİNE GEÇİDİ","II · MACHINE PASSAGE"),locC:t("III · ANA MONTAJ SALONU","III · MAIN ASSEMBLY HALL"),
 clues:[
  {p:[420,945],t:t("Su birikintisinin üstünde sarı bir tabaka… kükürt.","A yellow film on the puddle… sulfur."),r:t("Kükürt. İblis buradaydı, şüphe yok.","Sulfur. A demon was here, no doubt.")},
  {p:[330,1268],t:t("Vardiya defterinden yırtılmış bir sayfa: “Frank Duval · gece vardiyası”.","A page torn from the shift log: “Frank Duval · night shift”."),r:t("Bekçinin adı Frank. Bunu aklında tut, işimize yarayacak.","The watchman's name is Frank. Remember that, we'll need it.")},
  {p:[95,600],t:t("Zincir kendi kendine sallanıyor. İçeride rüzgâr yok.","The chain is swinging by itself. There's no wind in here."),r:t("Bir şey az önce buradan geçti… dikkatli ol.","Something just passed through here… careful.")}],
 tool:"water",toolN:t("Kutsal su","Holy water"),
 callB:t("“FRANK!” diye seslen","Shout “FRANK!”"),
 fin:{k:"ritual",lines:[
  {l:"Exorcizamus te, omnis immundus spiritus,",tr:"Seni kovuyoruz, ey murdar ruh,",en:"We cast you out, every unclean spirit,"},
  {l:"omnis satanica potestas, omnis incursio infernalis adversarii,",tr:"her şeytani güç, cehennemden gelen her saldırı,",en:"every satanic power, every onslaught of the infernal adversary,"},
  {l:"omnis legio, omnis congregatio et secta diabolica.",tr:"her lejyon, her şeytani topluluk.",en:"every legion, every diabolical company and sect."},
  {l:"Ergo, draco maledicte et omnis legio diabolica,",tr:"Ey lanetli ejderha ve şeytan lejyonu,",en:"Therefore, accursed dragon and every diabolical legion,"},
  {l:"adjuramus te: cessa decipere humanas creaturas!",tr:"sana emrediyoruz: insanları kandırmayı bırak!",en:"we command you: cease deceiving human creatures!"},
  {l:"Ab insidiis diaboli, libera nos, Domine.",tr:"Şeytanın tuzaklarından bizi kurtar, Tanrım.",en:"From the snares of the devil, deliver us, O Lord."},
  {l:"Te rogamus, audi nos!",tr:"Sana yalvarıyoruz, bizi duy!",en:"We beseech you, hear us!"}]},
 V:{
  arrive:R("İçerideyiz. Frank'in son görüldüğü yer burası. Feneri gezdir, iz ara.","We're in. This is where Frank was last seen. Sweep the light, look for signs."),
  reveal:D("Hoş geldin avcı.","Welcome, hunter."),
  chase:R("Sağdaki makinelerin arasına girdi. Peşinden git.","It slipped between the machines on the right. Go after it."),
  stalk:R("Bu lamba gidip geliyor. Karanlıkta yaklaşır… ışıktayken kutsal suyu fırlat!","That lamp keeps dying. It moves in the dark… throw the holy water while it's lit!"),
  taunt:D("Beni yakamazsın avcı. Salonda bekliyorum.","You can't burn me, hunter. I'll be waiting in the hall."),
  chase2:R("Salona kaçtı. Orada şeytan kapanı çizeceğiz, sonra onu içeri çekeriz.","It fled to the hall. We'll draw a devil's trap there and lure it in."),
  call:["chant",t("Frank!","Frank!")],
  callrep:D("Frank burada değil. Frank artık benim.","Frank isn't here. Frank is mine now."),
  react0:D("Bu duayı kimden öğrendin, avcı?","Who taught you that prayer, hunter?"),
  react1:D("Durdur şunu! Yoksa Frank'i de yanımda cehenneme götürürüm!","Stop it! Or I'll drag Frank down to hell with me!"),
  react3:D("Hissediyor musun? Bu beden artık benim.","Do you feel it? This body is mine now."),
  react4:D("Babanın sana söylemediği şeyler var avcı. Ben hepsini biliyorum.","There are things your father never told you, hunter. I know them all."),
  man:["man",t("Ne… neredeyim? Siz kimsiniz?","Wh… where am I? Who are you?")],
  win:R("Bitti Frank. Seni eve götürüyoruz.","It's over, Frank. We're taking you home.")},
 end:t("Marie'ye haber verildi. Fabrikada artık yalnızca rüzgârın sesi var.","Marie has been told. Only the wind moves through the factory now.")};
})();
