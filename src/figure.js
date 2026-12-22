// ---------- أجسام المارة: ستة قوالب بذراعين مفتوحتين قليلًا، يحرّك كرت الشاشة مفاصلها أثناء المشي ----------
const ARM=(()=>{const S=[.17,1.392,-.012],a=35*RAD,d=[Math.sin(a),-Math.cos(a)],P=t=>[S[0]+d[0]*t,S[1]+d[1]*t,-.012];return{S,d,E:P(.285),W:P(.53),H:P(.61)}})();
const table=K=>{const f=crv(K),N=240,T=new Float32Array(N+1);for(let i=0;i<=N;i++)T[i]=f(i/N*1.8);return y=>{const q=clamp(y/1.8)*N,i=Math.min(q|0,N-1);return T[i]+(T[i+1]-T[i])*(q-i)}};
const headSDF=(x,y,z)=>{const ax=Math.abs(x);let h=ell(x,y,z,[0,1.652,-.006],[.0745,.092,.094]);h=smin(h,ell(x,y,z,[0,1.6,.02],[.058,.08,.07]),.03);if(z>.02){h=smin(h,cap(x,y,z,[0,1.648,.09],[0,1.609,.112],.008,.012),.013);h=smin(h,cap(ax,y,z,[.012,1.66,.086],[.05,1.657,.066],.007,.006),.014);h=smax(h,-ell(ax,y,z,[.033,1.64,.102],[.019,.011,.015]),.012);h=smin(h,ell(ax,y,z,[.0325,1.6385,.077],[.0135,.0125,.013]),.004);h=smin(h,ell(x,y,z,[0,1.579,.083],[.022,.011,.012]),.012);h=smin(h,ell(x,y,z,[0,1.538,.07],[.02,.015,.016]),.02)}return h};
function figSDF(o){const ab=o.k==='abaya',bi=o.k==='bisht',sh=o.k==='shirt',lo=!sh,hem=ab?.015:lo?.065:.88;
 const TH=[[0,.2],[.4,.186],[.85,.172],[1.08,.158],[1.26,.172],[1.4,.16]],TD_=[[0,.168],[.4,.143],[.85,.124],[1.08,.112],[1.26,.122],[1.4,.1]];
 const W=table(ab?[[0,.262],[.35,.222],[.8,.178],[1.02,.148],[1.2,.153],[1.34,.148]]:bi?[[0,.262],[.5,.24],[1,.222],[1.25,.212],[1.4,.175]]:sh?[[.8,.17],[.95,.163],[1.08,.15],[1.26,.17],[1.4,.158]]:TH),
  D=table(ab?[[0,.225],[.35,.182],[.8,.133],[1.02,.107],[1.2,.117],[1.34,.1]]:bi?[[0,.21],[.5,.186],[1,.158],[1.25,.146],[1.4,.112]]:sh?[[.8,.13],[.95,.12],[1.08,.108],[1.26,.12],[1.4,.1]]:TD_),Z=table([[0,0],[.85,-.012],[1.08,-.004],[1.28,.008],[1.42,-.01]]),W1=bi&&table(TH),D1=bi&&table(TD_);
 const {S,d,E,W:Wr,H}=ARM,c={},am=ab?.017:lo?.0125:.004,cu=ab?.066:bi?.075:lo?.05:.044;
 const f=(x,y,z,out)=>{const ax=Math.abs(x),z0=Z(y),an=Math.atan2(z-z0,x),q=clamp(y/1.15),fo=(am*(1-q)+.0015)*(.55*Math.sin(an*5+o.s+1.6*Math.sin(y*2.2+o.s))+.45*Math.sin(an*9-1.2*Math.sin(y*3.1)+o.s*2));
  const w=W(y),dp=D(y);let b=(Math.hypot(x/w,(z-z0)/dp)-1)*Math.min(w,dp)*.88-fo;b=Math.max(b,hem-y,y-1.4);
  let sc=9;if(bi){const a=W1(y),e=D1(y);sc=Math.max((Math.hypot(x/a,(z-z0)/e)-1)*Math.min(a,e)*.88-fo*.7,.065-y,y-1.42);if(z>0)b=smax(b,-Math.max(Math.abs(x)-.035-.05*(1-clamp(y/1.4)),-z),.012)}
  b=smin(b,cap(ax,y,z,[0,1.43,-.012],[.14,1.393,-.012],.054,.05),.07);
  const t=(ax-S[0])*d[0]+(y-S[1])*d[1];let a=9,hn=9;if(t>-.08&&ax>.1){a=smin(cap(ax,y,z,S,E,.054,.048),cap(ax,y,z,E,Wr,.048,cu),.02)-.0022*Math.sin(t*46+z*30+o.s)*clamp((t-.12)*9);hn=cap(ax,y,z,[Wr[0]-.01,Wr[1]+.02,-.012],H,.021,.024);hn=smin(hn,cap(ax,y,z,[Wr[0],Wr[1],0],[H[0]-.012,H[1]+.02,.036],.012,.01),.012)}
  const tors=b;b=smin(b,a,.035);
  const ft=Math.max(ell(ax,y,z,[.088,.046,.045],[.043,.05,.135]),.004-y);if(sh){let l=smin(cap(ax,y,z,[.084,.9,-.01],[.088,.5,.006],.083,.062),cap(ax,y,z,[.088,.5,.006],[.09,.1,-.018],.06,.052),.03);l=Math.max(l,.055-y);l=smin(l,ell(x,y,z,[0,.93,-.01],[.15,.1,.108]),.04);sc=l}
  let hd=y>1.4?headSDF(x,y,z):9;hd=smin(hd,cap(x,y,z,[0,1.44,-.012],[0,1.56,0],.052,.05),.02);let hc=9,hr=9,bk=ft;const R=Math.hypot(x/.098,(z+.012)/.112)*.105;
  if(y>1.1){if(o.h==='shem'||o.h==='back'){hc=ell(x,y,z,[0,1.672,-.012],[.092,.09,.108]);const dr=1+.05*Math.sin(an*8+y*9);if(o.h==='shem'){hc=smin(hc,ell(x,y,z,[0,1.5,-.055],[.14*dr,.2,.09*dr]),.05);hc=smin(hc,cap(ax,y,z,[.086,1.57,.025],[.095,1.27,.105],.034,.03),.045)}else{hc=smin(hc,ell(x,y,z,[0,1.47,-.07],[.165*dr,.2,.075*dr]),.06);hc=smin(hc,cap(ax,y,z,[.085,1.56,.01],[.13,1.44,-.03],.036,.04),.05)}
     hc=smax(hc,-Math.max(ell(x,y,z,[0,1.6,.13],[.066,.108,.115]),-z*.2-.2),.016);hc=Math.max(hc,-ell(x,y,z,[0,1.38,.12],[.062,.2,.08]));const rr=v=>Math.hypot(R-.1015,y-v-.04*(z+.01))-.0085;bk=Math.min(bk,rr(1.704),rr(1.72))}
   else if(o.h==='hair'){hr=ell(x,y,z,[0,1.668,-.014],[.082,.095,.1])-.004*Math.sin(x*70)*Math.sin(z*60+y*50);hr=smax(hr,(z-.035)*.8-(y-1.655)*.75,.012);hr=Math.max(hr,1.585-y)}
   else{hc=ell(x,y,z,[0,1.66,-.012],[.089,.103,.106]);hc=smin(hc,ell(x,y,z,[0,1.49,-.01],[.115,.13,.1]),.055);hc=smax(hc,-ell(x,y,z,[0,1.628,.12],o.h==='niqab'?[.052,.02,.09]:[.052,.074,.085]),.012);if(o.h==='niqab')hc=smin(hc,smax(ell(x,y,z,[0,1.57,.035],[.066,.075,.075]),y-1.613,.008),.02)}}
  let bg=9;if(o.bag&&ax>.2&&x*o.bag>0){const u=(ax-S[0])*-d[1]+(y-S[1])*d[0];bg=rbox(u,t,z,[0,.845,-.012],[.05,.11,.125],.02);bg=Math.min(bg,Math.max(Math.abs(Math.hypot(t-.745,(z+.012)*1.15)-.075)-.006,Math.abs(u)-.007,t-.745))}
  if(out){out.b=b;out.sc=sc;out.k=Math.min(hd,hn);out.hc=hc;out.hr=hr;out.bk=bk;out.bg=bg;out.t=t;out.a=Math.min(a,hn,bg);out.o=tors;out.ft=Math.min(ft,sh?sc:9)}
  return Math.min(b,sc,hd,hn,hc,hr,bk,bg)};
 // القناة: جلد، قماش الرأس، أسود، قماش ثانٍ، شعر، حقيبة — ثم أوزان المفاصل: ذراع، ساعد، رأس، ساق
 const M=[[0,0,0],[0,1,1],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1]];
 return[f,(x,y,z,n,ao)=>{f(x,y,z,c);const v=[c.b,c.sc,c.k,c.hc,c.hr,c.bk,c.bg];let m=0;for(let i=1;i<7;i++)if(v[i]<v[m])m=i;const wa=sstep(-.03,.08,c.t)*sstep(.02,-.015,c.a-c.o)*(y<1.47?1:0),leg=c.ft<.012&&(m===5||m===1)&&y<1.02;
  return[ao,...M[m],wa,wa*sstep(.24,.33,c.t),sstep(1.42,1.55,y),leg?(m===5?1:sstep(.99,.84,y)*sstep(0,.03,Math.abs(x))):0]}]}
