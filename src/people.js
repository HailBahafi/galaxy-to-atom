// ---------- الشخص الذي يلوّح: ضوء رئيسي من عمود الإنارة، وتعبئة من المحلات، وحافة من السيارات خلفه ----------
const pHero=prog('hero',WM+`layout(location=0) in vec3 aP;layout(location=1) in vec3 aN;layout(location=2) in vec4 aA;layout(location=7) in vec4 aB;uniform float uWave,uPart;uniform vec3 uEl;out vec3 vP,vN,vL;out vec4 vA,vB;
void main(){vec3 q=aP,n=aN;vL=aP;vA=aA;vB=aB;
 if(uPart>1.5){vec2 d=q.xy-uEl.xy;float c=cos(uWave),s=sin(uWave);q.xy=uEl.xy+vec2(c*d.x-s*d.y,s*d.x+c*d.y);n.xy=vec2(c*n.x-s*n.y,s*n.x+c*n.y);}
 else{q.z+=sin(uT*1.4)*.003*smoothstep(.9,1.25,q.y);float h=smoothstep(1.44,1.56,q.y),y=sin(uT*.43)*.05*h,r=sin(uT*.61+1.)*.022*h;q.y-=1.5;q.xz+=vec2(q.z,-q.x)*y;n.xz+=vec2(n.z,-n.x)*y;q.xy+=vec2(-q.y,q.x)*r;q.y+=1.5;q.x+=sin(uT*.7)*.004*smoothstep(1.3,1.7,q.y);}
 vP=q+vec3(${HB[0]},0.,${HB[1]});vN=n;gl_Position=toClip(vP);}`.replace(/\$\{HB\[(\d)\]\}/g,(_,i)=>HB[i].toFixed(3)),
LIT+FIGF+`in vec3 vP,vN,vL;in vec4 vA,vB;out vec4 o;uniform float uPart,uBlink;uniform vec3 uKey,uShop;
float gs(vec2 d){return exp(-dot(d,d));}
vec3 face(vec3 p,float fw,inout vec3 N,inout float gl,inout float wet){float ax=abs(p.x);vec3 a=vec3(.5,.315,.215);float n1=texture(uN3,p*9.).r,n2=texture(uN3,p*31.).a,n3=texture(uN3,p*88.).b;
 a*=.86+.28*n1;a=mix(a,vec3(.6,.27,.185),.42*gs((p.xy-vec2(0.,1.607))/vec2(.017,.013))*smoothstep(.09,.105,p.z));a=mix(a,vec3(.57,.275,.2),.34*gs(vec2(ax-.044,p.y-1.608)/vec2(.019,.015)));a=mix(a,vec3(.4,.225,.15),.3*smoothstep(1.665,1.7,p.y));
 a*=1.-.26*gs(vec2(ax-.031,p.y-1.6262)/vec2(.014,.0048));a*=1.-.2*gs(vec2(ax-.016,p.y-1.65)/vec2(.006,.012));a*=.94+.12*n2;
 float b0=1.5925-ax*.1+max(ax-.03,0.)*1.36,ym=1.5762+p.x*p.x*9.;
 // الشفتان
 float up=ym+.0058*(1.-sq(min(ax/.0245,1.)))*(1.-.26*exp(-ax*ax/.00002)),dn=ym-.0082*(1.-sq(min(ax/.0215,1.)));float lip=smoothstep(-fw*.5,.0012+fw*.5,min(up-p.y,p.y-dn))*step(.055,p.z);
 // اللحية: قصيرة مشذبة، حدودها شعيرات لا خط مستقيم
 float hr=texture(uN3,vec3(p.x*60.+p.y*18.,p.y*21.,p.z*60.)).g,hq=texture(uN3,vec3(p.x*140.,p.y*38.,p.z*140.)).a,bd=smoothstep(.0045,-.0055,p.y-b0+(hr-.5)*.013+(hq-.5)*.006);
 bd*=1.-.8*smoothstep(.0035,.0015,abs(p.y-dn+.0042))*smoothstep(.022,.012,ax)*smoothstep(.004,.008,ax);bd*=1.-lip;bd*=smoothstep(1.514,1.528,p.y+(.07-p.z)*.12+(hr-.5)*.01);bd=max(bd,.35*smoothstep(1.505,1.52,p.y)*smoothstep(.013,-.004,p.y-b0)*(1.-lip));
 a=mix(a,vec3(.36,.135,.105)*(.85+.3*n2),lip*.8);a*=1.-.8*smoothstep(.0014+fw*.5,.0003,abs(p.y-ym))*smoothstep(.0265,.022,ax)*step(.055,p.z);
 a=mix(a,vec3(.03,.0205,.0155)*(.55+1.*hq),bd*.94);gl=mix(gl,.25,bd);N=normalize(N+(vec3(hq,hr,n3)-.5)*bd*.9*smoothstep(.0028,.0008,fw));
 // الحاجبان
 vec2 e=vec2(ax-.0318,p.y-1.6405);float bx=(e.x+.0175)/.043,by=.0168+.0052*sin(clamp(bx,0.,1.)*2.2)-.0035*bx*bx,bt=mix(.0056,.0022,clamp(bx,0.,1.));float br=smoothstep(bt+fw*.4,bt*.35,abs(e.y-by)+(hr-.5)*.0032)*smoothstep(-.05,.1,bx)*smoothstep(1.06,.86,bx)*step(.03,p.z);a=mix(a,vec3(.03,.02,.0145)*(.6+.9*hq),br*.9);gl*=1.-br*.7;
 // العينان: صلبة مظللة تحت الجفن، قزحية تتبع الكاميرا، ورمشة كل بضع ثوان
 if(p.z>.045&&abs(e.x)<.02&&abs(e.y)<.016){vec3 cd=normalize(uCam*uD-vec3(${HB[0]},.12,${HB[1]}));e.y-=e.x*.07;float x2=e.x/.0152;float u=.0056*(1.-pow(abs(x2+.07),2.4)),l=-.0044*(1.-sq(abs(x2)));u=mix(u,l+.0003,uBlink);
  float op=min(u-e.y,e.y-l),ew=smoothstep(-fw*.35,fw*.35+.0002,op);vec2 ic=vec2(cd.x*sign(p.x),cd.y)*.0075+vec2(0.,.0004);float r=length(e-ic),ir=smoothstep(.0066+fw*.4,.006,r);
  vec3 ec=vec3(.6,.555,.515)*(1.-.5*smoothstep(.004,.0145,abs(e.x)));ec=mix(ec,vec3(.55,.3,.26),.35*smoothstep(.009,.0145,-e.x));vec3 iris=mix(vec3(.085,.035,.014),vec3(.02,.009,.005),smoothstep(.0026,.0056,r))*(.8+.5*texture(uN3,vec3(atan(e.y-ic.y,e.x-ic.x)*1.2,r*30.,.4)).g);iris=mix(iris,vec3(.004),smoothstep(.0024+fw*.3,.002,r));ec=mix(ec,iris,ir);
  ec*=1.-.62*smoothstep(.0042,0.,u-e.y);vec2 cl=vec2(e.x*sign(p.x),e.y)-vec2(ic.x*sign(p.x),ic.y)-vec2(.0018,.0024);ec+=vec3(1.,.93,.82)*1.5*smoothstep(.0013+fw*.3,.0006,length(cl));ec+=vec3(1.,.75,.6)*.22*smoothstep(.0012+fw*.3,.0004,length(cl+vec2(.0046,.0036)));
  float lash=smoothstep(.0014+fw*.4,.0002,abs(e.y-u-.0003))*smoothstep(.0165,.0145,abs(e.x))*mix(.75,1.,smoothstep(-.01,.012,e.x));a*=1.-.45*smoothstep(.0017+fw*.4,.0004,abs(e.y-u-.0043+.12*e.x*step(0.,e.x)))*smoothstep(.0165,.012,abs(e.x));
  a=mix(a,ec,ew);wet=max(wet,ew);a=mix(a,vec3(.02,.013,.01),lash*.95);a=mix(a,vec3(.32,.15,.11),.5*smoothstep(.0012+fw*.3,.0003,abs(e.y-l+.0004))*smoothstep(.0155,.013,abs(e.x))*(1.-uBlink));}
 a*=1.-.75*gs(vec2(ax-.0063,p.y-1.5975)/vec2(.0032,.0021))*step(.09,p.z);return a;}
void main(){vec3 N=normalize(vN),p=vL,V_=-normalize((vP-vec3(0,H0,0))/uD-uCam);float d=length(vP-vec3(0,H0,0)-uCam*uD),sp;vec3 m=smoothstep(.35,.65,vA.yzw);float skin=m.x,hc=m.y*(1.-m.x),blk=m.z,fab=(1.-m.x)*(1.-m.y)*(1.-m.z),fw=max(length(fwidth(p))*.6,.00015),gl=1.,wet=0.;
 vec3 a=vec3(.69,.672,.64);float cv=0.;
 // قماش الثوب: تجاعيد دقيقة فوق الطيات المنحوتة
 if(fab>.01){float arm=uPart>1.5?1.:vB.w,s=.37,e=max(.004,fw*1.4),k=smoothstep(.03,.006,fw)*fab;float h0=cloth(p,s,0.)*(1.-arm);vec3 g=(vec3(cloth(p+vec3(e,0,0),s,0.),cloth(p+vec3(0,e,0),s,0.),cloth(p+vec3(0,0,e),s,0.))*(1.-arm)-h0)/e;
  vec3 q=vec3(vB.z*4.2,p.z*3.1+p.x*2.,p.x*1.7);float c0=texture(uN3,q).r;c0=1.-abs(c0*2.-1.);vec3 q2=p*vec3(5.,11.,5.);vec3 w=vec3(texture(uN3,q2).r,texture(uN3,q2+.31).g,texture(uN3,q2*.6+.62).r)-.5;N=normalize(N-(g-N*dot(g,N))*.55*k+w*(.16+.3*arm*c0*c0)*k);cv=mix(clamp((.02-h0)*8.,-.08,.2),.1-.2*c0*c0,arm)*k;
  if(uPart<.5&&p.z>0.){float y=p.y,pl=smoothstep(.0016+fw,.0006,abs(p.x-.017))*step(.95,y)*step(y,1.455);a*=1.-.3*pl;a*=1.-.12*smoothstep(.0012+fw,.0004,abs(p.x+.017))*step(.95,y)*step(y,1.455);float pk=max(abs(p.x-.092)-.04,abs(y-1.235)-.048),st=smoothstep(.0014+fw,.0005,abs(pk));a*=1.-.24*st-.1*smoothstep(.0011+fw,.0004,abs(pk+.006))*step(pk,0.)-.2*smoothstep(.002+fw,.0008,abs(y-1.268))*step(pk,0.);}
  if(uPart>.5&&uPart<1.5&&p.z>.03){a*=1.-.35*smoothstep(.0013+fw,.0005,abs(p.x-.012));a=mix(a,vec3(.8,.79,.76),smoothstep(.0052+fw*.5,.0044,length(vec2(p.x+.001,p.y+.16*p.z-1.476))));}}
 // الشماغ
 if(hc>.01){vec2 u=vec2(vB.z,p.y+p.z*.25);if(p.y>1.7)u=mix(u,p.xz,smoothstep(1.7,1.725,p.y));u+=(vec2(texture(uN3,p*4.).r,texture(uN3,p*4.+.4).g)-.5)*.01;float pt=shemP(u,fw);vec3 r=mix(vec3(.79,.76,.71),vec3(.5,.028,.03),pt);r*=.9+.2*texture(uN3,p*70.).a;a=mix(a,r,hc);vec3 w=vec3(texture(uN3,p*6.).r,texture(uN3,p*6.+.3).g,texture(uN3,p*6.+.6).r)-.5;N=normalize(N+w*.3*hc);}
 a=mix(a,vec3(.0135,.0125,.013),blk);if(blk>.5&&p.y>1.){float t=atan(p.x,p.z+.012)*34.+p.y*900.;N=normalize(N+vec3(0.,sin(t)*.35,cos(t)*.2)*smoothstep(.003,.0008,fw));}
 if(skin>.01){vec3 s=vec3(.5,.315,.215);if(uPart>.5&&uPart<1.5){vec3 n2=N;s=face(p,fw,n2,gl,wet);N=normalize(mix(N,n2,skin));}else s*=.9+.2*texture(uN3,p*30.).r;a=mix(a,s,skin);}
 float ao=mix(.3,1.,vA.x),k1=vB.x,k2=vB.y,nk=dot(N,uKey),ns=dot(N,uShop),nv=max(dot(N,V_),0.);vec3 wr=mix(vec3(.16),vec3(.34,.17,.11),skin);
 vec3 L=vec3(1.,.83,.63)*.98*max((vec3(nk)+wr)/(1.+wr),0.)*mix(.08,1.,k1)+vec3(1.,.8,.62)*.27*max((ns+.5)/1.5,0.)*mix(.3,1.,k2)+amb(N)*1.2*ao+shopL(vP,N)*.35*ao;
 L+=vec3(1.,.93,.84)*smoothstep(.35,.95,1.-nv)*(max(dot(N,normalize(vec3(.72,.12,-.68))),0.)*.95+max(dot(N,normalize(vec3(-.3,.75,-.6))),0.)*.6)*mix(.5,1.,ao);
 vec3 c=a*L*mix(.62,1.,ao)*(1.-cv);
 vec3 h=normalize(uKey+V_);float nh=max(dot(N,h),0.);c+=skin*(1.-wet)*gl*vec3(1.,.9,.78)*(pow(nh,28.)*.055+pow(nh,7.)*.022)*k1*ao;c+=wet*vec3(1.,.95,.88)*pow(nh,160.)*.5;c+=blk*vec3(1.,.86,.7)*pow(nh,24.)*.09*k1;c+=skin*(1.-wet)*vec3(.3,.045,.02)*pow(1.-nv,2.2)*.2*ao;c+=fab*vec3(1.,.9,.78)*pow(1.-nv,4.)*.05;
 o=vec4(haze(c,vP,-V_,d),1);}`.replace(/\$\{HB\[(\d)\]\}/g,(_,i)=>HB[i].toFixed(3)));
