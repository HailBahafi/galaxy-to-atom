// ---------- الرياض: من فوق المدينة إلى الرصيف (الوحدات بالمتر، ونقطة التركيز على ارتفاع H0) ----------
const H0=1.52;
const LIT=`
const float H0=1.52;
vec3 sky(vec3 r){float h=max(r.y,0.);float w=dot(normalize(r.xz+1e-5),vec2(-.992,.122))*.5+.5;
 vec3 c=mix(vec3(.085,.105,.2),vec3(.008,.014,.045),pow(h,.42));c+=vec3(1.,.36,.1)*exp(-h*8.)*pow(w,4.)*.62;c+=vec3(.62,.2,.3)*exp(-h*3.6)*w*w*.2;c+=vec3(.55,.33,.17)*exp(-h*10.)*.13;return c;}
vec3 haze(vec3 c,vec3 p,vec3 rd,float d){float hy=max((uCam.y*uD),2.);float k=hy/1100.;float e=d*(1.-exp(-k))/k;float f=1.-exp(-e/15000.);vec3 s=sky(normalize(vec3(rd.x,max(rd.y,.0)+.015,rd.z)));return mix(c,s*.9,f);}
// أعمدة الإنارة: صفان على الشارع كل 30 مترًا
vec3 lamps(vec3 p,vec3 n,vec3 v,float gl,out float sp){float I=0.;sp=0.;for(int r=0;r<2;r++){float x=r==0?3.9:22.1;float z0=(floor((p.z-8.)/30.)*30.+8.);for(int k=0;k<2;k++){vec3 l=vec3(x,8.4,z0+float(k)*30.)-p;float d2=dot(l,l);l/=sqrt(d2);float a=70./(d2+6.);a*=smoothstep(-.1,.5,l.y);I+=a*max(dot(n,l)*.85+.15,0.);vec3 h=normalize(l+v);sp+=a*pow(max(dot(n,h),0.),gl)*gl*.05;}}
 float f=smoothstep(900.,300.,abs(p.z));I*=f;sp*=f;return vec3(1.,.76,.47)*I;}
vec3 amb(vec3 n){return mix(vec3(.075,.06,.055),vec3(.05,.075,.14),n.y*.5+.5)+vec3(.3,.12,.05)*max(-n.x,0.)*.22;}
vec3 shopL(vec3 p,vec3 n){float a=exp(-max(p.x+7.,0.)/5.)*max(-n.x*.7+.3,0.)+exp(-max(32.-p.x,0.)/5.)*max(n.x*.7+.3,0.);return vec3(1.,.83,.6)*a*.75*smoothstep(7.,1.,p.y)*smoothstep(900.,300.,abs(p.z));}
`;
const pGround=prog('ground',VFS,RAY+CITYF+LIT+`in vec2 vU;out vec4 o;
void main(){vec3 rd=ray(vU);float R=6.371e6/uD,h0=H0/uD;vec3 cm=uCam+vec3(0,h0,0);float b=dot(cm,rd)+R*rd.y,c=dot(cm,cm)+2.*R*cm.y,q=b*b-c;float px=2.*length(uU)/uRes.y;
 if(q<0.||b>0.){vec3 s=sky(rd);vec2 g=rd.xz/(rd.y+.35)*70.;vec2 i=floor(g);vec2 r=h22(i);float st=step(.93,r.x)*smoothstep(.12,.0,length(fract(g)-.2-.6*r))*smoothstep(.12,.6,rd.y);s+=vec3(.8,.9,1.)*st*(.25+r.y*.8)*(1.+.4*sin(uT*(2.+r.y*5.)+r.x*99.));
  o=vec4(s,1);gl_FragDepth=.99999;return;}
 float t=c/(-b+sqrt(q));vec3 w=cm+rd*t;vec2 p=w.xz*uD;float d=t*uD;float gz=max(-rd.y,.004);float m=px*d;float mx=m/sqrt(gz);gl_FragDepth=fdepth(w-vec3(0,h0,0));
 float n1=fbm3(vec3(p*.0021,.3)),n2=fbm3(vec3(p*.00023,.7));vec3 col=mix(vec3(.022,.02,.024),vec3(.04,.033,.03),n1)*(.6+n2*.8);col+=cglow(p,mx,uS)*1.25*(1.-.75*smoothstep(420.,150.,length(p))*smoothstep(4.,1.,mx));
 float cx=p.x-13.,ac=abs(cx),v=p.y+78.,av=abs(v);float nr=smoothstep(3.2,.7,m)*smoothstep(1100.,700.,abs(p.y));
 if(nr>0.&&ac<48.){vec3 P=vec3(p.x,0,p.y),N=vec3(0,1,0);vec3 V_=-rd;float aa=m*1.2;float ax=m/gz*.5;
  float cross_=smoothstep(9.+aa,9.-aa,av);float road=max(smoothstep(12.+aa,12.-aa,ac),cross_);float med=smoothstep(1.3+aa,1.3-aa,ac)*(1.-smoothstep(17.,16.,av));
  float g1=fbm3(vec3(p*.9,.1)),g2=texture(uN3,vec3(p*3.1,.4)).a;vec3 asp=vec3(.034,.034,.038)*(.7+.5*g1+.35*(g2-.5)*smoothstep(.06,.01,m));
  float dz=smoothstep(.0,.02,.5);float dash=smoothstep(.45,.4,abs(fract(p.y/9.)-.5)*1.+.2);float w1=.08+aa*.5;
  float ld=(smoothstep(w1+aa,w1-aa*.2,abs(ac-4.9))+smoothstep(w1+aa,w1-aa*.2,abs(ac-8.4)))*smoothstep(.2,.17,abs(fract(p.y/9.)-.5));ld+=smoothstep(w1+aa,w1-aa*.2,abs(ac-11.6))+smoothstep(w1+aa,w1-aa*.2,abs(ac-1.65));ld*=.16/(.16+aa)*(1.-smoothstep(18.,17.,av));
  float zeb=smoothstep(.27,.23,abs(fract(p.x/1.15)-.5))*smoothstep(2.+ax,2.-ax*.2,abs(av-13.5))*step(ac,11.8);float stp=smoothstep(.22+ax,.2,abs(av-17.2))*step(ac,11.8);
  asp=mix(asp,vec3(.62),sat(ld+zeb+stp)*.8*(.7+.5*g1));
  vec2 tq=p/.6;vec2 tf=abs(fract(tq)-.5);float gr=smoothstep(.47-m*1.2,.49,max(tf.x,tf.y))*smoothstep(.2,.03,m);float th=h21(floor(tq));vec3 sw=mix(vec3(.2,.165,.13),vec3(.27,.225,.18),th*.6+g1*.4);sw=mix(sw,vec3(.13,.105,.09),step(.5,fract(floor(tq.x)/5.))*step(.7,fract(floor(tq.y)/7.+.1))*.0+gr*.6);
  float gu=smoothstep(.2,.17,abs(p.x-.1));vec2 bl=fract(p/.15)-.5;sw=mix(sw,vec3(.42,.3,.07)*(.8+.5*smoothstep(.3,.15,length(bl))*smoothstep(.05,.01,m)),gu*(1.-road)); // مسار بارز للمكفوفين
  vec3 mat=mix(sw,asp,road);mat=mix(mat,vec3(.03,.05,.02)*(.6+g2),med);
  float cb=smoothstep(.16+aa,.14,abs(ac-12.12))*(1.-cross_)+smoothstep(.14+aa,.12,abs(ac-1.38))*med;cb+=smoothstep(.16+aa,.14,abs(av-9.12))*step(12.,ac);mat=mix(mat,mix(vec3(.03),vec3(.62,.44,.05),step(.5,fract((ac<12.5?p.y:p.x)/2.4))),sat(cb));
  float sp;float bmp=(g2-.5)*.05*smoothstep(.05,.01,m);vec3 Nn=normalize(N+vec3(bmp,0,(g1-.5)*.05));vec3 L=lamps(P,Nn,V_,road>.5?26.:60.,sp);vec3 f=mat*(L+amb(N)*1.2+shopL(P,vec3(0,1,0))*1.15);
  float fr=.03+.97*pow(1.-max(dot(Nn,V_),0.),5.);float wet=mix(.75,.3,road)*(.55+.7*smoothstep(.4,.65,fbm3(vec3(p*.13,.9))));vec3 rf=reflect(rd,Nn);f+=sky(rf)*fr*wet;f+=vec3(1.,.76,.47)*sp*.055*(.6+wet);
  // انعكاس واجهات المحلات على البلاط
  vec3 r2=reflect(rd,N);float tx=(-7.4-p.x)/min(r2.x,-1e-4);if(r2.x<0.){float hy=r2.y*tx;f+=vec3(1.,.8,.52)*smoothstep(5.,1.,hy)*fr*(1.-road)*.8*exp(-tx*.05);}
  col=mix(col,f,nr);}
 col=haze(col,vec3(p.x,0,p.y),rd,d);o=vec4(col,1);}`);
