// ---------- المارة: هيكل بسيط يحرك الذراع والساعد والرأس والساق، والثوب يتبع الخطوة ----------
const FIGF=`
// قماش: طيات طولية تتسع نحو الأسفل، وتجاعيد عرضية خفيفة عند الخصر، وحلقات حول الكم
float cloth(vec3 p,float s,float arm){float a=atan(p.x,p.z)*.4775,dn=smoothstep(1.3,.3,p.y),wv=texture(uN3,vec3(p.y*.23+s,a*.33,.6)).r-.5;
 float v=texture(uN3,vec3(a*1.35+wv*.35+s,p.y*.07,.3)).r,u=texture(uN3,vec3(a*3.1+wv*.5,p.y*.16+s,.7)).g,rg=1.-abs(v*2.-1.);
 float h=(v*.6+rg*rg*.5)*.034*dn+u*.008*mix(.08,1.,dn);
 float w=texture(uN3,vec3(p.x*.55+s,p.y*2.3+p.x*.7,p.z*.6)).g;w=1.-abs(w*2.-1.);h+=w*w*.0065*smoothstep(.75,1.,p.y)*smoothstep(1.32,1.1,p.y);
 float t=(abs(p.x)-.178)*.5736+(1.405-p.y)*.8192,q=texture(uN3,vec3(t*2.6+p.z*.8,p.z*1.3+s,abs(p.x)*.5+step(0.,p.x)*.37)).r;q=1.-abs(q*2.-1.);return mix(h,q*q*.011,arm);}
// نقشة الشماغ: شبكة مائلة صغيرة، تذوب إلى لونها المتوسط من بعيد
float shemP(vec2 m,float fw){vec2 q=m/.0098,r=vec2(q.x+q.y,q.x-q.y)*.5,f=abs(fract(r)-.5),i=floor(r);float e=fw/.0098*.6,a=max(f.x,f.y),k=smoothstep(.36-e,.36+e,a);k=max(k,smoothstep(.17+e,.17-e,a)*step(.5,fract((i.x+i.y)*.5)));k*=1.-.85*smoothstep(.07+e,.07-e,abs(fract(q.y*.25)-.5)*2.);return mix(k,.44,smoothstep(.0025,.006,fw));}
`;
const pFig=prog('people',WM+`layout(location=0) in vec3 aP;layout(location=1) in vec3 aN;layout(location=2) in vec4 aA;layout(location=3) in vec4 iA;layout(location=4) in vec4 iB;layout(location=5) in vec4 iC;layout(location=6) in vec4 iD;layout(location=7) in vec4 aB;out vec3 vP,vN,vL;out vec4 vA;out vec2 vB;flat out vec4 vC;
void ro(inout vec2 a,float t){float c=cos(t),s=sin(t);a=vec2(c*a.x-s*a.y,s*a.x+c*a.y);}
void main(){vec3 q=aP,n=aN;vL=aP;vA=aA;vB=vec2(aB.x,iD.w>.5&&iD.w<1.5?aB.z*max(dot(aN,vec3(0.,-.53,.85)),0.):0.);vC=vec4(iB.rgb,iC.w);float ph=iA.w,s=sin(ph),k=cos(ph),w=iC.x,sd=aP.x<0.?-1.:1.;
 if(aB.x>1.5){if(iD.w!=1.)q=vec3(-.52,.9,0.);}
 float wa=min(aB.x,1.),wf=min(aB.y,1.);
 if(wa>0.){const vec3 S=vec3(.17,1.392,-.012);const vec2 d=vec2(.5736,-.8192),e=vec2(.8192,.5736);q.x*=sd;n.x*=sd;float be=((sd<0.?iC.y:iC.z)+w*(.2+.3*max(0.,-sd*s)))*wf,c=cos(be),z=sin(be);
  vec3 E=S+vec3(d*.285,0.),r=q-E;vec2 u=vec2(dot(r.xy,d),r.z);float v=dot(r.xy,e);u=vec2(c*u.x-z*u.y,z*u.x+c*u.y);q=E+vec3(d*u.x+e*v,u.y);u=vec2(dot(n.xy,d),n.z);v=dot(n.xy,e);u=vec2(c*u.x-z*u.y,z*u.x+c*u.y);n=vec3(d*u.x+e*v,u.y);
  r=q-S;ro(r.xy,-.47*wa);ro(n.xy,-.47*wa);float sw=(-sd*s*.42*w+.05+(sd<0.?iD.z:0.))*wa;ro(r.zy,sw);ro(n.zy,sw);q=S+r;q.x*=sd;n.x*=sd;}
 float lw=aB.w;if(lw>0.){float kb=.85*max(0.,sd*k)*w*smoothstep(.56,.44,aP.y)*lw;q.y-=.5;ro(q.zy,-kb);ro(n.zy,-kb);q.y+=.5;q.y-=.93;ro(q.zy,sd*s*.235*w*lw);ro(n.zy,sd*s*.235*w*lw);q.y+=.93;}
 float ro_=1.-aP.y/1.02;if(ro_>0.&&lw<.99){float g=(1.-lw)*w*ro_;q.z+=g*(sd*s*.19*smoothstep(0.,.15,abs(aP.x))-.035+.012*sin(ph*2.+aP.y*7.));q.x+=g*.012*sin(ph+aP.y*5.);}
 float hw=aB.z;q.y-=1.5;float hs=iD.w>1.5?1.24:1.;q=mix(q,q*hs,hw);ro(q.xz,-iD.x*hw);ro(n.xz,-iD.x*hw);ro(q.zy,-iD.y*hw);ro(n.zy,-iD.y*hw);q.y+=1.5;
 float tw=s*.07*w*smoothstep(.85,1.3,aP.y);ro(q.xz,tw);q.y-=.027*s*s*w;q.x+=s*.014*w*min(q.y,1.)+(1.-w)*sin(uT*.55+iC.w*40.)*.014*q.y;q.z+=(1.-w)*sin(uT*.41+iC.w*23.)*.008*q.y;
 q*=iB.w;ro(q.xz,-iA.z);ro(n.xz,-iA.z);vP=q+vec3(iA.x,0,iA.y);vN=n;gl_Position=toClip(vP);}`,
LIT+FIGF+`in vec3 vP,vN,vL;in vec4 vA;in vec2 vB;flat in vec4 vC;out vec4 o;uniform vec4 uK;
void main(){vec3 N=normalize(vN),p=vL,V_=-normalize((vP-vec3(0,H0,0))/uD-uCam);float d=length(vP-vec3(0,H0,0)-uCam*uD),sp,sd=vC.w,h1=h11(sd*91.7),h2=h11(sd*37.3+5.);
 vec3 m=smoothstep(.35,.65,vA.yzw);float X=m.x,Y=m.y,Z=m.z,ph=X*Y*Z,skin=X*(1.-Y)*(1.-Z),hair=X*Y*(1.-Z),bag=X*Z*(1.-Y),hc=Y*(1.-X)*(1.-Z),c2=Y*Z*(1.-X),blk=Z*(1.-X)*(1.-Y),fab=(1.-X)*(1.-blk);
 float fw=max(length(fwidth(p)),.0004);vec3 a=vC.rgb,A2=uK.x>1.5?(h2<.4?vec3(.035,.045,.075):h2<.7?vec3(.16,.12,.08):vec3(.05,.05,.052)):vec3(.72,.7,.66);a=mix(a,A2,c2);a*=.93+.12*texture(uN3,p*1.9+sd).r;
 float cn=fab*smoothstep(.04,.01,fw)*(1.-.45*hc);if(cn>.01){float e=max(.006,fw*1.3),h0=cloth(p,sd,vB.x);vec3 g=(vec3(cloth(p+vec3(e,0,0),sd,vB.x),cloth(p+vec3(0,e,0),sd,vB.x),cloth(p+vec3(0,0,e),sd,vB.x))-h0)/e,T=N;g-=T*dot(g,T);N=normalize(N-g*cn*.62);a*=1.-clamp((.02-h0)*9.,-.1,.22)*cn;}
 float an=atan(p.x,p.z+.02);
 if(uK.x<.5){float pat=shemP(abs(vN.y)>.75?p.xz:vec2(an*.105,p.y),fw);a=mix(a,h1<.62?mix(vec3(.78,.75,.7),vec3(.5,.035,.035),pat):vec3(.8,.78,.74),hc);}else if(uK.x<1.5)a=mix(a,h1<.55?vC.rgb*1.1:h1<.75?vec3(.34,.27,.21):h1<.9?vec3(.16,.17,.2):vec3(.42,.36,.33),hc);
 if(uK.z>.5&&p.z>.02&&p.y>.1&&p.y<1.42){float e=abs(p.x)-(.053+.05*(1.-p.y/1.4));a=mix(a,vec3(.55,.35,.1)*(.8+.4*step(.5,fract(p.y*55.))),smoothstep(.013+fw*.5,.009,abs(e))*(1.-c2)*(1.-hc)*(1.-X)*(1.-vB.x));}
 a=mix(a,vec3(.02,.014,.011)*(h2>.85?3.:1.),hair);a=mix(a,h1<.5?vec3(.12,.05,.03):h1<.8?vec3(.03):vec3(.38,.3,.22),bag);a=mix(a,vec3(.014),blk);
 if(skin>0.){vec3 s=vec3(.47,.29,.19)*(.82+.3*h2);if(p.y>1.48){vec3 q=vec3(abs(p.x),p.yz);s=mix(s,vec3(.52,.24,.17),.35*exp(-dot((p-vec3(0,1.606,.107))*62.,(p-vec3(0,1.606,.107))*62.)));
   if(uK.y>.5){float b=smoothstep(.005,-.004,p.y-1.5935-max(q.x-.03,0.)*1.35+q.x*.1)*(1.-smoothstep(.0045,.003,abs(p.y-1.575))*smoothstep(.024,.017,q.x));s=mix(s,vec3(.026,.018,.014)*(1.+2.*step(.8,h1)),b*.9*smoothstep(-.02,.03,p.z));}
   s=mix(s,vec3(.33,.12,.1),smoothstep(.005,.0025,abs(p.y-1.5755))*smoothstep(.024,.018,q.x)*step(.05,p.z)*.7);
   if(p.z>.045){vec2 e=q.xy-vec2(.032,1.6395);float ey=smoothstep(.0055+fw*.4,.0045,abs(e.y)+e.x*e.x*14.)*smoothstep(.016+fw,.013,abs(e.x));s*=1.-.35*exp(-dot(e*vec2(50.,85.),e*vec2(50.,85.)));s=mix(s,mix(vec3(.4,.37,.34),vec3(.02),smoothstep(.0075,.0055,abs(e.x))),ey);s=mix(s,vec3(.025,.018,.014),smoothstep(.0045+fw*.3,.002,abs(e.y-.019+e.x*e.x*10.))*smoothstep(.024,.015,abs(e.x))*.85);}}
  a=mix(a,s,skin);}
 vec3 L=lamps(vP,N,V_,18.,sp),lt=L*1.05+amb(N)*1.6+shopL(vP,N)*1.2;float bk=pow(1.-max(dot(N,V_),0.),3.);lt+=vec3(1.,.74,.48)*bk*.3*smoothstep(-.2,.6,N.y+.3);
 lt+=vec3(.5,.72,1.)*.6*vB.y;
 vec3 c=a*lt*mix(.32,1.,vA.x)+sp*(skin*.05+blk*.05+bag*.05+.004)+skin*vec3(.16,.03,.012)*bk*.35;c=mix(c,vec3(.45,.68,1.)*1.6*step(.0,vN.y+.4),ph);
 o=vec4(haze(c,vP,-V_,d),1);}`);
