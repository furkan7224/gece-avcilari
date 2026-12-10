/* Gece Avcıları · Av motoru (fener, adım adım av, seslendirme)
   HUNT.play(id,{lang,base,onEnd(win),retry}) */
(function(){
"use strict";
const PW=768,PH=1376;
let OPT={lang:"tr",base:"hunt/"},ID="",S0=null,LANG="tr";
const tx=o=>o?(typeof o==="string"?o:(o[LANG]||o.tr||"")):"";
/* ---------------- ortak satırlar ---------------- */
const C={
 spot:["radio",{tr:"Dur… orada bir şey var. Feneri oraya tut.",en:"Wait… something's there. Point the light at it."}],
 follow:["radio",{tr:"Gördün mü?! Kaçtı. Peşinden git.",en:"Did you see that?! It ran. Go after it."}],
 close:["radio",{tr:"ÇOK YAKIN! ŞİMDİ!",en:"IT'S RIGHT THERE! NOW!"}],
 hurt:["radio",{tr:"İyi misin?! Kalk, geri geliyor!",en:"You okay?! Get up, it's coming back!"}],
 refill:["radio",{tr:"Çantanın yan cebinde yedek var, al!",en:"There's more in the side pocket, grab it!"}],
 dark:["radio",{tr:"Göremiyorsun onu. Önce feneri üstüne tut.",en:"You can't see it. Light it up first."}],
 again:["radio",{tr:"Kaçırdın! Bir daha, sakin ol.",en:"Missed! Again, stay calm."}],
 salt:["radio",{tr:"Çizgiyi bozdu! Tuz serp, ÇABUK!",en:"It broke the line! Salt, QUICK!"}],
 fixed:["radio",{tr:"Tamam, tutuyor! Devam et!",en:"Okay, it's holding! Keep going!"}],
 pushed:["radio",{tr:"Onu geri ittim, kapanı onardım! OKU!",en:"I shoved it back and fixed the trap! READ!"}],
 trapdraw:["radio",{tr:"Kapanı tam ortaya çiz. Parlayan noktadan başla, parmağını kaldırmadan sürükle.",en:"Draw the trap right in the middle. Start at the glowing dot, drag without lifting."}],
 trapok:["radio",{tr:"Kusursuz. Şimdi onu çağır.",en:"Perfect. Now call it."}],
 trapped:["radio",{tr:"Tuttuk onu! Duayı oku, hemen!",en:"We've got it! Read the rite, now!"}],
 wait:["radio",{tr:"Kıpırdama… gelsin.",en:"Don't move… let it come."}],
 lift:["radio",{tr:"Yerden kalkıyor…",en:"It's lifting off the ground…"}],
 dont:["radio",{tr:"Onu dinleme! Sadece oku!",en:"Don't listen to it! Just read!"}],
 lighter:["radio",{tr:"Şimdi! Çakmağı yak ve yukarı kaydırarak fırlat!",en:"Now! Light the lighter and flick it up to throw!"}],
 saltgo:["radio",{tr:"Parmağını üstünde gezdirerek tuz serp. Yaklaşırsa ona tuz sık!",en:"Drag your finger over it to pour salt. If it comes close, blast it!"}]
};
/* ---------------- ses ---------------- */
let AC=null,MASTER=null,AMB=null,NB=null,choir=null,spray=null;
function au(){if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)();MASTER=AC.createGain();MASTER.gain.value=.85;const cp=AC.createDynamicsCompressor();MASTER.connect(cp).connect(AC.destination);if(window.__REC){try{const d=AC.createMediaStreamDestination();cp.connect(d);const mr=new MediaRecorder(d.stream,{mimeType:'audio/webm'});const ch=[];mr.ondataavailable=e=>ch.push(e.data);mr.start(250);window.__REC0=performance.now();window.__RECSTOP=()=>new Promise(r=>{mr.onstop=async()=>{const b=new Blob(ch,{type:'audio/webm'});const buf=await b.arrayBuffer();let s='';const u=new Uint8Array(buf);for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode.apply(null,u.subarray(i,i+32768));r(btoa(s))};mr.stop()})}catch(e){console.error('rec',e)}}}catch(e){}}if(AC&&AC.state==="suspended")AC.resume();return AC}
const T=()=>AC.currentTime;
function noiseSrc(loop){if(!NB){NB=AC.createBuffer(1,AC.sampleRate*2,AC.sampleRate);const d=NB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}const s=AC.createBufferSource();s.buffer=NB;s.loop=!!loop;return s}
function env(g,a,pk,h,r){const t0=T();g.gain.setValueAtTime(.0001,t0);g.gain.exponentialRampToValueAtTime(pk,t0+a);g.gain.setValueAtTime(pk,t0+a+h);g.gain.exponentialRampToValueAtTime(.0001,t0+a+h+r)}
function nz(f,q,type,pk,a,h,r){if(!au())return;const s=noiseSrc(),fl=AC.createBiquadFilter(),g=AC.createGain();fl.type=type;fl.frequency.value=f;fl.Q.value=q;s.connect(fl).connect(g).connect(MASTER);env(g,a,pk,h,r);s.start();s.stop(T()+a+h+r+.05)}
function oscL(type,f1,f2,pk,a,h,r,lp){if(!au())return;const o=AC.createOscillator(),fl=AC.createBiquadFilter(),g=AC.createGain();fl.type="lowpass";fl.frequency.value=lp;fl.Q.value=.4;o.type=type;o.frequency.setValueAtTime(f1,T());o.frequency.exponentialRampToValueAtTime(f2,T()+a+h+r);o.connect(fl).connect(g).connect(MASTER);env(g,a,pk,h,r);o.start();o.stop(T()+a+h+r+.05)}
function osc(type,f1,f2,pk,a,h,r){if(!au())return;const o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.setValueAtTime(f1,T());o.frequency.exponentialRampToValueAtTime(f2,T()+a+h+r);o.connect(g).connect(MASTER);env(g,a,pk,h,r);o.start();o.stop(T()+a+h+r+.05)}
let DC=null;const dcurve=()=>{if(DC)return DC;DC=new Float32Array(1024);for(let i=0;i<1024;i++)DC[i]=Math.tanh((i/512-1)*6);return DC};
const SFX={
 step:()=>{nz(180,1,"lowpass",.35,.003,.03,.18);nz(2500,1,"highpass",.04,.002,.01,.08)},
 radio:()=>nz(2200,2,"bandpass",.1,.01,.12,.1),
 clue:()=>{osc("sine",660,660,.08,.01,.1,.6);setTimeout(()=>osc("sine",990,990,.06,.01,.1,.8),120)},
 sting:()=>{[55,82.4,110].forEach(f=>oscL("sawtooth",f,f*.94,.12,.03,.4,1.6,260));osc("sine",48,34,.4,.01,.3,1.4);nz(220,.7,"lowpass",.35,.01,.2,1.4)},
 scream:()=>{if(!au())return;const o=AC.createOscillator(),ws=AC.createWaveShaper(),g=AC.createGain(),bp=AC.createBiquadFilter();ws.curve=dcurve();bp.type="lowpass";bp.frequency.value=520;bp.Q.value=.5;o.type="sawtooth";o.frequency.setValueAtTime(240,T());o.frequency.exponentialRampToValueAtTime(70,T()+1.2);o.connect(ws).connect(bp).connect(g).connect(MASTER);env(g,.02,.2,.5,.8);o.start();o.stop(T()+1.5);nz(700,.6,"bandpass",.22,.01,.5,.8);oscL("square",70,35,.2,.01,.5,.8,250)},
 roar:()=>{oscL("sawtooth",90,42,.3,.05,.8,.8,320);oscL("square",58,30,.2,.05,.8,.9,220);nz(300,1,"lowpass",.3,.05,.8,.8)},
 hiss:()=>nz(4200,1,"highpass",.25,.02,.3,.5),
 glass:()=>{nz(5000,4,"bandpass",.12,.002,.02,.25);osc("sine",2200,1800,.05,.002,.02,.3)},
 shatter:()=>{for(let i=0;i<8;i++)setTimeout(()=>{nz(4000+Math.random()*3000,3,"bandpass",.18,.002,.02,.3)},i*40);nz(800,1,"lowpass",.3,.005,.1,.6)},
 sizzle:()=>{nz(3500,.7,"highpass",.35,.01,.6,1.2);nz(800,1,"bandpass",.15,.01,.3,.8)},
 boom:()=>{nz(500,.7,"lowpass",.6,.005,.1,1.6);osc("sine",60,30,.6,.005,.1,1.4)},
 shot:()=>{nz(2600,.7,"lowpass",.9,.002,.05,.4);oscL("square",150,38,.5,.002,.05,.25,400);setTimeout(()=>nz(500,.5,"lowpass",.25,.01,.1,.5),60)},
 heart:()=>{osc("sine",58,40,.45,.005,.03,.16);setTimeout(()=>osc("sine",54,38,.32,.005,.03,.2),190)},
 chain:()=>{for(let i=0;i<6;i++)setTimeout(()=>nz(3000+Math.random()*2000,6,"bandpass",.08,.002,.01,.15),i*90+Math.random()*60)},
 whoosh:()=>nz(800,.6,"bandpass",.25,.15,.1,.5),
 salt:()=>{for(let i=0;i<12;i++)setTimeout(()=>nz(6000,2,"highpass",.06,.002,.01,.05),i*25)},
 flick:()=>{nz(6000,1,"highpass",.08,.001,.005,.03);oscL("square",120,120,.03,.001,.02,.02,400)},
 trap:()=>{osc("sine",58,36,.45,.01,.25,1.3);nz(260,.8,"lowpass",.4,.01,.2,1.1)},
 slash:()=>nz(3200,.8,"highpass",.6,.005,.08,.3),
 stab:()=>{nz(600,3,"bandpass",.55,.005,.05,.2);osc("triangle",300,120,.25,.005,.05,.2)},
 fire:()=>{nz(900,.5,"lowpass",.5,.05,1.2,1.4);nz(4000,1,"highpass",.15,.05,1,1.2)},
 lock:()=>osc("sine",1400,1400,.06,.002,.03,.02),
 win:()=>{[220,277,330,440].forEach((f,i)=>setTimeout(()=>osc("triangle",f,f,.12,.05,1.2,2),i*160))}
};
function ambience(on){if(!au())return;if(on&&!AMB){AMB={};const g=AC.createGain();g.gain.value=0;g.connect(MASTER);const lp=AC.createBiquadFilter();lp.type="lowpass";lp.frequency.value=170;lp.connect(g);const os=[];
  [41.2,41.7,61.8].forEach(f=>{const o=AC.createOscillator();o.type="sawtooth";o.frequency.value=f;const og=AC.createGain();og.gain.value=.22;o.connect(og).connect(lp);o.start();os.push(o)});
  const w=noiseSrc(true),bp=AC.createBiquadFilter();bp.type="bandpass";bp.frequency.value=380;bp.Q.value=.7;const wg=AC.createGain();wg.gain.value=.18;w.connect(bp).connect(wg).connect(g);w.start();os.push(w);
  g.gain.linearRampToValueAtTime(.5,T()+3);AMB.g=g;AMB.os=os;AMB.t=setInterval(()=>{const r=Math.random();if(r<.35)oscL("triangle",320+Math.random()*120,220,.035,.05,.1,.6,500);else if(r<.55)oscL("sawtooth",90+Math.random()*40,60,.04,.4,.6,.6,260);else if(r<.62){nz(300,1,"lowpass",.2,.005,.05,1.2)}},2600)}
 if(!on&&AMB){const a=AMB;AMB=null;a.g.gain.linearRampToValueAtTime(0,T()+1.2);clearInterval(a.t);setTimeout(()=>{a.os.forEach(o=>{try{o.stop()}catch(e){}});a.g.disconnect()},1500)}}
function choirOn(v){if(!au())return;if(!choir){const g=AC.createGain();g.gain.value=0;const bp=AC.createBiquadFilter();bp.type="lowpass";bp.frequency.value=520;bp.Q.value=.5;bp.connect(g).connect(MASTER);const os=[];
  [146.8,174.6,220,293.7,349.2].forEach((f,i)=>{for(const d of [-3,3]){const o=AC.createOscillator();o.type="triangle";o.frequency.value=f;o.detune.value=d+i;const og=AC.createGain();og.gain.value=.045;o.connect(og).connect(bp);o.start();os.push(o)}});choir={g,os}}
 choir.g.gain.setTargetAtTime(v,T(),.6)}