const WM=`vec4 toClip(vec3 m){return uVP*vec4((m-vec3(0,1.52,0))/uD,1);}`;
const pBld=prog('bld',WM+`layout(location=0) in vec3 aP;layout(location=1) in vec3 aN;layout(location=3) in vec4 iA;layout(location=4) in vec4 iB;out vec3 vP,vN,vL;flat out vec4 vI;flat out vec2 vS;
void main(){float y=(aP.y*.5+.5);float tp=1.-iB.w*y;vec3 p=vec3(iA.x+aP.x*iA.z*.5*tp,y*iB.x,iA.y+aP.z*iA.w*.5*tp);vP=p;vN=aN;vL=vec3(aP.x*iA.z*.5,y*iB.x,aP.z*iA.w*.5);vI=iB;vS=iA.zw;gl_Position=toClip(p);}`,
LIT+`in vec3 vP,vN,vL;flat in vec4 vI;flat in vec2 vS;out vec4 o;uniform sampler2D uSg;
void main(){vec3 N=normalize(vN);vec3 rd=normalize((vP-vec3(0,H0,0))/uD-uCam);float d=length(vP-vec3(0,H0,0)-uCam*uD);float sd=vI.y,H=vI.x;bool glass=vI.z>.5&&vI.z<1.5,shop=vI.z>1.5;float nz=fbm3(vP*.06+sd*7.);
 vec3 wall=mix(vec3(.3,.24,.18),vec3(.36,.33,.3),h11(sd*31.))*(.75+.4*nz);if(glass)wall=vec3(.045,.06,.08);
 vec3 c;float sp;vec3 L=lamps(vP,N,-rd,20.,sp)*.55;
 if(N.y>.5){c=wall*.35*(amb(N)+L*.2);float e=max(abs(vL.x)/vS.x,abs(vL.z)/vS.y)*2.;c+=vec3(1.,.6,.3)*.012;float bc=step(70.,H)*smoothstep(1.6,.4,length(vL.xz-vS*.35))*(.5+.5*sin(uT*2.4+sd*40.));c+=vec3(3.,.1,.05)*bc;}
 else{float u=abs(N.x)>.5?vL.z:vL.x;float fh=glass?3.9:3.5;float ww=glass?1.5:mix(2.6,3.8,h11(sd*17.));float y0=shop?5.4:0.;vec2 q=vec2(u/ww,(vP.y-y0)/fh);vec2 id=floor(q),f=fract(q);float fw=max(fwidth(u)/ww,fwidth(vP.y)/fh);float lod=smoothstep(.3,1.1,fw);
  float a=glass?.045:.24;float win=smoothstep(a-fw*.6,a+fw*.6+.01,f.x)*smoothstep(1.-a+fw*.6,1.-a-fw*.6-.01,f.x)*smoothstep(.2,.22+fw,f.y)*smoothstep(.86+fw*.5,.84-fw*.5,f.y);
  float s2=sd*113.+(N.x+N.z*2.)*17.;float r=h21(id+s2),fl=h21(vec2(id.y,s2));float occ=glass?mix(.18,.75,step(.55,fl))*.8:.21;float on=step(r,occ);vec3 lc=mix(vec3(1.,.7,.4),vec3(.85,.93,1.),step(glass?.35:.72,h21(id*1.7+s2)));lc*=.35+.95*h21(id+s2+3.);
  float inn=.65+.5*smoothstep(1.,.3,f.y)+.25*(texture(uN3,vec3(q*.37,sd)).a-.5)*2.;vec3 wl=lc*on*inn*(glass?.5:.72);
  vec3 rf=sky(reflect(rd,N));float fr=.06+.94*pow(1.-max(dot(N,-rd),0.),5.);vec3 gls=vec3(.01,.013,.018)+rf*(fr+.12)+wl;vec3 body=wall*(amb(N)+L+vec3(1.,.66,.36)*.32*exp(-vP.y/9.)+vec3(1.,.72,.45)*.0);
  float wa=(1.-2.*a)*.63;vec3 near_=mix(body,gls,win);vec3 avg=mix(body,vec3(.01)+rf*(fr+.12)+vec3(1.,.8,.55)*occ*(glass?.33:.4),wa);c=mix(near_,avg,lod);
  float par=smoothstep(H-1.2,H-1.,vP.y);c=mix(c,wall*.6*(amb(N)+L),par);
  float eg=step(.62,h11(sd*5.3))*step(34.,H);float ed=vS[abs(N.x)>.5?1:0]*.5-abs(u);float ew=max(.25,fwidth(u)*.8);float led=smoothstep(ew*1.5,ew*.5,ed)*.25/ew+smoothstep(ew*2.,ew*.5,H-vP.y)*.4/ew;vec3 lcD=h11(sd*9.1)<.6?vec3(1.,.72,.36):h11(sd*9.1)<.8?vec3(.35,.7,1.):vec3(.3,1.,.6);c+=lcD*led*eg*1.7;
  if(shop&&vP.y<5.4&&abs(N.x)>.5){float bay=8.;float bi=floor(vP.z/bay),bf=fract(vP.z/bay);float sh=h11(bi*3.7+(N.x>0.?0.:50.));vec3 tint=sh<.5?vec3(1.,.82,.56):sh<.8?vec3(1.,.93,.82):vec3(.75,.9,1.);
    float fx=smoothstep(.02,.03,bf)*smoothstep(.98,.97,bf);float gy=smoothstep(.35,.42,vP.y)*smoothstep(3.65,3.6,vP.y);
    // داخل المحل بإزاحة منظور
    vec3 ri=rd;float dp=3.2/max(abs(ri.x),.12);vec3 ip=vP+ri*dp;float iz=fract(ip.z/bay),iy=ip.y;float shelf=smoothstep(.1,.04,abs(fract(iy/.62)-.5)-.36)*step(.2,iy)*step(iy,2.7);float it=h21(floor(vec2(ip.z/.6,iy/.62))+sh*9.);vec3 goods=(.35+.65*h33(vec3(floor(vec2(ip.z/.6,iy/.62)),sh)))*step(.2,it);
    vec3 ins=tint*(.16+.4*smoothstep(0.,3.4,iy))*mix(vec3(.62,.46,.33),mix(vec3(dot(goods,vec3(.33))),goods,.62)*vec3(1.05,.8,.58),.86*(1.-shelf)*step(iy,2.6));ins*=.7+.5*smoothstep(.5,.0,abs(fract(ip.z/2.7)-.5));ins+=tint*1.5*smoothstep(.09,.04,abs(iy-3.25))*smoothstep(.3,.25,abs(fract(ip.z/2.)-.5));ins=mix(ins,vec3(.09,.05,.035),smoothstep(.06,.03,abs(fract(ip.z/2.7+.5)-.5)));float mul=smoothstep(.012,.007,abs(fract(bf*4.+.5)-.5)*.25*4.*.06);
    c=mix(wall*.45*(amb(N)+L+.12),ins*1.15+rf*fr,fx*gy*(1.-mul*.0));
    float sy=(vP.y-3.95)/1.05;float sx=N.x>0.?1.-bf:bf;if(sy>0.&&sy<1.){float ix=floor(sh*7.99);vec4 s=texture(uSg,vec2(sx,(ix+1.-sy)/8.));c=mix(vec3(.02,.02,.025),s.rgb*2.1,s.a)+tint*.02;}
    float door=smoothstep(.05,.045,abs(bf-.5))*step(vP.y,2.6);c*=1.-door*.12;}
  c+=wall*shopL(vP,N)*.0;}
 c=haze(c,vP,rd,d);o=vec4(c*uFade,uFade);}`);
