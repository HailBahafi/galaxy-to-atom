// ---------- الرحلة: كاميرا واحدة تكبّر حول نقطة واحدة ----------
const $=i=>document.getElementById(i);
const LMAX=21.12,LMIN=-14.12;
// مفاتيح الكاميرا: [لوغاريتم المسافة، دوران، ارتفاع، ميلان]
const KEYS=[[21.4,40,38,0],[19,64,30,-4],[16,46,30,0],[13.2,18,36,0],[11.4,2,40,0],[9.6,-14,46,0],[8.5,-8,58,0],[7.25,0,64,0],[6.2,2,62,0],[5,8,52,0],[4,16,38,0],[3.2,12,24,0],[2.4,5,13,0],[1.5,-3,6.5,0],[.8,-5,1.6,0],[.2,-4,1,0],[-.4,-2,1,0],[-1.4,0,0,0],[-15,0,0,0]];
// الرحلة التلقائية: 90 ثانية نزولًا
const PATH=[[0,21.12],[6,20.7],[11,17.2],[14,13.4],[20,12.2],[22,9.5],[23.8,8.67],[25.4,8.595],[26.5,8.2],[28.2,7.3],[32.5,6.85],[36.5,4.4],[43.8,2.75],[47.6,1.35],[53.5,.72],[56.5,-.3],[60.5,-.55],[63.5,-2.1],[65.5,-3.1],[68,-4.3],[72.6,-4.85],[75,-6.3],[77,-7.5],[81.4,-8.4],[82.8,-9.2],[86.4,-9.42],[90,-14.05]];
const hermite=(K,x,j)=>{const n=K.length,up=K[0][0]<K[n-1][0];let i=0;while(i<n-2&&(up?x>K[i+1][0]:x<K[i+1][0]))i++;const s=a=>{if(a<=0||a>=n-1)return 0;const d0=(K[a][j]-K[a-1][j])/(K[a][0]-K[a-1][0]),d1=(K[a+1][j]-K[a][j])/(K[a+1][0]-K[a][0]);return d0*d1<=0?0:2*d0*d1/(d0+d1)};
 const h=K[i+1][0]-K[i][0],t=clamp((x-K[i][0])/h),t2=t*t,t3=t2*t;return(2*t3-3*t2+1)*K[i][j]+(t3-2*t2+t)*h*s(i)+(-2*t3+3*t2)*K[i+1][j]+(t3-t2)*h*s(i+1)};