function choirKill(){if(choir){const c=choir;choir=null;c.g.gain.setTargetAtTime(0,T(),.3);setTimeout(()=>{c.os.forEach(o=>{try{o.stop()}catch(e){}})},1500)}}
function sprayOn(on){if(!au())return;if(on&&!spray){const s=noiseSrc(true),f=AC.createBiquadFilter(),g=AC.createGain();f.type="highpass";f.frequency.value=2600;g.gain.value=.09;s.connect(f).connect(g).connect(MASTER);s.start();spray={s,g}}if(!on&&spray){const sp=spray;spray=null;sp.g.gain.setTargetAtTime(0,T(),.05);setTimeout(()=>{try{sp.s.stop()}catch(e){}},300)}}
const buzz=p=>{try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}};
/* seslendirme: önceden üretilmiş dosyalar */
let VOA=null;
let OVR=null,OVK="";
function voSrc(key,common){if(!common&&OVR&&OVR.V&&OVR.V[key])return `${OPT.base}vo/${LANG}/st_${OVK}_${key}.m4a`;return `${OPT.base}vo/${LANG}/${common?"c":ID}_${key}.m4a`}
function playVO(src){return new Promise(res=>{try{if(VOA){VOA.pause();VOA=null}const a=new Audio(src);VOA=a;if(window.__REC&&au()){try{AC.createMediaElementSource(a).connect(MASTER)}catch(e){}}a.volume=1;let done=false;const fin=()=>{if(!done){done=true;res()}};a.onended=fin;a.onerror=fin;const p=a.play();if(p&&p.catch)p.catch(fin);setTimeout(fin,9000)}catch(e){res()}})}
const hush=()=>{if(VOA){try{VOA.pause()}catch(e){}VOA=null}};

/* ---------------- DOM ---------------- */
let ROOT=null,cv,ctx,dk,dctx;const $=id=>ROOT.querySelector("#h-"+id);
const CSS=`#hunt{position:fixed;inset:0;z-index:2147483000;background:#000;color:#efe6d6;font:16px/1.45 Spectral,Georgia,serif;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none}
#hunt *{box-sizing:border-box;min-width:0;-webkit-tap-highlight-color:transparent}#hunt [hidden]{display:none!important}
#hunt canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
#hunt .top{position:absolute;left:0;right:0;top:0;z-index:5;padding:calc(env(safe-area-inset-top,0px) + 12px) 60px 18px 16px;background:linear-gradient(#000c,#0000);pointer-events:none;display:grid;gap:4px}
#hunt .loc{font:600 11.5px Cinzel,serif;letter-spacing:.28em;color:#d9a7a0}
#hunt .obj{font:600 15.5px/1.3 Spectral,serif;color:#f6ead4;text-shadow:0 2px 8px #000}
#hunt .hp{display:flex;align-items:center;gap:8px;font-size:12px;color:#cfe;opacity:.85}
#hunt .hp .b{flex:1;max-width:140px;height:5px;border-radius:3px;background:#ffffff22;overflow:hidden}#hunt .hp .b i{display:block;height:100%;background:linear-gradient(90deg,#3a9b92,#9ee8df);transition:width .4s}
#hunt .quit{position:absolute;right:12px;top:calc(env(safe-area-inset-top,0px) + 8px);z-index:6;width:40px;height:40px;border-radius:50%;border:1px solid #ffffff33;background:#0008;color:#fff;font:18px Georgia;cursor:pointer}
#hunt .radio{position:absolute;left:12px;right:12px;bottom:calc(env(safe-area-inset-bottom,0px) + 96px);z-index:6;max-width:440px;margin:0 auto;padding:10px 14px 11px 46px;border-radius:14px;background:#0b0f12e6;border:1px solid #9fd5d033;box-shadow:0 10px 30px #000c;opacity:0;transform:translateY(10px);transition:opacity .3s,transform .3s;pointer-events:none}
#hunt .radio.on{opacity:1;transform:none}
#hunt .radio::before{content:"";position:absolute;left:14px;top:13px;width:20px;height:20px;border-radius:50%;background:radial-gradient(circle,#9ee8df 0 30%,#0000 32%),conic-gradient(from 0deg,#9ee8df55,#0000 30%,#9ee8df55 50%,#0000 80%);animation:hrd 1.2s linear infinite}
@keyframes hrd{to{transform:rotate(1turn)}}
#hunt .radio b{display:block;font:600 11px Cinzel,serif;letter-spacing:.2em;color:#9ee8df}#hunt .radio span{font-size:15px;color:#f1ead9}
#hunt .radio.demon{border-color:#ff3a3a55;background:#160606ea}#hunt .radio.demon::before{background:radial-gradient(circle,#ff4a3a 0 30%,#0000 32%)}#hunt .radio.demon b{color:#ff8a7a}#hunt .radio.demon span{font-style:italic;color:#ffd6cc}
#hunt .radio.man b,#hunt .radio.chant b{color:#e2b864}#hunt .radio.man,#hunt .radio.chant{border-color:#e2b86455}
#hunt .acts{position:absolute;left:0;right:0;bottom:0;z-index:6;padding:0 12px calc(env(safe-area-inset-bottom,0px) + 16px);display:flex;justify-content:center;gap:10px}
#hunt .btn{min-height:56px;min-width:56px;padding:0 22px;border-radius:28px;border:1px solid #e2b86477;background:linear-gradient(180deg,#22170fef,#0d0907ef);color:#f6e2b0;font:700 14.5px Cinzel,serif;letter-spacing:.06em;box-shadow:0 10px 26px #000b;cursor:pointer;display:inline-flex;align-items:center;gap:10px}
#hunt .btn small{font:600 12px Spectral,serif;letter-spacing:0;color:#e9dcc6;opacity:.85}
#hunt .btn.sel{border-color:#9fd5f0;box-shadow:0 0 0 2px #9fd5f066,0 10px 26px #000b}
#hunt .btn.go{border-color:#9ee8dfaa;color:#dff6f2;background:linear-gradient(180deg,#10262aef,#071214ef);animation:hgp 1.3s ease-in-out infinite alternate}
@keyframes hgp{to{box-shadow:0 0 30px #9ee8df66,0 10px 26px #000b}}
#hunt .btn.hot{border-color:#ff8a7a;color:#fff;background:linear-gradient(180deg,#a3141f,#5a070d);animation:hhp .5s ease-in-out infinite alternate}
@keyframes hhp{to{transform:scale(1.06)}}
#hunt .ico{width:18px;height:22px;flex:none;border-radius:4px;filter:drop-shadow(0 0 6px currentColor)}
#hunt .toast{position:absolute;left:50%;top:calc(env(safe-area-inset-top,0px) + 96px);transform:translate(-50%,-8px);width:min(88vw,380px);z-index:7;padding:12px 16px;border-radius:12px;background:#1a130cf0;border:1px solid #e2b86466;box-shadow:0 12px 30px #000c;opacity:0;transition:opacity .3s,transform .3s;pointer-events:none;text-align:center}
#hunt .toast.on{opacity:1;transform:translate(-50%,0)}#hunt .toast b{display:block;font:700 11px Cinzel,serif;letter-spacing:.24em;color:#e2b864;margin-bottom:3px}
#hunt .big{position:absolute;left:50%;top:42%;transform:translate(-50%,-50%) scale(.85);z-index:7;font:700 clamp(22px,7.6vw,50px) Cinzel,serif;color:#fff0d8;text-shadow:0 0 30px #c3202d,0 4px 14px #000;opacity:0;pointer-events:none;white-space:nowrap;transition:opacity .3s,transform .5s}
#hunt .big.on{opacity:1;transform:translate(-50%,-50%) scale(1)}
#hunt .red{position:absolute;inset:0;z-index:4;pointer-events:none;background:radial-gradient(ellipse at center,#ff000000 30%,#b0000099 100%);opacity:0;transition:opacity .5s}#hunt .red.on{opacity:1;transition:none}
#hunt .wht{position:absolute;inset:0;z-index:8;pointer-events:none;background:#fff8ec;opacity:0;transition:opacity 1.6s}#hunt .wht.on{opacity:1;transition:opacity .15s}
#hunt .hint{position:absolute;left:50%;top:55%;z-index:5;width:56px;height:56px;margin:-28px;border-radius:50%;border:2px solid #fff8;box-shadow:0 0 20px #fff6;pointer-events:none;animation:hhn 2.2s ease-in-out infinite}
@keyframes hhn{0%{transform:translateX(-90px);opacity:0}15%{opacity:1}85%{opacity:1}100%{transform:translateX(90px);opacity:0}}
#hunt .hintt{position:absolute;left:0;right:0;top:calc(55% + 44px);z-index:5;text-align:center;font-style:italic;color:#fff;text-shadow:0 2px 8px #000;pointer-events:none}
#hunt .prog{position:absolute;left:50%;bottom:calc(env(safe-area-inset-bottom,0px) + 170px);transform:translateX(-50%);width:min(64vw,260px);height:8px;border-radius:5px;background:#ffffff22;z-index:6;overflow:hidden}#hunt .prog i{display:block;height:100%;width:0;background:linear-gradient(90deg,#c9c3b0,#fff)}
#hunt .xh{position:absolute;width:64px;height:64px;margin:-32px 0 0 -32px;pointer-events:none;z-index:5;opacity:0}#hunt .xh.on{opacity:1}#hunt .xh .o{transition:transform .2s,stroke .15s;transform-origin:32px 32px}#hunt .xh.lock .o{stroke:#ff4a4a;transform:scale(.72)}
#hunt .scroll{position:absolute;left:50%;bottom:calc(env(safe-area-inset-bottom,0px) + 10px);transform:translate(-50%,120%);width:min(94vw,460px);z-index:7;transition:transform .9s cubic-bezier(.2,.9,.2,1)}
#hunt .scroll.on{transform:translate(-50%,0)}
#hunt .paper{position:relative;padding:20px 22px 18px;border-radius:6px;color:#2b1a0e;background:radial-gradient(ellipse at 20% 10%,#0000 40%,#7a4a1a22 100%),radial-gradient(ellipse at 80% 90%,#0000 50%,#5a300d33 100%),repeating-linear-gradient(0deg,#0000 0 3px,#7a4a1a08 3px 4px),linear-gradient(180deg,#e9d3a6,#dcc08a 60%,#cfae74);box-shadow:0 18px 50px #000e,inset 0 0 40px #6b3e1255;font-family:"IM Fell English",Georgia,serif;max-height:min(40vh,330px);display:flex;flex-direction:column}
#hunt .paper::before,#hunt .paper::after{content:"";position:absolute;left:-6px;right:-6px;height:16px;border-radius:8px;background:linear-gradient(180deg,#8a5a2a,#4a2a10);box-shadow:0 4px 10px #0008}#hunt .paper::before{top:-10px}#hunt .paper::after{bottom:-10px}
#hunt .paper h4{margin:0;text-align:center;font:700 12px Cinzel,serif;letter-spacing:.3em;color:#7a1a10}
#hunt .paper .sub{text-align:center;font-style:italic;font-size:13px;color:#5a3a1e;margin:2px 0 10px}
#hunt .lines{overflow:hidden;flex:1;display:grid;gap:8px;align-content:start}
#hunt .ln{font-size:19px;line-height:1.3;color:#2b1a0e55;transition:color .4s}#hunt .ln small{display:block;font:italic 13px Spectral,serif;color:#5a3a1e00;transition:color .4s}
#hunt .ln.cur{color:#2b1a0e88}#hunt .ln.cur small{color:#5a3a1eaa}#hunt .ln.done{color:#2b1a0eaa}#hunt .ln.done small{color:#5a3a1e88}
#hunt .ln w{transition:color .15s,text-shadow .15s}#hunt .ln w.r{color:#7a0d0d;text-shadow:0 0 10px #ff6a2a66}
#hunt .ln.glitch{animation:hgl .12s steps(2) infinite}@keyframes hgl{0%{transform:translate(1px,0);filter:blur(.6px)}50%{transform:translate(-2px,1px);filter:blur(1.4px)}100%{transform:translate(1px,-1px)}}
#hunt .seal{display:flex;justify-content:center;margin-top:12px}
#hunt .oku{width:86px;height:86px;border-radius:50%;border:0;cursor:pointer;color:#ffe8d0;font:700 17px Cinzel,serif;letter-spacing:.12em;background:radial-gradient(circle at 40% 35%,#d0303a,#7a0d14 60%,#4a0508);box-shadow:0 0 0 4px #5a070d,0 0 0 6px #b0303a66,0 10px 24px #000a;animation:hsp 1.4s ease-in-out infinite alternate}
@keyframes hsp{to{box-shadow:0 0 0 4px #5a070d,0 0 0 10px #ff4a3a33,0 10px 30px #ff2a1a66}}#hunt .oku:disabled{opacity:.45;animation:none}
#hunt .scr{position:absolute;inset:0;z-index:10;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:14px;padding:calc(env(safe-area-inset-top,0px) + 24px) 22px calc(env(safe-area-inset-bottom,0px) + 34px);text-align:center;overflow-y:auto;background:linear-gradient(#0000 0%,#000a 45%,#000 85%)}
#hunt .scr .bg{position:absolute;inset:0;z-index:-1;background-size:cover;background-position:center;filter:brightness(.5) saturate(.8)}
#hunt .scr h1{margin:0;font:700 clamp(30px,9vw,46px)/1.05 Cinzel,serif;color:#f6e2b0;text-shadow:0 0 30px #b8262f99;text-wrap:balance}
#hunt .scr p{margin:0;max-width:420px;color:#e9dcc6}
#hunt .kick{font:600 12px Cinzel,serif;letter-spacing:.24em;color:#e0a0a0}
#hunt .pri.rev{background:linear-gradient(180deg,#f0c860,#a8741a)!important;border-color:#ffe2a0aa!important;color:#1a0d02!important;text-shadow:none!important;box-shadow:0 10px 30px #e8b64a66;margin-bottom:10px;font-size:14px;line-height:1.25;padding:8px 22px;max-width:92%;animation:revp 1.6s ease-in-out infinite}#hunt .pri.rev small{display:block;font:600 11px system-ui;letter-spacing:0;opacity:.8}@keyframes revp{50%{box-shadow:0 10px 40px #ffd27aaa}}
#hunt .pri{min-height:54px;padding:0 34px;border-radius:14px;border:1px solid #ff8a8a66;background:linear-gradient(180deg,#c3202d,#7c0d16);color:#fff;font:700 16px Cinzel,serif;letter-spacing:.06em;box-shadow:0 10px 26px #7c0d1688;cursor:pointer}
#hunt .ghost{background:none;border:0;color:#e9dcc6;opacity:.8;font:16px Spectral,serif;min-height:44px;cursor:pointer}
#hunt .stats{display:flex;gap:18px;justify-content:center;font-size:13px;color:#e9dcc6}#hunt .stats b{display:block;font:700 20px Cinzel,serif;color:#f6e2b0}
#hunt .letter{width:min(86vw,360px);padding:14px 18px;border-radius:4px;background:linear-gradient(#e6cf9f,#d4b47c);color:#2b1a0e;font:italic 15.5px/1.4 "IM Fell English",Georgia,serif;text-align:left;box-shadow:0 14px 40px #000c;transform:rotate(-1.2deg)}
#hunt .letter small{display:block;margin-top:6px;text-align:right;font-size:13px;color:#5a3a1e}`;
const UI={tr:{hp:"Can",start:"Ava başla",retreat:"Geri çekil",retry:"Tekrar dene",cont:"Devam",adv:"▲ İlerle",found:"İZ BULUNDU",dark:"KARANLIK",win:"ZAFER",fail:"AV KAÇTI",failT:"Av başarısız",hpS:"can",time:"süre",sound:"Ses açıkken oyna.",read:"OKU",exo:"Rituale Romanum · kovma duası",flash:"Parmağını sürükle: fener",clues:n=>`Feneri gezdir ve <b>3 iz</b> bul (${n}/3)`,hold:"Uzakta bir şey kıpırdadı… <b>feneri üstüne tut</b>",follow:"Peşinden git",stalk:t=>`Lamba söndüğünde yaklaşır. Işıktayken <b>${t} ile ona dokun</b>.`,draw:"Kırmızı tebeşirle <b>şeytan kapanını</b> çiz: parlayan noktadan başla, sırayla birleştir.",trapR:"KAPAN HAZIR",call:"Onu kapana çağır",trapped:"KAPANDA!",readO:"Parşömendeki duayı satır satır <b>oku</b>.",crack:"KAPAN KIRILIYOR",saltB:"Tuz serp",fixed:"ONARILDI",out:"ÇIKIYOR",burnH:"YANIYOR",hit:"İSABET",flee:"KAÇIYOR",stun:"SERSEMLEDİ",aimO:(g,w)=>`<b>${g}</b>: basılı tut, nişan al, bırak. ${w==="head"?"Kafaya":"Kalbe"} iki isabet.`,swipeO:(s,b)=>`Işıktayken <b>${s}</b> ile dokun, sersemleyince <b>${b}</b> ile boynunun üstünden yatay kaydır.`,stabO:b=>`Üstüne atıldığında halka daralır. Tam içine girince dokun: <b>${b}</b>.`,saltO:w=>`<b>${w}</b> üstüne parmağınla tuz serp.`,burnO:w=>`Çakmağı <b>yukarı kaydırarak</b> ${w} üzerine fırlat.`,smashO:(w,n)=>`Fenerle bul ve dokun: <b>${w}</b> (0/${n})`,smashN:(w,n,k)=>`Fenerle bul ve dokun: <b>${w}</b> (${k}/${n})`,killed:"AV TAMAM",exod:"KOVULDU",miss:"ISKA",heart:"KALBE!",head:"KAFAYA!"},
 en:{hp:"Health",start:"Start the hunt",retreat:"Fall back",retry:"Try again",cont:"Continue",adv:"▲ Advance",found:"CLUE FOUND",dark:"DARKNESS",win:"VICTORY",fail:"IT GOT AWAY",failT:"Hunt failed",hpS:"health",time:"time",sound:"Play with sound on.",read:"READ",exo:"Rituale Romanum · rite of exorcism",flash:"Drag your finger: flashlight",clues:n=>`Sweep the light and find <b>3 clues</b> (${n}/3)`,hold:"Something moved out there… <b>hold the light on it</b>",follow:"Go after it",stalk:t=>`It closes in when the lamp dies. While it's lit, <b>tap it with the ${t}</b>.`,draw:"Draw the <b>devil's trap</b> in red chalk: start at the glowing dot, connect in order.",trapR:"TRAP READY",call:"Call it into the trap",trapped:"TRAPPED!",readO:"<b>Read</b> the rite on the scroll, line by line.",crack:"THE TRAP IS BREAKING",saltB:"Throw salt",fixed:"REPAIRED",out:"IT'S LEAVING",burnH:"BURNING",hit:"HIT",flee:"FLEEING",stun:"STUNNED",aimO:(g,w)=>`<b>${g}</b>: hold, aim, release. Two hits to the ${w==="head"?"head":"heart"}.`,swipeO:(s,b)=>`While it's lit, tap it with <b>${s}</b>; once stunned, swipe the <b>${b}</b> across its neck.`,stabO:b=>`When it lunges the ring closes. Tap when it's inside: <b>${b}</b>.`,saltO:w=>`Drag your finger to salt <b>${w}</b>.`,burnO:w=>`<b>Flick the lighter up</b> onto ${w}.`,smashO:(w,n)=>`Find with the light and tap: <b>${w}</b> (0/${n})`,smashN:(w,n,k)=>`Find with the light and tap: <b>${w}</b> (${k}/${n})`,killed:"HUNT COMPLETE",exod:"EXORCISED",miss:"MISS",heart:"HEART!",head:"HEAD!"}};
