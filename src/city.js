// ---------- الرياض: من فوق المدينة إلى الرصيف (الوحدات بالمتر، ونقطة التركيز على ارتفاع H0) ----------
const H0=1.52;
const LIT=`
const float H0=1.52;
vec3 sky(vec3 r){float h=max(r.y,0.);float w=max(dot(normalize(r.xz+1e-5),vec2(-.992,.122))*.5+.5,0.);
 vec3 c=mix(vec3(.085,.105,.2),vec3(.008,.014,.045),pow(h,.42));c+=vec3(1.,.36,.1)*exp(-h*8.)*pow(w,4.)*.62;c+=vec3(.62,.2,.3)*exp(-h*3.6)*w*w*.2;c+=vec3(.55,.33,.17)*exp(-h*10.)*.13;return c;}
vec3 haze(vec3 c,vec3 p,vec3 rd,float d){float hy=max((uCam.y*uD),2.);float k=hy/1100.;float e=d*(1.-exp(-k))/k;float f=1.-exp(-e/15000.);vec3 s=sky(normalize(vec3(rd.x,max(rd.y,.0)+.015,rd.z)));return mix(c,s*.9,f);}
// أعمدة الإنارة: صفان على الشارع كل 30 مترًا
vec3 lamps(vec3 p,vec3 n,vec3 v,float gl,out float sp){float I=0.;sp=0.;for(int r=0;r<2;r++){float x=r==0?3.9:22.1;float z0=(floor((p.z-8.)/30.)*30.+8.);for(int k=0;k<2;k++){vec3 l=vec3(x,8.4,z0+float(k)*30.)-p;float d2=dot(l,l);l/=sqrt(d2);float a=70./(d2+6.);a*=smoothstep(-.1,.5,l.y);I+=a*max(dot(n,l)*.85+.15,0.);vec3 h=normalize(l+v);sp+=a*pow(max(dot(n,h),0.),gl)*gl*.05;}}
 float f=smoothstep(900.,300.,abs(p.z));I*=f;sp*=f;return vec3(1.,.82,.58)*I;}
vec3 amb(vec3 n){return mix(vec3(.075,.06,.055),vec3(.05,.075,.14),n.y*.5+.5)+vec3(.3,.12,.05)*max(-n.x,0.)*.22;}
// نور واجهات المحلات: شريط مضيء بارتفاع 3.6 م على الجانبين، ولكل محل لونه، وبعضها مغلق
vec3 shT(float z,float e){float h=h11(floor(z)*3.7+e);return h>.93?vec3(.12):h<.5?vec3(1.,.8,.52):h<.8?vec3(1.,.93,.82):vec3(.78,.92,1.);}
vec3 shopL(vec3 p,vec3 n){vec3 s=vec3(0);float f=p.z/8.-.5,w=smoothstep(.2,.8,fract(f));for(int i=0;i<2;i++){float g=i==0?-1.:1.,e=i==0?0.:50.,d=i==0?p.x+7.4:33.4-p.x;if(d<-.4)continue;d=max(d,.05);float y=1.9-p.y,l=sqrt(d*d+y*y);s+=mix(shT(f,e),shT(f+1.,e),w)*(3.9/sqrt(d*d+13.)*max((g*d*n.x+y*n.y)/l*.78+.22,0.));}
 return s*smoothstep(9.,2.,p.y)*smoothstep(424.,414.,p.z)*smoothstep(14.,22.,abs(p.z+78.))*smoothstep(900.,300.,abs(p.z));}
`;
// انعكاس المحيط: مكعب التُقط من وسط الشارع، نقرؤه عند نقطة اصطدام الشعاع بواجهات الشارع لينزلق الانعكاس مع الحركة
const ENVF=`uniform samplerCube uEnv;
vec3 envZ(vec3 h,float z,float l){return textureLod(uEnv,vec3(h.x-8.,h.y-1.6,z),l).rgb;}
vec3 envB(vec3 p,vec3 r,float l){vec3 q=mix(r,vec3(1e-4),lessThan(abs(r),vec3(1e-4)));float t=min((q.x>0.?33.4-p.x:-7.4-p.x)/q.x,q.y>0.?(52.-p.y)/q.y:max(p.y+.15,.02)/-q.y);t=clamp(t,0.,120.);vec3 h=p+r*t;float zo=fract(p.z/60.+.5)*60.-30.,w=smoothstep(24.,30.,abs(zo));vec3 c=envZ(h,zo+r.z*t,l);if(w>0.)c=mix(c,envZ(h,zo-sign(zo)*60.+r.z*t,l),w*.5);return min(c,vec3(9.));}
`;
PHASE=2;
const pGround=prog('ground',VFS,RAY+CITYF+LIT+`in vec2 vU;out vec4 o;uniform float uPass,uRk;uniform sampler2D uRf;
float roadD(vec2 p){float ac=abs(p.x-13.),av=abs(p.y+78.);return max(min(12.12-ac,max(ac-1.38,16.-av)),9.12-av);} // موجب فوق الأسفلت
void main(){vec3 rd=ray(vU);float R=6.371e6/uD,h0=H0/uD;vec3 cm=uCam+vec3(0,h0,0);float b=dot(cm,rd)+R*rd.y,c=dot(cm,cm)+2.*R*cm.y,q=b*b-c;float px=2.*length(uU)/uRes.y;
 if(q<0.||b>0.){if(uPass>.5)discard;vec3 s=sky(rd);vec2 g=rd.xz/(rd.y+.35)*70.;vec2 i=floor(g);vec2 r=h22(i);float st=step(.93,r.x)*smoothstep(.12,.0,length(fract(g)-.2-.6*r))*smoothstep(.12,.6,rd.y);s+=vec3(.8,.9,1.)*st*(.25+r.y*.8)*(1.+.4*sin(uT*(2.+r.y*5.)+r.x*99.));
  o=vec4(s,1);gl_FragDepth=.99999;return;}
 float t=c/(-b+sqrt(q));vec3 w=cm+rd*t;vec2 p=w.xz*uD;float d=t*uD;float gz=max(-rd.y,.004);float m=px*d;float mx=m/sqrt(gz);gl_FragDepth=fdepth(w-vec3(0,h0,0));
 float n1=fbm3(vec3(p*.0021,.3)),n2=fbm3(vec3(p*.00023,.7));vec3 col=mix(vec3(.022,.02,.024),vec3(.04,.033,.03),n1)*(.6+n2*.8);col+=cglow(p,mx,uS)*1.25*(1.-.75*smoothstep(420.,150.,length(p))*smoothstep(4.,1.,mx));
 float cx=p.x-13.,ac=abs(cx),v=p.y+78.,av=abs(v);float nr=smoothstep(3.2,.7,m)*smoothstep(1100.,700.,abs(p.y));
 if(uPass>.5&&(nr<=0.||ac>48.))discard;
 if(nr>0.&&ac<48.){float hc=max(uCam.y*uD+H0,.5),y=0.;bool fc=false;vec2 p0=p;if(roadD(p)>0.&&d<700.){vec2 cz=uCam.xz*uD;float k=(hc+.15)/hc;vec2 p2=cz+(p-cz)*k;if(roadD(p2)>0.){p=p2;y=-.15;d*=k;}else fc=true;}
  gl_FragDepth=fdepth(vec3(p.x,y-H0,p.y)/uD);cx=p.x-13.;ac=abs(cx);v=p.y+78.;av=abs(v);
  vec3 P=vec3(p.x,y,p.y),N=vec3(0,1,0);vec3 V_=-rd;float aa=m*1.2,ax=m/gz*.5,rdD=roadD(p);bool rd_=rdD>0.&&!fc;float crs=smoothstep(9.12+aa,9.12-aa,av);
  float g1=fbm3(vec3(p*.9,.1)),g2=texture(uN3,vec3(p*3.1,.4)).a,g3=texture(uN3,vec3(p*13.,.7)).a,g4=texture(uN3,vec3(p*.21,.55)).r,fn=smoothstep(.06,.01,m),big=fbm3(vec3(p*.11,.9));vec3 mat;
  // الماء: يتجمع قرب حافة الرصيف وفي المنخفضات
  float pud=rd_?smoothstep(.55,.63,big+.13*exp(-sq((ac-11.1)/1.1))+.06*(g4-.5)):smoothstep(.62,.68,big+.05*(g4-.5))*.7,damp=smoothstep(.3,.62,fbm3(vec3(p*.31,.2)));
  vec2 nb=(vec2(g2,texture(uN3,vec3(p*3.1+.5,.9)).a)-.5)*fn*(1.-pud)*(rd_?1.:.45);nb+=(vec2(texture(uN3,vec3(p*.7,uT*.05)).r,texture(uN3,vec3(p*.7+.4,uT*.05)).r)-.5)*.10*pud*smoothstep(.2,.03,m);
  float lx=min(min(abs(ac-10.),abs(ac-6.65)),abs(ac-3.3)),trk=exp(-sq((lx-.78)/.3))*(1.-crs),oil=exp(-lx*lx*7.)*(1.-crs);
  if(fc){mat=mix(vec3(.05),vec3(.6,.42,.05),step(.5,fract(p0.y/2.4)))*(.55+.5*g1);N=vec3(-sign(p.x-13.)*.9,.4,0);}
  else if(rd_){mat=vec3(.036,.0355,.037)*(.62+.45*g1+(.75*(g3-.5)+.45*(g2-.5))*fn)*(1.-.22*trk-.28*oil*g1);
   vec2 pc=vec2(p.x/3.3+.3,p.y/9.+h11(floor(p.x/3.3+.3))*7.),pi=floor(pc),pf=abs(fract(pc)-.5);float pq=step(.86,h21(pi+3.));mat*=1.-pq*(.3-.2*step(.96,h21(pi+9.))*2.);mat*=1.-pq*.45*smoothstep(.45-aa*.3,.49,max(pf.x,pf.y))*smoothstep(.2,.04,m);
   float ck=abs(texture(uN3,vec3(p*.17+(g1-.5)*.08,.9)).r-.5);mat*=1.-.55*smoothstep(.004+m*.1,.001,ck)*smoothstep(.5,.7,g4+.12)*smoothstep(.09,.02,m); // شقوق مرممة بالقار
   float w1=.07+aa*.5,med=smoothstep(16.,17.,av),dsh=smoothstep(.2,.185,abs(fract(p.y/9.)-.5)),ld=(smoothstep(w1+aa,w1-aa*.2,abs(ac-4.95))+smoothstep(w1+aa,w1-aa*.2,abs(ac-8.35)))*dsh+smoothstep(w1+aa,w1-aa*.2,abs(ac-11.7))+smoothstep(w1+aa,w1-aa*.2,abs(ac-1.72));ld*=.14/(.14+aa)*(1.-smoothstep(18.,17.,av));
   float zeb=smoothstep(.27,.23,abs(fract(p.x/1.15)-.5))*smoothstep(2.+ax,2.-ax*.2,abs(av-13.5))*step(ac,11.8),stp=smoothstep(.22+ax,.2,abs(av-17.2))*step(ac,11.8)*step(1.7,ac);
   float wear=smoothstep(.2,.55,g1*.55+g2*.45+.12-.16*trk);mat=mix(mat,vec3(.52,.51,.48)*(.75+.35*g1),sat(ld+zeb+stp)*mix(.55,.88,wear)*(1.-.35*(1.-wear)*fn));
   // عيون القطط بين المسارات، وأغطية المناهل، ومصارف المطر
   vec2 cy=vec2(min(abs(ac-4.95),abs(ac-8.35)),(fract(p.y/9.)-.0)*9.-.0);float ce=smoothstep(.055+m,.05,max(cy.x,abs(cy.y-.25)))*smoothstep(.12,.04,m);mat=mix(mat,vec3(.9,.6,.2),ce);
   vec2 mh=vec2(lx-.1*0.,mod(p.y+31.,41.)-20.5);float mr=length(vec2(min(abs(p.x-6.35),abs(p.x-19.65)),mh.y)),mp=step(.5,fract((p.x+p.y)*7.))*.5+.5;mat=mix(mat,vec3(.05,.047,.043)*mix(1.,mp,fn),smoothstep(.33+m,.32,mr));mat*=1.-.6*smoothstep(.025+m,.01,abs(mr-.335));
   vec2 dg=vec2(ac-11.88,mod(p.y,26.)-13.);float db=max(abs(dg.x)-.17,abs(dg.y)-.42);mat=mix(mat,vec3(.035)*step(.35,fract(dg.y*11.)),smoothstep(m,.0,db));
   mat*=1.-.55*exp(-max(rdD,0.)/.1)*smoothstep(.1,.02,m);mat*=mix(1.,.62,max(pud,damp*.45));}
  else{vec2 tq=p/.6,tf=abs(fract(tq)-.5),ti=floor(tq);float gr=smoothstep(.485-m*1.4,.494,max(tf.x,tf.y))*smoothstep(.2,.03,m),th=h21(ti),tk=h21(ti+17.);
   mat=mix(vec3(.2,.178,.153),vec3(.262,.235,.205),th*.55+g1*.45)*(1.+(.55*(g3-.5)+.22*(g2-.5))*fn);mat*=1.+.16*(step(.93,tk)-step(tk,.05));mat=mix(mat,vec3(.085,.07,.06),gr*.75);
   float bd=step(abs(p.x+1.5),.3)+step(abs(p.x+5.1),.3);mat*=1.-.34*bd; // شريط أغمق من الحجر
   mat*=1.-.3*smoothstep(.55,.72,texture(uN3,vec3(p*.33,.15)).r)*g1;
   float gu=smoothstep(.2,.17,abs(p.x-.1))*step(9.2,av);vec2 bl=fract(p/.15)-.5;mat=mix(mat,vec3(.4,.285,.07)*(.72+.5*g1)*(.8+.6*smoothstep(.34,.18,length(bl-vec2(0,.05)))*smoothstep(.05,.01,m)-.35*smoothstep(.3,.42,length(bl))*fn),gu); // مسار بارز للمكفوفين
   float med=smoothstep(1.4+aa,1.4-aa,ac)*step(16.,av);mat=mix(mat,mix(vec3(.026,.045,.014),vec3(.06,.085,.03),g3)*(.55+g2),med*step(ac,1.18+aa));
   float cb=smoothstep(.17+aa,.15,abs(ac-12.28))*(1.-crs)+smoothstep(.12+aa,.1,abs(ac-1.29))*step(16.,av)+smoothstep(.17+aa,.15,abs(av-9.28))*step(12.,ac);mat=mix(mat,mix(vec3(.05),vec3(.6,.42,.05),step(.5,fract((ac<12.5?p.y:p.x)/2.4)))*(.62+.5*g1)*(1.-.3*step(.7,g4)),sat(cb));
   mat*=1.-.28*damp;}
  mat=mix(mat,vec3(.085,.078,.07),smoothstep(90.,360.,d)*.8);
  float sp;vec3 Nn=normalize(N+vec3(nb.x,0,nb.y)*.55);
  if(uPass<.5){vec3 L=lamps(P,Nn,V_,rd_?22.:46.,sp);
   // نور المحلات يتلوّن بلون كل محل، وتقطعه الأعمدة بينها
   float df=max(p.x<13.?p.x+7.4:33.4-p.x,.05),f0=fract(p.y/8.),pil=1.-.55*exp(-sq(min(f0,1.-f0)*8./(.35+df*.35)))*exp(-df*.28);
   vec3 f=mat*(L+amb(N)*1.05+shopL(P,N)*pil);f*=1.-.55*exp(-max(p.x<13.?p.x+7.4:33.4-p.x,0.)/.22)*step(9.12,av);f+=vec3(1.,.8,.55)*sp*(rd_?.02:.03);
   if(uRk<.01){float fr=.03+.97*pow(1.-max(dot(Nn,V_),0.),5.);f+=sky(reflect(rd,Nn))*fr*(rd_?.3:.5);}
   col=mix(col,f,nr);}
  else{// المرآة: كل بكسل يقرأ صورة الشارع المعكوسة، ممدودة عموديًا بقدر خشونة السطح
   float cv=max(V_.y,.0),F=.024+.976*pow(1.-cv,5.),ro=rd_?mix(.2,.012,pud):mix(.17,.02,pud);float st=F*(rd_?mix(.5+.3*trk,1.,pud):mix(.34+.3*damp,.9,pud))*(1.-.75*(rd_?0.:1.)*smoothstep(.45,.5,max(abs(fract(p.x/.6)-.5),abs(fract(p.y/.6)-.5)))*fn);if(fc)st=0.;
   vec2 uv=gl_FragCoord.xy/uRes;float sy=ro*.36,j=h21(gl_FragCoord.xy+fract(uT)*61.),j2=h21(gl_FragCoord.yx+fract(uT)*37.),l=max(0.,log2(sy*uRes.y*.5/3.6));vec4 a=vec4(0);float W=0.;for(int i=0;i<7;i++){float t=(float(i)+j)/3.5-1.,w=exp(-t*t*2.2);a+=textureLod(uRf,clamp(uv+vec2(nb.x*.10+(fract(j2+float(i)*.618)-.5)*ro*.05,nb.y*.16+t*sy),vec2(.002),vec2(.998)),l)*w;W+=w;}a/=W;
   vec3 r=min(a.rgb,vec3(14.))+sky(reflect(rd,vec3(0,1,0)))*max(1.-a.a,0.);o=vec4(r*st*nr*uRk,0);return;}}
 col=haze(col,vec3(p.x,0,p.y),rd,d);o=vec4(col,1);}`);