const camDir=L=>dirOf(hermite(KEYS,L,1)*RAD,hermite(KEYS,L,2)*RAD);
// في الشارع: تقترب الكاميرا بدل أن تدخل المباني
const camPull=(L,d,D)=>{const x=Math.abs(d[0]*D),lim=d[0]<0?6.2:31.5;return L<2.9&&L>-.5&&x>lim?lerp(1,lim/x,(1-sstep(2.2,2.9,L))*(1-sstep(40,75,d[1]*D))):1};
Space.moonDir=(()=>{const d=camDir(8.605),r=V.norm(V.cross([0,1,0],d));return V.norm(V.add(d,V.add(V.mul(r,.026),V.mul(V.cross(d,r),.009))))})();
const STAGES=[
 {n:'المجرة',L:21.12,a:22,b:19.4,t:'درب التبانة',p:'قرص من النجوم عرضه نحو 100 ألف سنة ضوئية، وفيه أكثر من 100 مليار نجم. الشمس واحدة منها.'},
 {L:0,a:18.7,b:15.2,t:'بين النجوم',p:'أقرب نجم إلى الشمس يبعد 4.24 سنة ضوئية. ما بينهما فراغ شبه تام.'},
 {n:'النظام الشمسي',L:12.6,a:13.8,b:10.6,t:'النظام الشمسي',p:'يحتاج ضوء الشمس إلى 8 دقائق و19 ثانية ليصل إلى الأرض، وإلى أكثر من 4 ساعات ليصل إلى نبتون.'},
 {n:'الأرض',L:7.2,a:8.1,b:5.7,t:'الأرض',p:'كل من عرفتهم عاشوا هنا. وهي تدور بك الآن حول الشمس بسرعة 30 كيلومترًا في الثانية.'},
 {n:'الرياض',L:3.5,a:4.9,b:2.3,t:'الرياض ليلًا',p:'نحو 7 ملايين إنسان في مدينة على ارتفاع 600 متر فوق سطح البحر.'},
 {n:'الشارع',L:.95,a:1.9,b:.2,t:'السلام عليكم',p:'في جسم هذا الشخص نحو 30 تريليون خلية بشرية. سنزور واحدة منها.'},
 {n:'اليد',L:-.5,a:.08,b:-2.7,t:'طرف إصبع',p:'خطوط البصمة تكتمل قبل الولادة، وتختلف حتى بين التوأمين المتطابقين.'},
 {n:'الدم',L:-4.5,a:-3.7,b:-5.35,t:'خلايا الدم',p:'خلايا الدم الحمراء بلا نواة، فلا نجد DNA فيها. لذلك ندخل خلية بيضاء.'},
 {n:'DNA',L:-8.2,a:-6.2,b:-8.85,t:'جزيء DNA',p:'عرضه 2 نانومتر فقط. ولو فُردت خيوط خلية واحدة لبلغ طولها نحو مترين.'},
 {n:'الذرة',L:-9.3,a:-9.05,b:-11,t:'ذرة كربون',p:'6 إلكترونات لا تدور كالكواكب، بل تنتشر كسحابة من الاحتمالات.'},
 {L:0,a:-11.5,b:-13.2,t:'داخل الذرة',p:'النواة تشغل أقل من جزء من تريليون من حجم الذرة. كل هذا فراغ تقريبًا.'},
 {n:'النواة',L:-14.05,a:-13.6,b:-15,t:'كل هذا في طرف إصبعك',p:'6 بروتونات و6 نيوترونات. والكربون نحو 18% من وزن جسمك.'}];
const ST={L:LMAX,Lt:LMAX,v:0,S:0,T:0,yaw:0,pit:0,yt:0,pt:0,spd:1,auto:null,ready:false,ph:0,warm:[],started:false,q:1,ms:4,idle:0,fade:0,go:1,gated:false,up:1,side:1};
const FX={aa:1,sharp:.3,dof:0,aperture:1,focus:1,zoom:0,bloom:.6,exp:1,vig:.55,tint:[1,1,1],fadeIn:1};
function frameState(L){const D=Math.pow(10,L),W=POST.w,H=POST.h;
 const wob=(L>2||L<-2.6?1:.25)*(1-band(L,9.1,8.8,8.5,8.2));const yaw=(hermite(KEYS,L,1)+Math.sin(ST.T*.13)*2.2*wob)*RAD+ST.yaw;let pit=(hermite(KEYS,L,2)+Math.sin(ST.T*.17+1)*1.1*wob)*RAD+ST.pit;
 const lo=L>14||L<-2.4?-1.45:L>8?-1.2:L>5?.25:lerp(.02,.2,sstep(2,5,L)),hi=1.5;pit=clamp(pit,lo,hi);
 const d=dirOf(yaw,pit),F=V.mul(d,-1),Rn=V.norm([Math.cos(yaw),0,-Math.sin(yaw)]),Un=V.cross(d,Rn);
 const near_=camPull(L,d,D);
 const asp=W/H,tan=.4142*(asp<1?Math.min(1.55,1/Math.pow(asp,.75)):1);
 const si=Space.sunInfo(D,L);let pan=[0,0,0];const g=sstep(19.4,20.95,L);if(g>0)pan=V.mul(Space.galOff(D),g);const s=sstep(11.4,12.7,L)*(1-sstep(15,17,L));if(s>0)pan=V.add(pan,V.mul(si.pos,s));
 const eb=band(L,8.7,7.9,6.95,6.2);if(eb>0)pan=V.add(pan,[0,-Math.min(RE/D,.6)*.72*eb,0]);const hnd=band(L,.55,-.1,-.75,-1.5);if(hnd>0)pan=V.add(pan,V.mul([-.022,-.062,0],hnd/D));const stp=band(L,1.6,.9,.45,.0);pan=V.add(pan,V.mul([.16,-.12,0],stp/D));
 if(ST.up>0&&L>19){const u=sstep(0,1,ST.up)*tan;pan=V.add(pan,V.mul(Un,-u*(asp<1?.36:.2)));if(asp>1.2)pan=V.add(pan,V.mul(Rn,u*asp*.26*ST.side))}const cam=V.add(V.mul(d,near_),pan),near=.02,far=1e5,A=1/tan,vw=new Float32Array([Rn[0],Un[0],d[0],0,Rn[1],Un[1],d[1],0,Rn[2],Un[2],d[2],0,-V.dot(Rn,cam),-V.dot(Un,cam),-V.dot(d,cam),1]);
 const pr=new Float32Array([A/asp,0,0,0,0,A,0,0,0,0,(far+near)/(near-far),-1,0,0,2*far*near/(near-far),0]);
 const c={L,D,S:ST.S,T:ST.T,W,H,cam,F,Rn,Un,tan,asp,vp:mulM(pr,vw),sunDir:si.dir,skyK:L>4?sstep(4.2,6,L):0,tw:L<6?.25:0,labels:[],dist:Math.hypot(...V.sub(cam,[0,0,0]))};
 Object.assign(GLOB,{uVP:c.vp,uCam:cam,uR:V.mul(Rn,tan*asp),uU:V.mul(Un,tan),uF:F,uD:D,uL:L,uT:ST.T,uS:ST.S,uRes:[W,H],uNF:[near,far],uFade:1,uN3:NOISE});return c}