let U=UI.tr;
function build(){ROOT=document.createElement("div");ROOT.id="hunt";ROOT.innerHTML=`<style>${CSS}</style><canvas id="h-c"></canvas>
<div class="top" id="h-top" hidden><span class="loc" id="h-loc"></span><span class="obj" id="h-obj"></span><span class="hp">${U.hp} <span class="b"><i id="h-hp" style="width:100%"></i></span></span></div>
<button class="quit" id="h-quit" aria-label="x">✕</button>
<div class="radio" id="h-radio"><b id="h-rwho"></b><span id="h-rtxt"></span></div>
<div class="toast" id="h-toast"><b></b><span id="h-ttxt"></span></div><div class="big" id="h-big"></div><div class="red" id="h-red"></div><div class="wht" id="h-wht"></div>
<div class="hint" id="h-hint" hidden></div><div class="hintt" id="h-hintt" hidden>${U.flash}</div><div class="prog" id="h-prog" hidden><i></i></div>
<svg class="xh" id="h-xh" viewBox="0 0 64 64"><g class="o" fill="none" stroke="#ffe3a6" stroke-width="2"><circle cx="32" cy="32" r="20"/><path d="M32 4v12M32 48v12M4 32h12M48 32h12"/></g><circle cx="32" cy="32" r="2.6" fill="#ffe3a6"/></svg>
<div class="acts" id="h-acts"></div>
<div class="scroll" id="h-scroll"><div class="paper"><h4>EXORCISMUS</h4><div class="sub">${U.exo}</div><div class="lines" id="h-lines"></div><div class="seal"><button class="oku" id="h-oku" disabled>${U.read}</button></div></div></div>
<div class="scr" id="h-intro" hidden><div class="bg" id="h-ibg"></div><span class="kick" id="h-ik"></span><h1 id="h-it"></h1><div class="letter"><span id="h-il"></span><small id="h-if"></small></div><p>${U.sound}</p><button class="pri" id="h-start">${U.start}</button></div>
<div class="scr" id="h-end" hidden><div class="bg" id="h-ebg"></div><span class="kick" id="h-ek"></span><h1 id="h-et"></h1><p id="h-ed"></p><div class="stats" id="h-es"></div><button class="pri rev" id="h-rev" hidden></button><button class="pri" id="h-again"></button><button class="ghost" id="h-back"></button></div>`;
 document.body.appendChild(ROOT);cv=$("c");ctx=cv.getContext("2d");dk=document.createElement("canvas");dctx=dk.getContext("2d");
 $("quit").onclick=()=>{if(confirmQuit())finish(false)};
 cv.addEventListener("pointerdown",pdown);cv.addEventListener("pointermove",pmove);addEventListener("pointerup",pup);addEventListener("pointercancel",pup);addEventListener("resize",resize);resize()}
let quitArm=0;function confirmQuit(){const now=Date.now();if(now-quitArm<2500)return true;quitArm=now;toast(LANG==="en"?"Tap ✕ again to abandon the hunt.":"Avı bırakmak için ✕'e tekrar dokun.","");return false}
/* ---------------- çizim ---------------- */
let W=0,H=0,DPR=1,VIG=null,GR=null;
function resize(){if(!ROOT)return;const RZ=OPT.rz||1;DPR=RZ>1?RZ:Math.min(2,devicePixelRatio||1);W=innerWidth/RZ;H=innerHeight/RZ;if(RZ>1){ROOT.style.cssText=`inset:auto;left:0;top:0;width:${W}px;height:${H}px;transform:scale(${RZ});transform-origin:0 0`;let st=document.getElementById("h-rzfix");if(!st){st=document.createElement("style");st.id="h-rzfix";document.head.appendChild(st)}const vw=W/100;st.textContent=`.big{font-size:${Math.max(22,Math.min(50,7.6*vw))}px!important}.scroll{width:${Math.min(94*vw,460)}px!important}.scr h1{font-size:${Math.max(30,Math.min(46,9*vw))}px!important}#hunt .toast{width:${Math.min(88*vw,380)}px!important}#hunt .prog{width:${Math.min(64*vw,260)}px!important}#hunt .letter{width:${Math.min(86*vw,360)}px!important}`}for(const c of [cv,dk]){c.width=W*DPR;c.height=H*DPR}
 VIG=document.createElement("canvas");VIG.width=W*DPR;VIG.height=H*DPR;const v=VIG.getContext("2d");const g=v.createRadialGradient(W*DPR/2,H*DPR*.48,Math.min(W,H)*DPR*.35,W*DPR/2,H*DPR*.5,Math.max(W,H)*DPR*.75);g.addColorStop(0,"#0000");g.addColorStop(1,"#000d");v.fillStyle=g;v.fillRect(0,0,VIG.width,VIG.height)}
