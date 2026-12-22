// ---------- الأرض ----------
const LAT0=24.7*RAD,LON0=46.675*RAD;
const EB=(()=>{const cl=Math.cos(LAT0),sl=Math.sin(LAT0),co=Math.cos(LON0),so=Math.sin(LON0);const E=[-so,co,0],U=[cl*co,cl*so,sl],N=[-sl*co,-sl*so,cl];return m3(E,U,V.mul(N,-1))})(); // محلي → أرضي
// نمط أضواء الرياض بالمتر — مشترك بين منظر الفضاء ومنظر الشارع
const CITYF=`
float ln(float x,float P,float w,float px){float d=abs(fract(x/P+.5)-.5)*P;float ww=max(w,px*1.3);return mix((1.-smoothstep(ww*.35,ww*.62,d))*w/ww,w/P,smoothstep(P*.25,P*.9,px));}
float cmask(vec2 p){float r=length((p-vec2(1500.,-1000.))*vec2(1.12,.86));float n=texture(uN3,vec3(p*2.1e-5,.3)).r*.6+texture(uN3,vec3(p*7e-5,.7)).g*.4;float wadi=smoothstep(300.,1500.,abs(p.x+14500.+sin(p.y*2.1e-4)*1900.+sin(p.y*7e-4)*500.));return smoothstep(33000.,13000.,r+(n-.5)*30000.)*mix(.12,1.,wadi)*(.55+.9*smoothstep(.3,.65,texture(uN3,vec3(p*1.6e-4,.1)).r));}
vec3 traffic(float s,float c,float id,float px,float T){ // s على الطريق، c البعد عن وسطه
 float side=sign(c);float lane=floor(abs(c)/3.6);float h=h11(id*7.3+lane*3.1+side*11.+40.);float v=(13.+h*9.)*-side;float P=46.;float x=(s-v*T)/P+h*17.;float k=h11(floor(x)+h*91.);float f=(fract(x)-.3-k*.4)*P;
 float a=max(2.2,px*.9),lat=max(.9,px*.7);float g=exp(-f*f/(a*a))*exp(-sq((abs(c)-(lane+.5)*3.6))/(lat*lat))*step(.25,k)*(2.2*.9)/(a*lat);return(side<0.?vec3(1.,.93,.8)*1.5:vec3(1.,.1,.05)*1.1)*g;}
// صف أعمدة إنارة: نقاط كل P مترًا، تذوب في خط متصل حين تصغر عن البكسل
float row(float d,float s,float P,float rad,float px){float rr=max(rad,px*.7),x=(fract(s/P)-.5)*P,k=rad*rad/(rr*rr);return mix(exp(-(d*d+x*x)/(rr*rr))*k,exp(-d*d/(rr*rr))*k*1.77*rr/P,smoothstep(.22,.5,rr/P));}
// شوارع متوازية كل P مترًا: إسفلت مضاء وأعمدة على الجانبين
vec2 str(float x,float y,float P,float w,float Q,float px){float id=floor(x/P+.5),d=(x/P-id)*P;return vec2(ln(x,P,w,px)*(.55+.45*cos(y/Q*6.2832)*smoothstep(Q*.45,Q*.15,px)),mix(row(abs(d)-w*.42,y+id*9.,Q,1.5,px)*2.,1.77*2.*1.5*1.5/(P*Q)*3.1,smoothstep(P*.25,P*.7,px)));}
vec3 cglow(vec2 p,float px,float T){float m=cmask(p);if(m<.004)return vec3(0);vec2 u=vec2(p.x-13.,p.y+78.);float R0=length(p);u+=(vec2(texture(uN3,vec3(p*1.1e-5,.15)).r,texture(uN3,vec3(p*1.1e-5,.65)).g)-.5)*1300.*smoothstep(4500.,17000.,R0);
 const vec3 A=vec3(1.,.66,.33),B=vec3(1.,.86,.66),W=vec3(.8,.9,1.);vec3 c=vec3(0);
 // كل مربع 2×2 كم له تخطيط داخلي مختلف كما في الرياض
 vec2 ci=floor(u/2000.+.5),l=u-ci*2000.,k=h22(ci+3.7);bool mid=max(abs(ci.x),abs(ci.y))<1.5;float an=mid||k.x<.62?0.:k.x<.8?.785:k.x<.9?.42:-.3;vec2 q=mat2(cos(an),-sin(an),sin(an),cos(an))*l;vec2 bk=mid?vec2(125.):k.y<.5?vec2(140.,70.):vec2(70.,140.);
 vec2 c5=floor(u/500.);float dst=h21(c5+7.),dk=mid?1.:mix(.3,1.,smoothstep(.04,.2,h21(c5+31.)*.6+texture(uN3,vec3(p*2.4e-4,.8)).g*.4-.1));vec3 tn=mix(A,W,step(.74,dst)*.85);float vr=.4+1.2*smoothstep(.35,.7,texture(uN3,vec3(p*6e-5,.4)).r);
 // شوارع الحي
 vec2 s3=str(q.x,q.y,bk.x,8.,30.,px)+str(q.y,q.x,bk.y,8.,30.,px);c+=tn*(s3.x*.13+s3.y*1.5)*(.35+.8*dst)*dk;
 // شوارع تجارية كل 500 م
 vec2 s2=str(u.x,u.y,500.,15.,32.,px)+str(u.y,u.x,500.,15.,32.,px);c+=mix(A,B,.3)*(s2.x*.34+s2.y*2.6)*vr*(.45+1.1*h21(floor(u/500.+.25)+17.));
 // لافتات ومحلات على جانبي الشارع التجاري
 if(px<24.){float ww=smoothstep(24.,9.,px);for(int j=0;j<2;j++){vec2 v=j==0?u:u.yx;float id=floor(v.x/500.+.5),d=v.x-id*500.,sg=sign(d),y=v.y/17.,iy=floor(y);vec2 h=h22(vec2(iy+id*57.,sg*3.+float(j)*11.));float r=max(2.2,px*.7),x=abs(abs(d)-13.),z=(fract(y)-.5)*17.;vec3 sc=h.y<.45?B:h.y<.68?W:h.y<.8?vec3(.35,1.,.62):h.y<.9?vec3(1.,.28,.2):vec3(.4,.6,1.);c+=sc*step(.45,h.x)*pow(h.x,3.)*exp(-(x*x*.6+z*z*.22)/(r*r))*5./(r*r)*ww*vr*1.6;}}
 // بيوت: نقاط صغيرة عشوائية
 float w=smoothstep(26.,6.,px);vec3 pc=vec3(0);if(w>0.){vec2 g=q/21.,i=floor(g),r=h22(i+ci*13.);float d=length((fract(g)-.2-.6*r)*21.);float s=max(1.3,px*.66);pc=mix(B,W,step(.7,r.y))*exp(-d*d/(s*s))*2.6/(s*s)*step(.35,r.x)*(.3+2.2*pow(r.y,3.));
  // أسطح البيوت: كل بيت بدرجته، يضيئه الشارع القريب
  vec2 f=abs(fract(g)-.5),st=abs(fract(q/bk+.5)-.5)*bk;float hs=fract(r.x*7.3+r.y*3.1),nr=exp(-max(min(st.x,st.y)-6.,0.)/16.);pc+=mix(A,mix(B,W,.3),hs*.7)*(.018+.105*hs*hs)*(.35+1.5*nr)*smoothstep(1.2,4.5,px)*mix(1.,smoothstep(.5,.4,max(f.x,f.y)),smoothstep(9.,4.,px))*(.5+dst*.7);}
 float n=texture(uN3,vec3(p*7e-4,.5)).r*texture(uN3,vec3(p*2.3e-3,.2)).g*4.;c+=mix(A*.05*n*(.5+dst),pc,w)*dk;
 // وهج الشوارع الكبيرة على ما حولها
 {vec2 e=abs(fract(u/2000.+.5)-.5)*2000.,f=abs(fract(u/500.+.5)-.5)*500.;float d1=min(e.x,e.y),d5=min(f.x,f.y);c+=(mix(A,B,.5)*(.1*exp(-d1/60.)+.035*exp(-d1/240.))+A*.06*exp(-d5/36.)*vr)*smoothstep(500.,60.,px);}
 // مجمعات كبيرة ومواقف مضاءة
 {vec2 g=u/500.,i=floor(g),r=h22(i+61.);if(r.x>.945&&!mid){vec2 e=abs(fract(g)-.35-.3*r.y)*500.,z=vec2(40.+70.*fract(r.y*7.),35.+50.*fract(r.y*13.));float b=smoothstep(z.x+px,z.x-px*.5-4.,e.x)*smoothstep(z.y+px,z.y-px*.5-4.,e.y);c+=mix(B,W,r.y)*b*(.1+row((fract(u.x/26.)-.5)*26.,u.y,26.,1.6,px)*2.2);}}
 // الطرق السريعة والدائري
 vec2 s1=str(u.x,u.y,2000.,32.,36.,px)+str(u.y,u.x,2000.,30.,36.,px);c+=B*(s1.x*.42+s1.y*5.5)*vr;float R=length(p-vec2(1500.,-1000.));float rd=abs(R-12500.-sin(atan(p.y,p.x)*3.)*900.),rw=max(26.,px);c+=B*(1.-smoothstep(rw*.5,rw,rd))*26./rw*.8;
 {float rw=max(30.,px);c+=B*(1.-smoothstep(rw*.45,rw*.75,abs(u.x)))*30./rw*.34*(.6+.4*cos(p.y*.2094)*smoothstep(14.,5.,px));}
 if(px<30.){vec2 sg=(fract(u/2000.+.5)-.5)*2000.,e=abs(sg);float far=abs(u.x)>40.?1.:p.y>0.?smoothstep(200.,235.,p.y):smoothstep(-425.,-460.,p.y);if(e.x<11.)c+=traffic(p.y,sg.x,ci.x+3.,px,T)*far*2.4;if(e.y<11.)c+=traffic(p.x,sg.y,ci.y+57.,px,T)*smoothstep(20.,50.,abs(u.x))*2.4;vec2 s5=(fract(u/500.+.5)-.5)*500.,a5=abs(s5),i5=floor(u/500.+.5);if(a5.x<7.2&&e.x>20.)c+=traffic(p.y,s5.x,i5.x+91.,px,T*.8)*1.5;if(a5.y<7.2&&e.y>20.)c+=traffic(p.x,s5.y,i5.y+151.,px,T*.8)*1.5;}
 return c*m;}
`;
PHASE=1;
const pEarth=prog('earth',VFS,RAY+CITYF+`in vec2 vU;out vec4 o;uniform sampler2D uE0,uE1;uniform mat3 uEB;uniform vec3 uSun;uniform float uRv,uTx2;
vec4 samp(vec3 e,float px,out vec2 ll){float la=asin(clamp(e.z,-1.,1.)),lo=atan(e.y,e.x);ll=vec2(lo,la)*57.29578;vec2 w=(vec2(texture(uN3,e*3.7).r,texture(uN3,e*3.7+.5).g)-.5);w+=(vec2(texture(uN3,e*13.).r,texture(uN3,e*13.+.5).g)-.5)*.5+(vec2(texture(uN3,e*43.).r,texture(uN3,e*43.+.5).g)-.5)*.32;
 float lod=log2(max(px*57.3/.176,1.));vec4 g=textureLod(uE0,vec2(ll.x/360.+.5,.5-(ll.y+w.y*.9)/180.)+vec2(w.x*.9/360.,0),lod);
 vec2 r=vec2((ll.x+w.x*.35-30.)/36.,(42.-ll.y-w.y*.35)/34.);vec2 ed=smoothstep(vec2(0),vec2(.12),r)*smoothstep(vec2(1),vec2(.88),r);float k=ed.x*ed.y;if(k>0.)g=mix(g,textureLod(uE1,r,log2(max(px*57.3/.0176,1.))),k);return g;}
// منخفض جوي: نلفّ إحداثيات السحب حول مركزه
void tw(inout vec3 e,inout float m,vec3 c,float k,float R,float g){float d=length(e-c);if(d>R*7.)return;float a=k*exp(-d/R),cs=cos(a),sn=sin(a);e=e*cs+cross(c,e)*sn+c*dot(c,e)*(1.-cs);m+=g*exp(-d*d/(R*R*5.))-g*1.5*exp(-d*d/(R*R*.02));}
float cloud(vec3 e,float t){float la=abs(e.z),m=.075*smoothstep(.52,.8,la)+.075*exp(-e.z*e.z*60.)-.1*exp(-sq((la-.4)/.16));
 tw(e,m,vec3(0.7770,0.0136,-0.6293),4.6,.085,.13);tw(e,m,vec3(0.5447,0.4104,-0.7314),4.2,.1,.12);tw(e,m,vec3(0.5985,-0.0629,0.7986),-4.4,.09,.12);tw(e,m,vec3(0.3172,0.9213,-0.2250),6.,.045,.17);
 vec3 q=e*.62+vec3(cos(t),sin(t),0.)*.02;vec3 w=vec3(texture(uN3,q*1.1).r,texture(uN3,q*1.1+.4).g,texture(uN3,q*1.1+.7).r)-.5;vec3 s=q+w*.1;float n=texture(uN3,s*vec3(1.,1.,1.8)).r*.58+texture(uN3,s*2.6+w*.2).g*.42;
 vec3 v=s+(vec3(texture(uN3,s*6.).g,texture(uN3,s*6.+.3).r,texture(uN3,s*6.+.6).g)-.5)*.011;float d=texture(uN3,v*6.1).r*.32+texture(uN3,v*15.).g*.27+texture(uN3,v*37.+.2).r*.22+texture(uN3,v*89.).g*.19;d=clamp((d-.5)*2.7+.5,0.,1.);float cv=smoothstep(.4,.7,n+m);
 float ci=texture(uN3,vec3(v.xy*4.,v.z*17.)+w*2.).g*.6+texture(uN3,v*vec3(23.,23.,61.)).r*.4;return max(smoothstep(0.,.62,d-(1.-cv)*.92)*smoothstep(0.,.25,cv),smoothstep(.5,.85,ci+m*.6)*.26*smoothstep(.1,.5,cv));}
// تضاريس: سلاسل جبلية متعرجة حيث توجد جبال، وتموّج خفيف في غيرها
float hgt(vec3 e,float m){float a=1.-abs(texture(uN3,e*5.3).r*2.-1.),b=1.-abs(texture(uN3,e*13.+.2).g*2.-1.),c=1.-abs(texture(uN3,e*33.+.5).r*2.-1.);return(a*a*a*.5+b*b*b*.34+c*c*c*.2)*m+texture(uN3,e*9.+.8).r*.09+texture(uN3,e*27.).g*.05;}
vec3 atm(float mu){ // لون الغلاف حسب ارتفاع الشمس
 vec3 d=vec3(.2,.48,1.)*smoothstep(-.03,.3,mu);vec3 s=vec3(1.,.42,.15)*exp(-sq((mu+.005)/.055))*.5;vec3 b=vec3(.09,.15,.42)*exp(-sq((mu+.1)/.08))*.3;return d+s+b;}
void main(){vec3 rd=ray(vU);float Rv=uRv,b=dot(uCam,rd)+Rv*rd.y,c=dot(uCam,uCam)+2.*Rv*uCam.y;float q=b*b-c;vec3 ctr=vec3(0,-Rv,0);vec3 cp=uCam-ctr-rd*b;float dm=length(cp)/Rv;vec3 L=uSun;
 float px=2.*length(uU)/uRes.y;vec4 col=vec4(0);
 if(q>0.&&b<0.){float t=c/(-b+sqrt(q));vec3 p=uCam+rd*t;vec3 n=normalize(p-ctr);float nv=max(dot(n,-rd),0.),mpx=px*t/Rv/max(nv,.12);vec3 e=uEB*n,eL=uEB*L;vec2 ll;vec4 g=samp(e,mpx,ll);float mu=dot(n,L);vec3 sd=normalize(eL-e*dot(eL,e)+1e-5);
  float land=smoothstep(.44,.56,g.r+(texture(uN3,e*31.).r-.5)*.16);float al=abs(ll.y);float n1=fbm3(e*4.),n2=fbm3(e*17.),n3=fbm3(e*61.);
  float h=hgt(e,g.a),rel=clamp((hgt(e+sd*.0042,g.a)-h)*4.2,-1.,1.);
  // ألوان اليابسة: غابة استوائية، سافانا، رمل وصخر
  float dr=g.g*.86+(n1-.5)*.3+(n2-.5)*.2+.34*exp(-sq((ll.y-12.5)/4.5))*step(-20.,ll.x)*step(ll.x,52.)+.2*exp(-sq((ll.y+21.)/8.)),rf=exp(-sq((ll.y+1.)/7.5));vec3 veg=mix(vec3(.048,.088,.02),vec3(.27,.2,.07),smoothstep(-.12,.4,dr-rf*.4+(n2-.5)*.3));veg=mix(veg,vec3(.085,.09,.036)*(.7+.6*n2),smoothstep(30.,46.,al));
  vec3 des=mix(vec3(.62,.43,.24),vec3(.4,.245,.135),smoothstep(.42,.74,fbm3(e*1.9+2.)*.55+n2*.3+n3*.15+g.a*.2));des=mix(des,vec3(.72,.56,.36),smoothstep(.48,.74,fbm3(e*vec3(4.,4.,10.)+3.))*.55);
  vec3 s=mix(veg,des,smoothstep(.22,.62,dr));s=mix(s,vec3(.2,.135,.088),sat(g.a*h*2.6)*.75);float sn=smoothstep(.36,.62,h*1.25*smoothstep(24.,33.,al)+(n3-.5)*.2);sn=max(sn*smoothstep(.2,.5,g.a),max(smoothstep(66.,73.,al+(n1-.5)*12.),smoothstep(63.,69.,al)*step(ll.x,-15.)*step(-60.,ll.x)));s=mix(s,vec3(.8,.86,.93),sn);s*=.68+.64*mix(n2,n3,.35);
  vec3 oc=mix(vec3(.004,.017,.058),vec3(.012,.085,.115),smoothstep(.1,.46,g.r)*(.55+.9*n1));vec3 sf=mix(oc,s,land);
  float cl=cloud(e,uTx2),cs=cloud(normalize(e+sd*.0062),uTx2);float day=smoothstep(-.05,.22,mu);vec3 sl=mix(vec3(1.,.57,.3),vec3(1.,.965,.92),smoothstep(-.02,.22,mu));
  vec3 lit=sf*max(mu,0.)*3.1*sl*(1.-cs*.72)*(1.+rel*land*1.15*(1.-mu*.45));vec3 hv=normalize(L-rd);float gz=max(dot(n,hv),0.),rp=.75+.5*n2;lit+=(1.-land)*sl*(pow(gz,500.)*.55+pow(gz,90.)*.09+pow(gz,18.)*.022)*rp*(1.-cl)*smoothstep(-.02,.1,mu);
  float cr=clamp(.74+(cl-cs)*.62,.4,1.2);lit=mix(lit,vec3(.93,.95,1.)*(max(mu+.05,0.)*2.5*sl+.01)*cr,cl*.96);
  // أضواء المدن: وهج خفيف ونقاط دقيقة
  float t1=smoothstep(.6,.92,texture(uN3,e*13.,-1.).b),t2=smoothstep(.55,.9,texture(uN3,e*41.+.3,-1.).b),far=smoothstep(.0009,.0032,mpx);float tn=mix(t2*1.9+.16,t1*1.7+.22,far);
  float ar=smoothstep(.05,.3,g.b);vec3 nl=mix(vec3(1.,.62,.27),vec3(1.,.8,.54),ar)*(pow(g.b,1.5)*3.1*mix(1.,tn,.62)+g.b*tn*.5)*smoothstep(.3,.54,g.r);float mg=smoothstep(.000012,.00011,mpx);nl*=mix(.12+2.6*smoothstep(.6,.86,texture(uN3,e*150.,-1.).b)*mix(1.,smoothstep(.5,.85,texture(uN3,e*610.,-1.).b)*2.4,smoothstep(.00006,.00001,mpx)),1.,mg);vec2 loc=p.xz*uD;float lp=length(loc);if(lp<9e4){float fz=smoothstep(28.,300.,px*t*uD);float g2=exp(-lp*lp/2.1e8);nl+=cglow(loc,px*t*uD,uS)*(1.25+2.1*fz)*mix(1.,.3+1.1*g2,fz)*smoothstep(9e4,6e4,lp)+vec3(1.,.7,.37)*fz*(exp(-lp*lp/6.5e7)*1.25+g2*.42+exp(-lp/11000.)*.2);}
  float night=smoothstep(.06,-.1,mu);lit+=nl*night*(1.-cl*.8);vec3 dk=mix(vec3(dot(sf,vec3(.3,.5,.2))),sf,.5);lit+=(min(dk,vec3(.34))*vec3(.027,.034,.058)*(1.+rel*land*.8)+vec3(.0005,.0013,.0045)*(1.-land))*night*(1.-cl*.8)+vec3(.0065,.0085,.0145)*cl*cr*night;
  float fr=pow(1.-nv,3.4);lit=lit*(1.-fr*.6)+atm(mu)*fr*1.05+vec3(.05,.125,.32)*day*(.2+.8*pow(1.-nv,1.4))*.62;col=vec4(lit,1);col*=smoothstep(1.,1.-px*1.5*length(uCam-ctr)/Rv,dm);}
 float a=max(dm-1.,0.);if(b<0.||dm<1.){vec3 n=normalize(cp);float mu=dot(n,L),k=1.-col.a;col.rgb+=atm(mu)*(exp(-a/.0085)*.95+.07*exp(-a/.032))*k;col.rgb+=mix(vec3(.05,.12,.3),vec3(.1,.34,.2),smoothstep(0.,.02,a))*exp(-a/.0075)*.13*smoothstep(.05,-.25,mu)*k;}
 o=col*uFade;}`);
