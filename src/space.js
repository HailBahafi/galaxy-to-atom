// ---------- المجرة والنجوم والنظام الشمسي ----------
const KPC=3.0857e19,AU=1.496e11,LY=9.461e15,RE=6.371e6;
const SUN0=V.norm([-.972,-.205,.12]); // اتجاه الشمس من الرياض: بعد المغرب بقليل
const ECL=(()=>{let n=V.norm(V.sub([0,1,0],V.mul(SUN0,V.dot([0,1,0],SUN0))));return V.rot(n,SUN0,-.32)})();
const dirOf=(yaw,pit)=>[Math.sin(yaw)*Math.cos(pit),Math.sin(pit),Math.cos(yaw)*Math.cos(pit)];
const RAD=Math.PI/180;
const GAL=(()=>{const c=dirOf(40*RAD,38*RAD),r=V.norm(V.cross([0,1,0],c)),u=V.cross(c,r);let n=V.rot(c,V.norm(V.add(r,V.mul(u,.35))),-56*RAD);n=V.norm(n);const q=V.add(r,V.mul(u,.5));const x=V.norm(V.sub(q,V.mul(n,V.dot(q,n))));return{n,x,y:V.cross(n,x)}})();
const galBasis=a=>m3(V.rot(GAL.x,GAL.n,a),V.rot(GAL.y,GAL.n,a),GAL.n);
const GALF=`
uniform mat3 uG;
void gal(vec3 p,out vec3 em,out float du){float r=length(p.xy),th=atan(p.y,p.x);float az=abs(p.z);
 vec3 q=vec3(p.xy*.055,p.z*.3+.37);float n1=texture(uN3,q).r,n2=texture(uN3,q*3.1+.21).g,n3=texture(uN3,vec3(p.xy*.42,p.z*.8)).r;
 float w=log(max(r,.6)/3.)/.235+(n1-.5)*1.5;float ph=th+w;
 float a2=pow(max(.5+.5*cos(2.*ph),0.),2.6),a4=pow(max(.5+.5*cos(4.*ph+1.9),0.),4.);float arm=(a2+a4*.42)*smoothstep(2.4,4.6,r);
 float cut=smoothstep(16.5,9.,r);float cl=smoothstep(.36,.72,n2*.6+n3*.4);
 float dsk=exp(-r/3.6)*exp(-az/.26);
 em=vec3(1.,.76,.52)*dsk*1.7;
 em+=vec3(.42,.62,1.)*arm*cl*exp(-r/9.5)*exp(-az/.13)*4.6*cut;
 em+=vec3(.75,.8,1.)*arm*exp(-r/8.)*exp(-az/.2)*1.1*cut;
 float hii=smoothstep(.66,.84,texture(uN3,vec3(p.xy*.31,p.z*.5+.6)).g*.65+n3*.45);em+=vec3(1.,.2,.36)*hii*arm*exp(-az/.08)*exp(-r/11.)*11.*cut;
 float pd=ph-.42;float dl=pow(max(.5+.5*cos(2.*pd),0.),5.)+.45*pow(max(.5+.5*cos(4.*pd+1.9),0.),6.);
 float rd=1.-abs(n2*2.-1.);du=(dl*1.5+.22)*smoothstep(.45,.95,rd*.7+n3*.55)*exp(-az/.085)*smoothstep(15.,7.,r)*smoothstep(.5,2.6,r)*2.6;
 float cb=.82,sb=.57;vec2 b=vec2(cb*p.x+sb*p.y,-sb*p.x+cb*p.y);float bar=exp(-length(vec3(b*vec2(.5,1.25),p.z*1.9))*1.55);em+=vec3(1.,.72,.42)*bar*7.;}
vec3 galaxy(vec3 ro,vec3 rd,int N,float j){vec3 c=vec3(0);vec3 T=vec3(1);float h=.75;float iz=1./(abs(rd.z)<1e-4?1e-4*(rd.z<0.?-1.:1.):rd.z);float a=(-h-ro.z)*iz,b=(h-ro.z)*iz;float t0=max(min(a,b),0.),t1=max(a,b);
 float B=dot(ro,rd),C=dot(ro,ro)-17.*17.,D=B*B-C;if(D<0.||t1<=0.)return c;D=sqrt(D);t0=max(t0,-B-D);t1=min(t1,-B+D);if(t1<=t0)return c;
 float P=t0<.001?2.2:1.;for(int i=0;i<N;i++){float x=(float(i)+j)/float(N);float s0=pow(x,P);float ds=P*pow(x,P-1.)/float(N)*(t1-t0);vec3 e;float d;gal(ro+rd*(t0+(t1-t0)*s0),e,d);vec3 k=d*vec3(.85,1.25,1.9)*ds;c+=T*e*ds;T*=exp(-k);}
 return c*.42;}
`;
const pGal=prog('galaxy',VFS,RAY+GALF+`in vec2 vU;out vec4 o;uniform vec3 uSunG;uniform float uKpc;
void main(){vec3 rd=ray(vU);vec3 ro=uSunG+transpose(uG)*uCam/uKpc;vec3 c=galaxy(ro,transpose(uG)*rd,60,h21(gl_FragCoord.xy+fract(uT)*17.)*.96+.02);o=vec4(c*uFade,1);}`);
const pBake=prog('bake',VFS,GALF+`in vec2 vU;out vec4 o;uniform vec3 uSunG,uX,uY,uZ;void main(){vec3 rd=normalize(uZ+vU.x*uX+vU.y*uY);vec3 c=galaxy(uSunG,rd,170,.5);c=pow(c*.42,vec3(1.5))*.55;
 float n=fbm3(rd*.8);c+=vec3(.0006,.0012,.0032)*n;o=vec4(c,1);}`);