function grain(){GR=document.createElement("canvas");GR.width=GR.height=256;const g=GR.getContext("2d"),d=g.createImageData(256,256);for(let i=0;i<d.data.length;i+=4){const v=Math.random()*255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}g.putImageData(d,0,0)}
const IM={};
const CAM={plate:"a",zoom:1,fx:.5,fy:.5,fade:1,shake:0,dark:.8,yoff:0};
const L={x:0,y:0,tx:0,ty:0,k:1,on:true,init:false};
let EXTRA=[],P=[],TRAP=null,BLACK=0,REDP=0,RAF=0,tm=0,last=0;
const D={pose:null,gx:384,gy:700,h:120,vis:0,shake:0,lift:0,breath:1,aura:0,tremble:0,smokeMouth:0,fire:0,flip:false};
function geo(){const s=Math.max(W/PW,H/PH)*CAM.zoom;const vw=W/s,vH=H/s;let cx=PW*CAM.fx,cy=PH*CAM.fy;cx=Math.max(vw/2,Math.min(PW-vw/2,cx));cy=Math.max(vH/2,Math.min(PH-vH/2,cy));return {s,ox:W/2-cx*s,oy:H/2-cy*s+(CAM.yoff||0)*H}}
let G={s:1,ox:0,oy:0};
const toS=(px,py)=>[G.ox+px*G.s,G.oy+py*G.s];
const toP=(x,y)=>[(x-G.ox)/G.s,(y-G.oy)/G.s];
function dbox(){const im=IM[D.pose];if(!im)return null;const hs=D.h*G.s,ws=hs*im.width/im.height;const [x,y]=toS(D.gx,D.gy-D.lift);return {x:x-ws/2,y:y-hs,w:ws,h:hs,cx:x,cy:y-hs*.55}}
function lightAt(x,y){let m=0;if(L.on&&L.init){const r=Math.min(W,H)*.3;m=Math.max(m,L.k*(1-Math.hypot(x-L.x,y-L.y)/r))}for(const e of EXTRA){const [ex,ey]=toS(e.px,e.py);m=Math.max(m,e.a*(1-Math.hypot(x-ex,y-ey)/(e.r*G.s)))}return Math.max(0,m)}
function spawn(o){P.push(Object.assign({vx:0,vy:0,life:1,max:1,r:4,col:"0,0,0",a:.6,grow:0,add:false},o))}
const TICK=new Set();
function frame(now){RAF=requestAnimationFrame(frame);let dt=Math.min(.05,(now-last)/1000);last=now;tm+=dt;if(!ROOT)return;
 if(!L.init){L.x=L.tx=W*.5;L.y=L.ty=H*.55;L.init=true}
 L.x+=(L.tx-L.x)*Math.min(1,dt*10);L.y+=(L.ty-L.y)*Math.min(1,dt*10);
 const sw=Math.sin(tm*1.3)*4,sw2=Math.cos(tm*1.1)*3;
 CAM.fx+=((.5+(L.x/W-.5)*.35)-CAM.fx)*Math.min(1,dt*2.5);G=geo();
 const sh=CAM.shake>0?(CAM.shake-=dt,CAM.shake*18):0,sx=(Math.random()-.5)*sh,sy=(Math.random()-.5)*sh;
 ctx.setTransform(DPR,0,0,DPR,0,0);ctx.fillStyle="#000";ctx.fillRect(0,0,W,H);ctx.save();ctx.translate(sx,sy);
 const im=IM[CAM.plate];if(im)ctx.drawImage(im,G.ox,G.oy,PW*G.s,PH*G.s);
 ctx.globalCompositeOperation="screen";for(let i=0;i<3;i++){const fx=((tm*8*(i+1)+i*300)%(W+600))-300,fy=H*(.45+i*.15);const g=ctx.createRadialGradient(fx,fy,0,fx,fy,260);g.addColorStop(0,"rgba(140,170,190,.07)");g.addColorStop(1,"#0000");ctx.fillStyle=g;ctx.fillRect(fx-260,fy-260,520,520)}ctx.globalCompositeOperation="source-over";
 if(TRAP)drawTrap();
 if(D.pose&&D.vis>0&&IM[D.pose]){const b=dbox(),im2=IM[D.pose];const br=1+Math.sin(tm*2.4)*.012*D.breath,tr=D.tremble?Math.sin(tm*47)*D.tremble:0,jx=(D.shake>0?(Math.random()-.5)*D.shake*30:0)+tr*6;if(D.shake>0)D.shake-=dt;
  ctx.globalAlpha=D.vis*.55;ctx.fillStyle="#000";ctx.beginPath();ctx.ellipse(b.cx,b.y+b.h+D.lift*G.s,b.w*.38,b.w*.09,0,0,7);ctx.fill();
  ctx.globalAlpha=D.vis;ctx.save();ctx.translate(b.cx+jx,b.y+b.h);ctx.rotate(Math.sin(tm*.9)*.008+tr*.02);ctx.scale(D.flip?-1:1,br);ctx.drawImage(im2,-b.w/2,-b.h,b.w,b.h);ctx.restore();ctx.globalAlpha=1;
  if(D.aura>0&&Math.random()<D.aura*dt*30)spawn({px:D.gx+(Math.random()-.5)*D.h*.35,py:D.gy-D.lift-D.h*(.2+Math.random()*.7),vx:(Math.random()-.5)*8,vy:-20-Math.random()*20,life:1.6,max:1.6,r:D.h*.05,grow:D.h*.06,a:.35*D.vis});
  if(D.smokeMouth>0)for(let i=0;i<3;i++)spawn({px:D.gx+(Math.random()-.5)*D.h*.04,py:D.gy-D.lift-D.h*.86,vx:(Math.random()-.5)*30,vy:-160-Math.random()*120,life:1.8,max:1.8,r:D.h*.03,grow:D.h*.12,a:.75*D.smokeMouth});
  if(D.fire>0)for(let i=0;i<4;i++)spawn({px:D.gx+(Math.random()-.5)*D.h*.3,py:D.gy-D.h*Math.random()*.9,vx:(Math.random()-.5)*20,vy:-90-Math.random()*90,life:.7,max:.7,r:D.h*.04,grow:D.h*.05,a:.9*D.fire,add:true,col:Math.random()<.5?"255,140,40":"255,200,90"})}
 for(let i=P.length-1;i>=0;i--){const p=P[i];p.life-=dt;if(p.life<=0){P.splice(i,1);continue}p.px+=p.vx*dt;p.py+=p.vy*dt;if(p.g)p.vy+=p.g*dt;p.r+=p.grow*dt;
  const [x,y]=toS(p.px,p.py),k=p.life/p.max;ctx.globalAlpha=p.a*Math.min(1,k*1.5);if(p.add)ctx.globalCompositeOperation="lighter";
  if(p.dot){ctx.fillStyle=`rgb(${p.col})`;ctx.fillRect(x,y,p.r*G.s,p.r*G.s)}else{const rr=Math.max(.5,p.r*G.s);const g=ctx.createRadialGradient(x,y,0,x,y,rr);g.addColorStop(0,`rgba(${p.col},1)`);g.addColorStop(1,`rgba(${p.col},0)`);ctx.fillStyle=g;ctx.fillRect(x-rr,y-rr,rr*2,rr*2)}
  ctx.globalCompositeOperation="source-over";ctx.globalAlpha=1}
 dctx.setTransform(DPR,0,0,DPR,0,0);dctx.globalCompositeOperation="source-over";dctx.clearRect(0,0,W,H);dctx.fillStyle=`rgba(1,3,8,${Math.min(.985,CAM.dark+BLACK*.2)})`;dctx.fillRect(0,0,W,H);dctx.globalCompositeOperation="destination-out";
 const fl=L.on&&BLACK<.5;if(fl){const r=Math.min(W,H)*.3*(1+Math.sin(tm*17)*.01),lx=L.x+sw,ly=L.y+sw2;const g=dctx.createRadialGradient(lx,ly,0,lx,ly,r);g.addColorStop(0,`rgba(0,0,0,${L.k})`);g.addColorStop(.55,`rgba(0,0,0,${L.k*.85})`);g.addColorStop(1,"#0000");dctx.fillStyle=g;dctx.fillRect(lx-r,ly-r,r*2,r*2)}
 if(BLACK<.5)for(const e of EXTRA){const [ex,ey]=toS(e.px,e.py),r=e.r*G.s;const g=dctx.createRadialGradient(ex,ey,0,ex,ey,r);g.addColorStop(0,`rgba(0,0,0,${e.a})`);g.addColorStop(1,"#0000");dctx.fillStyle=g;dctx.fillRect(ex-r,ey-r,r*2,r*2)}
 ctx.drawImage(dk,0,0,W,H);
 if(fl){ctx.globalCompositeOperation="lighter";const r=Math.min(W,H)*.32;const g=ctx.createRadialGradient(L.x+sw,L.y+sw2,0,L.x+sw,L.y+sw2,r);g.addColorStop(0,`rgba(255,214,160,${.12*L.k})`);g.addColorStop(1,"#0000");ctx.fillStyle=g;ctx.fillRect(L.x-r,L.y-r,r*2,r*2);ctx.globalCompositeOperation="source-over"}
 if(REDP>0){REDP-=dt;ctx.fillStyle=`rgba(120,0,0,${Math.min(.35,REDP*.5)})`;ctx.fillRect(0,0,W,H)}
 ctx.restore();
 for(const f of OVER)f(ctx);
 if(TRAP&&TRAP.guide)drawGuide();
 ctx.drawImage(VIG,0,0,W,H);
 if(GR){ctx.globalAlpha=.07;const gx=Math.random()*256,gy=Math.random()*256;ctx.fillStyle=ctx.createPattern(GR,"repeat");ctx.save();ctx.translate(-gx,-gy);ctx.fillRect(gx,gy,W,H);ctx.restore();ctx.globalAlpha=1}
 if(CAM.fade>0){ctx.fillStyle=`rgba(0,0,0,${CAM.fade})`;ctx.fillRect(0,0,W,H)}
 for(const f of TICK)f(dt)}
const OVER=new Set();/* ekran üstü çizimler (halka, boyun çizgisi, noktalar) */
function drawGuide(){const t=TRAP,pts=t.pts.map(p=>toS(p[0],p[1]));ctx.save();ctx.lineCap="round";ctx.strokeStyle="rgba(255,90,55,.9)";ctx.shadowColor="#ff3a1a";ctx.shadowBlur=12;ctx.lineWidth=3;
 for(const [a,b] of t.segs){ctx.beginPath();ctx.moveTo(pts[a][0],pts[a][1]);ctx.lineTo(pts[b][0],pts[b][1]);ctx.stroke()}
 if(t.drag){ctx.beginPath();ctx.moveTo(pts[t.drag.from][0],pts[t.drag.from][1]);ctx.lineTo(t.drag.x,t.drag.y);ctx.stroke()}ctx.shadowBlur=0;
 if(t.segs.length<5)t.pts.forEach((p,i)=>{const [x,y]=pts[i];const on=i===(t.started?t.order[t.segs.length+1]:t.order[0]);ctx.fillStyle=on?`rgba(255,230,180,${.65+.35*Math.sin(tm*6)})`:"rgba(255,230,180,.55)";ctx.beginPath();ctx.arc(x,y,on?10:6,0,7);ctx.fill();if(on){ctx.strokeStyle="rgba(255,230,180,.55)";ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y,17+6*Math.sin(tm*6),0,7);ctx.stroke()}});ctx.restore()}
