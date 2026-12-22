// ---------- الشارع عن قرب: مرآة الأرض المبللة، مسبار الانعكاس، السيارات، الظلال ----------
const CURB=.15; // الأسفلت أخفض من الرصيف بـ 15 سم
// ---------- السيارات: مقاطع عرضية تتغير على طول الجسم، ثم تفاصيل الأبواب والزجاج والأنوار محسوبة في البكسل ----------
const CARS={
 sedan:{wz:[1.43,-1.41],r:.335,z:[-2.1,2.1],bf:.33,br:.27,yc:.5,ax:.2,ay:.3,yb:.19,tc:.095,yT:[[-2.1,.985],[-1.85,1.018],[-1.68,1.035],[-1.5,1.1],[-1.1,1.285],[-.7,1.405],[-.25,1.455],[.15,1.45],[.45,1.385],[.82,1.19],[1.12,1.005],[1.26,.965],[1.6,.92],[1.9,.865],[2.1,.81]],yS:[[-2.1,.915],[-1.6,.95],[-.6,.925],[.5,.895],[1.2,.87],[1.7,.82],[2.1,.755]],wB:[[-2.1,.85],[-1.6,.905],[-.8,.92],[.6,.92],[1.4,.915],[1.8,.89],[2.1,.835]],wR:[[-1.7,.68],[-1,.6],[0,.6],[.6,.62],[1.2,.72]],
  u:{uWh:[1.43,-1.41,.335],uB:[.02,1.385,-.42,1.12],uHl:[.585,.7,.44,.83],uTl:[.75,.885,.36,.84],uGr:[.4,.6,.4,0],uPl:[.335,.62]}},
 suv:{wz:[1.47,-1.45],r:.4,z:[-2.24,2.1],bf:.28,br:.15,yc:.72,ax:.15,ay:.2,yb:.31,tc:.1,yT:[[-2.24,1.7],[-2.05,1.79],[-1.3,1.86],[0,1.87],[.3,1.835],[.62,1.66],[.98,1.37],[1.12,1.25],[1.5,1.22],[1.9,1.17],[2.1,1.12]],yS:[[-2.24,1.13],[0,1.125],[1.1,1.12],[1.7,1.09],[2.1,1.03]],wB:[[-2.24,.92],[-1.7,.975],[0,.985],[1.5,.975],[1.85,.955],[2.1,.915]],wR:[[-2.2,.7],[-1,.72],[.5,.72],[1.1,.84]],
  u:{uWh:[1.47,-1.45,.4],uB:[-.02,1.76,-.45,1.44],uHl:[.83,.97,.5,.9],uTl:[1.0,1.42,.74,.95],uGr:[.62,.96,.47,1],uPl:[.52,.86]}},
 pick:{wz:[1.55,-1.5],r:.38,z:[-2.45,2.12],bf:.26,br:.1,yc:.66,ax:.14,ay:.2,yb:.36,tc:.09,yT:[[-2.45,1.1],[-1.1,1.115],[-.97,1.15],[-.84,1.55],[-.6,1.72],[-.1,1.775],[.25,1.74],[.58,1.56],[.92,1.29],[1.05,1.19],[1.5,1.16],[1.9,1.11],[2.12,1.05]],yS:[[-2.45,1.09],[-1,1.09],[0,1.085],[1.05,1.08],[1.7,1.04],[2.12,.97]],wB:[[-2.45,.88],[-1.5,.915],[0,.925],[1.5,.915],[2.12,.86]],wR:[[-1,.64],[0,.66],[.5,.67],[1.05,.78]],
  u:{uWh:[1.55,-1.5,.38],uB:[-.12,1.665,-.5,1.38],uHl:[.79,.92,.46,.85],uTl:[.78,1.06,.76,.92],uGr:[.58,.9,.44,1],uPl:[.48,.66]}}};