const pSky=prog('sky',VFS,RAY+`in vec2 vU;out vec4 o;uniform samplerCube uSky;uniform mat3 uG;void main(){o=vec4(texture(uSky,transpose(uG)*ray(vU)).rgb*uFade,1);}`);
// نقاط: aP الموضع، aA اللون+الحجم
const pPts=prog('pts',`layout(location=0) in vec3 aP;layout(location=2) in vec4 aA;out vec4 vC;uniform mat3 uG;uniform vec3 uOff;uniform float uSc,uPx,uMin,uMax,uInf,uTw,uNear;
void main(){vec3 w=uG*(aP*uSc)+uOff;if(uInf>.5)w+=uCam;gl_Position=uVP*vec4(w,1);if(uInf>.5)gl_Position.z=gl_Position.w*.99999;float d=length(w-uCam);float s=uPx*aA.a*(uInf>.5?1.:uSc/d);float k=clamp(s,uMin,uMax);
 float b=min(1.,s*s/(k*k)+.12*step(uInf,.5));float tw=1.+uTw*sin(uT*(2.+5.*fract(aA.a*91.7))+aA.a*777.);gl_PointSize=k*2.2;vC=vec4(aA.rgb*b*tw*uFade,1.);if(uInf<.5)vC*=smoothstep(uNear*.3,uNear,d);}`,
 `in vec4 vC;out vec4 o;void main(){vec2 q=gl_PointCoord*2.-1.;float r=dot(q,q);float g=exp(-r*4.5)-.011;if(g<=0.)discard;o=vec4(vC.rgb*g*1.6,0);}`);
