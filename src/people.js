// ---------- الناس واليد: منحوتات من دوال المسافة ----------
const SKIN_D=.00035; // نقطة التركيز تحت سطح الجلد بـ0.35 ملم
const HB=[.31,-.31]; // موضع الشخص بالنسبة للإصبع
const pPpl=prog('people',WM+`layout(location=0) in vec3 aP;layout(location=1) in vec3 aN;layout(location=2) in vec4 aA;layout(location=3) in vec4 iA;layout(location=4) in vec4 iB;uniform float uHero,uWave;uniform vec3 uEl;out vec3 vP,vN,vL;out vec4 vA;flat out vec3 vC;
void main(){vec3 q=aP,n=aN;vL=aP;vA=aA;vC=iB.rgb;if(uHero<.5){float ph=iA.w,s=sin(ph),sd=sign(q.x);float lg=smoothstep(.95,.0,q.y);q.z+=sd*s*lg*.085*smoothstep(.0,.17,abs(q.x));q.y+=max(0.,sd*cos(ph))*.05*smoothstep(.16,.02,q.y)+abs(cos(ph))*.018;if(abs(q.x)>.19&&q.y<1.35)q.z-=sd*s*(1.35-q.y)*.3;q.x+=s*.012*q.y;}
 else{if(uHero>1.5){vec2 d=q.xy-uEl.xy;float c=cos(uWave),s=sin(uWave);q.xy=uEl.xy+vec2(c*d.x-s*d.y,s*d.x+c*d.y);n.xy=vec2(c*n.x-s*n.y,s*n.x+c*n.y);}else{float br=sin(uT*1.4)*.003;q.z+=br*smoothstep(.9,1.25,q.y);q.x+=sin(uT*.7)*.004*smoothstep(1.3,1.7,q.y);}}
 q*=iB.w;float c=cos(iA.z),s=sin(iA.z);q.xz=vec2(c*q.x+s*q.z,-s*q.x+c*q.z);n.xz=vec2(c*n.x+s*n.z,-s*n.x+c*n.z);vP=q+vec3(iA.x,0,iA.y);vN=n;gl_Position=toClip(vP);}`,
LIT+`in vec3 vP,vN,vL;in vec4 vA;flat in vec3 vC;out vec4 o;uniform float uHero;
void main(){vec3 N=normalize(vN),V_=-normalize((vP-vec3(0,H0,0))/uD-uCam);float d=length(vP-vec3(0,H0,0)-uCam*uD);float sp;vec3 p=vL;float skin=smoothstep(.4,.6,vA.y),shm=smoothstep(.4,.6,vA.z)*(1.-skin),blk=smoothstep(.4,.6,vA.w);
 float fw=max(fwidth(p.y),.0004);vec3 a=vC*(.93+.1*fbm3(p*2.));
 float an=atan(p.x,p.z);
 if(uHero>.5&&p.z>0.&&p.y>.9&&p.y<1.47){a*=1.-.3*smoothstep(.0022+fw,.0012,abs(p.x-.012))*step(p.y,1.45);float bt=length(vec2(p.x,fract((p.y-1.)/.085)*.085-.0425));a=mix(a,vec3(.85),smoothstep(.0055+fw,.004,bt)*.35*step(1.05,p.y));float pk=max(abs(p.x-.1)-.045,abs(p.y-1.24)-.05);a*=1.-.18*smoothstep(.002+fw,.001,abs(pk));}
 vec2 q=vec2(an*3.2,p.y*11.)*vec2(4.,3.2);q+=.08*sin(q.yx*2.);vec2 f=abs(fract(q)-.5);float ck=step(.5,fract((floor(q.x*2.)+floor(q.y*2.))*.5));ck=max(ck,step(f.x,.12)*.7);ck=mix(ck,.52,smoothstep(.12,.5,max(fwidth(q.x),fwidth(q.y))));vec3 red=uHero>.5||vC.r+vC.g>1.2?mix(vec3(.8,.77,.72),vec3(.5,.03,.03),ck):vC*.8;a=mix(a,red,shm);
 vec3 sk=vec3(.5,.31,.205);
 if(skin>0.){float hd=smoothstep(1.48,1.5,p.y);vec3 s=sk;s=mix(s,vec3(.58,.29,.21),.45*exp(-pow(length((p-vec3(0,1.612,.1))*vec3(1.,1.4,1.))/.03,2.))*hd);
  float bd=smoothstep(1.592,1.574,p.y+abs(p.x)*-.28+.004)*hd;bd=max(bd,smoothstep(.0065+fw,.003,abs(p.y-1.5935+p.x*p.x*6.))*smoothstep(.034,.026,abs(p.x))*hd);float mouth=smoothstep(.0028+fw,.0012,abs(p.y-1.5795-p.x*p.x*7.))*smoothstep(.026,.02,abs(p.x))*hd;
  s=mix(s,vec3(.035,.025,.02),bd*.88*smoothstep(.02,.05,p.z));s=mix(s,vec3(.3,.1,.08),smoothstep(.0065,.004,abs(p.y-1.578-p.x*p.x*5.))*smoothstep(.024,.018,abs(p.x))*hd*.8);s=mix(s,vec3(.06,.02,.02),mouth);
  vec2 e=vec2(abs(p.x)-.0325,p.y-1.6385);if(p.z>.05&&hd>.5){float ey=length((e+vec2(0.,.0006))*vec2(.98,2.55-14.*abs(e.x)));float ew=smoothstep(.0145+fw*.5,.0125,ey);vec3 ec=mix(vec3(.5,.45,.41),vec3(.035,.02,.014),smoothstep(.0084+fw*.5,.0068,length(e+vec2(.0008,0.))));ec+=vec3(1.)*smoothstep(.0018+fw*.3,.001,length(e-vec2(.002,.002)));s=mix(s,vec3(.05,.03,.025),smoothstep(.018+fw,.0145,ey));s=mix(s,ec,ew);float br=smoothstep(.0052+fw*.5,.0022,abs(e.y-.0205+e.x*e.x*11.))*smoothstep(.024,.014,abs(e.x));s=mix(s,vec3(.03,.02,.015),br*.9);}
  a=mix(a,s,skin);}
 a=mix(a,vec3(.012),blk);
 vec3 L=lamps(vP,N,V_,18.,sp);vec3 lt=L*1.05+amb(N)*1.7+shopL(vP,N)*1.25;float bk=pow(1.-max(dot(N,V_),0.),3.);lt+=vec3(1.,.72,.45)*bk*.38*smoothstep(-.2,.6,N.y+.3);
 if(uHero>.5){vec3 k=normalize(vec3(-.55,.35,.8));float w=max((dot(N,k)+.35)/1.35,0.);lt+=vec3(1.,.8,.6)*w*.34;}
 vec3 c=a*lt*mix(.35,1.,vA.x)+sp*(skin*.05+blk*.03+.004);c+=skin*vec3(.2,.03,.01)*pow(max(1.-abs(dot(N,V_)),0.),2.)*.4;
 vec3 rd=-V_;c=haze(c,vP,rd,d);o=vec4(c,1);}`);