const FIG={m1:{k:'thobe',h:'shem',s:.4},m2:{k:'thobe',h:'back',s:2.1},m3:{k:'shirt',h:'hair',s:1.2},m4:{k:'bisht',h:'back',s:3},w1:{k:'abaya',h:'hijab',s:.9,bag:-1},w2:{k:'abaya',h:'niqab',s:2.6,bag:1}};
// هاتف في اليد اليمنى، لا يظهر إلا مع من يستخدمه
const PHONE=(()=>{const{S,d}=ARM,c=[S[0]+d[0]*.65,S[1]+d[1]*.65,S[2]+.036],q=xform(boxGeo(),v=>{const l=v[0]*.074,w=v[1]*.036;return[-(c[0]+d[0]*l-d[1]*w),c[1]+d[1]*l+d[0]*w,c[2]+v[2]*.0045]},n=>[-(d[0]*n[0]-d[1]*n[1]),d[1]*n[0]+d[0]*n[1],n[2]]);return q})();
const addPhone=g=>{const n=g.p.length/3,m=PHONE.p.length/3,J=(a,b)=>{const o=new Float32Array(a.length+b.length);o.set(a);o.set(b,a.length);return o},rep=v=>Float32Array.from({length:m*4},(_,i)=>v[i%4]),I=new Uint32Array(g.i.length+PHONE.i.length);I.set(g.i);PHONE.i.forEach((v,k)=>I[g.i.length+k]=v+n);return{p:J(g.p,PHONE.p),n:J(g.n,PHONE.n),a:J(g.a,rep([1,1,1,1])),b:J(g.b,rep([2,1,0,0])),i:I}};
const figJob=k=>()=>{const[f,a]=figSDF(FIG[k]),q=addPhone(polygonize(f,[-.6,-.03,-.29],[.6,1.82,.3],.0185,a,true)),g=addPhone(polygonize(f,[-.62,-.05,-.31],[.62,1.84,.32],.036,a,true));return{...q,p2:g.p,n2:g.n,a2:g.a,b2:g.b,i2:g.i}};
for(const k in FIG)JOBS[k]=figJob(k);