const starCol=t=>t<.12?[.62,.75,1.25]:t<.4?[.9,.96,1.12]:t<.72?[1.1,1,.82]:t<.9?[1.2,.86,.56]:[1.3,.62,.36];
function makeStars(){const r=rng(11);const S={};
 {const n=64000,p=new Float32Array(n*3),a=new Float32Array(n*4);let i=0;while(i<n){const R=-Math.log(1-r()*.985)*3.7+.1,th=r()*TAU;if(R>16)continue;const ph=th+Math.log(Math.max(R,.6)/3)/.235,arm=Math.pow(.5+.5*Math.cos(2*ph),2.6)+.4*Math.pow(.5+.5*Math.cos(4*ph+1.9),4);if(R>3&&r()>arm*.9+.13)continue;
   const z=(r()+r()+r()-1.5)*.22*(R<2.5?2.6-R*.6:1);p.set([R*Math.cos(th)+8.2,R*Math.sin(th),z-.02],i*3);const y=R>3&&r()<arm;const c=starCol(y?r()*.5:.4+r()*.6),m=.28+Math.pow(r(),7)*2.6;a.set([c[0]*m,c[1]*m,c[2]*m,.6+r()*.7+(m>1.4?.6:0)],i*4);i++}
  S.gal=mesh({p,a,mode:gl.POINTS})}
 {const n=2600,p=new Float32Array(n*3),a=new Float32Array(n*4);for(let i=0;i<n;i++){let v;do{v=[r()*2-1,r()*2-1,r()*2-1]}while(V.len(v)<.045);p.set(v,i*3);const c=starCol(r()),m=.5+Math.pow(r(),5)*5;a.set([c[0]*m,c[1]*m,c[2]*m,.5+r()*.9],i*4)}S.box=mesh({p,a,mode:gl.POINTS});
  for(let i=0;i<n;i++){const m=.4+Math.pow(r(),4)*3;const c=r()<.7?[.3,.62,1.25]:[.7,.45,1.3];a.set([c[0]*m,c[1]*m,c[2]*m,.35+r()*.6],i*4)}S.qbox=mesh({p,a,mode:gl.POINTS})}
 {const n=7000,p=new Float32Array(n*3),a=new Float32Array(n*4);for(let i=0;i<n;i++){const v=V.norm([r()*2-1+1e-3,r()*2-1,(r()*2-1)*(r()<.55?.32:1)]);p.set(V.mul(v,500),i*3);const c=starCol(r()),m=.16+Math.pow(r(),9)*4.2;a.set([c[0]*m,c[1]*m,c[2]*m,.75+Math.min(m,2)*.45+r()*.1],i*4)}S.inf=mesh({p,a,mode:gl.POINTS})}
 const ring=(n,a0,a1,h)=>{const p=new Float32Array(n*3),a=new Float32Array(n*4);for(let i=0;i<n;i++){const R=a0+(a1-a0)*(r()+r())/2,t=r()*TAU;p.set([R*Math.cos(t),R*Math.sin(t),(r()+r()-1)*h*R],i*3);const m=.12+r()*.3;a.set([m,m*.9,m*.75,.4+r()*.8],i*4)}return mesh({p,a,mode:gl.POINTS})};
 S.belt=ring(7000,2.1,3.4,.06);S.kuiper=ring(6000,36,50,.12);
 {const n=5000,p=new Float32Array(n*3),a=new Float32Array(n*4);for(let i=0;i<n;i++){let v;do{v=[r()*2-1,r()*2-1,r()*2-1]}while(V.len(v)>1);v=V.mul(V.norm(v),.35+.65*r());p.set(v,i*3);const m=.14+r()*.3;a.set([m*.6,m*.8,m*1.2,.4+r()*.6],i*4)}S.oort=mesh({p,a,mode:gl.POINTS})}
 return S}
function bakeSky(){const N=512,t=gl.createTexture();gl.bindTexture(gl.TEXTURE_CUBE_MAP,t);for(let i=0;i<6;i++)gl.texImage2D(gl.TEXTURE_CUBE_MAP_POSITIVE_X+i,0,HF.f,N,N,0,HF.fmt,HF.ty,null);
 for(const k of[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_CUBE_MAP,k,gl.LINEAR);
 const F=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,F);gl.viewport(0,0,N,N);gl.disable(gl.BLEND);gl.disable(gl.DEPTH_TEST);
 const B=[[[0,0,-1],[0,-1,0],[1,0,0]],[[0,0,1],[0,-1,0],[-1,0,0]],[[1,0,0],[0,0,1],[0,1,0]],[[1,0,0],[0,0,-1],[0,-1,0]],[[1,0,0],[0,-1,0],[0,0,1]],[[-1,0,0],[0,-1,0],[0,0,-1]]];
 B.forEach((b,i)=>{gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_CUBE_MAP_POSITIVE_X+i,t,0);use(pBake,{uSunG:[-8.2,0,.02],uX:b[0],uY:b[1],uZ:b[2]});draw(QUAD)});gl.deleteFramebuffer(F);return t}