const WM=`vec4 toClip(vec3 m){return uVP*vec4((m-vec3(0,1.52,0))/uD,1);}`;
const pBld=prog('bld',WM+`layout(location=0) in vec3 aP;layout(location=1) in vec3 aN;layout(location=3) in vec4 iA;layout(location=4) in vec4 iB;out vec3 vP,vN,vL;flat out vec4 vI;flat out vec2 vS;
void main(){float y=(aP.y*.5+.5);float tp=1.-iB.w*y,hh=iB.x*(iB.x<27.?1.-smoothstep(3.42,3.78,uL):1.);if(hh<.01)tp=0.;vec3 p=vec3(iA.x+aP.x*iA.z*.5*tp,y*hh,iA.y+aP.z*iA.w*.5*tp);vP=p;vN=aN;vL=vec3(aP.x*iA.z*.5,y*iB.x,aP.z*iA.w*.5);vI=iB;vS=iA.zw;gl_Position=toClip(p);}`,
LIT+ENVF+`in vec3 vP,vN,vL;flat in vec4 vI;flat in vec2 vS;out vec4 o;uniform sampler2D uSg,uGd;
// نوافذ مضاءة: حين تصغر عن البكسل نجمع كل أربع في واحدة حتى تبقى الواجهة حية من بعيد
float wl(vec2 q,float s,float occ,vec2 k){vec2 i=floor(q/exp2(k));float m=k.x+k.y;if(m<.5)return step(h21(i+s),occ)*(.2+1.25*pow(h21(i+s+3.),1.7));return occ*.68*(.2+1.7*pow(h21(i+s+k.x*7.+k.y*11.),1.8));}
// غرفة حقيقية خلف كل نافذة قريبة: نتتبع الشعاع داخل صندوق حتى أول جدار أو سقف أو أرضية
float boxIn(vec3 p,vec3 r,vec3 B,out vec3 h,out float ax){vec3 q=mix(r,vec3(1e-4),lessThan(abs(r),vec3(1e-4)));vec3 t3=(step(vec3(0),q)*B-p)/q;float t=min(t3.x,min(t3.y,t3.z));ax=t==t3.y?(q.y<0.?0.:1.):t==t3.z?2.:3.;h=p+q*t;return t;}
vec3 roomIn(vec2 f,vec3 r,vec2 sz,float q,float of){vec3 B=vec3(sz,of>.5?7.:4.2),h;float ax;vec3 p=vec3(f*sz,0.);float t=boxIn(p,r,B,h,ax);vec3 wc=mix(vec3(.8,.72,.6),mix(vec3(.62,.7,.74),vec3(.8,.62,.5),fract(q*7.)),step(.5,fract(q*3.)));
 vec3 lp=vec3(B.x*.5,B.y-.5,1.8),l=lp-h;float I=.24+1.4/(dot(l,l)*.6+.6);vec3 c;
 if(ax<.5)c=vec3(.3,.22,.16);else if(ax<1.5)c=vec3(.8)+of*2.2*step(abs(fract(h.z/1.6)-.5),.16)*step(abs(h.x/B.x-.5),.34);
 else{float u=ax<2.5?h.x/B.x:h.z/B.z;c=wc;c=mix(c,vec3(.22,.15,.1)*(1.+.6*step(.5,fract(u*6.))),step(h.y,.75+.9*step(.6,fract(q*11.)))*step(abs(u-.2-.6*fract(q*17.)),.24));c=mix(c,mix(vec3(.15,.25,.35),vec3(.7,.35,.2),fract(q*23.)),step(abs(u-.2-.6*fract(q*31.)),.11)*step(abs(h.y-1.75),.28));}
 c*=I;float b=max(dot(lp-p,r),0.);c+=vec3(2.4)*smoothstep(.2,.13,length(p+r*b-lp))*step(b,t)*(1.-of);
 float cu=fract(q*41.),w=cu<.6?.1+.3*fract(q*53.):cu<.72?.62:0.,e=cu<.3?min(f.x,1.-f.x):fract(q*61.)<.5?f.x:1.-f.x;return mix(c,vec3(.62,.56,.46)*(.5+.2*cos(f.x*sz.x*36.)+.35*f.y),smoothstep(.02,-.02,e-w)*(1.-of));}
float wmask(vec2 f,vec4 k,vec2 w){return(k.x>.01?smoothstep(k.x-w.x*.6,k.x+w.x*.6+.01,f.x)*smoothstep(1.-k.y+w.x*.6,1.-k.y-w.x*.6-.01,f.x):1.)*smoothstep(k.z-w.y*.5,k.z+.02+w.y*.5,f.y)*smoothstep(k.w+.02+w.y*.5,k.w-w.y*.5,f.y);}
// محل كامل خلف الزجاج: جدار البضاعة والجوانب والأرضية اللامعة، ثم الزبائن وواجهة العرض. px,rx: تغيّر الموضع والاتجاه بين بكسلين
vec4 art(vec2 q,vec2 a,vec2 b){vec4 c=textureGrad(uGd,q/vec2(2048.,2944.),a/vec2(2048.,2944.),b/vec2(2048.,2944.));c.rgb=pow(c.rgb,vec3(2.2));return c;}
vec2 wuv(vec3 h,float s,float f){float u=s>2.5?.16+.675*((h.x<4.)==(f>0.)?1.-h.z/5.4:h.z/5.4):f>0.?1.-h.x/8.:h.x/8.;return vec2(clamp(u,.002,.998)*1024.,clamp(1.-h.y/3.62,.003,.995)*424.);}
vec3 onW(vec3 p,vec3 r,float s,float X){return p+r*(s>2.5?(X-p.x)/r.x:(5.4-p.z)/r.z);}
vec3 shopIn(vec3 p,vec3 r,float ix,float sh,vec3 tint,float f,mat4x3 G,float k){const vec3 B=vec3(8.,3.62,5.4);vec3 h,c;float ax,t=boxIn(p,r,B,h,ax);vec2 T=vec2(mod(ix,2.)*1024.,floor(ix*.5)*672.),lg=abs(fract(h.xz/vec2(2.,1.8))-.5);
 if(ax<.5){vec2 q=abs(fract(h.xz/.9)-.5);vec3 m=ix<.5||ix>2.5&&ix<4.5?vec3(.2,.115,.06):ix>4.5&&ix<5.5?vec3(.5,.52,.52):vec3(.36,.31,.25);c=m*(.75+.25*h21(floor(h.xz/.9)))*(1.-.35*smoothstep(.48,.495,max(q.x,q.y)));vec3 h2=h+vec3(r.x,-r.y,r.z)*((5.4-h.z)/max(r.z,.05));h2.x=abs(fract(h2.x/16.)*16.-8.);c=c*.8+art(T+wuv(h2,2.,f),vec2(14.,0),vec2(0,22.)).rgb*.3+.4*smoothstep(.3,.05,length(lg))*m;}
 else if(ax<1.5)c=vec3(.42)+4.6*smoothstep(.17,.12,max(lg.x*1.1,lg.y*2.6));
 else{float X=r.x<0.?0.:8.;vec2 q=wuv(h,ax,f);c=art(T+q,wuv(onW(p+G[0],r+G[2],ax,X),ax,f)-q,wuv(onW(p+G[1],r+G[3],ax,X),ax,f)-q).rgb*(.72+.5*smoothstep(0.,3.6,h.y));}
 c*=mix(1.,.72,smoothstep(1.,5.4,h.z));
 for(int i=0;i<2;i++){float z=i==0?3.1:1.75,s=(z-p.z)/max(r.z,1e-3);if(s<t){vec3 q=p+r*s;float cx=floor(q.x/2.6),e=h21(vec2(cx+float(i)*9.,sh*50.));vec2 w=vec2(q.x-(cx+.5)*2.6-(e-.5)*1.1-.18*sin(uS*.3+e*40.),q.y);w.x*=f;vec2 u=vec2(.5-w.x/.92,1.-w.y/1.84);if(abs(w.x)<.45&&u.y>.01&&u.y<1.&&fract(e*7.)>.5){float m=(1.+z*k)*139.;vec4 g=art(vec2((floor(fract(e*13.)*15.99)+u.x)*128.,2688.+u.y*256.),G[0].xy*m,G[1].xy*m);c=mix(c,g.rgb*(.85-.12*float(1-i)),g.a);}}}
 float s=(.72-p.z)/max(r.z,1e-3);if(s<t){vec3 q=p+r*s;float v=1.-q.y/1.94;if(v>.004&&v<1.&&q.x>.02&&q.x<7.98){float m=(1.+.72*k)*128.;vec4 g=art(T+vec2((f>0.?1.-q.x/8.:q.x/8.)*1024.,424.+v*248.),G[0].xy*m,G[1].xy*m);c=mix(c,g.rgb*1.12,g.a);}}
 return c*tint*1.3;}
void main(){vec3 N=normalize(vN);vec3 rd=normalize((vP-vec3(0,H0,0))/uD-uCam);float d=length(vP-vec3(0,H0,0)-uCam*uD);float sd=vI.y,H=vI.x;bool glass=vI.z>.5&&vI.z<1.5,shop=vI.z>1.5;float nz=fbm3(vP*.06+sd*7.);
 float wh=h11(sd*31.);vec3 wall=wh<.4?vec3(.34,.265,.185):wh<.7?vec3(.38,.35,.31):wh<.88?vec3(.27,.2,.145):vec3(.16,.165,.18);wall*=.78+.4*nz;if(glass)wall=vec3(.045,.06,.08);
 vec3 c;float sp;vec3 L=lamps(vP,N,-rd,20.,sp)*.55;float far=smoothstep(60.,420.,length(vP.xz));float Y=clamp(vP.y,0.,H);vec3 stl=vec3(1.,.64,.33)*(.62*exp(-Y/7.)+.12*exp(-Y/38.))*mix(.5,1.,far); // ضوء الشوارع يصعد من الأسفل
 if(N.y>.5){c=wall*(amb(N)*.26+L*.2+vec3(1.,.62,.34)*.035);float fp=max(fwidth(vL.x),fwidth(vL.z));
  {vec2 g=vL.xz/4.6+sd*9.,i=floor(g),f=abs(fract(g)-.5);float u_=step(.72,h21(i+sd))*smoothstep(.42,.36,max(f.x,f.y))*smoothstep(3.,1.,fp);c=mix(c,wall*(amb(N)*.6+vec3(1.,.7,.4)*.05),u_);vec2 e=vS*.5-abs(vL.xz);float pr=smoothstep(1.1+fp,.7,min(e.x,e.y));c+=wall*vec3(1.,.72,.46)*pr*.22;c+=vec3(1.,.75,.45)*exp(-dot(vL.xz-vS*.2,vL.xz-vS*.2)/max(1.5,fp*fp))*.8*step(.5,h11(sd*3.3))/max(1.,fp*fp*.6);}
  float bl=length(vL.xz-vS*.35),bw=max(.32,fp*.8),bc=step(70.,H)*(smoothstep(bw*1.6,bw*.5,bl)*3.2*min(1.,.1/(bw*bw)+.35)+.1*exp(-bl*.8))*(.35+.65*smoothstep(-.2,.9,sin(uT*2.4+sd*40.)));c+=vec3(1.,.035,.02)*bc;}
 else{bool sx_=abs(N.x)>.5;float u=sx_?vL.z:vL.x,W=sx_?vS.y:vS.x;float st=h11(sd*23.7);float fh=glass?3.9:3.45;float ww=glass?(st<.5?1.5:2.2):mix(2.4,3.9,h11(sd*17.));float y0=shop?5.4:0.;vec2 q=vec2(u/ww+.5*step(.5,fract(sd*9.)),(vP.y-y0)/fh);vec2 id=floor(q),f=fract(q),fw2=vec2(fwidth(u)/ww,fwidth(vP.y)/fh);float fw=max(fw2.x,fw2.y);float lod=smoothstep(.35,1.1,fw);
  vec4 fr4=glass?vec4(.05,.05,.12,.93):st<.34?vec4(.25,.25,.24,.84):st<.62?vec4(.0,.0,.36,.86):vec4(.3,.3,.06,.97); // شكل الفتحة: نافذة، شريط أفقي، أو رأسي
  float win=wmask(f,fr4,fw2);
  float s2=sd*113.+(N.x+N.z*2.)*17.;float fl=h21(vec2(id.y,s2));float occ=glass?mix(.09,.62,step(.74,fl)):mix(.12,.36,h11(sd*51.));
  vec2 lv=max(log2(max(fw2*1.7,vec2(1e-3))),vec2(0)),k0=floor(lv),kf=lv-k0;float on=mix(mix(wl(q,s2,occ,k0),wl(q,s2,occ,k0+vec2(1,0)),kf.x),mix(wl(q,s2,occ,k0+vec2(0,1)),wl(q,s2,occ,k0+1.),kf.x),kf.y);
  float tc=h21(id*1.7+s2);vec3 warm=vec3(1.,.69,.38),cool=vec3(.82,.92,1.);float cb=h11(sd*71.)<(glass?.45:.72)?.12:.78;vec3 lc=mix(mix(warm,cool,step(1.-cb,tc)),mix(warm,cool,cb),lod);
  float inn=mix(.55+.6*smoothstep(.2,1.,f.y)+.5*(texture(uN3,vec3(q*.37,sd)).a-.5),1.,lod);vec3 wv=lc*on*inn*(glass?.8:1.15);
  vec3 rf=sky(reflect(rd,N));float fr=.05+.95*pow(1.-max(dot(N,-rd),0.),5.);vec3 rr=vec3(sx_?rd.z:rd.x,rd.y,max(abs(dot(rd,N)),.03));float nr=smoothstep(.17,.07,fw),w2=1.;vec2 f2=f;if(nr>0.){f2=f+rr.xy/rr.z*(glass?.05:.24)/vec2(ww,fh);w2=wmask(f2,fr4,fw2);if(on>.01)wv=mix(wv,lc*on*roomIn(clamp(f2,0.,1.),rr,vec2(ww,fh),h21(id*1.31+s2),glass?1.:0.)*(glass?.9:1.3),nr);float ml=min(f2.x,1.-f2.x)*ww;if(fr4.x<.01)w2*=smoothstep(.03-fw2.x*ww*.5,.05+fw2.x*ww*.5,ml);else if(!glass)w2*=1.-smoothstep(.035+fw2.x*ww*.7,.015,abs(f2.x-.5)*ww)*.9;}vec3 gls=vec3(.006,.008,.012)+rf*(fr+(glass?.16:.07))+wv;
  float pier=st>.62&&!glass?.8+.35*smoothstep(.1,.3,abs(f.x-.5))*(1.-lod):1.;vec3 body=wall*pier*(amb(N)*.42+L+stl);if(nr>0.){gls=mix(gls,mix(wall*(amb(N)*.25+L*.5+stl*.7)*.5+lc*on*.16,gls,w2),nr);if(!glass){vec2 tg=vec2(u/1.25,vP.y/.62);tg.x+=.5*mod(floor(tg.y),2.);vec2 tf=abs(fract(tg)-.5);vec2 tw=vec2(fw2.x*ww/1.25,fw2.y*fh/.62);float jn=max(smoothstep(.488-tw.x,.496,tf.x),smoothstep(.476-tw.y,.492,tf.y));body*=mix(1.,(.88+.24*h21(floor(tg)+sd*77.))*(1.-.4*jn),smoothstep(.4,.12,max(tw.x,tw.y)));}body*=.8+.4*texture(uN3,vec3(u*.13,vP.y*.014,sd)).r;float sl=smoothstep(.0,.004,f.y-fr4.z+.035)*smoothstep(.004,.0,f.y-fr4.z)*(fr4.x>.01?step(fr4.x-.03,f.x)*step(f.x,1.-fr4.y+.03):1.);body*=1.+.7*sl*nr;}
  if(shop&&sx_&&h11(sd*61.)<.62&&vP.y>5.4){float pd=(fr4.x>.01?min(f.x,1.-f.x):abs(f.x-.5))*ww,hy=vP.y-5.5,ud=pd/(.32+hy*.16);body+=wall*vec3(1.,.72,.42)*(2.7*exp(-ud*ud)*exp(-hy/4.6)*smoothstep(-.05,.35,hy)/(1.+hy*.12))*(1.-lod);}
  float wa=(fr4.x>.01?1.-fr4.x-fr4.y:1.)*(fr4.w-fr4.z);c=mix(body,gls,mix(win,wa,lod));
  float par=smoothstep(H-1.3,H-1.1,vP.y);c=mix(c,wall*(amb(N)*.5+L+stl),par);
  // إنارة تاج البرج، ولوحة اسم مضيئة، وخطوط LED قليلة
  float hc=h11(sd*9.1);vec3 lcD=hc<.55?vec3(1.,.74,.42):hc<.75?vec3(.5,.75,1.):hc<.88?vec3(.35,1.,.75):vec3(.75,.45,1.);if(H>42.){float cw=step(.5,h11(sd*5.3));c+=(wall+.1)*lcD*cw*(1.5*smoothstep(max(H*.86,H-16.),H,vP.y)+.35*exp(-Y/(H*.16)));
   if(fract(sd*77.)>.42){float tw=min(W*.86,26.),th=tw/5.6;vec2 g=vec2((sx_?-sign(N.x):sign(N.z))*u/tw+.5,(H-1.7-vP.y)/th);if(g.x>0.&&g.x<1.&&g.y>0.&&g.y<1.){float s=textureLod(uSg,vec2(g.x,(16.+floor(fract(sd*41.)*7.99)+g.y)/32.),max(log2(fwidth(u)/tw*1024.)-.6,0.)).a;c=mix(c,vec3(.01),.55*smoothstep(0.,.12,min(g.y,1.-g.y))*smoothstep(0.,.03,min(g.x,1.-g.x)));c+=mix(lcD.zyx,vec3(1.),.45)*s*2.;}}}
  float eg=step(.86,h11(sd*15.3))*step(50.,H);float ed=W*.5-abs(u);float ew=max(.25,fwidth(u)*.8);c+=lcD*eg*1.5*(smoothstep(ew*1.5,ew*.5,ed)*.25/ew+smoothstep(ew*2.,ew*.5,H-vP.y)*.4/ew);
  // محلات أسفل المباني
  if(!shop&&vP.y<4.4&&H>9.){vec2 b=vec2(floor(u/7.),s2);float hb=h21(b);float bx=smoothstep(.04,.1,fract(u/7.))*smoothstep(.96,.9,fract(u/7.));c+=mix(vec3(1.,.8,.54),hb<.6?vec3(1.,.9,.75):vec3(.6,.85,1.),.5)*step(.5,hb)*bx*smoothstep(4.4,3.9,vP.y)*(.35+.9*smoothstep(3.,3.3,vP.y))*mix(.5,1.,far);}
  if(shop&&vP.y<5.4&&abs(N.x)>.5){float bay=8.,bi=floor(vP.z/bay),bf=fract(vP.z/bay),e=N.x>0.?0.:50.,sh=h11(bi*3.7+e),ix=floor(sh*7.99),fpz=fwidth(vP.z),fp=fpz/bay;vec3 tint=shT(vP.z/bay,e);bool shut=sh>.93;if(shut)tint=vec3(1.,.9,.75);
    float fx=smoothstep(.022-fp,.03+fp,bf)*smoothstep(.978+fp,.97-fp,bf),gy=smoothstep(.35,.38,vP.y)*smoothstep(3.65,3.62,vP.y);
    // إطارات الزجاج والباب في المنتصف
    float ml=min(abs(bf-.4),abs(bf-.6))*bay;ml=min(ml,min(abs(bf-.2),abs(bf-.8))*bay);float fm=smoothstep(.03+fpz*.7,.02,ml);fm=max(fm,smoothstep(.04,.03,abs(vP.y-2.72)));
    vec3 ins=vec3(0),r=vec3(rd.z,rd.y,max(abs(rd.x),.03));mat4x3 G=mat4x3(vec3(dFdx(vP.z),dFdx(vP.y),0.),vec3(dFdy(vP.z),dFdy(vP.y),0.),vec3(dFdx(rd.zy),dFdx(abs(rd.x))),vec3(dFdy(rd.zy),dFdy(abs(rd.x))));
    vec3 ev=envB(vP,reflect(rd,N),1.2);
    if(shut){float sl=fract(vP.y/.11);ins=vec3(.17,.17,.175)*(.55+.6*smoothstep(0.,.8,sl)-.5*smoothstep(.9,1.,sl)*smoothstep(.05,.01,fpz))*(L*1.6+amb(N)*1.4);fm*=0.;}
    else if(fx*gy>0.){ins=shopIn(vec3(bf*bay,vP.y,0.),r,ix,sh,tint,N.x,G,1./max(d*r.z,.5));vec2 dc=vec2((N.x>0.?1.-bf:bf)*bay-4.42,1.62-vP.y)/.3+.5;if(dc.x>0.&&dc.x<1.&&dc.y>0.&&dc.y<1.){vec3 s=textureLod(uSg,vec2((ix+dc.x)/8.,(24.+dc.y)/32.),max(log2(fpz*427.),0.)).rgb;ins=mix(ins,s*s*(L+.35),.92);}
     float hd=max(abs(abs(bf-.5)*bay-.07)-.012,abs(vP.y-1.15)-.34);ins=mix(ins,vec3(.5,.45,.38)*(L+.5),smoothstep(.006,-.004,hd));ins=ins*(1.-fr)+ev*fr*1.15;}
    c=mix(wall*.45*(amb(N)+L+.12),mix(ins,vec3(.03,.028,.026)*(1.+L*3.),fm),fx*gy);
    float sy=(vP.y-3.95)/1.05,sx=N.x>0.?1.-bf:bf;if(sy>0.&&sy<1.){float row=ix*2.+step(.5,fract(sh*57.3));vec3 s=texture(uSg,vec2(sx,(row+1.-sy)/32.)).rgb,b=textureLod(uSg,vec2(.03,(row+.4)/32.),2.).rgb;float lt=smoothstep(.35,.75,b.g);c=pow(s,vec3(2.2))*(shut?.12:mix(2.5,.72,lt))+ev*fr*.3+.004;}}
  c+=wall*shopL(vP,N)*.0;}
 c=haze(c,vP,rd,d);o=vec4(c*uFade,uFade);}`);