// بصمة وجلد: vF بالمتر من سطح الإصبع
const pHand=prog('hand',`layout(location=0) in vec3 aP;layout(location=1) in vec3 aN;layout(location=2) in vec4 aA;uniform float uWave;uniform vec3 uEl;out vec3 vF,vN,vC;out float vAo;
void main(){vec3 q=aP,n=aN;vF=aP;vC=aA.yzw;vAo=aA.x;if(uWave!=0.){vec2 d=q.xy-uEl.xy;float c=cos(uWave),s=sin(uWave);q.xy=uEl.xy+vec2(c*d.x-s*d.y,s*d.x+c*d.y);n.xy=vec2(c*n.x-s*n.y,s*n.x+c*n.y);}vN=n;gl_Position=uVP*vec4(q/uD,1);}`,
LIT+`in vec3 vF,vN,vC;in float vAo;out vec4 o;uniform vec3 uJ[14],uJd[14];uniform float uPulse;
float rid(vec2 q,out float cr){vec2 w=vec2(texture(uN3,vec3(q*.045,.2)).r,texture(uN3,vec3(q*.045,.7)).g)-.5;q+=w*1.1+(vec2(texture(uN3,vec3(q*.21,.4)).r,texture(uN3,vec3(q*.21,.9)).g)-.5)*.16;vec2 c=q-vec2(.55,.9);float r=length(vec2(c.x,c.y*(c.y>0.?.74:1.12)));float an=atan(c.y,c.x);float ph=r/.46+an/6.2831853*step(r,99.);
 float h=.5+.5*cos(6.2831853*ph);h=smoothstep(.1,.72,h);h*=.82+.3*texture(uN3,vec3(q*.33,.1)).r;float kr=floor(ph+.5),rr=max((kr-an/6.2831853)*.46,.2);float s=an*rr/.52;float po=length(vec2((fract(s+kr*.37)-.5)*.52,(ph-kr)*.46));cr=smoothstep(.085,.045,po)*smoothstep(.8,.3,1.-h);return h-cr*.5;}
void main(){vec3 N=normalize(vN);vec3 vP=vF+vec3(0,H0,0);vec3 V_=normalize(uCam-vF/uD);float D=uD;vec3 cm=vC;
 float pal=smoothstep(-.15,.5,N.z);float n1=fbm3(cm*.11),n2=fbm3(cm*.5+.3),n3=texture(uN3,cm*3.).a;
 vec3 a=mix(vec3(.5,.3,.2),vec3(.66,.39,.285),pal);a=mix(a,vec3(.7,.32,.24),pal*smoothstep(.45,.7,n1)*.55);a*=.86+.26*n2;
 // ثنيات المفاصل وخطوط الكف
 float cr=0.;for(int i=0;i<14;i++){vec3 d=cm-uJ[i];float R=length(d);if(R<1.7){float s=dot(d,uJd[i]);float w=(texture(uN3,cm*vec3(.35,.12,.2)+float(i)*.17).r-.5)*.22;float vr=.45+1.1*texture(uN3,cm*vec3(.5,.2,.4)+float(i)*.31).g;cr+=(smoothstep(.1*vr,.0,abs(s+w))+.3*vr*smoothstep(.05,.0,abs(s+w*2.2-.2))+.2*smoothstep(.04,.0,abs(s-w*2.-.34+.7*w)))*vr*smoothstep(1.7,1.,R);}}
 vec2 h=cm.xy;float wv=(texture(uN3,vec3(h*.12,.3)).r-.5)*.5;float l1=abs(length(h-vec2(3.9,2.6))-3.7+wv)+step(h.x,.2)*0.;float cA=smoothstep(.09,.0,l1)*smoothstep(7.4,6.,h.y)*smoothstep(-.2,.6,3.2-h.x)*smoothstep(-.6,.6,h.y);
 float l2=abs(h.y-(5.9-.09*(h.x-3.)*(h.x-3.)*.55)+wv);cA=max(cA,smoothstep(.085,.0,l2)*smoothstep(-3.4,-2.,h.x)*smoothstep(3.4,2.8,h.x));float l3=abs(h.y-(7.3-.05*(h.x+3.4)*(h.x+3.4)*-.5)-.0*h.x+wv*.8);cA=max(cA,smoothstep(.08,.0,l3)*smoothstep(-4.2,-3.,h.x)*smoothstep(1.9,1.,h.x));
 cr=sat(cr*pal+cA*pal);float fine=pow(1.-abs(texture(uN3,vec3(cm.x*.9,cm.y*2.6,cm.z)).r*2.-1.),9.);cr=max(cr*.85,fine*.16*pal);a=mix(a,vec3(.42,.17,.12),cr*.55);a=mix(a,vec3(.74,.33,.27),pal*.35*smoothstep(8.,17.,cm.y)*smoothstep(.3,.6,n2));
 // البصمة
 vec2 q=vF.xy*1000.;float pm=length(vF/uD-uCam)*2.*length(uU)/uRes.y*uD*1000.;float det=smoothstep(.2,.05,pm);float pad=smoothstep(13.,8.,length(q));float ridge=.6,po=0.;vec3 Nn=N;
 float mic=(n3-.5);Nn=normalize(Nn+(vec3(texture(uN3,cm*1.7).r,texture(uN3,cm*1.7+.4).g,.5)-.5)*.16*smoothstep(.5,.08,pm));
 if(det>0.&&pal>.1){float e=max(.018,pm*.7),p2;ridge=rid(q,po);float rx=rid(q+vec2(e,0),p2),ry=rid(q+vec2(0,e),p2);vec2 g=vec2(rx-ridge,ry-ridge)/e;Nn=normalize(Nn-vec3(g*.115,0.)*det*mix(.35,1.,pad)*pal);a*=mix(1.,.72+.36*ridge,det);a=mix(a,vec3(.42,.15,.11),(1.-ridge)*.35*det);}
 float sp;vec3 L=lamps(vP,Nn,V_,34.,sp);vec3 k=normalize(vec3(-.62,.5,.62));float cl=smoothstep(-.6,-1.6,uL);float nd=dot(Nn,k),nw=dot(N,k);vec3 wr=max((vec3(nd)+vec3(.5,.22,.14))/(1.+vec3(.5,.22,.14)),0.);
 vec3 lt=L*.8+amb(Nn)*1.5+shopL(vP,Nn)*1.1+vec3(1.,.84,.68)*wr*mix(.62,1.25,cl);
 vec3 c=a*lt*mix(.25,1.,vAo)*(1.-cr*.35);
 float ed=pow(1.-max(dot(N,V_),0.),2.4);c+=vec3(.75,.14,.05)*ed*.34*(.5+.5*uPulse*.4+.3);c+=vec3(1.,.68,.42)*pow(1.-max(dot(N,V_),0.),4.)*.4;
 vec3 hv=normalize(k+V_);float gl=pow(max(dot(Nn,hv),0.),46.)*.34+pow(max(dot(Nn,hv),0.),14.)*.06;c+=vec3(1.,.93,.86)*gl*mix(.8,1.35,cl)*(.35+.65*ridge)+sp*.012;
 // قطرات عرق دقيقة على المسام
 if(det>0.)c+=vec3(1.,.95,.9)*po*det*pad*pow(max(dot(normalize(N+vec3((n3-.5)*.3)),hv),0.),30.)*.5;
 // عند العبور: يضيء الجلد من الداخل
 float in_=smoothstep(-2.35,-3.1,uL);c=mix(c,c*vec3(1.1,.45,.35)+vec3(.62,.07,.03)*(.55+.45*uPulse)*(.4+.6*ridge),in_*.85);
 o=vec4(c*uFade,uFade);}`);