function drawTrap(){const t=TRAP,pts=t.pts.map(p=>toS(p[0],p[1]));ctx.save();ctx.lineCap="round";ctx.lineJoin="round";const glow=t.glow;ctx.shadowColor=`rgba(255,60,30,${.8*glow})`;ctx.shadowBlur=18*glow;
 ctx.strokeStyle=`rgba(${glow>.2?"255,90,50":"200,40,30"},${.35+.6*Math.min(1,glow+.3)})`;ctx.lineWidth=Math.max(2,2.4*G.s);
 for(const [a,b] of t.segs){ctx.beginPath();ctx.moveTo(pts[a][0],pts[a][1]);ctx.lineTo(pts[b][0],pts[b][1]);ctx.stroke()}
 if(t.circle>0){const [cx,cy]=toS(t.cx,t.cy),a0=-Math.PI/2;for(const k of [1,.86]){ctx.beginPath();const end=a0+Math.PI*2*t.circle;for(let i=0;i<=80;i++){const a=a0+(end-a0)*i/80;if(t.crack){const aa=((a%(Math.PI*2))+Math.PI*2)%(Math.PI*2);if(aa>t.crack[0]&&aa<t.crack[1]){ctx.moveTo(cx+t.rx*k*G.s*1.18*Math.cos(a),cy+t.ry*k*G.s*1.18*Math.sin(a));continue}}const x=cx+t.rx*k*G.s*1.18*Math.cos(a),y=cy+t.ry*k*G.s*1.18*Math.sin(a);i?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.stroke()}}
 ctx.restore()}

/* ---------------- arayüz yardımcıları ---------------- */
let TOKEN=0,RES=false,FINR=false;const alive=t=>t===TOKEN&&!!ROOT;
const DEAD="__dead__";
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const until=(fn,tok)=>new Promise(res=>{const f=()=>{if(!alive(tok)){TICK.delete(f);return}if(fn()){TICK.delete(f);res()}};TICK.add(f)});
const tween=(get,set,to,ms)=>new Promise(r=>{const f0=get(),t0=performance.now();const st=()=>{const k=Math.min(1,(performance.now()-t0)/ms),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;set(f0+(to-f0)*e);k<1?requestAnimationFrame(st):r()};st()});
let rT=0;
function line(key,common){const src=common?C[key]:((OVR&&OVR.V&&OVR.V[key])||(S0.V&&S0.V[key]));if(!src)return null;return {kind:src[0],text:tx(src[1]),src:voSrc(key,common)}}
async function say(key,common,ms){const l=line(key,common);if(!l||!ROOT)return;const r=$("radio");r.className="radio on "+(l.kind==="demon"?"demon":l.kind==="man"?"man":l.kind==="chant"?"chant":"");
 $("rwho").textContent=l.kind==="demon"?tx(S0.n).toLocaleUpperCase(LANG==="en"?"en":"tr"):l.kind==="man"?tx(S0.manN||{tr:"KURBAN",en:"VICTIM"}):l.kind==="chant"?(LANG==="en"?"YOU":"SEN"):(LANG==="en"?"RADIO · PARTNER":"TELSİZ · ORTAĞIN");
 $("rtxt").textContent=l.text;if(l.kind==="radio")SFX.radio();clearTimeout(rT);const p=playVO(l.src);
 const done=()=>{rT=setTimeout(()=>{if(ROOT)r.classList.remove("on")},ms||1200)};p.then(done);return p}
function sayText(kind,text,src){const r=$("radio");r.className="radio on "+(kind==="demon"?"demon":"chant");$("rwho").textContent=kind==="demon"?tx(S0.n).toLocaleUpperCase(LANG==="en"?"en":"tr"):(LANG==="en"?"YOU":"SEN");$("rtxt").textContent=text;clearTimeout(rT);const p=playVO(src);p.then(()=>{rT=setTimeout(()=>{if(ROOT)r.classList.remove("on")},1200)});return p}
let tT=0;function toast(t,head){if(!ROOT)return;$("toast").querySelector("b").textContent=head===undefined?U.found:head;$("ttxt").textContent=t;$("toast").classList.add("on");clearTimeout(tT);tT=setTimeout(()=>{if(ROOT)$("toast").classList.remove("on")},3000)}
let bT=0;function big(t,ms){if(!ROOT)return;const b=$("big");b.textContent=t;b.classList.add("on");clearTimeout(bT);bT=setTimeout(()=>{if(ROOT)b.classList.remove("on")},ms||1400)}
const cap1=t=>t.replace(/^(<b>)?(\S)/,(m,b,c)=>(b||"")+c.toLocaleUpperCase(LANG==="en"?"en":"tr"));const obj=t=>{if(ROOT)$("obj").innerHTML=cap1(t)};const loc=t=>{if(ROOT)$("loc").textContent=t};
const TOOLC={water:"#9fd5f0",salt:"#f4f1e6",flare:"#ff7a4a",silver:"#d8dde6",iron:"#9aa0a8",blood:"#a0141e",borax:"#e8f0ff",fire:"#ffb040",lamb:"#a0141e",gold:"#e2b864",bronze:"#c08040",brass:"#d0a050"};
function acts(list){if(!ROOT)return;const a=$("acts");a.replaceChildren();(list||[]).forEach(b=>{const e=document.createElement("button");e.className="btn "+(b.cls||"");e.innerHTML=b.html;e.onclick=ev=>{ev.stopPropagation();au();b.fn(e)};a.appendChild(e)})}
const ST={hp:100,used:0,t0:0};
function hp(d){ST.hp=Math.max(0,Math.min(100,ST.hp+d));if(ROOT)$("hp").style.width=ST.hp+"%"}
function red(){const r=$("red");r.classList.add("on");setTimeout(()=>{if(ROOT)r.classList.remove("on")},80);REDP=.8}
async function blackout(ms){BLACK=1;SFX.flick();L.k=0;await wait(ms);BLACK=0;L.k=1;SFX.flick()}
async function travel(plate,cfg){SFX.whoosh();const st=setInterval(SFX.step,380);SFX.step();
 await Promise.all([tween(()=>CAM.zoom,v=>CAM.zoom=v,1.45,900),tween(()=>CAM.fade,v=>CAM.fade=v,1,900)]);clearInterval(st);
 CAM.plate=plate;Object.assign(CAM,cfg||{});CAM.zoom=1.15;P.length=0;EXTRA=[];D.vis=0;
 await Promise.all([tween(()=>CAM.zoom,v=>CAM.zoom=v,1,1100),tween(()=>CAM.fade,v=>CAM.fade=v,0,900)])}
function puff(px,py,n,size,col){for(let i=0;i<n;i++)spawn({px:px+(Math.random()-.5)*size,py:py-Math.random()*size*1.4,vx:(Math.random()-.5)*60,vy:-30-Math.random()*70,life:1.2+Math.random()*.8,max:2,r:size*.12,grow:size*.35,a:.8,col:col||"6,4,6"})}
function sparks(px,py,n,col,spd){for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,v=(.3+Math.random())*(spd||200);spawn({px,py,vx:Math.cos(a)*v,vy:Math.sin(a)*v-80,g:420,life:.5+Math.random()*.6,max:1,r:2.2,dot:1,a:1,add:true,col:col||"255,170,90"})}}
const hexRGB=h=>{const n=parseInt(h.slice(1),16);return `${n>>16&255},${n>>8&255},${n&255}`};
const btnGo=()=>new Promise(r=>acts([{cls:"go",html:U.adv,fn:()=>{acts([]);r()}}]));
/* giriş */
const sc=e=>{const R=OPT.rz||1;return R>1?{clientX:e.clientX/R,clientY:e.clientY/R,pointerId:e.pointerId}:e};let PTR=null;const TAPS=new Set(),DRAGS=new Set();
function pdown(e){e=sc(e);au();L.tx=L.x=e.clientX;L.ty=L.y=e.clientY;PTR={x:e.clientX,y:e.clientY,t:performance.now()};try{cv.setPointerCapture(e.pointerId)}catch(_){}$("hint").hidden=true;$("hintt").hidden=true;DRAGS.forEach(f=>f("down",e.clientX,e.clientY))}
function pmove(e){e=sc(e);if(!PTR)return;L.tx=e.clientX;L.ty=e.clientY;DRAGS.forEach(f=>f("move",e.clientX,e.clientY))}
function pup(e){e=sc(e);if(!PTR||!ROOT)return;const p=PTR;PTR=null;DRAGS.forEach(f=>f("up",e.clientX,e.clientY));if(performance.now()-p.t<320&&Math.hypot(e.clientX-p.x,e.clientY-p.y)<16)TAPS.forEach(f=>f(e.clientX,e.clientY))}
function onCreature(x,y,pad){const b=dbox();if(!b||!D.vis)return false;pad=pad||.15;return x>b.x+b.w*pad&&x<b.x+b.w*(1-pad)&&y>b.y&&y<b.y+b.h}
function hurt(n){SFX.scream();red();CAM.shake=.6;buzz([80,40,120]);hp(-n)}

/* ---------------- ortak sahneler ---------------- */
const POSE=k=>{if(IM[k])return k;const m={stand:"walk",lunge:"attack",rage:"attack",lurk:"weak",trap:"weak",exo:"dead",free:"dead",walk:"stand",attack:"lunge",weak:"lurk",dead:"exo"};return IM[m[k]]?m[k]:(IM.walk?"walk":"stand")};
async function scExplore(tok,plate,locT){CAM.plate=plate;CAM.dark=.8;CAM.zoom=1.25;CAM.fade=1;CAM.yoff=0;loc(locT);obj(U.clues(0));EXTRA=[{px:390,py:330,r:330,a:.28}];
 await Promise.all([tween(()=>CAM.fade,v=>CAM.fade=v,0,1600),tween(()=>CAM.zoom,v=>CAM.zoom=v,1,2600)]);if(!alive(tok))throw DEAD;
 say("arrive");$("hint").hidden=false;$("hintt").hidden=false;
 const CL=S0.clues.map(c=>Object.assign({},c));let found=0;const dw=CL.map(()=>0);
 const tick=dt=>{if(!alive(tok)){TICK.delete(tick);return}CL.forEach((c,i)=>{if(c.done)return;const [x,y]=toS(c.p[0],c.p[1]);if(Math.hypot(x-L.x,y-L.y)<Math.min(W,H)*.13){dw[i]+=dt;if(Math.random()<.3)spawn({px:c.p[0]+(Math.random()-.5)*30,py:c.p[1]+(Math.random()-.5)*20,vy:-25,life:.8,max:.8,r:2,dot:1,a:.9,add:true,col:"255,220,140"});
   if(dw[i]>.9){c.done=true;found++;SFX.clue();sparks(c.p[0],c.p[1],24,"255,220,140",120);toast(tx(c.t));const k="clue"+(i+1);setTimeout(()=>{if(alive(tok))say(k)},900);obj(U.clues(found));buzz(20)}}else dw[i]=Math.max(0,dw[i]-dt)})};
 /* ipucu: uzun süre bulunamazsa hafif parıltı */
 const hintT=dt=>{if(!alive(tok)){TICK.delete(hintT);return}CL.forEach(c=>{if(!c.done&&Math.random()<dt*.6)spawn({px:c.p[0]+(Math.random()-.5)*20,py:c.p[1],vy:-15,life:1,max:1,r:1.6,dot:1,a:.5,add:true,col:"255,230,170"})})};
 TICK.add(tick);TICK.add(hintT);await until(()=>found>=3,tok);TICK.delete(tick);TICK.delete(hintT);await wait(3800);if(!alive(tok))throw DEAD}
async function scReveal(tok,pose){SFX.heart();D.pose=POSE(pose||"walk");D.gx=388;D.gy=760;D.h=112;D.vis=1;D.aura=S0.dem?.4:.15;D.flip=false;obj(U.hold);say("spot",1);
 const hb=setInterval(SFX.heart,1100);await until(()=>{const b=dbox();return b&&lightAt(b.cx,b.cy)>.45},tok);clearInterval(hb);if(!alive(tok))throw DEAD;
 SFX.sting();CAM.shake=.25;buzz([30,30,60]);await wait(500);await say("reveal");if(!alive(tok))throw DEAD;await wait(300);
 await blackout(260);puff(D.gx,D.gy,18,90);D.vis=0;D.aura=0;await wait(500);await say("follow",1);obj(U.follow);await btnGo();if(!alive(tok))throw DEAD}
/* takip: lamba sönünce yaklaşır, ışıkta araçla 2 isabet */
async function scStalk(tok){loc(tx(S0.locB));EXTRA=[{px:382,py:600,r:300,a:.5}];const LAMP=EXTRA[0];const tool=S0.tool||"flare",tn=tx(S0.toolN),col=TOOLC[tool]||"#fff";
 obj(U.stalk(tn));say("stalk");let ammo=3;
 const btn=()=>acts([{cls:"sel",html:`<span class="ico" style="background:${col};color:${col}"></span>${tn} <small>×${ammo}</small>`,fn:()=>{}}]);btn();
 const POS=[{gx:392,gy:770,h:150,pose:"walk"},{gx:430,gy:940,h:340,pose:"walk"},{gx:385,gy:1180,h:690,pose:"attack"}];
 let idx=0,hits=0,busy=false,flickT=3.4;const place=i=>{const p=POS[i];Object.assign(D,{gx:p.gx,gy:p.gy,h:p.h,pose:POSE(p.pose),vis:1,aura:S0.dem?.5:.15,lift:0,flip:i===1})};
 await wait(1200);if(!alive(tok))throw DEAD;place(0);puff(D.gx,D.gy,10,120);SFX.hiss();
 const lampT=()=>{if(!alive(tok)){TICK.delete(lampT);return}LAMP.a=.5*(.85+.15*Math.sin(tm*23)*Math.sin(tm*7))};TICK.add(lampT);
 const hb=setInterval(()=>{if(idx>=1)SFX.heart()},800);
 const hit=async b=>{busy=true;ammo--;ST.used++;btn();SFX.whoosh();
  const c2=hexRGB(col);for(let i=0;i<40;i++)spawn({px:D.gx+(Math.random()-.5)*D.h*.3,py:D.gy-D.h*(.4+Math.random()*.5),vx:(Math.random()-.5)*160,vy:-60-Math.random()*120,g:200,life:.7,max:.7,r:2.4,dot:1,a:1,add:true,col:c2});
  if(tool==="flare"||tool==="fire"){SFX.boom();EXTRA.push({px:D.gx,py:D.gy-D.h*.5,r:320,a:.9});setTimeout(()=>EXTRA.pop(),500)}else if(tool==="salt"){SFX.shot();SFX.salt()}else{SFX.glass();SFX.sizzle()}
  SFX.scream();puff(D.gx,D.gy-D.h*.3,14,D.h*.5,"200,210,220");D.pose=POSE("weak");D.shake=.5;CAM.shake=.3;buzz(60);hits++;big(hits>=2?U.flee:(tool==="water"||tool==="fire"?U.burnH:U.hit),1000);await wait(750);if(!alive(tok))return;
  puff(D.gx,D.gy,20,D.h*.6);D.vis=0;D.aura=0;await wait(300);idx=0;
  if(hits<2){await wait(900);if(!alive(tok))return;place(0);puff(D.gx,D.gy,10,120);SFX.hiss();flickT=2.6;if(ammo<=0){ammo=2;btn();say("refill",1)}}
  busy=false};
 const tap=(x,y)=>{if(busy||!D.vis||!onCreature(x,y))return;const b=dbox();if(lightAt(b.cx,b.cy)<.3){toast(tx(C.dark[1]),U.dark);return}hit(b)};TAPS.add(tap);
 let failed=false;
 const loop=async dt=>{if(!alive(tok)){TICK.delete(loop);return}if(busy||!D.vis||hits>=2)return;flickT-=dt;
  if(flickT<.6&&flickT+dt>=.6){SFX.flick();LAMP.a=.15}
  if(flickT<=0){flickT=99;busy=true;await blackout(idx>=1?320:420);if(!alive(tok))return;
   if(idx<2){idx++;place(idx);SFX.step();if(idx===2){SFX.roar();say("close",1)}busy=false;flickT=idx===2?1.9:2.8}
   else{D.pose=POSE("attack");D.gx=384;D.gy=1376;D.h=1250;D.vis=1;hurt(34);await wait(650);if(!alive(tok))return;await blackout(380);D.vis=0;idx=0;
    if(ST.hp<=0){failed=true;return}say("hurt",1);await wait(1200);if(!alive(tok))return;place(0);puff(D.gx,D.gy,10,120);busy=false;flickT=3}}};
 TICK.add(loop);await until(()=>(hits>=2&&!busy)||failed,tok);TICK.delete(loop);TICK.delete(lampT);TAPS.delete(tap);clearInterval(hb);if(!alive(tok))throw DEAD;acts([]);
 if(failed)throw "fail";
 LAMP.a=.5;await say("taunt");await wait(400)}