const pVil=prog('vil',WM+`layout(location=0) in vec3 aP;layout(location=1) in vec3 aN;layout(location=3) in vec4 iA;layout(location=4) in vec4 iB;out vec3 vP,vL;flat out vec4 vI;
void main(){float y=(aP.y*.5+.5);vec3 p=vec3(iA.x+aP.x*iA.z*.5,y*iB.x*(1.-smoothstep(3.42,3.78,uL)),iA.y+aP.z*iA.w*.5);vP=p;vL=vec3(aP.x*iA.z*.5,y*iB.x,aP.z*iA.w*.5);vI=vec4(iB.xy,iA.zw);gl_Position=toClip(p);}`,
LIT+`in vec3 vP,vL;flat in vec4 vI;out vec4 o;
vec3 ax2(float a,vec2 s){return vec3(s.x*a,0.,s.y*(1.-a));}
float bT(vec3 p,vec3 m,vec3 c,vec3 b,out vec3 N){vec3 q=abs(m)*b,a=m*(p-c),t1=-a-q,t2=q-a;float n=max(t1.x,max(t1.y,t1.z)),f=min(t2.x,min(t2.y,t2.z));N=-sign(m)*step(t1.yzx,t1.xyz)*step(t1.zxy,t1.xyz);return n<f&&n>-.01?n:1e5;}
void main(){vec3 rd=normalize((vP-vec3(0,H0,0))/uD-uCam);float d=length(vP-vec3(0,H0,0)-uCam*uD),fp=d*2.*length(uU)/uRes.y,sd=floor(vI.y*977.),lv=log2(max(fp*4.,1.));vec2 S=vI.zw;vec3 p=vec3(clamp(vL.x,-S.x*.5,S.x*.5),clamp(vL.y,0.,vI.x),clamp(vL.z,-S.y*.5,S.y*.5)),r=vec3(rd.x,rd.y/max(1.-smoothstep(3.42,3.78,uL),.01),rd.z);r=mix(r,vec3(1e-4),lessThan(abs(r),vec3(1e-4)));
 vec2 n=max(vec2(1),floor(S/vec2(17.5,15.5)+.5)),P=S/n,g=clamp(p.xz/P+n*.5,vec2(1e-3),n-1e-3),ce=floor(g),tD=abs(P/r.xz),tM=(ce+step(vec2(0),r.xz)-g)*P/r.xz,h=h22(ce+sd),h2=h22(ce+sd+41.),c0=vec2(0),hs=vec2(1),eg=S*.5-abs(p.xz);vec3 m=1./r,N=ax2(step(eg.x,eg.y),sign(p.xz)),hp=p;float k=p.y<2.2?2.:-1.,ht=0.;
 // k: 0 جدار أو سطح، 1 ملحق، 2 سور، 3 حوش، 9 خرج الشعاع من الكتلة
 for(int i=0;i<7;i++)if(k<0.){h=h22(ce+sd);h2=h22(ce+sd+41.);c0=(ce+.5-n*.5)*P+(h2-.5)*1.4;hs=P*.5-1.7-h2.yx*1.5;ht=h.x<.55?6.8:9.9;vec3 n1,n2;float a=bT(p,m,vec3(c0.x,ht*.5,c0.y),vec3(hs.x,ht*.5,hs.y),n1),b=bT(p,m,vec3(c0.x+(h2.x-.5)*hs.x*.8,ht+1.4,c0.y+(h2.y-.5)*hs.y*.8),vec3(hs.x*.45,1.4,hs.y*.4),n2),T=min(a,b),te=min(tM.x,tM.y),tg=r.y<0.?-p.y/r.y:1e6;
  if(T<1e4){k=b<a?1.:0.;N=b<a?n2:n1;hp=p+r*T;}else if(tg<te){k=3.;hp=p+r*tg;N=vec3(0,1,0);}else if(p.y+r.y*te<2.2){k=2.;hp=p+r*te;N=ax2(step(tM.x,tM.y),-sign(r.xz));}
  else{vec2 s=tM.x<tM.y?vec2(1,0):vec2(0,1);ce+=s*sign(r.xz);tM+=s*tD;if(min(ce.x,ce.y)<0.||ce.x>=n.x||ce.y>=n.y)k=9.;}}
 if(k<0.||k>8.)discard;eg=S*.5-abs(hp.xz);
 vec3 wall=mix(vec3(.5,.41,.3),vec3(.56,.53,.48),h.y);wall=mix(wall,vec3(.36,.27,.2),step(.82,h2.y));vec2 q2=hp.xz-c0;vec3 warm=vec3(1.,.68,.36),c;float sp;vec3 L=lamps(vP,N,-rd,20.,sp);float sl=exp(-max(min(eg.x,eg.y),0.)/3.5)*exp(-hp.y/6.);vec3 lt=amb(N)*.95+L*.6+warm*(.045+.75*sl);
 vec3 lc=h.y<.62?warm:vec3(1.,.9,.74);float lit=step(.38,h2.x)*(.35+1.1*h.x);
 if(k>2.5){float gr=textureLod(uN3,vec3(hp.xz*.09,.2),lv).b;c=mix(vec3(.24,.2,.16),vec3(.045,.075,.025),smoothstep(.42,.62,gr))*lt;vec2 a=abs(q2)-hs;float w=max(a.x,a.y);vec2 lp=vec2((h.x-.5)*P.x*.7,sign(h.y-.5)*P.y*.44);c+=wall*lc*lit*(.55*exp(-abs(w)/1.1)+1.6/(1.+dot(q2-lp,q2-lp)*.35))*(1.-.6*smoothstep(.42,.62,gr));
  if(h2.y<.09){vec2 e=abs(q2-vec2(sign(h.x-.5)*(hs.x+1.4),0.))-vec2(1.2,3.);c=mix(c,vec3(.08,.75,.95)*(.9+.3*sin(hp.x*4.+uT)*sin(hp.z*3.-uT)),smoothstep(fp*.5+.05,-fp*.5,max(e.x,e.y)));}}
 else if(k>1.5)c=wall*(lt+lc*lit*.22*(.6+.4*sin((hp.x+hp.z)*1.9)));
 else if(N.y>.5){vec2 e=(k<.5?hs-abs(q2):vec2(2.));float pr=smoothstep(.45+fp*.5,.3,min(e.x,e.y));float nz=textureLod(uN3,vec3(hp.xz*.06,h.x),lv).r;c=wall*(.55+.35*nz)*(lt+warm*.03);c=mix(c,wall*(lt*1.7+warm*.05),pr);if(k<.5){float tk=length(q2-hs*vec2(sign(h.x-.5),sign(h2.x-.5))*.72);c=mix(c,vec3(.6)*(lt+.05),smoothstep(.9+fp*.5,.8,tk));vec2 dl=q2-hs*(h2-.5)*1.2;c+=lc*lit*.9*step(.55,h.y)/(1.+dot(dl,dl)*1.6);c+=vec3(1.,.8,.55)*step(.86,h.x)*.55*smoothstep(.7+fp,.2,min(e.x,e.y));}else c*=1.15;}
 else{float u=abs(N.x)>.5?q2.y:q2.x,y=hp.y-(k>.5?ht:0.);vec2 q=vec2(u/3.3+9.,y/3.35),id=floor(q),f=fract(q);float fw=fp/3.3,lod=smoothstep(.3,.9,fw);float wn=smoothstep(.24-fw*.5,.27+fw*.5,f.x)*smoothstep(.76+fw*.5,.73-fw*.5,f.x)*smoothstep(.28-fw*.5,.31+fw*.5,f.y)*smoothstep(.8+fw*.5,.77-fw*.5,f.y);float rn=h21(id+ce*7.3+sd+N.x*3.+N.z*5.),on=mix(step(rn,.36)*(.4+1.2*fract(rn*37.)),.3,lod);wn=mix(wn,.24,lod);
  c=wall*(lt+lc*lit*(.95*exp(-y/2.3)*(.62+.38*cos(u*2.4))+.06));c=mix(c,vec3(.015,.017,.022)+mix(warm,vec3(.85,.93,1.),step(.8,fract(rn*91.)))*on*1.05*(.7+.5*f.y),wn);}
 float av=smoothstep(5.,13.,fp);c=mix(c,wall*.16+warm*.045,av);
 c=haze(c,vP,rd,d);o=vec4(c*uFade,uFade);}`);