const manSDF=(hero)=>{const comp={};const f=(x,y,z,out)=>{const ax=Math.abs(x);const t=clamp((y-.07)/1.1),w=lerp(.205,.165,t),dz=lerp(.175,.12,t);const an=Math.atan2(z,x);const fold=.009*Math.sin(an*7+1.3*Math.sin(y*3))*(1-t)*(1-t);
  let th=Math.max((Math.hypot(x/w,z/dz)-1)*Math.min(w,dz)*.9-fold,.07-y,y-1.3);th=smin(th,ell(x,y,z,[0,1.23,-.005],[.2,.27,.125]),.12);th=smin(th,cap(ax,y,z,[0,1.43,-.01],[.165,1.405,-.01],.06,.062),.07);
  const arm=(sx)=>{const X=x*sx;let a=cap(X,y,z,[.19,1.39,-.01],[.245,1.12,-.02],.062,.05);return smin(a,cap(X,y,z,[.245,1.12,-.02],[.25,.88,.05],.05,.045),.03)};th=smin(th,arm(1),.035);
  if(hero){let a=cap(x,y,z,[-.185,1.395,-.01],HERO.el,.062,.052);th=smin(th,a,.045);th=Math.min(th,ell(x,y,z,HERO.el,[.054,.054,.054]))}else th=smin(th,arm(-1),.035);
  const col=cap(ax,y,z,[0,1.455,0],[0,1.485,.004],.062,.058);th=smin(th,col,.02);
  let hd=ell(x,y,z,[0,1.625,.008],[.073,.104,.09]);hd=smin(hd,ell(x,y,z,[0,1.565,.03],[.052,.046,.06]),.04);if(z>0){hd=smin(hd,cap(x,y,z,[0,1.647,.092],[0,1.61,.113],.008,.0125),.014);hd=smin(hd,cap(ax,y,z,[.01,1.606,.1],[.013,1.605,.1],.008,.008),.01);hd=smin(hd,cap(ax,y,z,[.014,1.661,.09],[.05,1.658,.07],.007,.006),.014);hd=smax(hd,-ell(ax,y,z,[.033,1.641,.103],[.019,.011,.015]),.012);hd=smin(hd,ell(ax,y,z,[.0325,1.6385,.077],[.0135,.0125,.013]),.004);hd=smin(hd,ell(ax,y,z,[.045,1.605,.062],[.024,.022,.02]),.03);hd=smin(hd,ell(x,y,z,[0,1.579,.09],[.021,.011,.012]),.012)}
  hd=smin(hd,cap(x,y,z,[0,1.46,0],[0,1.56,0],.05,.05),.02);
  let sh=ell(x,y,z,[0,1.672,-.012],[.098,.092,.112]);const dr=1+.05*Math.sin(an*8+y*9);sh=smin(sh,ell(x,y,z,[0,1.53,-.05],[.135*dr,.19,.095*dr]),.05);sh=smin(sh,cap(ax,y,z,[.09,1.56,.02],[.1,1.3,.095],.036,.03),.045);sh=smax(sh,-Math.max(ell(x,y,z,[0,1.598,.13],[.072,.108,.115]),-z*.2-.2),.018);sh=Math.max(sh,-ell(x,y,z,[0,1.38,.12],[.066,.2,.08]));
  const rr=(yy)=>Math.hypot(Math.hypot(x/.1,(z+.014)/.115)*.107-.107,y-yy-.12*(z+.01)*-1*.35)-.0088;const ag=Math.min(rr(1.709),rr(1.724));
  const ft=Math.min(ell(ax,y,z,[.085,.045,.05],[.046,.04,.125]),9);let hn=ell(x*1,y,z,[.252,.81,.065],[.028,.06,.034]);if(!hero)hn=Math.min(hn,ell(-x,y,z,[.252,.81,.065],[.028,.06,.034]));
  if(out){out.th=th;out.skin=Math.min(hd,hn);out.sh=sh;out.bk=Math.min(ag,ft)}return Math.min(th,hd,sh,ag,ft,hn)};
 return[f,(x,y,z,n,ao)=>{f(x,y,z,comp);const m=Math.min(comp.th,comp.skin,comp.sh,comp.bk);return[ao,comp.skin===m?1:0,comp.sh===m?1:0,comp.bk===m?1:0]}]};