for(const k in CARS){const t=CARS[k];for(const q of['yT','yS','wB','wR'])t[q]=crv(t[q])}
function carGeo(T,hi){const G=[],sg=hi?3:1;
 const sec=z=>{const yT=T.yT(z),yS=T.yS(z),w=T.wB(z),b=T.yb,wc=w-T.tc,wr=T.wR(z),ym=lerp(b,yS,.46),g=yT-yS,k=sstep(.1,.4,g),P=[[0,b],[w*.62,b],[w-.085,b+.012],[w-.014,b+.13],[w,ym],[w-.008,lerp(ym,yS,.6)],[w-.03,yS-.03],[w-.085,yS+.006]];
  const C=[[wc,yS+.03],[lerp(wc,wr,.5)+.014,yS+g*.5],[wr+.012,yT-.085],[wr-.07,yT-.022],[wr*.5,yT-.004],[0,yT]];for(let i=0;i<6;i++){const t=i/5;P.push([lerp(wc*(1-t),C[i][0],k),lerp(yS+.016+(g-.016)*(1-(1-t)*(1-t)),C[i][1],k)])}
  const o=[],m=P.length-1;for(let j=0;j<=m*sg;j++){const i=Math.min(j/sg|0,m-1),t=j/sg-i,A=P[i-1]||[-P[1][0],P[1][1]],B=P[i],D=P[i+1],E=P[i+2]||[-P[m-1][0],P[m-1][1]];o.push([0,1].map(q=>.5*(2*B[q]+(D[q]-A[q])*t+(2*A[q]-5*B[q]+4*D[q]-E[q])*t*t+(3*B[q]-A[q]-3*D[q]+E[q])*t*t*t)).concat(j/(m*sg)))}
  return{o,yS,yT,z}};
 const S=[],[z0,z1]=T.z,n=hi?44:18,cap=(z,b,d)=>{const s=sec(z),A=hi?[14,28,42,56,70,82,90]:[35,65,90],F=hi?[.8,.55,.3,0]:[.5,0],R=[];const at=(k,q,zz)=>({...s,z:zz,o:s.o.map(([x,y,u])=>[x*(1-T.ax*k)*q,T.yc+(y-T.yc)*(1-T.ay*k)*q,u])});for(const a of A)R.push(at(1-Math.cos(a*RAD),1,z+d*b*Math.sin(a*RAD)));for(const q of F)R.push(at(1,q,z+d*(b+.018*(1-q*q))));return R};
 S.push(...cap(z0,T.br,-1).reverse());for(let i=0;i<=n;i++)S.push(sec(lerp(z0,z1,i/n)));S.push(...cap(z1,T.bf,1));
 const m=S[0].o.length,M=2*m-1,p=[],a=[],I=[];const X=(i,j)=>{const s=S[clamp(i,0,S.length-1)];j=(j%(M-1)+M-1)%(M-1);const q=j<m?s.o[j]:s.o[M-1-j];return[j<m?q[0]:-q[0],q[1],s.z,q[2]]};const nn=[];
 for(let i=0;i<S.length;i++)for(let j=0;j<M;j++){const v=X(i,j),e=V.sub(X(i+1,j).slice(0,3),X(i-1,j).slice(0,3)),f=V.sub(X(i,j+1).slice(0,3),X(i,j-1).slice(0,3));let c=V.cross(f,e);if(V.len(c)<1e-7)c=[0,0,v[2]>0?1:-1];c=V.norm(c);if(V.dot(c,[v[0],v[1]-T.yc,Math.abs(v[2])>T.z[1]?v[2]*.6:0])<0)c=V.mul(c,-1);p.push(v[0],v[1],v[2]);nn.push(...c);a.push(v[3]*.99,S[i].yS,S[i].yT,sstep(T.yb-.1,T.yb+.42,v[1])*.75+.25);if(i<S.length-1&&j<M-1){const q=i*M+j;I.push(q,q+1,q+M,q+1,q+M+1,q+M)}}
 G.push({p:new Float32Array(p),n:new Float32Array(nn),a:new Float32Array(a),i:new Uint32Array(I)});
 // العجلات: مقطع يدور حول المحور، تدور فعلًا مع مسافة السير
 const k=T.r/.335,W=[[.0,.082],[.07,.088],[.2,.078],[.222,.1],[.236,.108],[.262,.112],[.31,.108],[.329,.088],[.335,.04],[.335,-.05],[.32,-.1],[.24,-.11]].map(q=>[q[0]*k,q[1]]),N=hi?30:12;
 for(const zw of T.wz)for(const s of[1,-1]){const p=[],n=[],a=[],I=[],cx=T.wB(zw)-.128;for(let i=0;i<=N;i++){const t=i/N*TAU,c=Math.cos(t),d=Math.sin(t);W.forEach(([r,x],j)=>{const A=W[Math.max(j-1,0)],B=W[Math.min(j+1,W.length-1)],q=V.norm([B[0]-A[0],-(B[1]-A[1]),0]);p.push(s*(cx+x),T.r+r*c,zw+r*d);n.push(s*q[0],q[1]*c,q[1]*d);a.push(2,zw,r/k,1);if(i<N&&j<W.length-1){const b=i*W.length+j;I.push(b,b+1,b+W.length,b+1,b+W.length+1,b+W.length)}})}G.push({p:new Float32Array(p),n:new Float32Array(n),a:new Float32Array(a),i:new Uint32Array(I)})}
 // المرايا الجانبية
 for(const s of[1,-1]){const z=.78,g=sphereGeo(hi?14:6,hi?9:4),x=T.wB(z)+.045,y=T.yS(z)+.115;const e=xform(g,v=>[s*(x+v[0]*.115),y+v[1]*.075,z+v[2]*(v[2]>0?.085:.04)]);G.push({p:e.p,n:e.n,i:e.i,a:new Float32Array(e.p.length/3*4).map((_,q)=>[3,0,0,1][q%4])})}
 return merge(G)}