/* ---------------- finaller ---------------- */
function ringOver(get){const f=c=>{const r=get();if(!r)return;c.save();c.strokeStyle=r.col||"rgba(255,230,180,.9)";c.lineWidth=3;c.shadowColor="#ff3a1a";c.shadowBlur=12;c.beginPath();c.arc(r.x,r.y,r.r,0,7);c.stroke();c.lineWidth=2;c.strokeStyle="rgba(255,255,255,.5)";c.beginPath();c.arc(r.x,r.y,r.in,0,7);c.stroke();c.restore()};OVER.add(f);return f}
async function finAim(tok){const F=S0.fin,gn=tx(F.gunN),head=F.wp==="head";obj(U.aimO(gn,F.wp));say("fin");let hits=0,failed=false,busy=false;
 acts([{cls:"sel",html:`<span class="ico" style="background:#d8dde6;color:#d8dde6"></span>${gn}`,fn:()=>{}}]);
 const reset=()=>Object.assign(D,{pose:POSE("walk"),gx:384,gy:800,h:200,vis:1,lift:0,flip:false});reset();puff(D.gx,D.gy,10,120);EXTRA=[{px:384,py:700,r:340,a:.45}];
 let aim=null;const xh=$("xh");const wpS=()=>{const b=dbox();return b?[b.cx,b.y+b.h*(head?.1:.33)]:null};
 const aimPos=(fx,fy)=>{let x=fx,y=fy-70,lock=false;const w=wpS();if(w){const d=Math.hypot(w[0]-x,w[1]-y),R0=Math.max(46,W*.12);if(d<R0){lock=true;const k=Math.min(1,1.2-d/R0);x+=(w[0]-x)*k;y+=(w[1]-y)*k}}return {x,y,lock}};
 const show=a=>{xh.style.left=a.x+"px";xh.style.top=a.y+"px";xh.classList.add("on");if(a.lock&&!xh.classList.contains("lock"))SFX.lock();xh.classList.toggle("lock",a.lock)};
 const drag=(ev,x,y)=>{if(busy||failed)return;if(ev==="down"){aim=aimPos(x,y);show(aim)}else if(ev==="move"&&aim){aim=aimPos(x,y);show(aim)}else if(ev==="up"&&aim){const a=aimPos(x,y);aim=null;xh.classList.remove("on");fire(a)}};
 const fire=async a=>{SFX.shot();CAM.shake=.15;buzz(30);EXTRA.push({px:384,py:1300,r:400,a:.6});setTimeout(()=>EXTRA.pop(),80);
  if(a.lock){hits++;const [px,py]=toP(a.x,a.y);sparks(px,py,30,"160,10,20",220);D.pose=POSE("weak");D.shake=.6;SFX.scream();big(head?U.head:U.heart,900);busy=true;D.gy=Math.max(780,D.gy-90);D.h=Math.max(170,D.h-150);await wait(700);busy=false;if(hits<(F.need||2)&&alive(tok))D.pose=POSE("walk")}
  else if(onCreature(a.x,a.y)){const [px,py]=toP(a.x,a.y);sparks(px,py,10,"255,170,90",120);toast(tx(C.again[1]),U.miss);D.shake=.3}else toast(tx(C.again[1]),U.miss)};
 DRAGS.add(drag);
 const adv=async dt=>{if(!alive(tok)){TICK.delete(adv);return}if(busy||failed||hits>=(F.need||2))return;D.gy+=dt*55;D.h+=dt*95;if(Math.random()<dt*2)SFX.step();
  if(D.h>620){busy=true;D.pose=POSE("attack");D.gy=1376;D.h=1250;hurt(30);await wait(700);if(!alive(tok))return;await blackout(300);if(ST.hp<=0){failed=true;return}say("hurt",1);reset();busy=false}};
 TICK.add(adv);await until(()=>hits>=(F.need||2)||failed,tok);TICK.delete(adv);DRAGS.delete(drag);xh.classList.remove("on");acts([]);if(failed)throw "fail"}
async function finSwipe(tok){const F=S0.fin,sn=tx(F.stunN),bn=tx(F.bladeN);obj(U.swipeO(sn,bn));say("fin");let failed=false,done=false,stunned=0,busy=false;
 const reset=()=>Object.assign(D,{pose:POSE("walk"),gx:384,gy:820,h:240,vis:1,flip:false});reset();EXTRA=[{px:384,py:700,r:340,a:.45}];
 acts([{cls:"sel",html:`<span class="ico" style="background:#a0141e;color:#a0141e"></span>${sn}`,fn:()=>{}}]);
 const neck=c=>{if(stunned<=0)return;const b=dbox();if(!b)return;const y=b.y+b.h*.18;c.save();c.setLineDash([14,10]);c.strokeStyle=`rgba(255,221,136,${.6+.4*Math.sin(tm*12)})`;c.lineWidth=4;c.shadowColor="#ff4400";c.shadowBlur=10;c.beginPath();c.moveTo(b.cx-b.w*.32,y);c.lineTo(b.cx+b.w*.32,y);c.stroke();c.restore()};OVER.add(neck);
 const tap=(x,y)=>{if(busy||stunned>0||!onCreature(x,y))return;const b=dbox();if(lightAt(b.cx,b.cy)<.25){toast(tx(C.dark[1]),U.dark);return}SFX.stab();sparks(...toP(x,y),24,"160,10,20",150);D.pose=POSE("weak");D.shake=.4;stunned=3.6;big(U.stun,900);
  acts([{cls:"hot",html:`<span class="ico" style="background:#c9ccd2;color:#c9ccd2"></span>${bn}`,fn:()=>{}}])};TAPS.add(tap);
 let sw=null;const drag=(ev,x,y)=>{if(stunned<=0){sw=null;return}if(ev==="down")sw={x0:x,y0:y,xs:[x],ys:[y]};else if(ev==="move"&&sw){sw.xs.push(x);sw.ys.push(y);check()}else if(ev==="up"&&sw){check(true);sw=null}};
 const check=(end)=>{if(!sw||done)return;const b=dbox();if(!b)return;const span=Math.max(...sw.xs)-Math.min(...sw.xs);const y=b.y+b.h*.18;const near=sw.ys.some(v=>Math.abs(v-y)<Math.max(50,b.h*.12));if(span>Math.max(120,b.w*.5)&&near&&Math.min(...sw.xs)<b.cx&&Math.max(...sw.xs)>b.cx){done=true;SFX.slash();buzz(40)}else if(end&&span>60)toast(tx(C.again[1]),U.miss)};DRAGS.add(drag);
 const loop=async dt=>{if(!alive(tok)){TICK.delete(loop);return}if(done||failed||busy)return;if(stunned>0){stunned-=dt;if(stunned<=0){D.pose=POSE("walk");acts([{cls:"sel",html:`<span class="ico" style="background:#a0141e;color:#a0141e"></span>${sn}`,fn:()=>{}}]);SFX.roar()}return}
  D.gy+=dt*45;D.h+=dt*80;if(D.h>640){busy=true;D.pose=POSE("attack");D.gy=1376;D.h=1250;hurt(30);await wait(700);if(!alive(tok))return;await blackout(300);if(ST.hp<=0){failed=true;return}say("hurt",1);reset();busy=false}};
 TICK.add(loop);await until(()=>done||failed,tok);TICK.delete(loop);TAPS.delete(tap);DRAGS.delete(drag);OVER.delete(neck);acts([]);if(failed)throw "fail";
 const b=dbox();const [px,py]=toP(b.cx,b.y+b.h*.18);sparks(px,py,60,"160,10,20",300);puff(px,py,10,60,"60,0,0");CAM.shake=.4}
async function finStab(tok){const F=S0.fin,bn=tx(F.bladeN);obj(U.stabO(bn));say("fin");let failed=false,done=false,phase=0,busy=false,R=null;
 acts([{cls:"sel",html:`<span class="ico" style="background:#e2b864;color:#e2b864"></span>${bn}`,fn:()=>{}}]);EXTRA=[{px:384,py:700,r:340,a:.45}];
 const ring=ringOver(()=>R);window.__hR=()=>R;
 const lunge=async()=>{busy=true;Object.assign(D,{pose:POSE(S0.fin.feed?"weak":"walk"),gx:384,gy:800,h:230,vis:1,flip:false});puff(D.gx,D.gy,10,120);await wait(900+Math.random()*900);if(!alive(tok))return;
  D.pose=POSE("attack");SFX.roar();const t0=performance.now(),dur=1700;busy=false;phase=1;
  const st=()=>{if(!alive(tok)||done||phase!==1)return;const k=Math.min(1,(performance.now()-t0)/dur);D.gy=800+k*420;D.h=230+k*620;const b=dbox();R={x:b.cx,y:b.y+b.h*.33,r:Math.max(30,150*(1-k)+30),in:44,col:k>.55&&k<.92?"rgba(120,255,160,.95)":"rgba(255,230,180,.9)",k};if(k<1)requestAnimationFrame(st);else miss()};st()};
 const miss=async()=>{if(phase!==1)return;phase=0;R=null;busy=true;D.gy=1376;D.h=1250;hurt(28);await wait(700);if(!alive(tok))return;await blackout(300);if(ST.hp<=0){failed=true;return}say("again",1);await wait(600);lunge()};
 const tap=(x,y)=>{if(phase!==1||!R)return;if(R.k>.55&&R.k<.92){phase=2;done=true;R=null;SFX.stab();buzz([40,30,80]);const b=dbox();sparks(...toP(b.cx,b.y+b.h*.33),50,"160,10,20",260);D.pose=POSE("weak");D.shake=1;CAM.shake=.5}else miss()};TAPS.add(tap);
 lunge();await until(()=>done||failed,tok);TAPS.delete(tap);OVER.delete(ring);acts([]);if(failed)throw "fail";await wait(500)}