const womanSDF=()=>{const c={};const f=(x,y,z,o)=>{const ax=Math.abs(x),t=clamp((y-.02)/1.2),w=lerp(.27,.15,Math.pow(t,.8)),dz=lerp(.23,.115,Math.pow(t,.8)),an=Math.atan2(z,x);let b=Math.max((Math.hypot(x/w,z/dz)-1)*Math.min(w,dz)*.85-.013*Math.sin(an*6+y*2)*(1-t),.02-y,y-1.25);b=smin(b,ell(x,y,z,[0,1.18,0],[.17,.25,.12]),.1);b=smin(b,cap(ax,y,z,[0,1.34,0],[.13,1.32,0],.06,.06),.06);b=smin(b,cap(ax,y,z,[.15,1.31,0],[.21,1.05,.0],.062,.06),.04);b=smin(b,cap(ax,y,z,[.21,1.05,0],[.2,.9,.12],.06,.062),.04);
  let h=ell(x,y,z,[0,1.53,.012],[.066,.092,.08]);let s=ell(x,y,z,[0,1.55,-.01],[.09,.108,.1]);s=smin(s,ell(x,y,z,[0,1.4,-.005],[.115,.13,.1]),.05);s=smax(s,-ell(x,y,z,[0,1.525,.11],[.05,.07,.085]),.012);const hn=ell(ax,y,z,[.195,.87,.17],[.025,.03,.045]);const bag=rbox(x,y,z,[.29,.78,.06],[.045,.1,.13],.03);if(o){o.b=Math.min(b);o.k=Math.min(h,hn);o.s=s;o.g=bag}return Math.min(b,h,s,hn,bag)};
 return[f,(x,y,z,n,ao)=>{f(x,y,z,c);const m=Math.min(c.b,c.k,c.s,c.g);return[ao,c.k===m?1:0,c.s===m?1:0,0]}]};