const pCar=prog('car',WM+`layout(location=0) in vec3 aP;layout(location=1) in vec3 aN;layout(location=2) in vec4 aA;layout(location=3) in vec4 iA;layout(location=4) in vec4 iB;uniform vec3 uWh;out vec3 vP,vN,vL;out vec4 vA;flat out vec4 vI;flat out vec2 vD;
void main(){vec3 q=aP,n=aN;if(aA.x>1.5&&aA.x<2.5){float f=iA.y*iA.w/uWh.z,c=cos(f),s=sin(f);vec2 e=q.yz-vec2(uWh.z,aA.y);q.yz=vec2(uWh.z,aA.y)+vec2(c*e.x-s*e.y,s*e.x+c*e.y);n.yz=vec2(c*n.y-s*n.z,s*n.y+c*n.z);}
 vL=aA.x>1.5&&aA.x<2.5?aP:q;vA=aA;vI=iB;vD=iA.zw;vec2 d=vec2(iA.w,1.);vP=vec3(q.x*iA.w+iA.x,q.y-.15,q.z*iA.w+iA.y);vN=vec3(n.x*iA.w,n.y,n.z*iA.w);gl_Position=toClip(vP);}`,
LIT+ENVF+`in vec3 vP,vN,vL;in vec4 vA;flat in vec4 vI;flat in vec2 vD;out vec4 o;uniform vec3 uWh;uniform vec4 uB,uHl,uTl,uGr;uniform vec2 uPl;
float bx(vec2 p,vec2 c,vec2 h,float r){vec2 d=abs(p-c)-h+r;return length(max(d,0.))+min(max(d.x,d.y),0.)-r;}
float fw;float A(float d){return smoothstep(fw,-fw,d);}
void main(){vec3 N=normalize(vN),V_=-normalize((vP-vec3(0,H0,0))/uD-uCam);float d=length(vP-vec3(0,H0,0)-uCam*uD);vec3 p=vL;float ax=abs(p.x),u=vA.x,sp;fw=max(length(fwidth(p))*.55,.0012);vec3 c=vec3(0);vec3 rd=-V_;float dv=vD.y;
 vec3 irr=textureLod(uEnv,vec3(N.x,N.y,N.z),6.).rgb; // إضاءة المحيط المنتشرة
 if(u<1.5){float dz=min(abs(p.z-uWh.x),abs(p.z-uWh.y)),wr=length(vec2(dz,p.y-uWh.z)),ar=uWh.z+.052;if(ax>.5&&wr<ar)discard;
  if(dot(N,V_)<0.){o=vec4(haze(vec3(.0015),vP,rd,d)*uFade,uFade);return;}
  vec3 nl=vec3(N.x*dv,N.y,N.z*dv),vl=vec3(rd.x*dv,rd.y,rd.z*dv);float g=vA.z-vA.y,side=smoothstep(.45,.6,abs(nl.x));
  // الزجاج: الجانبي داخل إطار السقف، والأمامي والخلفي حيث يميل السطح
  float gs=min(min(p.y-vA.y-.04,vA.z-.088-p.y),min(abs(p.z-uB.x)-.042,g-.15));gs=min(gs,abs(p.z-uB.x+.93)-.018);gs=min(gs,(u-.6)*2.);gs=mix(-1.,gs,step(u,.8)*step(.42,abs(nl.x)));
  float gf=min(min((u-.782)*1.4,(abs(nl.z)-.26)*.3),min(g-.085,uB.y+.012-p.y));float gl=max(A(-gs),A(-gf)*(1.-step(.42,abs(nl.x))));
  float fr=.04+.96*pow(1.-max(dot(N,V_),0.),5.);
  // الصاج: خط حاد على الجانب، وفواصل الأبواب والغطاء
  float yl=vA.y-.15-.018*p.z,cr=p.y-yl;vec3 M=N;M.y+=side*(.26*smoothstep(-.05,.0,cr)*smoothstep(.09,.0,cr)-.2*smoothstep(-.12,-.02,cr)*smoothstep(.01,.0,cr));M.y-=side*.16*smoothstep(.12,.0,abs(p.y-uWh.z+.02));M=normalize(M);
  float ln=9.;if(ax>.6&&p.y>uWh.z-.04){float zf=.99-.12*smoothstep(uWh.z+.2,uWh.z-.1,p.y);ln=min(ln,min(abs(p.z-zf),abs(p.z-uB.x)));float zr=max(-1.02,uWh.y+sqrt(max((ar+.05)*(ar+.05)-(p.y-uWh.z)*(p.y-uWh.z),0.)));ln=min(ln,mix(9.,abs(p.z-zr),step(p.y,vA.y+.02)));ln=mix(ln,9.,step(vA.z-.02,p.y));}
  if(p.y>vA.y-.03&&g<.13){ln=min(ln,abs(ax-(p.z>0.?.735:.7)+.03*abs(p.z)*0.));ln=min(ln,min(abs(p.z+uB.w*0.+1.72),abs(p.z-1.22)));}
  float gap=A(ln-.0042)*min(1.,.009/fw);
  vec3 L=lamps(vP,M,V_,420.,sp);vec3 dif=L*.75+irr*1.5+amb(M)*.5+shopL(vP,M)*.9;vec3 al=vI.rgb;
  float pl=A(p.y-(uWh.z*.86));al=mix(al,vec3(.018),max(pl*step(.36,uWh.z),A(p.y-(uWh.z-.09)))); // حواف سفلية سوداء
  al=mix(al,vec3(.012),A(wr-ar-.022)*step(.5,ax)*step(.36,uWh.z));
  vec3 R=reflect(rd,M);R.y=abs(R.y);vec3 cc=envB(vP,R,1.2);c=al*dif*vA.w+cc*fr*mix(.25,1.,vA.w)*(1.-pl*.7)+envB(vP,R,4.5)*al*.35+sp*vec3(1.,.85,.62)*.05;c*=1.-.86*gap;
  // مقابض الأبواب
  float hd=min(bx(p.zy,vec2(uB.x-.17,vA.y-.105),vec2(.085,.013),.012),bx(p.zy,vec2(uB.x-1.0,vA.y-.105),vec2(.085,.013),.012));float hm=A(hd)*step(.75,ax);c=mix(c,vec3(.45)*dif+cc*.5,hm);c*=1.-.45*A(abs(hd-.012)-.006)*step(.75,ax)*step(p.y,vA.y-.11);
  c=mix(c,vec3(.5)*(dif+cc),A(abs(p.y-vA.y-.032)-.007)*side*step(.12,g)*.8); // حلية أسفل النافذة
  // داخل السيارة عبر الزجاج: المقاعد والسائق، وما وراء النافذة المقابلة
  if(gl>.01){float sx=vl.x>0.?.66:-.66;vec3 e=p+vl*((sx-p.x)/(abs(vl.x)<.02?.02*sign(sx):vl.x));float yb=vA.y+.05,wn=step(yb,e.y)*step(e.y,uB.y-.05)*step(-1.4,e.z)*step(e.z,.75)*step(.045,abs(e.z-uB.x));vec3 thr=vec3(.004,.0042,.005)+irr*.02;if(wn>.5)thr=envB(vP,rd,2.)*.3;
   if(abs(nl.x)<.42){float t=1.6;vec3 q=p+vl*t;thr=vec3(.004)+envB(vP,rd,3.)*.1*step(yb,q.y)*step(q.y,uB.y);}
   for(int i=0;i<2;i++){float s=(i==0?-1.:1.)*(vl.x>0.?1.:-1.)*.36;vec3 q=p+vl*((s-p.x)/(abs(vl.x)<.02?.02:vl.x));if(abs(nl.x)<.42){float zz=(nl.z>0.?uB.z+.62:-1.2);q=p+vl*((zz-p.z)/(abs(vl.z)<.02?.02:vl.z));q=vec3(0,q.y,uB.z+(abs(q.x)-.36));}
    vec2 h=q.zy-vec2(uB.z,uB.w);float st=min(bx(h,vec2(-.16,-.02),vec2(.05,.1),.045),bx(h,vec2(-.17,-.36),vec2(.075,.26),.06));float dr=s>0.?min(length(h*vec2(1.,.86)-vec2(.02,-.01))-.1,bx(h,vec2(.0,-.35),vec2(.15,.2),.12)):9.;float b2=A(min(st,dr)-.004);thr=mix(thr,(dr<st?vec3(.09,.085,.08):vec3(.012,.011,.011))*(irr*.5+.05),b2);}
   vec3 gc=thr+min(cc,vec3(3.5))*(fr*1.2+.012);c=mix(c,gc,gl);}
  // الواجهة الأمامية: مصابيح وشبك ولوحة
  float al_=max(abs(p.z)-uWh.x-.42,0.);if(p.z>uWh.x+.38){vec2 q=vec2(ax,p.y);float tp=(q.x-uHl.z)/(uHl.w-uHl.z);float y0=uHl.x+.035*tp,y1=uHl.y+.012*tp-.03*smoothstep(.2,.0,tp);float hl=max(max(y0-q.y,q.y-y1),max(uHl.z-q.x,q.x-uHl.w-.2));float h=A(hl);vec3 lc=vec3(.03)+cc*.35;float drl=A(abs(q.y-y0-.014)-.007)+A(abs(q.x-uHl.z-.012)-.006);float ym=mix(uHl.x,uHl.y,.6);float l1=length(q-vec2(mix(uHl.z,uHl.w,.32),ym)),l2=length(q-vec2(mix(uHl.z,uHl.w,.68),ym+.006));float lens=A(min(l1,l2)-.034);lc+=vec3(1.,.96,.9)*(lens*9.+drl*3.2+.5*exp(-min(l1,l2)*22.));c=mix(c,lc*(.25+.75*smoothstep(-.1,.45,nl.z)),h);c*=1.-.6*A(abs(hl)-.004)*min(1.,.012/fw);
   float gr=bx(q,vec2(0,mix(uGr.x,uGr.y,.5)),vec2(uGr.z,(uGr.y-uGr.x)*.5),.05);float bars=uGr.w>.5?smoothstep(.25,.3,abs(fract(q.y/.075)-.5)):smoothstep(.28,.36,abs(fract(q.y/.036)-.5));bars=mix(bars,.4,smoothstep(.012,.03,fw));c=mix(c,mix(vec3(.004),mix(vec3(.02),vec3(.32)*(dif+cc*1.3),uGr.w),bars),A(gr));c=mix(c,vec3(.55)*(dif+cc*1.4),A(abs(gr)-.008)*.9);c=mix(c,vec3(.6)*(dif+cc*1.5),A(length((q-vec2(0,uGr.y-.055))*vec2(1.,1.35))-.043)*step(.0,.5));
   float lo=bx(q,vec2(0,uWh.z-.09),vec2(.56,.052),.04);c=mix(c,vec3(.006),A(lo));float fg=length(q-vec2(.66,uWh.z-.05))-.036;c=mix(c,vec3(1.,.95,.86)*1.4,A(fg));
   float pt=bx(q,vec2(0,uPl.x),vec2(.255,.062),.01);vec2 k=vec2((p.x*1.+.255)/.51,(p.y-uPl.x+.062)/.124);float ch=step(.35,h21(floor(vec2(k.x*26.,k.y*9.))+floor(vI.w*97.)))*step(.1,k.y)*step(k.y,.9)*step(.1,abs(fract(k.x*7.)-.5)*0.+fract(k.x*7.))*step(fract(k.x*7.),.86);ch=mix(ch,.42,smoothstep(.004,.014,fw));c=mix(c,mix(vec3(.62),vec3(.03),ch*step(.06,k.x)*step(k.x,.86))*(dif+.25),A(pt));}
  // الخلفية: شريط أحمر مضيء يشتد مع الفرامل
  if(p.z<uWh.y-.42){vec2 q=vec2(ax,p.y);float tl=max(max(uTl.x-q.y+.02*smoothstep(uTl.w,uTl.z,q.x),q.y-uTl.y),uTl.z-q.x);float h=A(tl);float bk=vD.x;float fr2=smoothstep(.018+fw,.004,abs(tl+.02)),in_=.35+.65*smoothstep(.2,.35,abs(fract(q.y/.03)-.5));vec3 lc=vec3(.05,.002,.002)+cc*.2+vec3(1.,.035,.02)*(fr2*2.2+in_*mix(.35,4.4,bk));c=mix(c,lc*(.3+.7*smoothstep(-.1,-.5,nl.z)),h);
   float br=bx(q,vec2(0,mix(uTl.x,uTl.y,.62)),vec2(uTl.z+.01,.013),.01);c=mix(c,vec3(1.,.035,.02)*mix(1.1,3.5,bk),A(br)*step(uWh.z,.36));float hi=bx(q,vec2(0,uB.y+.02),vec2(.17,.012),.01);c=mix(c,vec3(1.,.04,.02)*(.12+5.*bk),A(hi));
   float pt=bx(q,vec2(0,uPl.y),vec2(.255,.062),.01);vec2 k=vec2((-p.x+.255)/.51,(p.y-uPl.y+.062)/.124);float ch=step(.35,h21(floor(vec2(k.x*26.,k.y*9.))+floor(vI.w*97.)))*step(.1,k.y)*step(k.y,.9)*step(.12,fract(k.x*7.))*step(fract(k.x*7.),.86);ch=mix(ch,.42,smoothstep(.004,.014,fw));c=mix(c,mix(vec3(.62),vec3(.03),ch*step(.06,k.x)*step(k.x,.86))*(dif+.55),A(pt));c=mix(c,vec3(.007),A(bx(q,vec2(0,uWh.z-.1),vec2(.6,.05),.04)));}
 }else if(u<2.5){// عجلة: إطار مطاطي وجنط بخمسة أذرع مزدوجة وقرص فرامل
  float r=vA.z,k=uWh.z;vec2 e=vec2(p.y-k,p.z-vA.y);float an=atan(e.x,e.y);bool face=abs(N.x)>.35;vec3 L=lamps(vP,N,V_,60.,sp);vec3 dif=L*.7+irr*1.4+amb(N)*.4+shopL(vP,N)*.8;c=vec3(.012,.012,.0125)*dif+sp*.012*vec3(1.,.8,.55);
  if(r<.238&&face){float a=abs(fract(an/1.2566+.5)-.5)*1.2566*r,sw=mix(.012,.03,smoothstep(.05,.21,r));float sk=A(abs(a-.028*smoothstep(.0,.2,r)-.012)-sw*.62);sk=max(sk,A(.052-(r))+0.);sk=max(sk,A(.062-r));sk=max(sk,A(.21-r)*0.+smoothstep(.206-fw,.21,r));vec3 R=reflect(rd,N);vec3 al=vec3(.2,.205,.215)*(dif+envB(vP,vec3(R.x,abs(R.y),R.z),3.)*1.2)*(.55+.45*smoothstep(.0,.2,r));float ds=smoothstep(.16,.15,r)*step(.06,r);c=mix(mix(vec3(.003),vec3(.045)*dif,ds),al,sk);c=mix(c,vec3(.02)*dif,A(r-.024));}
  c*=smoothstep(-.12,.2,p.y)*.7+.3;
 }else{vec3 L=lamps(vP,N,V_,90.,sp);vec3 R=reflect(rd,N);R.y=abs(R.y);float fr=.05+.95*pow(1.-max(dot(N,V_),0.),5.);c=vI.rgb*(L*.75+irr*1.5+shopL(vP,N))+envB(vP,R,1.5)*fr+sp*.1;if(N.z*dv<-.5)c=envB(vP,R,1.)*.8;}
 c=haze(c,vP,rd,d);o=vec4(c*uFade,uFade);}`);