async function finBurn(tok){const F=S0.fin,what=tx(F.what);let failed=false;EXTRA=[{px:384,py:700,r:340,a:.45}];const spot=F.spot||[384,1060];
 if(F.salt){obj(U.saltO(what));say("saltgo",1);let prog=0,busy=false;const pg=$("prog");pg.hidden=false;
  const hot=c=>{const [x,y]=toS(spot[0],spot[1]);c.save();c.strokeStyle=`rgba(255,230,180,${.4+.3*Math.sin(tm*5)})`;c.lineWidth=2;c.setLineDash([8,8]);c.beginPath();c.ellipse(x,y,110*G.s,45*G.s,0,0,7);c.stroke();c.restore()};OVER.add(hot);
  let ghostT=3,ghost=false;
  const drag=(ev,x,y)=>{if(ev==="down"||ev==="move"){const [px,py]=toP(x,y);if(Math.abs(px-spot[0])<130&&Math.abs(py-spot[1])<60&&!ghost){sprayOn(true);prog=Math.min(1,prog+.012);pg.firstChild.style.width=prog*100+"%";if(Math.random()<.6)spawn({px:px+(Math.random()-.5)*20,py:py-10,vy:60,g:300,life:.5,max:.5,r:1.6,dot:1,a:1,col:"245,245,240"})}else sprayOn(false)}else sprayOn(false)};DRAGS.add(drag);
  const tap=(x,y)=>{if(!ghost||!onCreature(x,y))return;SFX.shot();SFX.salt();sparks(...toP(x,y),30,"245,245,240",200);SFX.scream();puff(D.gx,D.gy,18,D.h*.5,"200,210,220");D.vis=0;ghost=false;ghostT=3+Math.random()*2};TAPS.add(tap);
  const loop=async dt=>{if(!alive(tok)){TICK.delete(loop);return}if(busy||prog>=1)return;if(!ghost){ghostT-=dt;if(ghostT<=0){ghost=true;sprayOn(false);Object.assign(D,{pose:POSE("attack"),gx:300+Math.random()*170,gy:980,h:480,vis:1});SFX.hiss();puff(D.gx,D.gy,10,120);D.t0=tm}}
   else if(tm-D.t0>1.9){busy=true;ghost=false;D.gy=1376;D.h=1250;D.gx=384;hurt(22);await wait(600);if(!alive(tok))return;await blackout(250);D.vis=0;if(ST.hp<=0){failed=true;return}busy=false;ghostT=3}};TICK.add(loop);
  await until(()=>prog>=1||failed,tok);TICK.delete(loop);DRAGS.delete(drag);TAPS.delete(tap);OVER.delete(hot);sprayOn(false);pg.hidden=true;D.vis=0;if(failed)throw "fail";SFX.salt();await wait(500)}
 else{Object.assign(D,{pose:POSE("weak"),gx:384,gy:1000,h:520,vis:1,flip:false,tremble:.2});puff(D.gx,D.gy,10,120)}
 obj(U.burnO(what));say(F.salt?"lighter":"fin",!!F.salt);let thrown=false,sw=null;
 acts([{cls:"hot",html:`<span class="ico" style="background:#ffb040;color:#ffb040"></span>${LANG==="en"?"Lighter":"Çakmak"}`,fn:()=>{}}]);
 const pd=e=>{if(!thrown)sw={x:e.clientX,y:e.clientY}},pu=e=>{if(sw&&!thrown&&sw.y-e.clientY>70)thrown=true;sw=null};ROOT.addEventListener("pointerdown",pd,true);addEventListener("pointerup",pu,true);const drag2=()=>{};
 const t0=performance.now();await until(()=>thrown||(!F.salt&&performance.now()-t0>9000),tok);ROOT&&ROOT.removeEventListener("pointerdown",pd,true);removeEventListener("pointerup",pu,true);acts([]);
 if(!thrown){/* çok bekledi: saldırır ama yine de yakarsın */hurt(15);await wait(500)}
 const tgt=F.salt?spot:[D.gx,D.gy-D.h*.4];SFX.whoosh();await wait(300);SFX.fire();SFX.boom();CAM.shake=.4;EXTRA.push({px:tgt[0],py:tgt[1]-60,r:360,a:.85});
 for(let i=0;i<80;i++)spawn({px:tgt[0]+(Math.random()-.5)*200,py:tgt[1]-Math.random()*40,vx:(Math.random()-.5)*40,vy:-120-Math.random()*160,life:1+Math.random(),max:2,r:6,grow:30,a:.9,add:true,col:Math.random()<.5?"255,140,40":"255,200,90"});
 const fireT=dt=>{if(!alive(tok)){TICK.delete(fireT);return}if(Math.random()<.9)spawn({px:tgt[0]+(Math.random()-.5)*170,py:tgt[1],vx:(Math.random()-.5)*20,vy:-100-Math.random()*120,life:.9,max:.9,r:5,grow:26,a:.85,add:true,col:Math.random()<.5?"255,140,40":"255,200,90"})};TICK.add(fireT);setTimeout(()=>TICK.delete(fireT),6500);
 if(F.salt){Object.assign(D,{pose:POSE("dead"),gx:spot[0],gy:spot[1]-20,h:560,vis:0,flip:false});await tween(()=>D.vis,v=>D.vis=v,1,500);SFX.scream()}else{D.pose=POSE("dead");D.fire=1;SFX.scream()}
 await wait(400)}
async function finSmash(tok){const F=S0.fin,n=F.n||5,what=tx(F.what);obj(U.smashO(what,n));say("fin");EXTRA=[{px:384,py:700,r:300,a:.3}];let k=0,failed=false,busy=false;
 const area=F.area||[[240,420],[560,900]];const spots=[];for(let i=0;i<n;i++){let p;for(let t=0;t<40;t++){p=[area[0][0]+Math.random()*(area[1][0]-area[0][0]),area[0][1]+Math.random()*(area[1][1]-area[0][1])];if(spots.every(q=>Math.hypot(q[0]-p[0],q[1]-p[1])>90))break}spots.push({p,done:false})}
 const draw=c=>{spots.forEach(s=>{if(s.done)return;const [x,y]=toS(s.p[0],s.p[1]);const l=lightAt(x,y);if(l<.25)return;c.save();c.globalAlpha=Math.min(1,l*1.6);c.strokeStyle=`rgba(255,${F.hex?140:240},${F.hex?60:255},.9)`;c.shadowColor=F.hex?"#ff6a1a":"#bfe6ff";c.shadowBlur=14;c.lineWidth=2;
   if(F.hex){c.beginPath();c.arc(x,y,16,0,7);c.stroke();c.beginPath();c.moveTo(x-8,y-6);c.lineTo(x+8,y+6);c.moveTo(x+8,y-6);c.lineTo(x-8,y+6);c.stroke()}else{c.beginPath();for(let j=0;j<6;j++){const a=j*1.05+s.p[0];c.moveTo(x,y);c.lineTo(x+Math.cos(a)*22,y+Math.sin(a)*22)}c.stroke()}c.restore()})};OVER.add(draw);
 const tap=(x,y)=>{if(busy)return;for(const s of spots){if(s.done)continue;const [sx,sy]=toS(s.p[0],s.p[1]);if(Math.hypot(x-sx,y-sy)<40&&lightAt(sx,sy)>.25){s.done=true;k++;F.hex?(SFX.fire(),sparks(s.p[0],s.p[1],30,"255,140,40",160)):(SFX.shatter(),sparks(s.p[0],s.p[1],30,"220,240,255",200));CAM.shake=.2;buzz(30);obj(U.smashN(what,n,k));return}}};TAPS.add(tap);
 let atkT=4.5;const loop=async dt=>{if(!alive(tok)){TICK.delete(loop);return}if(busy||k>=n)return;atkT-=dt;if(atkT<1.2&&!D.vis){Object.assign(D,{pose:POSE("walk"),gx:300+Math.random()*170,gy:900,h:380,vis:1});SFX.hiss();puff(D.gx,D.gy,10,100)}
  if(atkT<=0){busy=true;D.pose=POSE("attack");D.gy=1376;D.h=1250;D.gx=384;hurt(20);await wait(650);if(!alive(tok))return;await blackout(260);D.vis=0;if(ST.hp<=0){failed=true;return}busy=false;atkT=4.5+Math.random()*1.5}};TICK.add(loop);
 await until(()=>k>=n||failed,tok);TICK.delete(loop);TAPS.delete(tap);OVER.delete(draw);if(failed)throw "fail";
 Object.assign(D,{pose:POSE("dead"),gx:384,gy:1000,h:560,vis:1,flip:false,tremble:.4});SFX.shatter();SFX.scream();CAM.shake=.6;await wait(300)}
/* kapan + ayin (kavsak ve iblis'in genel hali) */
async function drawTrapStep(tok,cx,cy){obj(U.draw);say("trapdraw",1);const rx=205,ry=80;const pts=[0,1,2,3,4].map(i=>{const a=-Math.PI/2+i*Math.PI*2/5;return [cx+rx*Math.cos(a),cy+ry*Math.sin(a)]});
 TRAP={cx,cy,rx,ry,pts,segs:[],order:[0,2,4,1,3,0],started:false,circle:0,glow:0,guide:true,drag:null};EXTRA.push({px:cx,py:cy,r:300,a:.42});
 const near=(x,y,i)=>{const [px,py]=toS(pts[i][0],pts[i][1]);return Math.hypot(x-px,y-py)<Math.max(30,W*.08)};
 const drag=(ev,x,y)=>{const t=TRAP;if(!t||t.segs.length>=5)return;if(ev==="down"){if(!t.started&&near(x,y,t.order[0])){t.started=true;sprayOn(true)}else if(t.started&&near(x,y,t.order[t.segs.length]))sprayOn(true)}
  if(ev==="move"&&t.started){const from=t.order[t.segs.length],to=t.order[t.segs.length+1];t.drag={from,x,y};if(near(x,y,to)){t.segs.push([from,to]);SFX.clue();buzz(15);sparks(pts[to][0],pts[to][1],10,"255,90,50",80);if(t.segs.length>=5){t.drag=null;sprayOn(false)}}}
  if(ev==="up"){t.drag=null;sprayOn(false)}};
 DRAGS.add(drag);await until(()=>TRAP.segs.length>=5,tok);DRAGS.delete(drag);sprayOn(false);TRAP.guide=false;if(!alive(tok))throw DEAD;
 SFX.trap();await tween(()=>TRAP.circle,v=>TRAP.circle=v,1,1100);await tween(()=>TRAP.glow,v=>TRAP.glow=v,1,300);sparks(cx,cy,40,"255,90,50",220);big(U.trapR,1100);await tween(()=>TRAP.glow,v=>TRAP.glow=v,0,1400)}
async function callIntoTrap(tok,callKey,callText,trapH,poses){const cx=TRAP.cx,cy=TRAP.cy;
 await new Promise(r=>acts([{cls:"hot",html:callText,fn:()=>{acts([]);r()}}]));if(!alive(tok))throw DEAD;
 await say(callKey);await wait(300);SFX.sting();
 Object.assign(D,{pose:POSE(poses[0]),gx:384,gy:705,h:112,vis:0,aura:S0.dem?.5:.2,flip:false});puff(D.gx,D.gy,16,110);await tween(()=>D.vis,v=>D.vis=v,1,500);
 if(S0.V.callrep){await say("callrep");await wait(500)}say("wait",1);const hb=setInterval(SFX.heart,750);
 const HOPS=[[384,cy-195,poses[1]],[370,cy-125,poses[2]],[392,cy-60,poses[1]]];
 for(const [gx,gy,pose] of HOPS){await wait(1100);if(!alive(tok)){clearInterval(hb);throw DEAD}await blackout(200);Object.assign(D,{gx,gy,pose:POSE(pose),h:112+(gy-705)*1.25});SFX.step();if(pose==="rage"||pose==="attack")SFX.roar()}
 await wait(900);await blackout(220);clearInterval(hb);if(!alive(tok))throw DEAD;
 Object.assign(D,{gx:cx,gy:cy+10,pose:POSE("trap"),h:trapH});SFX.boom();SFX.trap();SFX.scream();TRAP.glow=1;EXTRA.push({px:cx,py:cy-120,r:300,a:.6});CAM.shake=.8;buzz([120,50,120]);sparks(cx,cy,60,"255,90,50",260);big(U.trapped,1500);
 await wait(1600);say("trapped",1);await wait(1400)}
async function ritual(tok,RIT,reactFn){loc(LANG==="en"?"IV · EXORCISM":"IV · KOVMA");obj(U.readO);const EL=EXTRA[EXTRA.length-1];
 await Promise.all([tween(()=>CAM.zoom,v=>CAM.zoom=v,1.04,1400),tween(()=>CAM.yoff,v=>CAM.yoff=v,-.21,1400)]);
 const [lx,ly]=toS(D.gx,D.gy-D.h*.6);L.tx=lx;L.ty=ly;D.tremble=.15;
 const box=$("lines");box.replaceChildren();const lines=RIT.map(r=>{const d=document.createElement("div");d.className="ln";d.innerHTML=r.l.split(" ").map(w=>`<w>${w}</w>`).join(" ")+`<small>${tx(r)}</small>`;box.appendChild(d);return d});
 $("scroll").classList.add("on");SFX.whoosh();choirOn(0);const btn=$("oku");
 for(let i=0;i<RIT.length;i++){lines.forEach((d,k)=>{d.classList.toggle("cur",k===i);d.style.display=(k<i-1||k>i+1)?"none":""});
  await new Promise(r=>{btn.disabled=false;btn.onclick=()=>{au();btn.disabled=true;r()}});if(!alive(tok))throw DEAD;
  choirOn(.3);const vp=playVO(voSrc("rit"+i));const ws=[...lines[i].querySelectorAll("w")];D.tremble=.15+i*.08;
  for(const w of ws){w.classList.add("r");await wait(Math.max(240,w.textContent.length*62));if(!alive(tok))throw DEAD}
  await vp;lines[i].classList.remove("cur");lines[i].classList.add("done");choirOn(.12);
  const r=await reactFn(i,EL,lines);if(r==="fail")throw "fail";if(!alive(tok))throw DEAD}
 $("scroll").classList.remove("on")}
async function crackQTE(tok,EL){const cx=TRAP.cx,cy=TRAP.cy;D.pose=POSE("rage");D.h*=1.3;D.gy=cy+20;SFX.roar();SFX.boom();CAM.shake=.6;TRAP.crack=[5.2,5.9];TRAP.glow=.3;EL.a=.25;big(U.crack,1200);say("salt",1);
 const ok=await new Promise(r=>{let d=false;acts([{cls:"hot",html:U.saltB,fn:()=>{if(d)return;d=true;acts([]);r(true)}}]);setTimeout(()=>{if(!d){d=true;acts([]);r(false)}},2800)});if(!alive(tok))throw DEAD;
 if(ok){SFX.salt();for(let k=0;k<70;k++)spawn({px:cx+180+(Math.random()-.5)*120,py:cy-30+(Math.random()-.5)*40,vx:(Math.random()-.5)*60,vy:-40-Math.random()*60,g:300,life:.9,max:.9,r:1.8,dot:1,a:1,col:"245,245,240"});await wait(500);TRAP.crack=null;TRAP.glow=1;SFX.trap();big(U.fixed,900);say("fixed",1)}
 else{const g0=[D.gx,D.gy,D.h];D.pose=POSE("lunge");D.gx=384;D.gy=1376;D.h=1250;hurt(25);await wait(700);if(!alive(tok))throw DEAD;await blackout(300);[D.gx,D.gy,D.h]=g0;D.h/=1.3;if(ST.hp<=0)return "fail";TRAP.crack=null;TRAP.glow=1;SFX.trap();say("pushed",1)}
 D.pose=POSE("trap");if(ok)D.h/=1.3;D.gy=cy+10;EL.a=.6;await wait(1200)}