// اليد: عظام وأصابع بالسنتيمتر، الأصل عند الرسغ
const HAND=(()=>{const F=[{m:[2.55,9.1,.25],a:5,l:[4.3,2.55,2.05],b:[3,6,5],r:[.93,.83,.77,.66]},{m:[.45,9.55,0],a:.5,l:[4.75,2.95,2.15],b:[6,9,7],r:[.96,.86,.79,.68]},{m:[-1.6,9.05,.08],a:-4.5,l:[4.4,2.75,2.1],b:[9,12,8],r:[.9,.8,.74,.64]},{m:[-3.4,8.0,.35],a:-13,l:[3.4,2.05,1.85],b:[11,13,9],r:[.78,.69,.63,.55]}];
 const J=[],D=[];const fs=F.map(f=>{const a=f.a*RAD;let b=0;const P=[f.m];let p=f.m;f.l.forEach((l,i)=>{b+=f.b[i]*RAD;const d=[Math.sin(a)*Math.cos(b),Math.cos(a)*Math.cos(b),Math.sin(b)];if(i===0){J.push(V.add(p,V.mul(d,2.15)));D.push(d)}else{J.push(p);D.push(d)}p=V.add(p,V.mul(d,l));P.push(p)});return{P,r:f.r}});
 const T=[[2,1.7,.5],[4.75,4.7,1.35],[6.25,7.35,1.75],[7.2,9.55,1.75]],tr=[1.35,1.08,.98,.78];J.push(T[1],T[2]);D.push(V.norm(V.sub(T[2],T[1])),V.norm(V.sub(T[3],T[2])));
 const PD=fs.map(q=>[0,1,2].map(k=>{const c=V.mix(q.P[k],q.P[k+1],k===2?.62:.55),s=k===2?1:.9,r=q.r[k+1];c[2]+=r*.34;return[c,[r*.78*s,k===0?1.35:.85,r*.78]]})),tc=V.mix(T[2],T[3],.55),TP=[[tc[0]-.12,tc[1],tc[2]+.3],[.72,1,.68]];
 const WR0=[0,-9,0],WR1=[0,1.3,.1];
 const mc=[[1.3,1.4,.1],[.45,1.3,0],[-.5,1.3,0],[-1.35,1.4,.1]];
 const f=(x,y,z)=>{let p=9;if(y<11.5){fs.forEach((q,i)=>{p=smin(p,cap(x,y,z,mc[i],q.P[0],1.12,1.02-(i===3?.14:0)),i?.95:.01)});p=smin(p,ell(x,y,z,[2.5,3.9,.95],[1.75,2.9,1.25]),.9);p=smin(p,ell(x,y,z,[-2.35,3.6,.75],[1.35,3.0,1.15]),.9);p=smin(p,ell(x,y,z,[-.2,8.1,.45],[3.4,1.0,.85]),.7);p=smax(p,-ell(x,y,z,[.1,5.4,2.35],[1.9,2.5,1.25]),1.1);
   p=smin(p,Math.max(cap(x*.7,y,z+.05,WR0,WR1,1.85,1.72),-6.9-y),1.5)}
  let d=p;if(y>6)for(let i=0;i<4;i++){const q=fs[i],P=q.P,r=q.r;let g=cap(x,y,z,P[0],P[1],r[0],r[1]);g=smin(g,cap(x,y,z,P[1],P[2],r[1]*.97,r[2]),.12);g=smin(g,cap(x,y,z,P[2],P[3],r[2]*.96,r[3]),.12);
   // حشوات الأصابع
   for(let k=0;k<3;k++)g=smin(g,ell(x,y,z,PD[i][k][0],PD[i][k][1]),.3);d=smin(d,g,.42)}
  if(x<-1||y<-1.6||y>12.4)return d;let g=cap(x,y,z,T[0],T[1],tr[0],tr[1]);g=smin(g,cap(x,y,z,T[1],T[2],tr[1]*.96,tr[2]),.2);g=smin(g,cap(x,y,z,T[2],T[3],tr[2]*.97,tr[3]),.15);g=smin(g,ell(x,y,z,TP[0],TP[1]),.3);d=smin(d,g,.95);return d};
 const c=V.mix(fs[0].P[2],fs[0].P[3],.6);let z=0;for(let i=0;i<60;i++){z+=Math.max(-f(c[0],c[1],c[2]+z),0)*.8;}const pad=[c[0],c[1],c[2]+z],e=.02,g=V.norm([f(pad[0]+e,pad[1],pad[2])-f(pad[0]-e,pad[1],pad[2]),f(pad[0],pad[1]+e,pad[2])-f(pad[0],pad[1]-e,pad[2]),f(pad[0],pad[1],pad[2]+e)-f(pad[0],pad[1],pad[2]-e)]);
 const ax=V.norm(V.cross(g,[0,0,1])),an=Math.acos(clamp(g[2],-1,1));const R=v=>V.rot(v,ax,an);const toW=p=>V.add(V.mul(R(V.sub(p,pad)),.01),[0,0,SKIN_D]);return{f,R,toW,J,D,pad}})();