// كرات الكواكب (لوحة تواجه الكاميرا + تقاطع شعاع)
const BVS=`layout(location=0) in vec3 aP;uniform vec3 uC;uniform float uR0,uPad;out vec3 vW;out vec2 vU;void main(){vec3 f=normalize(uC-uCam);vec3 r=normalize(cross(f,normalize(uU)));vec3 u=cross(r,f);vU=aP.xy*uPad;vW=uC+(r*aP.x+u*aP.y)*uR0*uPad;gl_Position=uVP*vec4(vW,1);}`;
const pBall=prog('ball',BVS,`in vec3 vW;in vec2 vU;out vec4 o;uniform vec3 uC,uSun,uAx;uniform float uR0,uPad;uniform int uK;
float cr(vec3 p,float s){vec3 q=p*s,i=floor(q),f=fract(q);float h=0.;for(int k=0;k<8;k++){vec3 g=vec3(k&1,(k>>1)&1,k>>2);vec3 r=h33(i+g);float d=length(g+(r-.5)*.5-f)/(.24+.42*r.x);h+=smoothstep(1.15,.98,d)*smoothstep(.6,1.,d)*.5-smoothstep(.95,.3,d)*.5;}return h;}
vec3 surf(vec3 n,out float bump){bump=0.;float y=n.y;float a=fbm3(n*.35),b=fbm3(n*1.1+.4);
 if(uK==0){bump=cr(n,5.)+cr(n,13.)*.5;return vec3(.42,.37,.33)*(.6+a*.7)+bump*.05;}
 if(uK==1){float s=fbm3(vec3(n.x*.3+y*.25,y*1.4,n.z*.3)+a*.2);return mix(vec3(.78,.58,.32),vec3(1.,.9,.68),smoothstep(.3,.7,s));}
 if(uK==3){float s=smoothstep(.42,.62,b*.6+a*.4);bump=(b-.5)*2.;vec3 c=mix(vec3(.78,.36,.18),vec3(.36,.17,.11),s);return mix(c,vec3(.95),smoothstep(.9,.95,abs(y)+b*.05));}
 if(uK==4){float w=(fbm3(n*vec3(.5,2.,.5)+vec3(uT*.002,0,0))-.5)*.16;float l=y+w*.5;float s=sin(l*21.)*.5+.5,t=sin(l*47.+2.)*.5+.5;vec3 c=mix(vec3(.93,.84,.7),vec3(.66,.42,.26),s*.8);c=mix(c,vec3(.98,.93,.85),t*.35);c*=.84+.32*fbm3(n*vec3(.6,5.,.6)+w*2.);
   vec2 g=vec2(atan(n.z,n.x)-1.1,y+.36)/vec2(.36,.13);float r=length(g);c=mix(c,vec3(.78,.27,.14)*(.85+.3*sin(r*9.-atan(g.y,g.x))),smoothstep(1.,.75,r));return c;}
 if(uK==5){float s=sin((y+(a-.5)*.03)*26.)*.5+.5;return mix(vec3(.93,.8,.56),vec3(.78,.62,.38),s*.55)*(.92+.16*b);}
 if(uK==6)return mix(vec3(.55,.83,.88),vec3(.72,.93,.95),smoothstep(-.5,1.,y));
 if(uK==7){float s=fbm3(vec3(n.x*.3,y*2.2,n.z*.3));return mix(vec3(.13,.27,.78),vec3(.35,.55,1.),s)+smoothstep(.7,.78,s)*.35;}
 bump=cr(n,2.6)*1.1+cr(n,6.)*.36+cr(n,14.)*.07;float m=smoothstep(.47,.6,a*.7+fbm3(n*.21+.15)*.4);return mix(vec3(.62,.6,.57),vec3(.24,.24,.25),m)*(.8+.4*b)+bump*.045;}
void main(){vec3 rd=normalize(vW-uCam),oc=uCam-uC;float b=dot(oc,rd),c=dot(oc,oc)-uR0*uR0,d=b*b-c;vec3 L=normalize(uSun-uC);
 vec4 col=vec4(0);float t=1e9;float px=length(vW-uCam)*2./uRes.y*length(uU);
 vec3 cp=oc+rd*(-b);float rr=length(cp);float cov=smoothstep(uR0+px*.7,uR0-px*.7,rr);
 vec3 ax=normalize(uAx),ex=normalize(cross(ax,vec3(.3,.1,1.))),ez=cross(ex,ax);
 if(cov>0.){t=-b-sqrt(max(d,0.));vec3 n=normalize(oc+rd*t);vec3 q=vec3(dot(n,ex),dot(n,ax),dot(n,ez));float bp;vec3 s=surf(q,bp);
  if(uK==0||uK==3||uK==8){float e=.01,b1,b2;surf(q+vec3(e,0,0),b1);surf(q+vec3(0,e,0),b2);n=normalize(n-(ex*(b1-bp)+ax*(b2-bp))*(uK==8?.42:.4)/e*.05);}
  float l=max(dot(n,L),0.);if(uK==5){float k=-dot(oc+rd*t,ax)/dot(L,ax);vec3 h=(oc+rd*t)+L*k;float hr=length(h)/uR0;if(k>0.&&hr>1.25&&hr<2.3)l*=.35;}
  col=vec4(s*(l*1.25+.006),1);if(uK!=0&&uK!=8&&uK!=3)col.rgb+=s*pow(1.-max(dot(n,-rd),0.),3.)*l*1.2;col*=cov;}
 if(uK==5){float k=-dot(oc,ax)/dot(rd,ax);vec3 h=oc+rd*k;float r=length(h)/uR0;if(k>0.&&r>1.22&&r<2.3&&(cov<.5||k<t)){float g=.5+.5*sin(r*60.)*.4+.4*(fbm3(vec3(r*3.,.2,.4))-.5);float al=smoothstep(1.22,1.3,r)*smoothstep(2.3,2.24,r)*(1.-.92*smoothstep(1.94,1.96,r)*smoothstep(2.05,2.03,r))*mix(.35,.95,smoothstep(1.4,1.6,r))*g*1.2;al=sat(al);
   float bb=dot(h,L),cc=dot(h,h)-uR0*uR0;float sh=(bb<0.&&bb*bb-cc>0.)?.06:1.;vec4 rc=vec4(vec3(.95,.83,.64)*1.5*sh*al,al);col=rc+col*(1.-rc.a);}}
 if(col.a<.002)discard;o=col*uFade;}`);