/* ---------------- genel av akışı ---------------- */
async function genericHunt(tok){
 if(!RES){await scExplore(tok,"a",tx(S0.locA));await scReveal(tok,"walk")}await travel("b",{dark:.76});FINR=true;if(RES){loc(tx(S0.locB));big(LANG==="en"?"BACK ON YOUR FEET":"AYAĞA KALKTIN",1200);await wait(900)}
 const F=S0.fin||{k:"aim"};
 if(F.k==="ritual"){loc(tx(S0.locB));EXTRA=[{px:384,py:560,r:300,a:.45}];await drawTrapStep(tok,384,965);obj(U.call);
  await say("trapok",1);await callIntoTrap(tok,"call",U.call,380,["walk","attack","weak"]);
  const RIT=F.lines;let n=RIT.length;
  await ritual(tok,RIT,async(i,EL)=>{
   if(i===1&&n>=4){return await crackQTE(tok,EL)}
   const rk="react"+i;if(S0.V[rk]){D.shake=.6;SFX.hiss();CAM.shake=.25;if(i===n-2){D.pose=POSE("attack");D.h*=1.25;SFX.roar();red()}await say(rk);await wait(400);D.pose=POSE("trap");}
   if(i===n-1){D.smokeMouth=1;D.aura=1;D.tremble=.8;SFX.scream();SFX.whoosh();big(U.out,1200);await wait(1800);D.smokeMouth=2;CAM.shake=1.2;await wait(800);const w=$("wht");w.classList.add("on");SFX.boom();buzz([200]);await wait(400);D.smokeMouth=0;D.aura=0;D.tremble=0;D.pose=POSE("dead");P.length=0;TRAP.glow=0;choirKill();w.classList.remove("on")}
  });return}
 if(!RES)await scStalk(tok);
 if(F.k==="aim")await finAim(tok);else if(F.k==="swipe")await finSwipe(tok);else if(F.k==="stab")await finStab(tok);else if(F.k==="burn")await finBurn(tok);else if(F.k==="smash")await finSmash(tok);
 if(!alive(tok))throw DEAD;
 /* ölüm */
 if(F.k!=="burn"&&F.k!=="smash"){D.pose=POSE("dead");D.shake=.8;D.tremble=0}
 SFX.scream();CAM.shake=.6;await say("death");await tween(()=>D.vis,v=>D.vis=v,0,1600);D.fire=0;puff(D.gx,D.gy,14,D.h*.4)}
/* iblis: özel akış (fabrika) */
async function iblisHunt(tok){
 if(RES){await travel("hall",{dark:.74})}else{await scExplore(tok,"aisle",tx(S0.locA));
 SFX.heart();Object.assign(D,{pose:"stand",gx:388,gy:752,h:112,vis:1,aura:.4});obj(U.hold);say("spot",1);const hb=setInterval(SFX.heart,1100);
 await until(()=>{const b=dbox();return b&&lightAt(b.cx,b.cy)>.45},tok);clearInterval(hb);if(!alive(tok))throw DEAD;
 SFX.sting();CAM.shake=.25;buzz([30,30,60]);await wait(500);await say("reveal");await blackout(260);puff(D.gx,D.gy,18,90);D.vis=0;D.aura=0;await wait(500);
 await say("chase");obj(U.follow);await btnGo();if(!alive(tok))throw DEAD;await travel("corr",{dark:.78});
 await scStalk(tok);await say("chase2");obj(U.follow);await btnGo();if(!alive(tok))throw DEAD;await travel("hall",{dark:.74})}FINR=true;
 loc(tx(S0.locC));EXTRA=[{px:384,py:560,r:300,a:.45},{px:384,py:1000,r:260,a:.18}];await drawTrapStep(tok,384,965);await say("trapok",1);
 await callIntoTrap(tok,"call",tx(S0.callB),380,["stand","rage","lurk"]);
 await ritual(tok,S0.fin.lines,async(i,EL,lines)=>{
  if(i===0){D.shake=.6;SFX.hiss();CAM.shake=.2;await say("react0");await wait(300)}
  if(i===1){D.pose="rage";D.h=500;D.gy=TRAP.cy+20;D.shake=1;SFX.roar();CAM.shake=.7;red();buzz([60,30,60]);sparks(TRAP.cx,TRAP.cy,50,"255,90,50",300);TRAP.glow=1;await say("react1");await wait(500);D.pose="trap";D.h=380;D.gy=TRAP.cy+10;TRAP.glow=.6}
  if(i===2){return await crackQTE(tok,EL)}
  if(i===3){SFX.chain();say("lift",1);const st=setInterval(()=>{SFX.chain();if(Math.random()<.5)blackout(90)},700);await tween(()=>D.lift,v=>D.lift=v,70,1800);D.tremble=.6;await say("react3");await wait(500);clearInterval(st)}
  if(i===4){SFX.hiss();lines.forEach(l=>l.classList.add("glitch"));CAM.shake=.4;await say("react4");lines.forEach(l=>l.classList.remove("glitch"));say("dont",1);await wait(800)}
  if(i===5){D.pose="exo";D.h=500;D.smokeMouth=1;D.aura=1;D.tremble=.8;SFX.scream();SFX.whoosh();CAM.dark=.84;const st=setInterval(()=>{SFX.whoosh();CAM.shake=.3},500);big(U.out,1200);await wait(2600);clearInterval(st)}
  if(i===6){D.smokeMouth=2;SFX.scream();CAM.shake=1.2;await wait(900);const w=$("wht");w.classList.add("on");SFX.boom();buzz([200]);hush();await wait(400);
   D.smokeMouth=0;D.aura=0;D.tremble=0;D.lift=0;D.pose="free";D.h=330;D.gy=TRAP.cy+20;P.length=0;TRAP.glow=0;CAM.dark=.7;choirKill();ambience(false);w.classList.remove("on");
   $("scroll").classList.remove("on");tween(()=>CAM.yoff,v=>CAM.yoff=v,-.08,1500);await wait(2000);await say("man");await wait(500)}
 })}
/* ---------------- başlat / bitir ---------------- */
function loadImgs(keys){return Promise.all(keys.map(k=>new Promise(r=>{const i=new Image();i.onload=()=>{IM[k]=i;r()};i.onerror=()=>r();i.src=`${OPT.base}${ID}/${k}.webp`})))}
let ENDCB=null;
function cleanup(){TOKEN++;hush();ambience(false);choirKill();sprayOn(false);cancelAnimationFrame(RAF);TICK.clear();OVER.clear();TAPS.clear();DRAGS.clear();removeEventListener("pointerup",pup);removeEventListener("pointercancel",pup);removeEventListener("resize",resize);if(ROOT)ROOT.remove();ROOT=null;for(const k in IM)delete IM[k]}
function finish(win){const cb=ENDCB;ENDCB=null;cleanup();if(cb)cb(!!win)}
function endScreen(win){if(!ROOT)return;$("top").hidden=true;acts([]);$("scroll").classList.remove("on");const s=Math.round((performance.now()-ST.t0)/1000);
 $("ek").textContent=win?(U.win+" · "+(ID==="iblis"||(S0.fin&&S0.fin.k==="ritual")?U.exod:U.killed)):U.fail;$("et").textContent=win?tx(S0.title):U.failT;$("ed").textContent=win?tx(S0.end):(LANG==="en"?"It got the better of you this time. Catch your breath and go again.":"Bu sefer o kazandı. Nefeslen ve yeniden dene.");
 $("es").innerHTML=win?`<span><b>${ST.hp}</b>${U.hpS}</span><span><b>${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}</b>${U.time}</span>`:"";
 $("ebg").style.backgroundImage=`url(${OPT.base}${ID}/${ID==="iblis"?"hall":"b"}.webp)`;
 $("again").textContent=win?U.cont:U.retry;$("back").textContent=win?"":U.retreat;$("back").hidden=win;$("end").hidden=false;
 $("again").onclick=()=>{if(win)finish(true);else{$("end").hidden=true;run()}};$("back").onclick=()=>finish(false);
 const rv=$("rev"),lbl=(!win&&OPT.reviveLabel)?OPT.reviveLabel():null,canR=!win&&FINR&&typeof OPT.revive==="function"&&lbl!=="";rv.hidden=!canR;
 if(canR){rv.innerHTML=lbl||(LANG==="en"?"✚ Continue from the final fight":"✚ Son dövüşten devam et");rv.disabled=false;
  rv.onclick=async()=>{rv.disabled=true;let ok=false;try{ok=await OPT.revive()}catch(e){}if(!ROOT)return;if(ok){$("end").hidden=true;run(true)}else{rv.disabled=false;if(OPT.reviveLabel)rv.innerHTML=OPT.reviveLabel()}}}}
async function run(res){const tok=++TOKEN;RES=!!res;if(!RES)FINR=false;Object.assign(ST,{hp:100,used:0,t0:performance.now()});hp(0);$("top").hidden=false;$("end").hidden=true;
 TAPS.clear();DRAGS.clear();OVER.clear();TRAP=null;P.length=0;EXTRA=[];Object.assign(D,{pose:null,vis:0,lift:0,tremble:0,smokeMouth:0,aura:0,fire:0,shake:0});CAM.yoff=0;CAM.zoom=1;$("scroll").classList.remove("on");acts([]);
 ambience(true);
 try{if(ID==="iblis")await iblisHunt(tok);else await genericHunt(tok);if(!alive(tok))return;SFX.win();await say("win");await wait(900);if(alive(tok))endScreen(true)}
 catch(e){if(e===DEAD||!alive(tok))return;if(e==="fail"){ambience(false);choirKill();hush();endScreen(false);return}console.error(e);endScreen(false)}}
function norm(S){if(!S||S._n)return S;S._n=1;S.V=S.V||{};(S.clues||[]).forEach((c,i)=>{if(c.r&&!S.V["clue"+(i+1)])S.V["clue"+(i+1)]=["radio",c.r]});const F=S.fin||{};if(F.call&&!S.V.call)S.V.call=F.call;(F.react||[]).forEach((r,i)=>{if(r&&!S.V["react"+i])S.V["react"+i]=r});(F.lines||[]).forEach((l,i)=>{S.V["rit"+i]=["chant",{tr:l.l,en:l.l}]});return S}
async function play(id,opt){if(ROOT)cleanup();OPT=Object.assign({lang:"tr",base:"hunt/"},opt||{});LANG=OPT.lang==="en"?"en":"tr";U=UI[LANG];ID=id;S0=norm((window.HSC||{})[id]);OVK=(OPT.story||"").replace(":","_");OVR=OPT.story&&window.HSTORY?window.HSTORY[OPT.story]||null:null;
 return new Promise(async res=>{if(!S0){res(null);return}ENDCB=w=>{res(w);if(OPT.onEnd)OPT.onEnd(w)};build();if(!GR)grain();
  const keys=id==="iblis"?["aisle","corr","hall","stand","lurk","rage","trap","exo","free","lunge"]:["a","b","walk","attack","weak","dead"];
  last=performance.now();RAF=requestAnimationFrame(frame);
  $("ibg").style.backgroundImage=`url(${OPT.base}${id}/${id==="iblis"?"aisle":"a"}.webp)`;$("ik").textContent=tx(S0.place);$("it").textContent=tx(S0.title);$("il").textContent=tx(S0.letter);$("if").textContent=tx(S0.from);$("intro").hidden=false;
  const ld=loadImgs(keys);au();
  if(OPT.skipIntro){$("intro").hidden=true;CAM.fade=1;await ld;if(ROOT)run();return}
  $("start").onclick=async()=>{au();$("start").disabled=true;await ld;if(!ROOT)return;$("intro").hidden=true;run()}})}
window.HUNT={play,norm,C,has:id=>!!(window.HSC&&window.HSC[id]&&(!window.HUNT_READY||window.HUNT_READY.indexOf(id)>=0)),stop:()=>finish(false),_dbg:()=>({D,ST,TRAP,CAM,dbox,toS,toP,setF:v=>FINR=v,end:endScreen,light:(x,y)=>{L.tx=L.x=x;L.ty=L.y=y}})};
})();