const BLANK={p:new Float32Array(9),n:new Float32Array(9),a:new Float32Array(12),i:new Uint32Array(3)}; // مكان مؤقت حتى يجهز الشكل
const People={wave:0,ok:false,all:null,pos:[],
 build(){Crowd.build();const H=HAND;for(const k of['hero','bust','face','slv'])this[k]=mesh(BLANK);this.hand=mesh(BLANK);this.J=new Float32Array(H.J.flat());this.Jd=new Float32Array(H.D.flat());this.elW=[HERO.el[0]+HB[0],HERO.el[1]-1.52,0];
  const u={uWave:0,uEl:HERO.el,uKey:HK,uShop:HS,uBlink:0},put=(n,f)=>Jobs.P[n].then(g=>this.warm(...f(g)));
  return this.all=Promise.all([CityStage.art(),...Object.keys(KIND).map(t=>put(t,g=>[Crowd.put(t,g),pFig,{uK:KIND[t]}])),...['hero','bust','face','slv'].map((k,i)=>put(k,g=>[this[k]=mesh(g),pHero,{...u,uPart:[0,1,1,2][i]}])),
   put('hand',g=>[this.hand=mesh(g),pHand,{uWave:0,uEl:this.elW,uJ:this.J,uJd:this.Jd,uPulse:0,uFade:1}])]).then(()=>{this.ok=true;ST.people=performance.now()|0})},
 // رسمة في بكسل واحد حتى لا تتقطع الحركة أول مرة يظهر فيها الشكل
 warm(m,p,u){if(!GLOB.uVP||!POST.w)return;gl.bindFramebuffer(gl.FRAMEBUFFER,POST.msf||POST.scene);gl.viewport(0,0,1,1);mode.opaque();use(p,u);draw(m)},

 move(S){this.pos.length=0;Crowd.move(S,this.pos);this.pos.push([HB[0],HB[1]])},
 figures(c){const w=sstep(.28,.75,c.L)*Math.sin(c.T*3.6)*.15*(.55+.45*Math.sin(c.T*.6));this.wave=w;mode.opaque();Crowd.draw();const b=(c.T+.6)%4.3,u={uWave:w,uEl:HERO.el,uKey:HK,uShop:HS,uBlink:b<.17?Math.sin(b/.17*Math.PI):0,uPart:0};use(pHero,u);draw(this.hero);use(pHero,{...u,uPart:1});draw(this.bust);draw(this.face);use(pHero,{...u,uPart:2});draw(this.slv)},
 draw(c){this.figures(c);if(c.L>-1.6)this.drawHand(c,1)},
 drawHand(c,f){f<1?mode.alpha(true):mode.opaque();use(pHand,{uWave:this.wave,uEl:this.elW,uJ:this.J,uJd:this.Jd,uPulse:pulse(c.S),uFade:f});draw(this.hand)}
};
const pulse=t=>{const x=(t*1.12)%1;return Math.exp(-Math.pow((x-.12)/.06,2))+.55*Math.exp(-Math.pow((x-.36)/.07,2))};