// ---------- ظلال على الأرض: تلامس تحت القدم والسيارة، وظل ممدود بعيدًا عن كل عمود إنارة وعن المحلات ----------
const pShd=prog('shade',WM+`layout(location=0) in vec3 aP;layout(location=3) in vec4 iA;layout(location=4) in vec4 iB;out vec2 vU;flat out vec4 vK;void main(){vec2 a=iA.zw,b=vec2(-a.y,a.x);float k=iB.x;vec2 e=aP.xy;vec3 q;float y=.004;
 if(k<.5){vU=e*vec2(1.5,3.05);q=vec3(iA.x+vU.x,-.146,iA.y+vU.y);}else if(k<1.5){vU=e*.62;q=vec3(iA.x+vU.x,y,iA.y+vU.y);}
 else if(k<2.5){float t=e.y*.5+.5;vU=vec2(e.x*.42,mix(-.12,1.95,t));vec2 r=iA.xy+a*(vU.y/1.75*iB.y)+b*vU.x*(1.+.25*t);q=vec3(r.x,y,r.y);}
 else{float t=e.y*.5+.5;vU=vec2(e.x*1.25,t);vec2 r=iA.xy+a*(t*iB.y-.1)+b*vU.x*mix(.5,1.,t);q=vec3(r.x,y,r.y);}
 vK=iB;gl_Position=toClip(q);}`,
`in vec2 vU;flat in vec4 vK;out vec4 o;
float body2(vec2 p){float w=mix(.225,.15,smoothstep(.1,1.2,p.y));float d=max(abs(p.x)-w*(1.-smoothstep(1.34,1.54,p.y)*.62),p.y-1.55);d=max(d,-p.y);return min(d,length((p-vec2(0,1.64))*vec2(1.,.84))-.112);}
void main(){float k=vK.x,a=0.;if(k<.5){vec2 d=abs(vU)-vec2(.62,2.0);float s=length(max(d,0.))+min(max(d.x,d.y),0.);a=.94*smoothstep(.75,-.3,s);a*=a*1.02;}else if(k<1.5){float r=length(vU*vec2(1.,1.25));a=.62*exp(-r*r*14.);}
 else if(k<2.5){float s=.018+.07*clamp(vU.y/1.75,0.,1.);a=smoothstep(s,-s,body2(vU))*vK.z*smoothstep(2.4,1.,vU.y);}
 else{float w=mix(.2,.9,vU.y);a=exp(-vU.x*vU.x/(w*w)*2.2)*vK.z*smoothstep(0.,.03,vU.y)*pow(1.-vU.y,1.3);}
 o=vec4(0,0,0,clamp(a,0.,1.)*uFade);}`);