const pMark=prog('mark',WM+`layout(location=0) in vec3 aP;layout(location=1) in vec3 aN;layout(location=2) in vec4 aA;uniform vec3 uPos;out vec3 vP,vN,vL_;out vec4 vA;void main(){vL_=aP;vA=aA;vP=aP+uPos;vN=aN;gl_Position=toClip(vP);}`,
LIT+`in vec3 vP,vN,vL_;in vec4 vA;out vec4 o;
float wn(vec2 q,float s,out float av){vec2 i=floor(q),f=fract(q);float fw=max(fwidth(q.x),fwidth(q.y));float l=smoothstep(.3,1.,fw);float occ=.34;float on=step(h21(i+s),occ)*(.4+.8*h21(i+s+5.))*smoothstep(.08,.12,f.x)*smoothstep(.92,.88,f.x)*smoothstep(.2,.25,f.y)*smoothstep(.85,.8,f.y);av=l;return mix(on,occ*.42,l);}
void main(){vec3 vL=vec3(vL_.x,max(vL_.y,0.),vL_.z);vec3 N=normalize(vN);vec3 rd=normalize((vP-vec3(0,H0,0))/uD-uCam);if(dot(N,rd)>0.)N=-N;float d=length(vP-vec3(0,H0,0)-uCam*uD);float k=vA.x;vec3 rf=sky(reflect(rd,N));float fr=.08+.92*pow(1.-max(dot(N,-rd),0.),5.);vec3 c;float av;
 vec3 hue=.5+.5*cos(uS*.12+vec3(0.,2.1,4.2)+vL.y*.006);hue=mix(vec3(.72,.5,1.),hue,.65);
 if(k<.5){ // برج المملكة
  float y=vL.y,x=abs(vL.x);float hb=182.;float hy=clamp((y-hb)/(286.-hb),0.,1.);float hw=25.*sqrt(hy);if(y>hb&&y<286.&&x<hw)discard;
  float w=wn(vec2(vL.x/1.9,y/4.),3.,av);c=vec3(.03,.045,.065)+rf*(fr+.3)+vec3(1.,.84,.62)*w*.34;float ln=smoothstep(.12,.0,abs(fract(vL.x/7.6)-.5)-.38);c*=.75+.25*ln;c+=vec3(.55,.7,1.)*.32*exp(-y/40.);
  float e=y>hb-6.?abs(x-hw)/max(1.,12.*(1.-hy)+1.):9.;float px=fwidth(x);c+=hue*2.6*smoothstep(max(1.7,px*1.4),.3,e)*step(hb-5.,y)*step(y,287.);c+=hue*.3*smoothstep(9.,0.,e)*step(hb-14.,y);if(y>286.)c+=vec3(1.,.9,.75)*.5;}
 else if(k<1.5){float y=vL.y;c=hue*(1.3+.5*sin(y*.8));}
 else if(k<2.5){float w=wn(vec2((abs(N.x)>abs(N.z)?vL.z:vL.x)/1.7,vL.y/4.),7.,av);c=vec3(.035,.045,.06)+rf*(fr+.22)+vec3(1.,.8,.52)*w*.42;float bd=smoothstep(3.5,2.,abs(vL.y-66.))+smoothstep(3.5,2.,abs(vL.y-128.))+smoothstep(3.,1.5,abs(vL.y-186.));c+=vec3(1.,.74,.36)*bd*.9;}
 else if(k<3.5){c=vec3(1.,.8,.5)*(.5+.6*smoothstep(150.,262.,vL.y));}
 else{vec3 q=normalize(N);float t=smoothstep(.06,.02,abs(fract(atan(q.z,q.x)*3.)-.5)-.42)+smoothstep(.06,.02,abs(fract(q.y*4.)-.5)-.42);c=vec3(1.,.6,.16)*(1.5-.8*sat(t))*(.6+.5*max(N.y*.5+.5,0.))+rf;}
 c=haze(c,vP,rd,d);o=vec4(c*uFade,uFade);}`);