let NOISE=null;
const have=n=>{try{return eval(n)}catch{return null}};
function render(L,zoomV=0){const P=POST;gl.bindFramebuffer(gl.FRAMEBUFFER,P.msf||P.scene);gl.viewport(0,0,P.w,P.h);gl.depthMask(true);gl.clearColor(0,0,0,1);gl.clearDepth(1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 const c=frameState(L);Object.assign(FX,{dof:0,aperture:1,focus:c.dist,bloom:.62,exp:1,vig:.55,tint:[1,1,1]});
 if(L>4.1)Space.drawBack(c);if(L>9.2)Space.drawSolar(c);
 const City=have('CityStage'),Micro=have('MicroStage');
 if(L<5.7&&L>-2.6&&City)City.draw(c,FX);
 if(L>4.15)Earth.draw(c);if(L>7.5&&L<9.7)Space.drawMoon(c);
 if(L<.9&&Micro)Micro.draw(c,FX);
 FX.zoom=clamp(zoomV*.05,-.16,.16);if(Math.abs(FX.zoom)<.012)FX.zoom=0;FX.fadeIn=ST.fade;
 if(L>10&&L<14.5)FX.bloom=.8;if(L>16.5)FX.exp=lerp(lerp(1,.66,band(L,20.4,19.3,17.8,16.8)),1.15,sstep(20,20.9,L));
 FX.aa=1-Math.max(sstep(4.4,4.9,L),band(L,-9,-9.35,-12.7,-12.9))*(P.msf?1:.5);FX.sharp=.32*(1-sstep(8.8,9.6,L))*(L<-8.9&&L>-12.8?0:1);
 postFX(FX,canvas.width,canvas.height);return c}
// ---------- الواجهة ----------
const U=[[9.461e15,'سنة ضوئية'],[1e12,'مليار كيلومتر',1e12],[1e9,'مليون كيلومتر',1e9],[1e3,'كيلومتر',1e3],[1,'متر',1],[1e-2,'سنتيمتر',1e-2],[1e-3,'مليمتر',1e-3],[1e-6,'ميكرومتر',1e-6],[1e-9,'نانومتر',1e-9],[1e-12,'بيكومتر',1e-12],[0,'فيمتومتر',1e-15]];
const fmt=m=>{for(const[lo,n,k]of U)if(m>=lo*(lo===9.461e15?.1:1)){const v=m/(k||lo);return[v>=1000?Math.round(+v.toPrecision(3)).toLocaleString('en-US'):+v.toPrecision(v<10?2:3)+'',n]}};
let capI=-1,capT=0,lastNum='';const rb=[];
function buildUI(){const r=$('rule');STAGES.forEach((s,i)=>{if(!s.n)return;const b=document.createElement('button');b.type='button';b.innerHTML=`<i></i><span data-t="${s.n}">${tr(s.n)}</span>`;b.style.top=yOf(s.L)+'%';b.onclick=()=>{stopAuto();flyTo(s.L)};r.append(b);rb.push([b,s])})}
const yOf=L=>(LMAX-L)/(LMAX-LMIN)*100;
const labEl={};
// العنوان الطويل يصغر قليلًا على الجوال الضيق بدل أن ينكسر على سطرين
const fitTitle=()=>{const h=$('ct');h.style.fontSize='';const k=innerWidth<761?h.clientWidth/h.scrollWidth:1;if(k<1)h.style.fontSize=(parseFloat(getComputedStyle(h).fontSize)*k*.99).toFixed(1)+'px'};
function ui(c){const L=c.L;$('pt').style.top=yOf(L)+'%';const w=2*c.tan*Math.max(1,Math.min(c.asp,1.9))*c.D;const[n,u]=fmt(w);const s=n+u;if(s!==lastNum){lastNum=s;$('num').innerHTML=`<b>${n}</b> ${tr(u)}`;$('exp').innerHTML=`10<sup>${(''+Math.round(Math.log10(w))).replace('-','−')}</sup> m`}
 let k=STAGES.findIndex(s=>L<=s.a&&L>=s.b);if(!ST.started)k=-1;if(Math.abs(ST.v)>3.2&&!ST.auto)k=-1;if(ST.auto&&ST.auto.back)k=-1;
 if(k!==capI){if(!$('cap').classList.contains('h')){$('cap').classList.add('h');capT=ST.T+.45}capI=k}
 else if(k>=0&&$('cap').classList.contains('h')&&ST.T>capT){$('ct').textContent=tr(STAGES[k].t);$('cp').textContent=tr(STAGES[k].p);fitTitle();$('cap').classList.remove('h')}
 let best=null,bd=9;for(const[b,s]of rb){const d=(L<=s.a&&L>=s.b)?0:Math.min(Math.abs(L-s.a),Math.abs(L-s.b))+.5;if(d<bd){bd=d;best=b}}for(const[b]of rb)b.classList.toggle('on',b===best);
 const seen=new Set();const X=innerWidth,Y=innerHeight;for(const[key,txt,p,a,me]of c.labels){if(a<.02)continue;const v=c.vp,x=v[0]*p[0]+v[4]*p[1]+v[8]*p[2]+v[12],y=v[1]*p[0]+v[5]*p[1]+v[9]*p[2]+v[13],w=v[3]*p[0]+v[7]*p[1]+v[11]*p[2]+v[15];if(w<=0)continue;const sx=(x/w*.5+.5)*X,sy=(.5-y/w*.5)*Y;const rl=LANG==='en';if(sx<(rl?40:70)||sx>X-(rl?70:40)||sy<70||sy>Y-60||(X<761&&sy>Y-300))continue;
  let e=labEl[key];if(!e){e=labEl[key]=document.createElement('span');e.textContent=tr(txt);if(me)e.className='me';$('labs').append(e)}seen.add(key);e.style.transform=`translate(${sx.toFixed(1)}px,${(sy+20).toFixed(1)}px) translateX(-50%)`;e.style.opacity=a.toFixed(2)}
 for(const k in labEl)if(!seen.has(k)&&labEl[k].style.opacity!=='0')labEl[k].style.opacity=0}
let fly=null;function flyTo(L){const d=Math.abs(L-ST.L);fly={a:ST.L,b:L,t:0,T:clamp(1.6+d*.33,1.6,9)}}
function startAuto(){fly=null;ST.auto={t:0,back:false};if(Math.abs(ST.L-LMAX)>.3){ST.auto={t:0,back:true,a:ST.L,T:clamp(1.5+(LMAX-ST.L)*.24,1.5,9),then:true}}say($('auto'),'إيقاف')}
function stopAuto(){if(!ST.auto)return;ST.auto=null;ST.Lt=ST.L;say($('auto'),'رحلة تلقائية')}
const ease=t=>t<.5?8*t*t*t*t:1-Math.pow(-2*t+2,4)/2;
// الرحلة تبدأ فورًا وباقي المشاهد تُجهَّز أثناءها؛ لو سبقها المشاهد توقف لحظة عند آخر مشهد جاهز
const LIM=[12.3,5.75,.95,-99],GATE=3.1;function gate(dt){const l=Math.max(LIM[ST.ph],People.ok?-99:GATE),g=ST.L<l;if(g){ST.L=l;ST.go=0}else ST.go=Math.min(1,ST.go+dt*.7);if(g!==ST.gated){ST.gated=g;const h=$('hint');if(g){say(h,'لحظة، نجهّز المشهد التالي');h.hidden=false}h.classList.toggle('in',g)}}
function step(dt){ST.T+=dt;ST.S+=dt*ST.spd;const L0=ST.L,dg=dt*ST.go;
 if(ST.auto){const A=ST.auto;A.t+=dg;if(A.back){const k=clamp(A.t/A.T);ST.L=lerp(A.a,LMAX,ease(k));if(k>=1){if(A.then)ST.auto={t:0,back:false};else stopAuto()}}else if(A.t<90)ST.L=hermite(PATH,A.t,1);else if(A.t>97.5)ST.auto={t:0,back:true,a:ST.L,T:11.5};ST.Lt=ST.L;ST.yt*=Math.exp(-dt*.8);ST.pt*=Math.exp(-dt*.8)}
 else if(fly){fly.t+=dg;const k=clamp(fly.t/fly.T);ST.L=lerp(fly.a,fly.b,k*k*k*(k*(k*6-15)+10));ST.Lt=ST.L;ST.yt*=Math.exp(-dt);ST.pt*=Math.exp(-dt);if(k>=1)fly=null}
 else{ST.Lt=clamp(ST.Lt,LMIN,LMAX);ST.L+=(ST.Lt-ST.L)*(1-Math.exp(-dt*4.2));const z=Math.abs(ST.Lt-ST.L);ST.yt*=Math.exp(-dt*Math.min(z,1.2));ST.pt*=Math.exp(-dt*Math.min(z,1.2))}
 gate(dt);if(ST.auto)ST.Lt=ST.L;const e=1-Math.exp(-dt*7);ST.yaw+=(ST.yt-ST.yaw)*e;ST.pit+=(ST.pt-ST.pit)*e;ST.v=dt>0?lerp(ST.v,(ST.L-L0)/dt,.3):ST.v;ST.fade=Math.min(1,ST.fade+dt*.7);ST.up=ST.started?Math.max(0,ST.up-dt*.45):1;ST.side+=((LANG==='en'?-1:1)-ST.side)*(ST.open?1-Math.exp(-dt*2.5):1);
 Space.tick(dt*ST.spd,ST.L);const City=have('CityStage');if(City&&ST.L<3.6&&ST.L>-1.6)City.tick(dt*ST.spd,ST.L)}
// ---------- جودة تتكيف مع الجهاز ----------
const QL=[1,.86,.74,.62,.52,.42];let qi=0,ema=16,good=0,cool=0,qfail=-1,gms=0,tq=null,was=0,lock=0;
// زمن كرت الشاشة الفعلي حين يتيحه المتصفح، حتى لا نخفض الجودة بلا فائدة إن كان المتصفح نفسه محدود الإطارات
const TQ=gl.getExtension('EXT_disjoint_timer_query_webgl2');
function gpuBegin(){if(!TQ)return false;if(tq){if(!gl.getQueryParameter(tq,gl.QUERY_RESULT_AVAILABLE))return false;const v=gl.getQueryParameter(tq,gl.QUERY_RESULT)/1e6;if(!gl.getParameter(TQ.GPU_DISJOINT_EXT)&&v>0&&v<500)gms=gms?lerp(gms,v,.12):v;gl.deleteQuery(tq)}tq=gl.createQuery();gl.beginQuery(TQ.TIME_ELAPSED_EXT,tq);return true}
function size(){const d=Math.min(devicePixelRatio||1,2);let w=innerWidth*d,h=innerHeight*d;const mx=Math.sqrt(3.2e6/(w*h));if(mx<1){w*=mx;h*=mx}canvas.width=Math.max(2,w|0);canvas.height=Math.max(2,h|0);const q=QL[qi];resizeTargets(Math.max(64,(w*q)|0),Math.max(64,(h*q)|0),qi<2?ST.ms:0)}
let big=0,pq=0;function adapt(ms){if(ms>180){if(++big<4)return;ms=180}else big=0;ema+=(ms-ema)*.06;cool-=ms;lock-=ms;if(cool>0)return;const set=(q,c)=>{qi=clamp(q,0,QL.length-1);cool=c;good=0;gms=0;size()};
 if(!TQ&&was){const w=was;was=0;if(ema>w*.92){lock=60000;set(pq,2500);return}}
 const slow=TQ?gms>13.5&&ema>18.5:ema>21&&lock<=0;if(slow&&qi<QL.length-1){was=ema;pq=qfail=qi;set(qi+((TQ?gms:ema)>34?2:1),1500);return}
 if(qi>0&&(TQ?gms&&gms*Math.pow(QL[qi-1]/QL[qi],2)*(qi===2?1.35:1)<9.5:ema<17.6&&qi-1!==qfail)){good+=ms;if(good>5000)set(qi-1,2500)}else good=0}
let last=0;function loop(t){requestAnimationFrame(loop);const ms=t-last;last=t;if(!ST.ready||ST.hold)return;const t0=performance.now();const dt=Math.min(ms/1000,.05);step(dt);
 // أول رسم لأي مشهد يكلّف وقتًا، فنرسم زاوية صغيرة منه مسبقًا
 if(ST.warm.length){gl.enable(gl.SCISSOR_TEST);gl.scissor(0,0,8,8);render(ST.warm.shift());gl.disable(gl.SCISSOR_TEST)}
 const tm=gpuBegin();const c=render(ST.L,ST.v);if(tm)gl.endQuery(TQ.TIME_ELAPSED_EXT);ui(c);adapt(ms);ST.js=performance.now()-t0;const A=have('Sound');if(A)A.update(ST,dt);
 ST.idle+=dt;document.body.classList.toggle('off',!ST.started||(ST.auto&&!ST.auto.back?false:ST.idle>14&&ST.started&&!!ST.auto))}
// ---------- الإدخال ----------
function input(){const act=()=>{ST.idle=0};const manual=()=>{act();$('hint').classList.remove('in');if(ST.auto)stopAuto();fly=null};
 addEventListener('wheel',e=>{if(!ST.started)return;e.preventDefault();manual();const k=e.deltaMode===1?33:1;ST.Lt=clamp(ST.Lt-clamp(-e.deltaY*k,-160,160)*.0026,LMIN,LMAX)},{passive:false});
 const P=new Map();let pd=0;canvas.addEventListener('pointerdown',e=>{if(!ST.started)return;canvas.setPointerCapture(e.pointerId);P.set(e.pointerId,[e.clientX,e.clientY]);pd=0;act()});
 canvas.addEventListener('pointermove',e=>{const p=P.get(e.pointerId);if(!p)return;const dx=e.clientX-p[0],dy=e.clientY-p[1];p[0]=e.clientX;p[1]=e.clientY;act();if(P.size===2){const[a,b]=[...P.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pd){manual();ST.Lt=clamp(ST.Lt-Math.log10(d/pd)*3.2,LMIN,LMAX)}pd=d}
  else if(e.pointerType==='touch'){ST.yt-=dx*.005;if(Math.abs(dy)>.1){manual();ST.Lt=clamp(ST.Lt+dy*.0085,LMIN,LMAX)}}else{ST.yt-=dx*.0042;ST.pt=clamp(ST.pt+dy*.0036,-1.6,1.6)}});
 const up=e=>{P.delete(e.pointerId);pd=0};canvas.addEventListener('pointerup',up);canvas.addEventListener('pointercancel',up);
 addEventListener('keydown',e=>{if(!ST.started||e.target.tagName==='INPUT')return;act();const S=STAGES.filter(s=>s.n);if(e.key==='ArrowUp'||e.key==='+'||e.key==='='){manual();ST.Lt-=.35}else if(e.key==='ArrowDown'||e.key==='-'){manual();ST.Lt+=.35}else if(e.key===' '&&e.target.tagName!=='BUTTON'){e.preventDefault();ST.auto?stopAuto():startAuto()}else if(e.key>='1'&&e.key<='9'){stopAuto();flyTo(S[+e.key-1].L)}else return;if(e.key.startsWith('Arrow'))e.preventDefault()});
 $('auto').onclick=()=>ST.auto?stopAuto():startAuto();$('spd').oninput=e=>{const v=+e.target.value;ST.spd=v<40?+(v/40).toFixed(1):+(Math.pow(30,(v-40)/60)).toFixed(v<60?1:0);$('spdv').textContent=ST.spd+'×'};
 $('full').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.();
 $('snd').onclick=()=>{const A=have('Sound');if(!A)return;const m=A.toggle();$('wav').style.display=m?'none':'';aria($('snd'),m?'تشغيل الصوت':'كتم الصوت')};
 const begin=a=>{ST.started=true;$('intro').classList.add('go');setTimeout(()=>$('intro').hidden=true,1200);have('Sound')?.start();canvas.focus({preventScroll:true});if(a){ST.auto={t:0,back:false};say($('auto'),'إيقاف')}};$('go').onclick=()=>begin(true);$('free').onclick=()=>{begin(false);const h=$('hint');say(h,matchMedia('(pointer:coarse)').matches?'اسحب بإصبعك للأعلى للدخول، أو قرّب بإصبعين':'حرّك عجلة الفأرة للدخول، واسحب لتدور حول المشهد');h.hidden=false;setTimeout(()=>h.classList.add('in'),900)};
 addEventListener('resize',size);addEventListener('resize',fitTitle);addEventListener('mousemove',act);document.addEventListener('visibilitychange',()=>have('Sound')?.hide(document.hidden));
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();let n=9;try{n=+sessionStorage.g2a||0;sessionStorage.g2a=n+1}catch{}n<2?location.reload():document.body.classList.add('nogl')})}
// ---------- التحميل ----------
const wait=()=>new Promise(r=>document.hidden?setTimeout(r,0):requestAnimationFrame(()=>setTimeout(r,0)));
const compiled=async ph=>{for(const p of PROGS)if(p.ph===ph){if(PAR)while(!gl.getProgramParameter(p.p,PAR.COMPLETION_STATUS_KHR)&&!gl.isContextLost())await new Promise(r=>setTimeout(r,8));finish(p);if(!PAR&&ph)await wait()}};
const later=[]; // مجسمات المدينة والخلايا
async function boot(){let done=0,seen=0,sky=false,bad=null;const run=async(t,f)=>{say($('lt'),t);$('lb').style.width=Math.min(done++/9*100,100)+'%';if(performance.now()-seen>90){await wait();seen=performance.now()}const q=performance.now();await f();(ST.prof??=[]).push(t+' '+(q|0)+'+'+(performance.now()-q|0))};
 later.push(...have('CityStage').steps,...have('MicroStage').steps);size();
 // خيوط المعالج تحسب الضجيج وكرت الشاشة يترجم؛ نستغل الانتظار في بناء المجسمات، وما يبقى نبنيه بعد البدء
 (async()=>{NOISE=GLOB.uN3=makeNoise3(await Jobs.P.noise);await compiled(0)})().then(()=>sky=true,e=>bad=e);
 while(!sky){if(bad)throw bad;const s=later.shift();if(s)await run(...s);else await run('نبني المجرة',async()=>{while(!sky&&!bad)await new Promise(r=>setTimeout(r,8))});await new Promise(r=>setTimeout(r,0))}
 await run('نوزّع النجوم',()=>Space.init());
 await run('لمسات أخيرة',()=>{qi=0;size();for(let i=0;i<2;i++)__J.bench(20.6,1);const m=Math.min(...[1,1,1,1].map(n=>__J.bench(20.6,n)));ST.gpu=m;ST.hold=false;qi=m<13?0:m<19?1:m<27?2:m<40?3:m<62?4:5;ema=16;size()});
 if(Jobs.local)await rest();
 const e=gl.getError();if(e)console.warn('GL',e);$('lb').style.width='100%';ST.ready=true;$('load').hidden=true;$('go').hidden=false;$('free').hidden=false;$('go').focus({preventScroll:true});ST.open=performance.now();if(!Jobs.local)rest().catch(fail)}