// ---------- الجمهور: مسارات متوازية بسرعات ثابتة حتى لا يصطدم أحد، ومجموعات واقفة تتحدث أو تنتظر ----------
const KIND={m1:[0,1,0,0],m2:[0,1,0,0],m3:[2,1,0,0],m4:[0,1,1,0],w1:[1,0,0,1],w2:[1,0,0,1]};
const Crowd={G:{},P:[],pt:0,
 build(){const r=rng(77),P=this.P,pick=a=>a[r()*a.length|0],white=[.74,.72,.68];
  const mk=(t,x,z,o={})=>{const m=t[0]==='m';const c=t==='m3'?pick([[.09,.13,.24],[.32,.33,.34],[.13,.17,.1],[.28,.06,.05],[.6,.6,.58],[.42,.32,.2]]):t==='m4'?pick([[.022,.02,.02],[.13,.075,.04],[.3,.23,.15]]):m?(r()<.66?white:pick([[.3,.26,.22],[.09,.12,.2],[.42,.38,.32],[.2,.21,.22]])):(r()<.68?[.018,.018,.022]:pick([[.17,.11,.085],[.075,.1,.15],[.2,.17,.145],[.1,.12,.09]]));
   P.push({t,x,z,yaw:0,d:0,v:0,ph:r()*6.28,s:(m?.97:.9)+r()*.07,c,sd:r(),rb:.12+r()*.12,lb:.12+r()*.12,hy:0,hp:0,ra:0,k:0,...o})};
  const any=()=>pick(['m1','m2','m1','m2','m3','m3','m4','w1','w2','w1','w2']);
  const lane=(xs,d,v,n,z0)=>{const L=162/n;for(let i=0;i<n;i++){const z=z0+(i+.12+r()*.5)*L,two=xs.length>1&&r()<.62,t=any(),f=t[0]==='w';mk(t,xs[0],z,{d,v});if(two){mk(f?pick(['w1','w2','m1']):pick(['m1','m2','m3','w1']),xs[1],z+.2-r()*.4,{d,v});if(r()<.3)mk(pick(['m3','m1']),(xs[0]+xs[1])/2+(xs[1]>xs[0]?.95:-.95),z+.35,{d,v,s:.56+r()*.1,k:2})}}};
  lane([-4.4,-3.58],1,1.18,9,-66);lane([-2.95],-1,1.3,8,-66);lane([-2.3],-1,1.06,5,-60);lane([-6.72],1,.72,5,-66);lane([27.4,28.22],1,1.22,8,-66);lane([29.1,29.92],-1,1.12,8,-66);
  // مجموعات واقفة: الكل ينظر إلى وسط المجموعة
  const grp=(x,z,R,ts,a0)=>ts.forEach((t,i)=>{const a=a0+i/ts.length*6.283;mk(t,x+Math.sin(a)*R,z+Math.cos(a)*R,{yaw:a+Math.PI,talk:i===0?1:r()<.5?.6:.15,rb:i===0?1.35:.3+r(),lb:i===1?1.3:.2})});
  grp(-5.35,-14.2,.58,['m1','m4','m2'],.6);grp(-6.1,4.6,.5,['w1','w2'],1.2);grp(-5.7,-46,.6,['m2','m3','m1','m2'],.2);grp(28.4,-9.5,.62,['m2','m1','m3'],1);grp(31.8,7.5,.5,['w2','w1','w1'],2);grp(-5.6,40,.56,['m1','m3'],.9);
  const phone={k:1,rb:1.72,ra:.34,hp:.42,lb:.2};mk('m3',-1.25,-34.9,{yaw:1.45,...phone});mk('w1',-1.2,-37.4,{yaw:1.7});mk('m2',-1.3,-38.2,{yaw:1.3,rb:.3});mk('m1',-6.55,-8.6,{yaw:.9,...phone});mk('w2',31.9,-17,{yaw:-1.2,...phone});mk('m3',-6.7,18.5,{yaw:1.9,...phone});
  for(const t in KIND){const n=P.filter(p=>p.t===t).length;this.G[t]={n,b:[0,1].map(()=>[0,1,2,3].map(()=>new Float32Array(n*4))),c:[0,0],m:[null,null]}}},
 put(t,g){const q=this.G[t],I=b=>({iA:[b[0],4,true],iB:[b[1],4,true],iC:[b[2],4,true],iD:[b[3],4,true]});q.m=[mesh({p:g.p,n:g.n,a:g.a,b:g.b,i:g.i,inst:I(q.b[0])}),mesh({p:g.p2,n:g.n2,a:g.a2,b:g.b2,i:g.i2,inst:I(q.b[1])})];return q.m[0]},
 move(S,pos){const dt=clamp(S-this.pt,0,.5);this.pt=S;const C=GLOB.uCam,D=GLOB.uD,cx=C[0]*D,cz=C[2]*D,cy=C[1]*D+1.52,T=GLOB.uT;for(const t in this.G)this.G[t].c=[0,0];
  for(const p of this.P){if(p.d){p.z+=p.d*p.v*dt;p.ph+=p.v*dt*4.6/p.s;if(p.z>96)p.z-=162;if(p.z<-66)p.z+=162;p.yaw=p.d>0?0:Math.PI}pos.push([p.x,p.z]);
   const g=this.G[p.t],q=Math.hypot(p.x-cx,cy-1,p.z-cz)<15?0:1,i=g.c[q]++*4,b=g.b[q],e=T*.8+p.sd*50,tk=p.talk||0;
   b[0].set([p.x,p.z,p.yaw,p.ph],i);b[1].set([...p.c,p.s],i);
   b[2].set([p.d?1:0,p.rb+tk*.38*Math.sin(e*2.3)*Math.sin(e*.7),p.lb+tk*.3*Math.sin(e*1.9+2)*Math.sin(e*.6+1),p.sd],i);b[3].set([p.k===1?0:.32*Math.sin(e*.45)*Math.sin(e*.21+p.sd*9),p.hp+tk*.06*Math.sin(e*2.1),p.ra+tk*.14*Math.max(0,Math.sin(e*.8)),p.k],i)}
  for(const t in this.G){const g=this.G[t];for(const q of[0,1])if(g.c[q]&&g.m[q])for(let k=0;k<4;k++)upd(g.m[q],'i'+'ABCD'[k],g.b[q][k].subarray(0,g.c[q]*4))}},
 draw(){for(const t in KIND){const g=this.G[t];if(!g.m[0])continue;use(pFig,{uK:KIND[t]});for(const q of[0,1])if(g.c[q])draw(g.m[q],g.c[q])}}};