const HERO=(()=>{const w=HAND.toW([0,-3.2,0]);return{wr:w,el:[w[0]-HB[0]-.012,1.135,w[2]-HB[1]-.13]}})();
const People={wave:0,
 build1(){const h=manSDF(true);this.hero=mesh({...polygonize(h[0],[-.42,-.01,-.26],[.36,1.8,.3],.0085,h[1]),inst:{iA:[new Float32Array([HB[0],HB[1],0,0]),4],iB:[new Float32Array([.78,.76,.72,1]),4]}});
  const wl=[HERO.wr[0]-HB[0],HERO.wr[1]+1.52,HERO.wr[2]-HB[1]],e=HERO.el,ax=V.norm(V.sub(wl,e)),we=V.add(wl,V.mul(ax,.05));const s=(x,y,z)=>{let d=cap(x,y,z,e,wl,.051,.041);const q=V.dot([x-wl[0],y-wl[1],z-wl[2]],ax);d=smax(d,q-.004,.004);d=smax(d,-Math.max(cap(x,y,z,e,we,.029,.029),-q-.025),.003);return d-.0007*Math.sin(q*75+x*46+Math.sin(z*50))-.0005*Math.sin(q*33-z*70)};
  this.slv=mesh({...polygonize(s,[e[0]-.09,e[1]-.08,e[2]-.1],[wl[0]+.1,wl[1]+.05,wl[2]+.09],.005,(x,y,z,n,ao)=>[Math.max(ao,.4),0,0,0]),inst:{iA:[new Float32Array([HB[0],HB[1],0,0]),4],iB:[new Float32Array([.78,.76,.72,1]),4]}})},
 build2(){const H=HAND,g=polygonize(H.f,[-6.2,-6.2,-2.4],[8.6,20.2,4.6],.105,(x,y,z,n,ao)=>[ao,x,y,z]);const p=new Float32Array(g.p.length),n=new Float32Array(p.length);for(let i=0;i<p.length;i+=3){p.set(H.toW([g.p[i],g.p[i+1],g.p[i+2]]),i);n.set(H.R([g.n[i],g.n[i+1],g.n[i+2]]),i)}this.hand=mesh({p,n,a:g.a,i:g.i});this.J=new Float32Array(H.J.flat());this.Jd=new Float32Array(H.D.flat());this.elW=[HERO.el[0]+HB[0],HERO.el[1]-1.52,0]},
 build3(){const r=rng(77),m=manSDF(false),w=womanSDF();const gm=polygonize(m[0],[-.36,-.02,-.26],[.36,1.8,.3],.021,m[1]),gw=polygonize(w[0],[-.36,-.02,-.3],[.38,1.68,.3],.024,w[1]);this.W=[];const mk=(n,k)=>{const a=[];for(let i=0;i<n;i++){const east=r()<.4,d=r()<.5?1:-1;a.push({x:east?26.6+r()*5.2:-6.3+r()*4.4,z:-64+r()*130,d,v:.95+r()*.6,ph:r()*9,s:k==='m'?.95+r()*.1:.94+r()*.1,c:k==='m'?(r()<.7?[.74,.72,.68]:r()<.5?[.3,.26,.22]:[.1,.13,.2]):r()<.65?[.018,.018,.022]:[[.2,.13,.1],[.09,.12,.17],[.22,.19,.16]][r()*3|0]})}return a};
  const ms=mk(24,'m'),ws=mk(22,'w');const inst=a=>({iA:[new Float32Array(a.length*4),4,true],iB:[new Float32Array(a.flatMap(p=>[...p.c,p.s])),4]});this.G=[[ms,mesh({...gm,inst:inst(ms)}),new Float32Array(ms.length*4)],[ws,mesh({...gw,inst:inst(ws)}),new Float32Array(ws.length*4)]];this.n=ms.length+ws.length+1;this.sA=new Float32Array(this.n*4);this.sh=quadInst({iA:[this.sA,4,true]});this.pt=0},
 move(S){const dt=clamp(S-this.pt,0,.5);this.pt=S;let k=0;for(const[a,m,b]of this.G){a.forEach((p,i)=>{p.z+=p.d*p.v*dt;p.ph+=p.v*dt*4.6;if(p.z>66)p.z=-64;if(p.z<-64)p.z=66;b.set([p.x,p.z,p.d>0?0:Math.PI,p.ph],i*4);this.sA.set([p.x,p.z,2,1],k++*4)});upd(m,'iA',b)}this.sA.set([HB[0],HB[1],2,1],k*4);upd(this.sh,'iA',this.sA)},
 draw(c){this.move(c.S);const w=sstep(.28,.75,c.L)*Math.sin(c.T*3.6)*.15*(.55+.45*Math.sin(c.T*.6));this.wave=w;mode.opaque();const u={uHero:0,uWave:w,uEl:HERO.el};use(pPpl,u);for(const g of this.G)draw(g[1]);use(pPpl,{...u,uHero:1});draw(this.hero);use(pPpl,{...u,uHero:2});draw(this.slv);if(c.L>-1.6)this.drawHand(c,1)},
 drawHand(c,f){f<1?mode.alpha(true):mode.opaque();use(pHand,{uWave:this.wave,uEl:this.elW,uJ:this.J,uJd:this.Jd,uPulse:pulse(c.S),uFade:f});draw(this.hand)},
 shadows(c){use(pPool,{uSh:1});draw(this.sh)}
};
const pulse=t=>{const x=(t*1.12)%1;return Math.exp(-Math.pow((x-.12)/.06,2))+.55*Math.exp(-Math.pow((x-.36)/.07,2))};
CityStage.steps.push(['ننحت الناس',()=>People.build3()],['نفصّل الثوب',()=>People.build1()],['نرسم خطوط البصمة',()=>People.build2()]);