// أثاث الشارع: أعمدة، نخيل، إشارات
const pProp=prog('prop',WM+`layout(location=0) in vec3 aP;layout(location=1) in vec3 aN;layout(location=2) in vec4 aA;layout(location=3) in vec4 iA;out vec3 vP,vN,vL;out vec4 vA;void main(){float c=cos(iA.w),s=sin(iA.w);mat2 R=mat2(c,s,-s,c);vec3 q=aP*iA.z;if(aA.x>1.5){float k=aA.z*aA.z;q+=vec3(sin(uS*.9+iA.x+aA.w*6.),.4*sin(uS*1.3+aA.w*9.),cos(uS*.8+iA.y))*k*.13;}q.xz=R*q.xz;vL=aP;vA=aA;vP=q+vec3(iA.x,0,iA.y);vN=aN;vN.xz=R*vN.xz;gl_Position=toClip(vP);}`,
LIT+`in vec3 vP,vN,vL;in vec4 vA;out vec4 o;uniform float uRed;void main(){vec3 N=normalize(vN);vec3 rd=normalize((vP-vec3(0,H0,0))/uD-uCam);float d=length(vP-vec3(0,H0,0)-uCam*uD);vec3 c;float sp;
 if(vA.x>1.5){float s=abs(vA.y);float lf=fract(vA.z*34.+s*1.1);float cut=smoothstep(.0,.12,vA.z)*sqrt(max(1.-sq(abs(vA.z-.45)/.56),0.));if(s>.08&&(lf>mix(.72,.45,s)||s>cut))discard;if(dot(N,rd)>0.)N=-N;vec3 L=lamps(vP,N,-rd,16.,sp);vec3 L2=lamps(vP,-N,-rd,16.,sp);vec3 m=mix(vec3(.06,.1,.03),vec3(.13,.15,.05),h11(vA.w*77.));c=m*(L+L2*.55+amb(N)*1.6)+vec3(.02,.016,.008)*sp;}
 else if(vA.x>.5){float g=fract(vL.y*4.2+atan(vL.z,vL.x)/6.283);vec3 m=vec3(.13,.09,.055)*(.55+.6*abs(g-.5)*2.);c=m*(lamps(vP,N,-rd,16.,sp)+amb(N)*1.5+shopL(vP,N));float w=fract(vL.y*3.2-atan(vL.z,vL.x)/6.283);float dt=fract(atan(vL.z,vL.x)*2.2+floor(vL.y*3.2)*.37);float fw=fwidth(vL.y)*3.2;c+=vec3(1.,.73,.38)*mix(smoothstep(.1,.04,abs(w-.5))*smoothstep(.24,.1,abs(dt-.5))*3.,.33,smoothstep(.15,.6,fw))*smoothstep(5.4,4.6,vL.y);}
 else{vec3 m=vec3(.12,.125,.13);c=m*(lamps(vP,N,-rd,40.,sp)+amb(N)*1.4)+sky(reflect(rd,N))*.12+sp*.02;if(vA.y>4.5)c*=.18;else if(vA.y>3.5)c=mix(vec3(.02,.09,.05),vec3(.1,2.6,1.)*2.4,1.-uRed);else if(vA.y>2.5)c=vec3(.09,.05,.01);else if(vA.y>1.5)c=mix(vec3(.09,.01,.01),vec3(3.,.12,.05)*2.6,uRed);else if(vA.y>.5)c=vec3(1.,.8,.52)*9.;}
 c=haze(c,vP,rd,d);o=vec4(c*uFade,uFade);}`);