const Earth={async init(){const t=async(n,wrap)=>{const{d,W,H}=await Jobs.P[n];return tex(W,H,{data:d,mip:true,wrap,wrapT:gl.CLAMP_TO_EDGE})};this.t=[await t('earth',gl.REPEAT),await t('arabia',gl.CLAMP_TO_EDGE)]},draw(c){const{L,D}=c;const f=band(L,18,17,4.75,4.15);if(L>12.2||L<4.15)return;const Rv=Math.max(RE/D,.0125*(1-sstep(11.2,12.2,L)));
  const f2=sstep(4.15,4.75,L)*(1-sstep(11.4,12.2,L));const ctr=[0,-Rv,0];gl.enable(gl.SCISSOR_TEST);const v=V.sub(ctr,c.cam),z=V.dot(v,c.F);if(z>Rv*1.3&&Rv<.6){const k=c.H/2/c.tan/z,x=c.W/2+V.dot(v,c.Rn)*k,y=c.H/2+V.dot(v,c.Un)*k,r=Rv*k*1.35+4;gl.scissor(Math.max(0,x-r),Math.max(0,y-r),r*2,r*2)}else gl.scissor(0,0,c.W,c.H);
  mode.alpha(false);gl.disable(gl.DEPTH_TEST);use(pEarth,{uE0:this.t[0],uE1:this.t[1],uEB:EB,uSun:c.sunDir,uRv:Rv,uTx2:c.S*.03,uFade:f2});draw(QUAD);gl.disable(gl.SCISSOR_TEST)}};