// باقي المشاهد: تُترجم وتُجهَّز بينما يقرأ المشاهد المقدمة أو يعبر الفضاء
async function rest(){if(ST.ph)return;const next=async(ph,L)=>{ST.warm.push(...L);while(ST.ready&&ST.warm.length&&!document.hidden)await wait();ST.ph=ph;(ST.prof??=[]).push('مرحلة '+ph+' '+(performance.now()|0))};
 while(later.length){later.shift()[1]();await wait()}await compiled(1);await Earth.init();await next(1,[11.8,9.5,8.6,7.2,5.8]);await compiled(2);People.build();People.all.then(()=>ST.warm.push(2,.9,.3,-.4,-1.4));await next(2,[4.6,3.3,2,.9]);await compiled(3);await next(3,[-.6,-2.2,-3.2,-3.8,-4.5,-5.2,-5.9,-6.5,-7.5,-8.5,-10,-13,-14])}
const fail=e=>{console.error(e);document.body.classList.add('nogl');delete $('err').dataset.t;$('err').textContent=tr('تعذر تشغيل التجربة على هذا الجهاز. ')+(location.hash.includes('debug')?e.message:tr('جرّب تحديث المتصفح أو جهازًا آخر.'))};
window.__J={ST,FX,shot(L,S){ST.hold=true;ST.up=0;ST.L=ST.Lt=L;ST.fade=1;ST.started=true;$('intro').hidden=true;document.body.classList.remove('off');if(S!=null){ST.S=S;ST.T=S}ST.v=0;const C=have('CityStage');if(C&&L<4&&L>-1.6)C.tick(.02,L);const c=render(L);capI=-1;capT=0;ui(c);capT=0;ST.T+=1;ui(c);gl.finish();return[L,canvas.width,canvas.height,gl.getError()].join()},sheet(list,cols=3,S=5){const o=document.getElementById('sh')||document.body.appendChild(Object.assign(document.createElement('canvas'),{id:'sh'}));o.style.cssText='position:fixed;inset:0;width:100%;height:100%;z-index:99;background:#000';o.width=1800;o.height=1012;const g=o.getContext('2d'),r=Math.ceil(list.length/cols),w=1800/cols,h=w*9/16;g.fillRect(0,0,1800,1012);list.forEach((L,i)=>{const[a,b]=Array.isArray(L)?L:[L,S];this.shot(a,b);g.drawImage(canvas,(i%cols)*w,(i/cols|0)*h,w,h);g.fillStyle='#ff0';g.font='20px sans-serif';g.fillText(String(a),(i%cols)*w+30,(i/cols|0)*h+24)});return 'ok'},unsheet(){document.getElementById('sh')?.remove()},free(){ST.hold=false},q(i){qi=i;size()},
 bench(L,n=30){const T=ST.T;ST.hold=true;const px=new Uint8Array(4),t=performance.now();for(let i=0;i<n;i++){ST.T+=.016;ST.S+=.016;render(L)}gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px);ST.T=T;return+((performance.now()-t)/n).toFixed(2)}};
onLang=()=>{capI=-1;lastNum='';for(const k in labEl){labEl[k].remove();delete labEl[k]}};
buildUI();input();requestAnimationFrame(loop);
boot().catch(fail);