const pSun=prog('sun',BVS,`in vec2 vU;in vec3 vW;out vec4 o;uniform float uPad;uniform vec3 uTintS;void main(){float r=length(vU);vec3 c=vec3(0);if(r<1.02){float z=sqrt(max(1.-r*r,0.));vec3 n=vec3(vU,z);float g=texture(uN3,n*.9+uT*.004).b*.6+texture(uN3,n*2.3-uT*.006).r*.6;float sp=smoothstep(.33,.25,fbm3(n*.4+.2));c=mix(vec3(1.,.36,.07),vec3(1.,.8,.42),g)*(.5+g)*(5.5*(.35+.65*z))*(1.-sp*.7)*smoothstep(1.02,.98,r);}
 float a=atan(vU.y,vU.x);float st=fbm3(vec3(cos(a),sin(a),uT*.02)*.35);float k=max(r-1.,0.);float cor=exp(-k*3.2)*(.6+st)*1.1*step(.98,r)+.16/(1.+k*k*3.)*(.5+st*.9);cor*=smoothstep(uPad,uPad*.4,r);c+=vec3(1.,.62,.3)*cor;o=vec4(c*uTintS*uFade,0);}`);
const pOrb=prog('orbit',`layout(location=0) in vec3 aP;uniform vec3 uC,uE1,uE2;uniform float uRad,uPh,uWd;out float vA;out float vS;vec4 pj(float t){return uVP*vec4(uC+(uE1*cos(t)+uE2*sin(t))*uRad,1);}
void main(){float t=aP.x*6.2831853+uPh;vec4 a=pj(t),b=pj(t+.012);vec2 s=(a.w<.01||b.w<.01)?vec2(1,0):normalize((b.xy/b.w-a.xy/a.w)*uRes+1e-6);vec2 n=vec2(-s.y,s.x)*aP.y*uWd/uRes;a.xy+=n*a.w;gl_Position=a;vA=aP.x;vS=aP.y;}`,
`in float vA,vS;out vec4 o;uniform vec3 uCol;void main(){float k=.18+.95*pow(vA,3.);o=vec4(uCol*k*smoothstep(1.,.2,abs(vS))*uFade,0);}`);
const ORB=(()=>{const p=[];for(let i=0;i<=360;i++)p.push(i/360,-1,0,i/360,1,0);return mesh({p:new Float32Array(p),mode:gl.TRIANGLE_STRIP})})();
// [النوع، البعد AU، الحجم النسبي، الطور، ميل المحور، لون المدار]
const PLAN=[[0,.387,.42,2.2,.03,[.5,.45,.4]],[1,.723,.72,3.9,.05,[.7,.55,.3]],[3,1.524,.56,.95,.44,[.8,.35,.2]],[4,5.2,2.3,2.75,.05,[.65,.5,.35]],[5,9.58,1.9,5.2,.47,[.7,.6,.4]],[6,19.2,1.35,.35,1.7,[.35,.6,.65]],[7,30.05,1.3,3.6,.49,[.25,.4,.85]]];
const Space={ga:0,th:0,init(){this.S=makeStars();this.sky=bakeSky()},
 tick(dt,L){this.ga+=dt*.012*sstep(19.6,20.6,L);if(L<19.6)this.ga*=Math.exp(-Math.min(dt,.1)*.5);this.th+=dt*.05*sstep(10.7,11.5,L)},
 sunInfo(D,L){const w=sstep(10.6,11.9,L);const t=((this.th+Math.PI)%TAU+TAU)%TAU-Math.PI;const A=t*w;const s=V.rot(SUN0,ECL,A);return{A,dir:s,pos:V.mul(s,AU/D)}},
 galOff(D){return V.mul(V.rot(GAL.x,GAL.n,this.ga),8.2*KPC/D)},
 drawBack(c){const{L,D}=c,S=this.S,G=galBasis(this.ga),I=galBasis(0);
  const live=sstep(18.2,18.9,L);gl.disable(gl.DEPTH_TEST);gl.depthMask(false);
  if(live>0){gl.disable(gl.BLEND);use(pGal,{uG:G,uSunG:[-8.2,0,.02],uKpc:KPC/D,uFade:live});draw(QUAD)}
  if(live<1){mode.add(false);use(pSky,{uG:I,uSky:this.sky,uFade:(1-live)*c.skyK});draw(QUAD)}
  mode.add(false);const H=c.H/1080;
  const gs=sstep(18.6,19.6,L);if(gs>0){use(pPts,{uG:G,uOff:[0,0,0],uSc:KPC/D,uPx:.0011*c.H,uMin:.75*H,uMax:2.6*H,uInf:0,uTw:0,uNear:.05,uFade:gs*.62});draw(S.gal)}
  const inf=1-sstep(17.2,18.4,L);if(inf>0){use(pPts,{uG:I,uOff:[0,0,0],uSc:1,uPx:1.05*H,uMin:.8*H,uMax:3*H,uInf:1,uTw:c.tw,uFade:inf*c.skyK});draw(S.inf)}
  for(let k=0;k<6;k++){const e=19.9-k*.62,s=Math.pow(10,e-L);const f=sstep(.25,1.2,s)*(1-sstep(14,46,s));if(f<=0)continue;use(pPts,{uG:galBasis(k*1.7),uOff:[0,0,0],uSc:s,uPx:.0032*c.H,uMin:.75*H,uMax:4.5*H,uInf:0,uTw:0,uNear:.06,uFade:f});draw(S.box)}
 },
 drawSolar(c){const{L,D}=c,S=this.S,H=c.H/1080;if(L<9.2||L>18.8)return;const si=this.sunInfo(D,L),e1=V.mul(SUN0,-1),e2=V.cross(ECL,e1),E=m3(e1,e2,ECL);
  mode.add(true);const oo=band(L,17,16,14.6,13.9);if(oo>0){use(pPts,{uG:E,uOff:si.pos,uSc:9e15/D,uPx:.0016*c.H,uMin:.75*H,uMax:2*H,uInf:0,uTw:0,uNear:.05,uFade:oo});draw(S.oort)}
  const fo=band(L,14.1,13.3,10.7,10.1);
  if(fo>0){const ph=this.th,rot=a=>{const c1=Math.cos(a),s1=Math.sin(a);return m3(V.add(V.mul(e1,c1),V.mul(e2,s1)),V.add(V.mul(e1,-s1),V.mul(e2,c1)),ECL)};
   const base=a=>ph*Math.pow(a,-1.5)-ph+si.A;
   use(pPts,{uG:rot(base(2.7)),uOff:si.pos,uSc:AU/D,uPx:.012*c.H,uMin:.7*H,uMax:1.7*H,uInf:0,uTw:0,uNear:.05,uFade:fo});draw(S.belt);use(pPts,{uG:rot(base(42)),uOff:si.pos,uSc:AU/D,uPx:.1*c.H,uMin:.7*H,uMax:1.7*H,uInf:0,uTw:0,uNear:.05,uFade:fo*.8});draw(S.kuiper);
   const orb=(a,p,col)=>{use(pOrb,{uC:si.pos,uE1:e1,uE2:e2,uRad:a*AU/D,uPh:p,uWd:3.4*H,uCol:col,uFade:fo});draw(ORB)};
   for(const[,a,,p0,,col]of PLAN)orb(a,p0+base(a),col);orb(1,si.A,[.3,.6,1.1]);
   for(const[k,a,rs,p0,tl]of PLAN){const f=p0+base(a),pos=V.add(si.pos,V.mul(V.add(V.mul(e1,Math.cos(f)),V.mul(e2,Math.sin(f))),a*AU/D));const r=Math.min(rs*.0074*V.len(V.sub(c.cam,pos)),a*AU*.22/D);
    if(V.dot(V.sub(c.cam,pos),c.F)>0)continue;mode.alpha(true);use(pBall,{uC:pos,uR0:r,uPad:k===5?2.5:1.12,uK:k,uSun:si.pos,uAx:V.rot(ECL,e1,tl),uFade:fo});draw(QUAD)}}
  mode.add(true);const far=sstep(14,17,L),rs=Math.max(6.96e8/D,Math.min(.021*(1-far*.86),.2*AU/D));
  use(pSun,{uC:si.pos,uR0:rs,uPad:9,uTintS:[1,1,1],uFade:(1-sstep(17.6,18.7,L))*sstep(9.2,9.9,L)});draw(QUAD)},
 drawMoon(c){const{L,D}=c;const f=band(L,9.6,9.1,7.9,7.6);if(f<=0)return;const p=V.mul(this.moonDir,3.844e8/D);if(V.dot(V.sub(p,c.cam),c.F)<0)return;mode.alpha(true);use(pBall,{uC:p,uR0:Math.max(1.737e6/D,.0022),uPad:1.12,uK:8,uSun:V.mul(SUN0,AU/D),uAx:[0,1,.1],uFade:f});draw(QUAD)}
};