const pMark=prog('mark',WM+`layout(location=0) in vec3 aP;layout(location=1) in vec3 aN;layout(location=2) in vec4 aA;uniform vec3 uPos;out vec3 vP,vN,vL;out vec4 vA;void main(){vL=aP;vA=aA;vP=aP+uPos;vN=aN;gl_Position=toClip(vP);}`,
LIT+`in vec3 vP,vN,vL;in vec4 vA;out vec4 o;
float wn(vec2 q,float s,out float av){vec2 i=floor(q),f=fract(q);float fw=max(fwidth(q.x),fwidth(q.y));float l=smoothstep(.3,1.,fw);float occ=.34;float on=step(h21(i+s),occ)*(.4+.8*h21(i+s+5.))*smoothstep(.08,.12,f.x)*smoothstep(.92,.88,f.x)*smoothstep(.2,.25,f.y)*smoothstep(.85,.8,f.y);av=l;return mix(on,occ*.42,l);}
void main(){vec3 N=normalize(vN);vec3 rd=normalize((vP-vec3(0,H0,0))/uD-uCam);if(dot(N,rd)>0.)N=-N;float d=length(vP-vec3(0,H0,0)-uCam*uD);float k=vA.x;vec3 rf=sky(reflect(rd,N));float fr=.08+.92*pow(1.-max(dot(N,-rd),0.),5.);vec3 c;float av;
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
LIT+`in vec3 vP,vN,vL;in vec4 vA;out vec4 o;void main(){vec3 N=normalize(vN);vec3 rd=normalize((vP-vec3(0,H0,0))/uD-uCam);float d=length(vP-vec3(0,H0,0)-uCam*uD);vec3 c;float sp;
 if(vA.x>1.5){float s=abs(vA.y);float lf=fract(vA.z*34.+s*1.1);float cut=smoothstep(.0,.12,vA.z)*sqrt(max(1.-pow(abs(vA.z-.45)/.56,2.),0.));if(s>.08&&(lf>mix(.72,.45,s)||s>cut))discard;if(dot(N,rd)>0.)N=-N;vec3 L=lamps(vP,N,-rd,16.,sp);vec3 L2=lamps(vP,-N,-rd,16.,sp);vec3 m=mix(vec3(.06,.1,.03),vec3(.13,.15,.05),h11(vA.w*77.));c=m*(L+L2*.55+amb(N)*1.6)+vec3(.02,.016,.008)*sp;}
 else if(vA.x>.5){float g=fract(vL.y*4.2+atan(vL.z,vL.x)/6.283);vec3 m=vec3(.13,.09,.055)*(.55+.6*abs(g-.5)*2.);c=m*(lamps(vP,N,-rd,16.,sp)+amb(N)*1.5+shopL(vP,N));float w=fract(vL.y*3.2-atan(vL.z,vL.x)/6.283);float dt=fract(atan(vL.z,vL.x)*2.2+floor(vL.y*3.2)*.37);float fw=fwidth(vL.y)*3.2;c+=vec3(1.,.73,.38)*mix(smoothstep(.1,.04,abs(w-.5))*smoothstep(.24,.1,abs(dt-.5))*3.,.33,smoothstep(.15,.6,fw))*smoothstep(5.4,4.6,vL.y);}
 else{vec3 m=vec3(.12,.125,.13);c=m*(lamps(vP,N,-rd,40.,sp)+amb(N)*1.4)+sky(reflect(rd,N))*.12+sp*.02;if(vA.y>.5)c=vec3(1.,.8,.52)*9.;}
 c=haze(c,vP,rd,d);o=vec4(c*uFade,uFade);}`);
const pCar=prog('car',WM+`layout(location=0) in vec3 aP;layout(location=1) in vec3 aN;layout(location=2) in vec4 aA;layout(location=3) in vec4 iA;layout(location=4) in vec4 iB;out vec3 vP,vN,vL;out float vAo;flat out vec4 vI;void main(){vec3 q=aP*vec3(1.,iB.w,1.);if(q.y>.38)q.y+=.0;q.z*=iA.w;q.x*=iA.w;vL=aP;vAo=aA.x;vI=iB;vP=q+vec3(iA.x,0,iA.y);vN=normalize(vec3(aN.x*iA.w,aN.y/iB.w,aN.z*iA.w));gl_Position=toClip(vP);}`,
LIT+`in vec3 vP,vN,vL;in float vAo;flat in vec4 vI;out vec4 o;void main(){vec3 N=normalize(vN),V_=-normalize((vP-vec3(0,H0,0))/uD-uCam);float d=length(vP-vec3(0,H0,0)-uCam*uD);float sp;vec3 p=vL;float ax=abs(p.x);
 vec2 wz=vec2(min(abs(p.z-1.42),abs(p.z+1.4)),p.y-.33);float wr=length(wz);bool wheel=wr<.345&&ax>.66;bool gls=p.y>.93&&p.y<1.34&&N.y<.82;if(gls){float pil=min(abs(abs(p.z-.12)-.0),9.);if(abs(N.x)>.6&&(pil<.04||p.z>1.05-(p.y-.93)*1.1||p.z<-1.15+(p.y-.93)*.9))gls=false;}
 vec3 c;vec3 L=lamps(vP,N,V_,gls?200.:90.,sp);float fr=.05+.95*pow(1.-max(dot(N,V_),0.),5.);vec3 R=reflect(-V_,N);vec3 env=sky(R)+vec3(1.,.8,.55)*smoothstep(.0,.3,R.y)*smoothstep(.5,.2,R.y)*.35;
 if(wheel){float sk=abs(fract(atan(wz.y,p.z-(p.z>0.?1.42:-1.4))*5./6.283)-.5);vec3 rim=vec3(.35)*smoothstep(.1,.16,sk+.0)*step(.05,wr);c=mix(vec3(.012),rim,step(wr,.235))*(L+amb(N))+sp*.01;}
 else if(gls)c=vec3(.006,.007,.01)+env*(fr*1.2+.05)+sp*.12;
 else{c=vI.rgb*(L*.8+amb(N)*1.3+shopL(vP,N))*vAo+env*(fr*.8+.05)*vAo+sp*.09;if(p.y<.34||wr<.4&&ax>.6)c=vec3(.01)*(L+amb(N));float ln=smoothstep(.012,.004,min(abs(p.z-.98),abs(p.z+.12)))*step(.9,abs(N.x)+.2)*step(.35,p.y);c*=1.-ln*.6;}
 if(p.z>2.02&&p.y>.6&&p.y<.79&&ax>.46)c=vec3(1.,.95,.86)*4.5;if(p.z<-2.08&&p.y>.74&&p.y<.86)c=vec3(1.,.06,.03)*(ax>.45?4.5:1.2);if(p.z>2.1&&p.y>.42&&p.y<.6&&ax<.5)c=vec3(.01);if(abs(p.z)>2.14&&ax<.26&&p.y>.45&&p.y<.57)c=vec3(.5)*(L+.12);
 vec3 rd=-V_;c=haze(c,vP,rd,d);o=vec4(c*uFade,uFade);}`);
// توهجات: مصابيح السيارات والأعمدة مع انعكاسها على الأسفلت
const pGlow=prog('glow',WM+`layout(location=0) in vec3 aP;layout(location=3) in vec4 iA;layout(location=4) in vec4 iB;uniform float uMir;out vec2 vU;out vec3 vC;void main(){vec3 m=iA.xyz;vec3 cc=uCam*uD+vec3(0,1.52,0);vec3 to=normalize(cc-m);float f=1.;if(abs(iB.w)>.5)f=smoothstep(-.05,.75,to.z*sign(iB.w));if(uMir>.5)m.y=-m.y;float ds=length(cc-m);float s=iA.w*(1.+ds*.006);vec3 off=(normalize(uR)*aP.x+normalize(uU)*aP.y*(uMir>.5?4.5:1.))*s;vU=aP.xy;vC=iB.rgb*f*(uMir>.5?.16:1.)*uFade*smoothstep(1.2,4.,ds)*min(1.,140./ds+.25);gl_Position=toClip(m+off);if(uMir>.5)gl_Position.z=toClip(iA.xyz*vec3(1.,0.,1.)).z/toClip(iA.xyz*vec3(1.,0.,1.)).w*gl_Position.w-.0002*gl_Position.w;}`,
`in vec2 vU;in vec3 vC;out vec4 o;uniform float uMir;void main(){float r=length(vU);float g=uMir>.5?exp(-r*r*5.):exp(-r*r*26.)*1.3+.12*exp(-r*r*4.5);g*=smoothstep(1.,.6,r);o=vec4(vC*g,0);}`);
const pPool=prog('pool',WM+`layout(location=0) in vec3 aP;layout(location=3) in vec4 iA;uniform float uSh;out vec2 vU;void main(){vU=aP.xy;vec3 q=uSh>.5?vec3(iA.x+aP.x*(iA.z>1.5?.5:1.25),.012,iA.y+aP.y*(iA.z>1.5?.45:2.65)):vec3(iA.x+aP.x*3.4,.016,iA.y+iA.w*(8.8+aP.y*7.));gl_Position=toClip(q);vU.y*=iA.w;}`,
`in vec2 vU;out vec4 o;uniform float uSh;void main(){if(uSh>.5){float a=smoothstep(1.,.35,length(vU))*.78*uFade;o=vec4(0,0,0,a);}else{vec2 q=vU;float g=exp(-dot(q*vec2(1.6,1.1)+vec2(0,.45),q*vec2(1.6,1.1)+vec2(0,.45))*2.2);o=vec4(vec3(1.,.93,.82)*g*.12*uFade*smoothstep(1.,.7,max(abs(q.x),abs(q.y))),0);}}`);
const carSDF=(x,y,z)=>{const ax=Math.abs(x);let b=rbox(ax,y,z,[0,.56,0],[.89-.1*Math.pow(Math.abs(z)/2.3,3),.3,2.27],.17);const hood=y-(.86+.02*z*0-.055*Math.pow(Math.max(Math.abs(z)-1,0),1.6));b=smax(b,hood,.12);
 const t=clamp((y-.85)/.55),fz=z>0?1.18-t*.72:1.42-t*.55;let c=smax(Math.max(ax-(.77-t*.17),y-(1.41-.05*z*z*.6)),Math.max(Math.abs(z-.0)-fz,.6-y),.16);b=smin(b,c,.12);for(const wz of[1.42,-1.4]){const r=Math.hypot(y-.33,z-wz);b=smax(b,-Math.max(r-.39,.6-ax),.03);b=Math.min(b,Math.max(r-.335,Math.abs(ax-.77)-.105))}return b};
function signTex(){const c=document.createElement('canvas');c.width=1024;c.height=1024;const g=c.getContext('2d');const S=[['مقهى الحي','#ffe2b0'],['مخبز وحلويات','#ffc46b'],['مكتبة','#dff1ff'],['عطور وعود','#ffd9a0'],['مطعم شعبي','#ff9a5c'],['صيدلية','#7dffb0'],['زهور وهدايا','#ffb3d0'],['خياط رجالي','#fff4dc']];g.textAlign='center';g.textBaseline='middle';S.forEach(([t,k],i)=>{g.fillStyle=k;let s=88;do{g.font=`700 ${s}px "Segoe UI","Geeza Pro","Noto Sans Arabic",Tahoma,sans-serif`;s-=4}while(g.measureText(t).width>860);g.fillText(t,512,i*128+62)});return tex(1024,1024,{data:new Uint8Array(g.getImageData(0,0,1024,1024).data.buffer),mip:true})}
const City0={};
const CityStage={
 steps:[['نبني الرياض',()=>CityStage.build()],['نزرع النخيل',()=>CityStage.props()]],
 build(){const r=rng(21),A=[],B=[];const add=(x,z,w,d,h,st,tp=0)=>{A.push(x,z,w,d);B.push(h,r(),st,tp)};
  for(const[side,x0]of[[-1,-7.5],[1,33.5]])for(let z=420;z>-880;){const w=16+r()*22;const lo=z-w;if(lo<-60&&z>-96){z=-97;continue}if(side>0&&lo<-575&&z>-705){z=-706;continue}const h=r()<.24?46+r()*70:12+r()*24;add(x0+side*12,z-w/2,24,w-.6,h,2);if(h>40&&r()<.7)add(x0+side*13,z-w/2,17,w*.62,h+8+r()*24,1);z=lo}
  const near=(x,z,a,b,q)=>Math.hypot(x-a,z-b)<q;
  for(let i=-21;i<=21;i++)for(let j=-21;j<=21;j++){const bx=13+i*125,bz=-78+j*125;if(Math.hypot(i,j)>21)continue;const nx=2+(r()*2|0),nz=2+(r()*2|0);for(let a=0;a<nx;a++)for(let b=0;b<nz;b++){if(r()<.1)continue;const cw=103/nx,cd=103/nz,x=bx+11+cw*(a+.5),z=bz+11+cd*(b+.5);if(Math.abs(x-13)<52+cw/2-20&&z<440&&z>-900)continue;if(near(x,z,82,-640,105)||near(x,z,110,1450,85))continue;
    const cor=Math.exp(-Math.abs(x-13)/330);let h=7+r()*r()*13;let st=0;if(r()<cor*.55){h=28+Math.pow(r(),1.8)*165;st=r()<.65?1:0}else if(r()<.03){h=30+r()*40;st=1}add(x,z,cw*(.62+r()*.26),cd*(.62+r()*.26),h,st,st&&r()<.2?.25:0)}}
  for(let i=0;i<46;i++){const a=r()*TAU,q=Math.sqrt(r())*430,h=70+Math.pow(r(),1.4)*190;add(-900+q*Math.cos(a),-5300+q*Math.sin(a)*.8,34+r()*18,34+r()*18,h,1,r()*.3)}add(-880,-5300,58,58,385,1,.42);
  this.sg=signTex();this.bld=mesh({...boxGeo(),inst:{iA:[new Float32Array(A),4],iB:[new Float32Array(B),4]}});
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
  {const G=[];const T=(f,s,k,R,tag)=>{const t=tubeGeo(f,s,k);return{p:t.p.map((v,i)=>v+t.n[i]*(typeof R==='function'?R(t.a[(i/3|0)*4]):R)),n:t.n,i:t.i,tag}};G.push(T(q=>[0,q*8.6,0],2,8,.085,[0,0,0,0]),T(q=>[q*2.3,8.6+.25*Math.sin(q*1.6),0],6,6,.05,[0,0,0,0]));const b=boxGeo();G.push({...xform(b,v=>[2.25+v[0]*.45,8.72+v[1]*.06,v[2]*.16]),tag:[0,0,0,0]},{...xform(b,v=>[2.25+v[0]*.4,8.645+v[1]*.02,v[2]*.13]),tag:[0,1,0,0]});const g=merge(G);const L=[];this.lampP=[];for(let z=-862;z<430;z+=30)for(const[x,ro]of[[1.65,0],[24.35,Math.PI]]){if(Math.abs(z+78)<14)continue;L.push(x,z,1,ro);this.lampP.push([x+(ro?-2.25:2.25),8.6,z])}this.lamp=mesh({...g,inst:{iA:[new Float32Array(L),4]}})}
  {const G=[];const t=tubeGeo(q=>[.18*Math.sin(q*2),q*6.2,.08*q],16,10);G.push({p:t.p.map((v,i)=>v+t.n[i]*(.2-.05*t.a[(i/3|0)*4])),n:t.n,i:t.i,tag:[1,0,0,0]});const top=[.18*Math.sin(2),6.2,.08];for(let f=0;f<30;f++){const an=f*2.39996,el=1.25-f/30*1.75,len=2.5+r()*.7,p=[],n=[],a=[],I=[],N=12,id=r();const dx=Math.cos(an),dz=Math.sin(an);for(let i=0;i<=N;i++){const q=i/N,h=len*q,ry=Math.sin(el)*h-1.05*q*q*(1.5+(1-el)*.35),rx=Math.cos(el*.8)*h*.92;const c=[top[0]+dx*rx,top[1]+ry,top[2]+dz*rx];const wd=.44*Math.sin(Math.min(q*2.6,1.57))*(1-q*.55)+.02;for(const s of[-1,0,1]){p.push(c[0]-dz*s*wd,c[1]-Math.abs(s)*wd*.34,c[2]+dx*s*wd);n.push(...V.norm([dx*q*.6-dz*s*.35,1,dz*q*.6+dx*s*.35]));a.push(2,s,q,id)}}
    for(let i=0;i<N;i++)for(let k=0;k<2;k++){const b=i*3+k;I.push(b,b+1,b+3,b+1,b+4,b+3)}G.push({p:new Float32Array(p),n:new Float32Array(n),a:new Float32Array(a),i:new Uint16Array(I)})}
   const L=[];for(let z=-800;z<420;z+=13){if(Math.abs(z+78)<22)continue;L.push(13+(r()-.5)*.3,z+r()*2,1.05+r()*.35,r()*6);if(((z/13)|0)%2===0&&Math.abs(z)>9)L.push(-5.6,z+r()*2,.85+r()*.2,r()*6)}this.palm=mesh({...merge(G),inst:{iA:[new Float32Array(L),4]}})}
  this.carM=polygonize(carSDF,[-1.1,-.08,-2.5],[1.1,1.6,2.5],.066);
  const lanes=[[3,1],[6.4,1],[9.6,1],[16.4,-1],[19.6,-1],[23,-1]];this.cars=[];const paint=[[.62,.62,.6],[.62,.62,.6],[.02,.02,.024],[.25,.26,.28],[.36,.03,.03],[.04,.08,.22],[.42,.35,.25],[.6,.6,.62]];
  lanes.forEach(([x,d],l)=>{for(let z=-430;z<210;z+=17+r()*30)this.cars.push({x:x+(r()-.5)*.3,z,d,l,v:9,v0:10+r()*6,c:paint[r()*8|0],h:r()<.42?1.2:1})});
  const n=this.cars.length;this.cA=new Float32Array(n*4);this.cB=new Float32Array(n*4);this.cars.forEach((c,i)=>this.cB.set([...c.c,c.h],i*4));this.car=mesh({...this.carM,inst:{iA:[this.cA,4,true],iB:[this.cB,4]}});this.pool=quadInst({iA:[this.cA,4,true]});
  const g=n*4+this.lampP.length+8;this.gA=new Float32Array(g*4);this.gB=new Float32Array(g*4);this.glow=quadInst({iA:[this.gA,4,true],iB:[this.gB,4,true]});this.clock=0;this.tick(.05,1);this.L0=null},
 tick(dt){if(!this.cars)return;dt=Math.min(dt,.9);const N=Math.max(1,Math.ceil(dt/.1));for(let k=0;k<N;k++)this.sim(dt/N);this.clock+=dt},
 red(){return(this.clock%26)>15},
 sim(h){const red=this.red();for(let l=0;l<6;l++){const q=this.cars.filter(c=>c.l===l).sort((a,b)=>(b.z-a.z)*b.d);if(!q.length)continue;const d=q[0].d,st=d>0?-99:-57;let lead=null;for(const c of q){let gap=lead?(lead.z-c.z)*d-5.4:1e3,dv=lead?c.v-lead.v:0;if(red&&(st-c.z)*d>0){const g=(st-c.z)*d;if(g<gap&&g>c.v*c.v/12-1){gap=g;dv=c.v}}
   const s=2+Math.max(0,c.v*1.2+c.v*dv/(2*Math.sqrt(1.6*2.4))),a=1.8*(1-Math.pow(c.v/c.v0,4)-Math.pow(s/Math.max(gap,.3),2));c.v=clamp(c.v+clamp(a,-7,2)*h,0,18);c.z+=c.v*d*h;lead=c}
   const f=q[0],e=q[q.length-1];if((f.z*d)>(d>0?215:435)){const s=d>0?-435:215;if((e.z-s)*d>10||e===f){f.z=s;f.v=Math.min(e.v,10)}else f.v=0}}},
 fill(){const A=this.cA,G=this.gA,B=this.gB;let k=0;const put=(x,y,z,s,r,g,b,d)=>{G.set([x,y,z,s],k*4);B.set([r,g,b,d],k*4);k++};this.cars.forEach((c,i)=>{A.set([c.x,c.z,1,c.d],i*4);const z=c.z;for(const s of[-.66,.66]){put(c.x+s,.7*c.h,z+c.d*2.32,1.0,1.25,1.13,.96,c.d);const br=c.v<c.v0*.55?1.9:.9;put(c.x+s,.8*c.h,z-c.d*2.3,.62,1.3*br,.06*br,.035*br,-c.d)}});
  for(const p of this.lampP)put(p[0],p[1]-.05,p[2],1.5,1.7,1.25,.75,0);const red=this.red();for(const[x,z,d]of[[.6,-61,1],[25.4,-61,1],[.6,-95,-1],[25.4,-95,-1]]){red?put(x,5.2,z,.75,3,.12,.06,0):put(x,4.5,z,.75,.1,2.4,.9,0);put(x,3.2,z,.01,0,0,0,0)}
  upd(this.car,'iA',A);upd(this.pool,'iA',A);upd(this.glow,'iA',G);upd(this.glow,'iB',B);this.gc=k},
 draw(c,FX){const{L}=c;if(L>4.75)return;if(L>-2.3){gl.disable(gl.CULL_FACE);mode.opaque();gl.depthFunc(gl.ALWAYS);use(pGround);draw(QUAD);gl.depthFunc(gl.LESS)}
  if(L>-1.75){const f=1-sstep(4.2,4.6,L);if(f>0){mode.opaque();if(f<1)mode.alpha(true);
   use(pBld,{uSg:this.sg,uFade:f});draw(this.bld);use(pMark,{uPos:[82,0,-640],uFade:f});draw(this.king);use(pMark,{uPos:[110,0,1450],uFade:f});draw(this.fais)}
   mode.opaque();if(L<3.4){use(pProp);draw(this.lamp);draw(this.palm);this.fill();use(pCar);draw(this.car)}
   const P=have('People');if(L<2.6&&P)P.draw(c);
   if(L<3.4){mode.alpha(false);if(L<2.4){use(pPool,{uSh:1});draw(this.pool);P?.shadows(c)}mode.add(true);use(pPool,{uSh:0});draw(this.pool);use(pGlow,{uMir:1});draw(this.glow,this.gc);use(pGlow,{uMir:0});draw(this.glow,this.gc)}
   const la=band(L,4.0,3.6,2.5,2.1);c.labels.push(['king','برج المملكة',[82/c.D,(165-H0)/c.D,-622/c.D],la],['fais','برج الفيصلية',[110/c.D,(285-H0)/c.D,1450/c.D],la],['kafd','المركز المالي',[-880/c.D,(420-H0)/c.D,-5300/c.D],la*.9])}
  const df=band(L,1.35,.7,-3,-3.2);if(df>0){FX.dof=lerp(.017,.03,sstep(.4,-.3,L))*df;FX.aperture=lerp(.35,1.15,sstep(.8,-.2,L))}
  FX.exp=lerp(1.22,1.1,sstep(1,3.5,L));FX.bloom=.55}
};