// بقعة نور المصابيح الأمامية على الأسفلت
const pBeam=prog('beam',WM+`layout(location=0) in vec3 aP;layout(location=3) in vec4 iA;out vec3 vU;void main(){float z=mix(.2,34.,aP.y*.5+.5);vU=vec3(aP.x*(1.6+z*.34),z,0.);vec3 q=vec3(iA.x+vU.x,-.14,iA.y+iA.w*(2.3+z));vU.z=q.z;gl_Position=toClip(q);vU.x=q.x-iA.x;}`,
`in vec3 vU;out vec4 o;void main(){float z=vU.y,w=.75+.17*z,a=0.;for(int i=0;i<2;i++){float x=vU.x+(i==0?.62:-.62);a+=exp(-x*x/(w*w));}a*=smoothstep(.2,3.5,z)/(1.+z*z*.012)*smoothstep(34.,18.,z);float n=texture(uN3,vec3(vU.x*3.1,vU.z*3.1,.1)).a;o=vec4(vec3(1.,.95,.86)*a*.05*(.7+.6*n)*uFade,0);}`);
// ---------- مرآة الأرض: نرسم الشارع من كاميرا معكوسة تحت الأسفلت ثم نقرأ الصورة عند كل بكسل من الأرض ----------
const Street={
 // رسم المشهد القريب بأي كاميرا (المرآة والمسبار)
 swap(o,f){const k={};for(const n in o){k[n]=GLOB[n];GLOB[n]=o[n]}f();Object.assign(GLOB,k)},
 mirror(c,k){const P=POST,C=CityStage,y=(-CURB-H0)/c.D,M=new Float32Array([1,0,0,0,0,-1,0,0,0,0,1,0,0,2*y,0,1]),fl=v=>[v[0],-v[1],v[2]];
  gl.bindFramebuffer(gl.FRAMEBUFFER,P.rf);gl.viewport(0,0,P.w>>1,P.h>>1);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  this.swap({uVP:mulM(c.vp,M),uCam:[c.cam[0],2*y-c.cam[1],c.cam[2]],uR:fl(GLOB.uR),uU:fl(GLOB.uU),uF:fl(GLOB.uF),uRes:[P.w>>1,P.h>>1]},()=>{gl.disable(gl.CULL_FACE);mode.opaque();gl.depthFunc(gl.LESS);use(pBld,{uSg:C.sg,uGd:C.gd,uFade:1});draw(C.bld);use(pMark,{uPos:[82,0,-640]});draw(C.king);use(pProp,{uRed:C.red()?1:0});draw(C.lamp);if(qi<3)draw(C.palm);if(c.L<2.6)Kit.draw(C,1,qi>1);C.drawCars();if(c.L<2.3&&qi<4)have('People').figures(c);mode.add(true);use(pGlow,{uFade:2.6});draw(C.glow,C.gc)});
  gl.bindTexture(gl.TEXTURE_2D,P.rt);gl.generateMipmap(gl.TEXTURE_2D);gl.bindFramebuffer(gl.FRAMEBUFFER,P.msf||P.scene);gl.viewport(0,0,P.w,P.h);gl.clearColor(0,0,0,1)},
 // صورة محيطية واحدة للشارع تعكسها السيارات والزجاج
 probe(){const N=256,C=CityStage,t=gl.createTexture();gl.bindTexture(gl.TEXTURE_CUBE_MAP,t);for(let i=0;i<6;i++)gl.texImage2D(gl.TEXTURE_CUBE_MAP_POSITIVE_X+i,0,HF.f,N,N,0,HF.fmt,HF.ty,null);gl.texParameteri(gl.TEXTURE_CUBE_MAP,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_CUBE_MAP,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
  const F=gl.createFramebuffer(),D=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,D);gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT24,N,N);gl.bindFramebuffer(gl.FRAMEBUFFER,F);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,D);gl.viewport(0,0,N,N);const sc=gl.isEnabled(gl.SCISSOR_TEST);gl.disable(gl.SCISSOR_TEST);
  const B=[[[0,0,-1],[0,-1,0],[1,0,0]],[[0,0,1],[0,-1,0],[-1,0,0]],[[1,0,0],[0,0,1],[0,1,0]],[[1,0,0],[0,0,-1],[0,-1,0]],[[1,0,0],[0,-1,0],[0,0,1]],[[-1,0,0],[0,-1,0],[0,0,-1]]],cam=[8,1.6-H0,0],n=.05,f=1e5;
  B.forEach(([r,u,z],i)=>{const d=V.mul(z,-1),vw=new Float32Array([r[0],u[0],d[0],0,r[1],u[1],d[1],0,r[2],u[2],d[2],0,-V.dot(r,cam),-V.dot(u,cam),-V.dot(d,cam),1]),pr=new Float32Array([1,0,0,0,0,1,0,0,0,0,(f+n)/(n-f),-1,0,0,2*f*n/(n-f),0]);
   gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_CUBE_MAP_POSITIVE_X+i,t,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
   this.swap({uVP:mulM(pr,vw),uCam:cam,uR:r,uU:u,uF:z,uD:1,uL:0,uRes:[N,N],uNF:[n,f],uFade:1},()=>{gl.disable(gl.CULL_FACE);mode.opaque();gl.depthFunc(gl.ALWAYS);use(pGround,{uPass:0,uRk:0,uRf:POST.rt});draw(QUAD);gl.depthFunc(gl.LESS);use(pBld,{uSg:C.sg,uGd:C.gd,uFade:1});draw(C.bld);use(pMark,{uPos:[82,0,-640]});draw(C.king);use(pProp,{uRed:0});draw(C.lamp);draw(C.palm);Kit.draw(C,1);mode.add(true);use(pGlow);draw(C.glow,C.gc)})});
  if(sc)gl.enable(gl.SCISSOR_TEST);gl.deleteFramebuffer(F);gl.deleteRenderbuffer(D);gl.bindTexture(gl.TEXTURE_CUBE_MAP,t);gl.texParameteri(gl.TEXTURE_CUBE_MAP,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.generateMipmap(gl.TEXTURE_CUBE_MAP);GLOB.uEnv=t;gl.bindFramebuffer(gl.FRAMEBUFFER,POST.msf||POST.scene);gl.viewport(0,0,POST.w,POST.h)},
 // قائمة الظلال تُحسب كل إطار من أماكن الناس والسيارات
 shA:null,shB:null,sh:null,sn:0,
 shade(cars,ppl){const n=cars.length+ppl.length*4;if(!this.sh||this.shA.length<n*4){this.shA=new Float32Array(n*4);this.shB=new Float32Array(n*4);this.sh=quadInst({iA:[this.shA,4,true],iB:[this.shB,4,true]})}
  let k=0;const put=(x,z,dx,dz,t,l,a)=>{this.shA.set([x,z,dx,dz],k*4);this.shB.set([t,l,a,0],k*4);k++};for(const c of cars)put(c.x,c.z,c.d,0,0,0,1);
  for(const[x,z]of ppl){put(x,z,1,0,1,0,1);const near=[],ds=Math.max(Math.min(x+7.4,33.4-x),.3),sp=3.9/Math.hypot(ds,3.6)*(1.48/Math.hypot(ds,1.9)+.22);let sum=.16+sp;for(const p of CityStage.lampP){const dx=x-p[0],dz=z-p[2],q=dx*dx+dz*dz;if(q>620)continue;const d2=q+70,i=70/(d2+6)*8.4/Math.sqrt(d2);sum+=i;near.push([i,dx,dz,Math.sqrt(q)])}
   near.sort((a,b)=>b[0]-a[0]);for(const[i,dx,dz,q]of near.slice(0,2))put(x,z,dx/q,dz/q,2,1.75*q/6.65,Math.min(.8,i/sum*.95));put(x,z,x<13?1:-1,0,3,4.4,Math.min(.62,sp/sum*.95))}
  upd(this.sh,'iA',this.shA);upd(this.sh,'iB',this.shB);this.sn=k}
};