// توهجات: مصابيح السيارات والأعمدة مع انعكاسها على الأسفلت
const pGlow=prog('glow',WM+`layout(location=0) in vec3 aP;layout(location=3) in vec4 iA;layout(location=4) in vec4 iB;out vec2 vU;out vec3 vC;void main(){vec3 m=iA.xyz;vec3 cc=uCam*uD+vec3(0,1.52,0);vec3 to=normalize(cc-m);float f=1.;if(abs(iB.w)>.5)f=smoothstep(-.05,.75,to.z*sign(iB.w));float ds=length(cc-m);float s=iA.w*(1.+ds*.006);vec3 off=(normalize(uR)*aP.x+normalize(uU)*aP.y)*s;vU=aP.xy;vC=iB.rgb*f*uFade*smoothstep(1.2,4.,ds)*min(1.,140./ds+.25);gl_Position=toClip(m+off);}`,
`in vec2 vU;in vec3 vC;out vec4 o;void main(){float r=length(vU);float g=exp(-r*r*26.)*1.3+.12*exp(-r*r*4.5);g*=smoothstep(1.,.6,r);o=vec4(vC*g,0);}`);
const dummy=()=>tex(1,1,{data:new Uint8Array([24,20,18,0])});
const sheet=({d,w,h})=>{const t=tex(w,h,{data:d,mip:true});if(ANISO)gl.texParameterf(gl.TEXTURE_2D,ANISO.TEXTURE_MAX_ANISOTROPY_EXT,8);return t};
const CityStage={
 steps:[['نبني الرياض',()=>CityStage.build()],['نزرع النخيل',()=>CityStage.props()]],
 row:[],tubs:[],
 build(){const r=rng(21),A=[],B=[],VA=[],VB=[];
  // ممر الكاميرا أثناء النزول: أي مبنى يعترضه نقصّر ارتفاعه حتى تمر فوقه
  const way=[];for(let L=1.6;L<4;L+=.008){const d=camDir(L),D=Math.pow(10,L),k=camPull(L,d,D)*D;way.push([d[0]*k,d[1]*k+1.5,d[2]*k,9+D*.045,8+D*.035])}
  const clear=(x,z,w,d,h)=>{for(const[a,y,b,m,v]of way)if(y-v<h&&Math.abs(a-x)<w/2+m&&Math.abs(b-z)<d/2+m)h=Math.max(6,y-v);return h};
  const add=(x,z,w,d,h,st,tp=0)=>{h=clear(x,z,w,d,h);if(h<27&&st<1){VA.push(x,z,w,d);VB.push(13,r(),st,tp);return}A.push(x,z,w,d);B.push(h,r(),st,tp)};
  for(const[side,x0]of[[-1,-7.5],[1,33.5]])for(let z=420;z>-880;){const w=16+r()*22;const lo=z-w;if(lo<-60&&z>-96){z=-97;continue}if(side>0&&lo<-575&&z>-705){z=-706;continue}const h=r()<.24?46+r()*70:12+r()*24;add(x0+side*12,z-w/2,24,w-.6,h,2);this.row.push([side,x0,lo+.3,z-.3,B[B.length-4],B[B.length-3]]);if(h>40&&r()<.7)add(x0+side*13,z-w/2,17,w*.62,h+8+r()*24,1);z=lo}
  const near=(x,z,a,b,q)=>Math.hypot(x-a,z-b)<q;
  for(let i=-21;i<=21;i++)for(let j=-21;j<=21;j++){const bx=13+i*125,bz=-78+j*125;if(Math.hypot(i,j)>21)continue;const nx=2+(r()*2|0),nz=2+(r()*2|0);for(let a=0;a<nx;a++)for(let b=0;b<nz;b++){if(r()<.1)continue;const cw=103/nx,cd=103/nz,x=bx+11+cw*(a+.5),z=bz+11+cd*(b+.5);if(Math.abs(x-13)<52+cw/2-20&&z<440&&z>-900)continue;if(near(x,z,82,-640,105)||near(x,z,110,1450,85))continue;
    const cor=Math.exp(-Math.abs(x-13)/330);let h=7+r()*r()*13;let st=0;if(r()<cor*.55){h=28+Math.pow(r(),1.8)*165;st=r()<.65?1:0}else if(r()<.03){h=30+r()*40;st=1}add(x,z,cw*(.62+r()*.26),cd*(.62+r()*.26),h,st,st&&r()<.2?.25:0)}}
  for(let i=0;i<46;i++){const a=r()*TAU,q=Math.sqrt(r())*430,h=70+Math.pow(r(),1.4)*190;add(-900+q*Math.cos(a),-5300+q*Math.sin(a)*.8,34+r()*18,34+r()*18,h,1,r()*.3)}add(-880,-5300,58,58,385,1,.42);
  this.sg=dummy();this.gd=dummy();const bx=(a,b)=>mesh({...boxGeo(),inst:{iA:[new Float32Array(a),4],iB:[new Float32Array(b),4]}});this.bld=bx(A,B);this.vil=bx(VA,VB);
  // برج المملكة
  {const p=[],n=[],a=[],I=[],X=48,Y=76,W=y=>38-8*Math.pow(y/302,2.4),Tt=(x,y)=>{const u=x/W(y);return 15*(1-u*u)+.35};for(const s of[1,-1]){const b=p.length/3;for(let j=0;j<=Y;j++)for(let i=0;i<=X;i++){const y=j/Y*302,x=(i/X*2-1)*W(y);p.push(x,y,s*Tt(x,y));n.push(...V.norm([30*x/(W(y)*W(y)),.02,s]));a.push(0,0,0,0)}for(let j=0;j<Y;j++)for(let i=0;i<X;i++){const q=b+j*(X+1)+i;I.push(q,q+1,q+X+1,q+1,q+X+2,q+X+1)}}
   {const b=p.length/3,N=64;for(let i=0;i<=N;i++){const x=(i/N*2-1)*25,y=182+104*(x/25)*(x/25);for(const s of[-1,1]){p.push(x,y,s*Tt(x,y));n.push(...V.norm([-.33*x,1,0]));a.push(1,0,0,0)}}for(let i=0;i<N;i++){const q=b+i*2;I.push(q,q+1,q+2,q+1,q+3,q+2)}
    const m=p.length/3;p.push(-25,286,-9,25,286,-9,-25,286,9,25,286,9);for(let k=0;k<4;k++){n.push(0,-1,0);a.push(1,0,0,0)}I.push(m,m+1,m+2,m+1,m+3,m+2)}
   this.king=mesh({p:new Float32Array(p),n:new Float32Array(n),a:new Float32Array(a),i:new Uint32Array(I)})}
  // برج الفيصلية
  {const S=y=>24*(1-Math.pow(y/267,1.75))+.6,G=[];const p=[],n=[],a=[],I=[],Y=40;for(let f=0;f<4;f++){const b=p.length/3,c=Math.cos(f*Math.PI/2),s=Math.sin(f*Math.PI/2);for(let j=0;j<=Y;j++)for(const u of[-1,1]){const y=j/Y*188,h=S(y),x=u*h;p.push(x*c+h*s,y,-x*s+h*c);n.push(s,.12,c);a.push(2,0,0,0)}for(let j=0;j<Y;j++){const q=b+j*2;I.push(q,q+1,q+2,q+1,q+3,q+2)}}G.push({p:new Float32Array(p),n:new Float32Array(n),a:new Float32Array(a),i:new Uint32Array(I)});
   for(const[u,v]of[[1,1],[1,-1],[-1,1],[-1,-1]]){const t=tubeGeo(q=>{const y=q*267,h=S(y);return[u*h,y,v*h]},40,8);G.push({...xform(t,x=>x),p:t.p.map((v,k)=>v+t.n[k]*1.1),a:new Float32Array(t.p.length/3*4).map((_,k)=>k%4?0:3)})}
   const s=sphereGeo(32,20);G.push({p:s.p.map((v,k)=>v*11+(k%3===1?207:0)),n:s.n,i:s.i,tag:[4,0,0,0]});this.fais=mesh(merge(G))}
 },
 props(){const r=rng(33);
  {const T=(f,s,k,R,tag)=>{const t=tubeGeo(f,s,k);return{p:t.p.map((v,i)=>v+t.n[i]*(typeof R==='function'?R(t.a[(i/3|0)*4]):R)),n:t.n,i:t.i,tag}},b=boxGeo(),B=(c,h,tag)=>({...xform(b,v=>[c[0]+v[0]*h[0],c[1]+v[1]*h[1],c[2]+v[2]*h[2]]),tag});
   const G=[T(q=>[0,q*8.3,0],4,10,q=>.1-.035*q,[0,0,0,0]),T(q=>[0,q*.75,0],2,12,.15,[0,0,0,0]),T(q=>[3.05*q,8.28+.42*Math.sin(q*1.7),0],10,8,.042,[0,0,0,0]),B([3.32,8.71,0],[.42,.045,.15],[0,0,0,0]),B([3.34,8.655,0],[.34,.016,.115],[0,1,0,0])];const L=[];this.lampP=[];for(let z=-862;z<430;z+=30)for(const[x,ro]of[[.5,0],[25.5,Math.PI]]){if(Math.abs(z+78)<14||(!ro&&z>0&&z<100))continue;L.push(x,z,1,ro);this.lampP.push([x+(ro?-3.34:3.34),8.6,z])}this.lamp=mesh({...merge(G),inst:{iA:[new Float32Array(L),4]}});
   // إشارة المرور: عمود وذراع فوق الشارع ومصابيحها الثلاثة
   const head=(x,y,z)=>{const o=[B([x,y,z],[.17,.52,.13],[0,5,0,0]),B([x,y,z],[.26,.62,.012],[0,5,0,0])];[2,3,4].forEach((k,i)=>{for(const s of[1,-1]){const g=xform(sphereGeo(12,8),v=>[x+v[0]*.115,y+.33-.33*i+v[1]*.115,z+s*.13+v[2]*.03]);o.push({p:g.p,n:g.n,i:g.i,tag:[0,k,0,0]})}});return o};
   const S=[T(q=>[0,q*6.3,0],4,10,q=>.11-.03*q,[0,0,0,0]),T(q=>[5.4*q,6.25+.2*Math.sin(q*1.6),0],8,8,.055,[0,0,0,0]),...head(5.1,5.75,0),...head(3.0,5.72,0),...head(.02,3.15,.2)];this.sigP=[[.55,-61,1,0],[25.45,-61,1,Math.PI],[.55,-95,1,0],[25.45,-95,1,Math.PI]];this.sig=mesh({...merge(S),inst:{iA:[new Float32Array(this.sigP.flat()),4]}})}
  {const G=[];const t=tubeGeo(q=>[.18*Math.sin(q*2),q*6.2,.08*q],16,10);G.push({p:t.p.map((v,i)=>v+t.n[i]*(.2-.05*t.a[(i/3|0)*4])),n:t.n,i:t.i,tag:[1,0,0,0]});const top=[.18*Math.sin(2),6.2,.08];for(let f=0;f<30;f++){const an=f*2.39996,el=1.25-f/30*1.75,len=2.5+r()*.7,p=[],n=[],a=[],I=[],N=12,id=r();const dx=Math.cos(an),dz=Math.sin(an);for(let i=0;i<=N;i++){const q=i/N,h=len*q,ry=Math.sin(el)*h-1.05*q*q*(1.5+(1-el)*.35),rx=Math.cos(el*.8)*h*.92;const c=[top[0]+dx*rx,top[1]+ry,top[2]+dz*rx];const wd=.44*Math.sin(Math.min(q*2.6,1.57))*(1-q*.55)+.02;for(const s of[-1,0,1]){p.push(c[0]-dz*s*wd,c[1]-Math.abs(s)*wd*.34,c[2]+dx*s*wd);n.push(...V.norm([dx*q*.6-dz*s*.35,1,dz*q*.6+dx*s*.35]));a.push(2,s,q,id)}}
    for(let i=0;i<N;i++)for(let k=0;k<2;k++){const b=i*3+k;I.push(b,b+1,b+3,b+1,b+4,b+3)}G.push({p:new Float32Array(p),n:new Float32Array(n),a:new Float32Array(a),i:new Uint16Array(I)})}
   const L=[];for(let z=-800;z<420;z+=13){if(Math.abs(z+78)<22)continue;L.push(13+(r()-.5)*.3,z+r()*2,1.05+r()*.35,r()*6);if(((z/13)|0)%2===0&&Math.abs(z)>9){const q=z+r()*2;L.push(-5.6,q,.85+r()*.2,r()*6);this.tubs.push([-5.6,q,r()*6])}}this.palm=mesh({...merge(G),inst:{iA:[new Float32Array(L),4]}})}
  const lanes=[[3,1],[6.4,1],[9.6,1],[16.4,-1],[19.6,-1],[23,-1]];this.cars=[];const paint=[[.66,.66,.65],[.66,.66,.65],[.63,.63,.62],[.012,.012,.014],[.3,.31,.33],[.12,.125,.135],[.3,.018,.02],[.025,.05,.14],[.36,.31,.23],[.55,.56,.57]];
  lanes.forEach(([x,d],l)=>{for(let z=-430;z<210;z+=17+r()*30){const q=r(),k=q<.6?'sedan':q<.88?'suv':'pick';this.cars.push({x:x+(r()-.5)*.3,z,d,l,k,v:9,v0:10+r()*6,b:0,c:[...paint[r()*10|0],r()]})}});
  const n=this.cars.length,inst=()=>({iA:[new Float32Array(n*4),4,true],iB:[new Float32Array(n*4),4,true]});this.fleet=[];for(const k in CARS)for(const hi of[1,0])this.fleet.push({k,hi,u:CARS[k].u,m:mesh({...carGeo(CARS[k],hi),inst:inst()}),A:new Float32Array(n*4),B:new Float32Array(n*4),n:0});
  this.cA=new Float32Array(n*4);this.beam=quadInst({iA:[this.cA,4,true]});
  const g=n*4+this.lampP.length+8;this.gA=new Float32Array(g*4);this.gB=new Float32Array(g*4);this.glow=quadInst({iA:[this.gA,4,true],iB:[this.gB,4,true]});this.clock=0;this.tick(.05,1);Kit.build(this)},
 art(){return Promise.all([Jobs.P.goods.then(g=>this.gd=sheet(g)),Jobs.P.signs.then(g=>this.sg=sheet(g))])},
 tick(dt){if(!this.cars)return;dt=Math.min(dt,.9);const N=Math.max(1,Math.ceil(dt/.1));for(let k=0;k<N;k++)this.sim(dt/N);this.clock+=dt},
 red(){return(this.clock%26)>15},
 sim(h){const red=this.red();for(let l=0;l<6;l++){const q=this.cars.filter(c=>c.l===l).sort((a,b)=>(b.z-a.z)*b.d);if(!q.length)continue;const d=q[0].d,st=d>0?-99:-57;let lead=null;for(const c of q){let gap=lead?(lead.z-c.z)*d-5.4:1e3,dv=lead?c.v-lead.v:0;if(red&&(st-c.z)*d>0){const g=(st-c.z)*d;if(g<gap&&g>c.v*c.v/12-1){gap=g;dv=c.v}}
   const s=2+Math.max(0,c.v*1.2+c.v*dv/(2*Math.sqrt(1.6*2.4))),a=1.8*(1-Math.pow(c.v/c.v0,4)-Math.pow(s/Math.max(gap,.3),2));c.v=clamp(c.v+clamp(a,-7,2)*h,0,18);c.b+=((a<-.7||c.v<.4?1:0)-c.b)*Math.min(1,h*7);c.z+=c.v*d*h;lead=c}
   const f=q[0],e=q[q.length-1];if((f.z*d)>(d>0?215:435)){const s=d>0?-435:215;if((e.z-s)*d>10||e===f){f.z=s;f.v=Math.min(e.v,10)}else f.v=0}}},
 // نوزع السيارات بين مجسم دقيق للقريب ومجسم خفيف للبعيد، ونضع توهج المصابيح
 fill(c){const G=this.gA,B=this.gB,F=this.fleet;let k=0,n=0;const put=(x,y,z,s,r,g,b,d)=>{G.set([x,y,z,s],k*4);B.set([r,g,b,d],k*4);k++};for(const f of F)f.n=0;const cx=c?c.cam[0]*c.D:0,cy=c?c.cam[1]*c.D:0,cz=c?c.cam[2]*c.D:0;
  if(c)for(const q of this.cars){const f=F.find(f=>f.k===q.k&&f.hi===(Math.hypot(q.x-cx,q.z-cz,cy)<42?1:0)),T=CARS[q.k],[h0,h1,,]=T.u.uHl,t=T.u.uTl;f.A.set([q.x,q.z,q.b,q.d],f.n*4);f.B.set(q.c,f.n*4);f.n++;this.cA.set([q.x,q.z,1,q.d],4*n++);
   for(const s of[-.62,.62]){put(q.x+s,(h0+h1)/2-CURB,q.z+q.d*(T.z[1]+T.bf-.05),1,1.25,1.13,.96,q.d);const b=.55+1.5*q.b;put(q.x+s*1.02,(t[0]+t[1])/2-CURB,q.z+q.d*(T.z[0]-T.br+.02),.55,1.3*b,.05*b,.03*b,-q.d)}}
  for(const p of this.lampP)put(p[0],p[1]-.05,p[2],1.5,1.7,1.25,.75,0);const red=this.red();for(const[x,z,,w]of this.sigP)for(const e of[5.1,3])red?put(x+(w?-e:e),6.07,z,.62,3,.12,.06,0):put(x+(w?-e:e),5.41,z,.62,.1,2.4,.9,0);
  for(const f of F)if(f.n){upd(f.m,'iA',f.A);upd(f.m,'iB',f.B)}upd(this.beam,'iA',this.cA);upd(this.glow,'iA',G);upd(this.glow,'iB',B);this.gc=k},
 drawCars(){for(const f of this.fleet)if(f.n){use(pCar,f.u);draw(f.m,f.n)}},
 draw(c,FX){const{L}=c;if(L>4.75)return;const P=have('People'),near=L<3.4&&L>-2.3;let k=0;
  if(near){if(!GLOB.uEnv||(P.ok&&!this.env2)){this.env2=P.ok;this.fill();Street.probe()}this.fill(c);if(L<2.6)P.move(c.S);k=(1-sstep(2.4,3.1,L))*sstep(-1.95,-1.6,L);if(k>0)Street.mirror(c,k)}
  if(L>-2.3){gl.disable(gl.CULL_FACE);mode.opaque();gl.depthFunc(gl.ALWAYS);use(pGround,{uPass:0,uRk:k,uRf:POST.rt});draw(QUAD);
   if(near){if(L<2.7){const x=c.cam[2]*c.D;Street.shade(this.cars.filter(q=>Math.abs(q.z-x)<130),L<2.6?P.pos:[]);mode.alpha(false);gl.disable(gl.DEPTH_TEST);use(pShd,{uFade:1-sstep(2.4,2.7,L)});draw(Street.sh,Street.sn)}mode.add(false);use(pBeam);draw(this.beam);if(k>0){use(pGround,{uPass:1,uRk:k,uRf:POST.rt});draw(QUAD)}}
   gl.depthFunc(gl.LESS)}
  if(L>-2.25){const f=1-sstep(4.2,4.6,L);if(f>0){mode.opaque();if(f<1)mode.alpha(true);
   use(pBld,{uSg:this.sg,uGd:this.gd,uFade:f});draw(this.bld);if(L<3.8){use(pVil,{uFade:f});draw(this.vil)}use(pMark,{uPos:[82,0,-640],uFade:f});draw(this.king);use(pMark,{uPos:[110,0,1450],uFade:f});draw(this.fais)}
   mode.opaque();if(near){use(pProp,{uRed:this.red()?1:0});draw(this.lamp);draw(this.palm);draw(this.sig);if(L<2.9)Kit.draw(this,1);this.drawCars()}
   if(L<2.6)P.draw(c);
   if(near){mode.add(true);use(pGlow);draw(this.glow,this.gc)}
   const la=band(L,4.0,3.6,2.5,2.1);c.labels.push(['king','برج المملكة',[82/c.D,(165-H0)/c.D,-622/c.D],la],['fais','برج الفيصلية',[110/c.D,(285-H0)/c.D,1450/c.D],la],['kafd','المركز المالي',[-880/c.D,(420-H0)/c.D,-5300/c.D],la*.9])}
  const df=band(L,1.35,.7,-3,-3.2);if(df>0){FX.dof=lerp(.017,.03,sstep(.4,-.3,L))*df;FX.aperture=lerp(.35,1.15,sstep(.8,-.2,L))}
  FX.exp=lerp(1.22,1.1,sstep(1,3.5,L))+.34*band(L,4.75,4.4,3.8,3.4);FX.bloom=.55}
};
