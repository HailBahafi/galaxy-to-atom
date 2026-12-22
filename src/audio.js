// ---------- الصوت: كله مولّد لحظيًا، بلا أي ملف صوتي ----------
const Sound=(()=>{
 const N=m=>440*Math.pow(2,(m-69)/12);
 // تآلف لكل مرحلة (أرقام نغمات) + لون المرشّح
 const CH=[
  {b:15.2,n:[26,38,45,50,57,64,66],f:900,g:.9},
  {b:13.9,n:[34,41,50,57,60,65],f:700,g:.75},
  {b:9.6,n:[31,43,50,59,62,66,69],f:1100,g:.85},
  {b:5.4,n:[38,45,54,57,61,64,69],f:1500,g:.95},
  {b:.2,n:[38,45,50,57],f:620,g:.6},
  {b:-2.7,n:[35,42,50,57,61],f:900,g:.7},
  {b:-5.3,n:[28,40,47,52,55],f:480,g:.95},
  {b:-9.25,n:[33,45,52,59,61,64,68],f:1700,g:.75},
  {b:-13.3,n:[28,40,47,54,59],f:760,g:.85},
  {b:-99,n:[26,38,45,50,54,57,62,66],f:1900,g:1.05}];
 // جمل قصيرة من مقام الحجاز على الري
 const OUD=[[[57,.28],[58,.28],[57,.28],[55,.28],[54,.55],[51,.28],[50,1.3]],[[50,.28],[54,.28],[55,.28],[57,.85],[58,.14],[57,.14],[55,.28],[57,1.1]],[[62,.42],[60,.21],[58,.21],[57,.62],[55,.21],[54,.21],[51,.21],[50,1.4]],[[50,.2],[50,.4],[51,.2],[54,.4],[55,.2],[54,.2],[51,.4],[50,1.2]]];
 let C=null,M,dry,rev,pad=null,ci=-1,ct=-9,mute=false,noise,ks={},w={},hb=0,lastBeat=-1,nextO=0,ph=0,pi=0,nextP=0,nextCar=0;
 const noiseBuf=(s)=>{const b=C.createBuffer(1,C.sampleRate*s|0,C.sampleRate),d=b.getChannelData(0);let p=0;for(let i=0;i<d.length;i++){const x=Math.random()*2-1;p=.96*p+.04*x;d[i]=x*.35+p*2.2}const k=C.sampleRate*.05|0;for(let i=0;i<k;i++)d[i]=d[i]*(i/k)+d[d.length-k+i]*(1-i/k);return b};
 const chain=(type,f,q)=>{const s=C.createBufferSource();s.buffer=noise;s.loop=true;s.loopEnd=noise.duration-.05;const F=C.createBiquadFilter();F.type=type;F.frequency.value=f;F.Q.value=q;const g=C.createGain();g.gain.value=0;s.connect(F).connect(g).connect(dry);s.start(0,Math.random()*3);return{F,g}};
 const chord=i=>{const t=C.currentTime,c=CH[i],g=C.createGain(),F=C.createBiquadFilter();F.type='lowpass';F.frequency.value=c.f*.5;F.frequency.linearRampToValueAtTime(c.f,t+4);F.Q.value=.4;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(c.g*.075,t+2.4);F.connect(g);g.connect(dry);const r=C.createGain();r.gain.value=.9;g.connect(r).connect(rev);const os=[];
  c.n.forEach((m,k)=>{for(const d of[-5,6]){const o=C.createOscillator();o.type=m<40?'triangle':'sawtooth';o.frequency.value=N(m);o.detune.value=d+Math.random()*3;const v=C.createGain();v.gain.value=(m<40?1.5:.34)/(1+k*.12);const p=C.createStereoPanner?C.createStereoPanner():C.createGain();if(p.pan)p.pan.value=(m<44?0:(k%2?.55:-.55))*(d>0?1:.7);const l=C.createOscillator(),lg=C.createGain();l.frequency.value=.05+Math.random()*.13;lg.gain.value=v.gain.value*.35;l.connect(lg).connect(v.gain);l.start();o.connect(v).connect(p).connect(F);o.start();os.push(o,l)}});
  if(pad){const q=pad;q.g.gain.cancelScheduledValues(t);q.g.gain.setTargetAtTime(0,t,1.1);q.os.forEach(o=>o.stop(t+7))}pad={g,os}};
 const pluck=(m,t,v)=>{if(!ks[m]){const sr=C.sampleRate,P=Math.round(sr/N(m)),L=sr*2.4|0,b=C.createBuffer(1,L,sr),d=b.getChannelData(0);let z=0;for(let i=0;i<P;i++){z=.45*z+.55*(Math.random()*2-1);d[i]=z}const cp=P*.18|0;for(let i=P-1;i>=cp;i--)d[i]-=d[i-cp]*.8;for(let i=P;i<L;i++)d[i]=(.52*d[i-P]+.48*d[Math.max(0,i-P-1)])*.9965;for(let i=0;i<L;i++)d[i]*=1-i/L;ks[m]=b}
  const s=C.createBufferSource(),g=C.createGain(),F=C.createBiquadFilter();F.type='peaking';F.frequency.value=240;F.gain.value=7;F.Q.value=.8;s.buffer=ks[m];s.playbackRate.value=1+(Math.random()-.5)*.003;g.gain.value=v;s.connect(F).connect(g);g.connect(dry);const r=C.createGain();r.gain.value=.55;g.connect(r).connect(rev);s.start(t)};
 const ping=(m,t,v,dur=2.6)=>{const a=C.createOscillator(),b=C.createOscillator(),bg=C.createGain(),g=C.createGain();a.frequency.value=N(m);b.frequency.value=N(m)*3.01;bg.gain.setValueAtTime(N(m)*.9,t);bg.gain.exponentialRampToValueAtTime(1,t+dur*.4);b.connect(bg).connect(a.frequency);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(1e-4,t+dur);const p=C.createStereoPanner?C.createStereoPanner():C.createGain();if(p.pan)p.pan.value=Math.random()*1.4-.7;a.connect(g).connect(p);p.connect(rev);const q=C.createGain();q.gain.value=.35;p.connect(q).connect(dry);a.start(t);b.start(t);a.stop(t+dur);b.stop(t+dur)};
 const thump=(t,v,f)=>{const o=C.createOscillator(),g=C.createGain();o.frequency.setValueAtTime(f*2.1,t);o.frequency.exponentialRampToValueAtTime(f,t+.09);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(1e-4,t+.34);o.connect(g);g.connect(dry);const r=C.createGain();r.gain.value=.25;g.connect(r).connect(rev);o.start(t);o.stop(t+.36);
  // نغمة أعلى قصيرة: سماعات الجوال لا تُخرج الجهير العميق
  const h=C.createOscillator(),k=C.createGain();h.frequency.setValueAtTime(f*6,t);h.frequency.exponentialRampToValueAtTime(f*3.4,t+.08);k.gain.setValueAtTime(0,t);k.gain.linearRampToValueAtTime(v*.3,t+.008);k.gain.exponentialRampToValueAtTime(1e-4,t+.17);h.connect(k);k.connect(dry);k.connect(r);h.start(t);h.stop(t+.18)};
 const car=(t,v)=>{const s=C.createBufferSource(),F=C.createBiquadFilter(),g=C.createGain(),d=1.7+Math.random()*1.3;s.buffer=noise;F.type='bandpass';F.Q.value=.7;F.frequency.setValueAtTime(520,t);F.frequency.linearRampToValueAtTime(820,t+d*.45);F.frequency.linearRampToValueAtTime(330,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+d*.45);g.gain.linearRampToValueAtTime(0,t+d);const p=C.createStereoPanner?C.createStereoPanner():C.createGain();if(p.pan){const q=Math.random()<.5?-1:1;p.pan.setValueAtTime(.2*q,t);p.pan.linearRampToValueAtTime(.8*q,t+d)}s.connect(F).connect(g).connect(p).connect(dry);s.start(t,Math.random()*2,d+.1)};
 return{
  get ctx(){return C},get out(){return M},
  start(){if(C){C.resume();return}const A=window.AudioContext||window.webkitAudioContext;if(!A)return;try{C=new A()}catch{return}
   const cp=C.createDynamicsCompressor();cp.threshold.value=-16;cp.ratio.value=3.2;cp.attack.value=.012;cp.release.value=.28;M=C.createGain();M.gain.value=0;M.gain.linearRampToValueAtTime(mute?0:.85,C.currentTime+2.5);cp.connect(M).connect(C.destination);dry=C.createGain();dry.connect(cp);
   const cv=C.createConvolver(),L=C.sampleRate*3.6|0,ir=C.createBuffer(2,L,C.sampleRate);for(let c=0;c<2;c++){const d=ir.getChannelData(c);let z=0;for(let i=0;i<L;i++){const t=i/L,k=.25+.7*t;z=k*z+(1-k)*(Math.random()*2-1);d[i]=z*Math.pow(1-t,2.6)*Math.min(1,i/900)}}cv.buffer=ir;rev=C.createGain();const rg=C.createGain();rg.gain.value=1.15;rev.connect(cv).connect(rg).connect(cp);
   noise=noiseBuf(4);w.wind=chain('bandpass',320,.6);w.city=chain('lowpass',190,.3);w.blood=chain('lowpass',330,.6);w.rush=chain('bandpass',500,.55);w.sub={g:C.createGain()};const o=C.createOscillator();o.frequency.value=36.7;w.sub.g.gain.value=0;o.connect(w.sub.g).connect(dry);o.start();ci=-1},
  toggle(){mute=!mute;if(C)M.gain.setTargetAtTime(mute?0:.85,C.currentTime,.12);return mute},
  hide(h){if(!C)return;h?C.suspend():C.resume()},
  update(S,dt){if(!C||C.state!=='running')return;const t=C.currentTime,L=S.L,V=Math.abs(S.v);let i=CH.findIndex(c=>L>c.b);if(i<0)i=CH.length-1;if(i!==ci&&t-ct>(V>1.6?.9:.3)){ci=i;ct=t;chord(i)}
   const set=(p,v,k=.18)=>p.setTargetAtTime(v,t,k);
   set(w.wind.g.gain,.05*band(L,9.5,7,3.6,2.2)+.022*sstep(12,16,L));set(w.wind.F.frequency,300+140*Math.sin(S.T*.37)+80*Math.sin(S.T*.9));
   const cty=band(L,4,2.4,-.9,-2);set(w.city.g.gain,.2*cty);set(w.blood.g.gain,band(L,-2.4,-3.3,-5,-5.5)*(.09+.27*pulse(S.S)),.03);
   const wv=clamp((V-.35)/3.2);set(w.rush.g.gain,.2*wv*wv+.03*wv,.12);set(w.rush.F.frequency,260+900*wv,.15);
   const at=sstep(-10.2,-12.4,L);set(w.sub.g.gain,at*(.05+.13*pulse(S.S)),.04);
   // نبض القلب متزامن مع الصورة
   const x=(S.S*1.12)%1,b=x>.09&&x<.3?1:x>=.33&&x<.6?2:0;const hv=band(L,-1.7,-2.8,-5.05,-5.6)+.45*at;if(b&&b!==lastBeat&&t-hb>.16&&hv>.03){hb=t;thump(t,(b===1?.62:.4)*hv,b===1?46:55)}lastBeat=b;
   if(cty>.25&&t>nextCar){nextCar=t+1.1+Math.random()*2.6;car(t,.055*cty)}
   const ov=band(L,4.6,3.8,-.6,-1.6);if(ov>.1&&t>nextO){const P=OUD[ph];const[n,d]=P[pi];pluck(n,t+.03,.42*ov*(.8+.25*Math.random()));if(pi===0)pluck(38,t+.03,.3*ov);nextO=t+d*1.05;if(++pi>=P.length){pi=0;ph=(ph+1+(Math.random()*2|0))%OUD.length;nextO+=.7+Math.random()*.8}}
   if(t>nextP){let set_=null,v=.03,gap=1;if(L>9.6){set_=[74,78,81,86,88];v=.018;gap=2.4}else if(L>4.8){set_=[69,74,76,81];v=.014;gap=2.8}else if(L<-5.2&&L>-9.25){set_=[69,73,76,80,81,85,88,92];v=.026;gap=.42}else if(L<=-9.25&&L>-11.2){set_=[71,78,83,90,95];v=.02;gap=.3}else if(L<=-11.2){set_=[74,78,81,86];v=.016;gap=1.7}
    if(set_){ping(set_[Math.random()*set_.length|0],t+.02,v*(.6+.6*Math.random()));nextP=t+gap*(.5+Math.random())}else nextP=t+.5}}
 }})();
