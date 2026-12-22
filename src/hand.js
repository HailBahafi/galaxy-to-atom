// ---------- اليد: بصمة ومسام وخطوط الكف ----------
// بصمة وجلد: vF بالمتر من سطح الإصبع
const pHand=prog('hand',`layout(location=0) in vec3 aP;layout(location=1) in vec3 aN;layout(location=2) in vec4 aA;uniform float uWave;uniform vec3 uEl;out vec3 vF,vN,vC;out float vAo;
void main(){vec3 q=aP,n=aN;vF=aP;vC=aA.yzw;vAo=aA.x;if(uWave!=0.){vec2 d=q.xy-uEl.xy;float c=cos(uWave),s=sin(uWave);q.xy=uEl.xy+vec2(c*d.x-s*d.y,s*d.x+c*d.y);n.xy=vec2(c*n.x-s*n.y,s*n.x+c*n.y);}vN=n;gl_Position=uVP*vec4(q/uD,1);}`,
LIT+`in vec3 vF,vN,vC;in float vAo;out vec4 o;uniform vec3 uJ[14],uJd[14];uniform float uPulse;
float rid(vec2 q,out float cr){vec2 w=vec2(texture(uN3,vec3(q*.045,.2)).r,texture(uN3,vec3(q*.045,.7)).g)-.5;q+=w*1.1+(vec2(texture(uN3,vec3(q*.21,.4)).r,texture(uN3,vec3(q*.21,.9)).g)-.5)*.16;vec2 c=q-vec2(.55,.9);float r=length(vec2(c.x,c.y*(c.y>0.?.74:1.12)));float an=atan(c.y,c.x);float ph=r/.46+an/6.2831853*step(r,99.);
 float h=.5+.5*cos(6.2831853*ph);h=smoothstep(.1,.72,h);h*=.82+.3*texture(uN3,vec3(q*.33,.1)).r;float kr=floor(ph+.5),rr=max((kr-an/6.2831853)*.46,.2);float s=an*rr/.52;float po=length(vec2((fract(s+kr*.37)-.5)*.52,(ph-kr)*.46));cr=smoothstep(.085,.045,po)*smoothstep(.8,.3,1.-h);return h-cr*.5;}
void crz(float s,vec3 dir,float w,float k,inout vec3 g,inout float dk){float x=s/w;g+=dir*x*exp(-x*x)*k;dk+=k*(exp(-x*x*8.)+.2*exp(-x*x));}
void main(){vec3 N=normalize(vN);vec3 vP=vF+vec3(0,H0,0);vec3 V_=normalize(uCam-vF/uD);vec3 cm=vC;
 float pal=smoothstep(-.15,.5,N.z),pm=length(vF/uD-uCam)*2.*length(uU)/uRes.y*uD*1000.; // مليمتر لكل بكسل
 float n1=texture(uN3,cm*.052).r,n2=texture(uN3,cm*.19+.3).g,n3=texture(uN3,cm*3.).a,n4=texture(uN3,cm*.55+.1).r,n5=texture(uN3,cm*1.3+.6).g;
 vec3 gr=vec3(0);float dk=0.,tip=0.;
 // ثنيات المفاصل
 for(int i=0;i<14;i++){vec3 D=uJd[i],e=cm-uJ[i];float R=length(e),s=dot(e,D),f=float(i);if((i<12&&i%3==2)||i==13)tip=max(tip,smoothstep(.1,1.5,s)*smoothstep(2.9,1.7,length(e-D*1.2)));
  if(R<1.9){float w=(textureLod(uN3,cm*vec3(.3,.1,.2)+f*.17,0.).r-.5)*.34,v=smoothstep(1.9,1.2,R)*(.45+1.1*textureLod(uN3,cm*vec3(.55,.2,.4)+f*.31,0.).g)*pal;crz(s+w,D,.1,v,gr,dk);crz(s+w*1.7-.23,D,.05,.42*v,gr,dk);crz(s+w*.5+.2,D,.045,.3*v,gr,dk);if(i<12&&i%3==1){crz(s-w*1.3-.42,D,.045,.22*v,gr,dk);crz(s-w+.4,D,.04,.17*v,gr,dk);}}}
 // خطوط الكف الكبيرة ثم الصغيرة المتفرعة
 vec2 h=cm.xy;float wv=(texture(uN3,vec3(h*.1,.3)).r-.5)*.7,wf=(texture(uN3,vec3(h*.35,.6)).g-.5)*.16,vs=(.5+texture(uN3,vec3(h*.16,.8)).g)*pal;
 vec2 q1=h-vec2(3.9,2.6);crz(length(q1)-3.7+wv+wf,vec3(normalize(q1),0),.13,.85*vs*smoothstep(7.4,6.,h.y)*smoothstep(-.2,.6,3.2-h.x)*smoothstep(-.6,.6,h.y),gr,dk);
 crz(h.y-5.9+.0495*(h.x-3.)*(h.x-3.)+wv+wf,vec3(0,1,0),.12,.78*vs*smoothstep(-3.4,-2.,h.x)*smoothstep(3.4,2.8,h.x),gr,dk);crz(h.y-7.3-.025*(h.x+3.4)*(h.x+3.4)+wv*.8+wf,vec3(0,1,0),.12,.8*vs*smoothstep(-4.2,-3.,h.x)*smoothstep(1.9,1.,h.x),gr,dk);
 crz(h.y+1.1+wv+wf,vec3(0,1,0),.12,.5*vs,gr,dk);crz(h.y+1.95-wv*.8+wf,vec3(0,1,0),.09,.36*vs,gr,dk);
 float pz=pal*smoothstep(-1.,.8,h.y)*smoothstep(10.5,8.5,h.y),la=abs(texture(uN3,vec3(h*vec2(.17,.05),.35)).r-.5),lb=abs(texture(uN3,vec3(h*vec2(.06,.16)+.4,.75)).g-.5),lc=abs(texture(uN3,vec3(h*.24+.7,.15)).r-.5);
 dk+=pz*(.4*smoothstep(.016,0.,la)*smoothstep(.4,.62,n2)+.34*smoothstep(.015,0.,lb)*smoothstep(.62,.4,n2)+.15*smoothstep(.022,0.,lc));dk=min(dk,1.35)*mix(1.,.4,smoothstep(.2,.85,pm));
 // اللون: أحمر عند الأطراف والوسائد، وأفتح في وسط الكف
 vec2 e1=(h-vec2(2.5,3.6))/vec2(1.9,2.7),e2=(h-vec2(-2.4,3.4))/vec2(1.5,2.8);float mo=(exp(-dot(e1,e1))+exp(-dot(e2,e2))+.9*exp(-(h.y-8.3)*(h.y-8.3))*smoothstep(4.4,3.2,abs(h.x+.4)))*pal;
 float red=sat(.75*tip+.5*mo+1.1*(n1-.5)+.55*(n4-.5)),pale=sat(1.2*(.5-n2)+.35*(1.-mo)*pal);
 vec3 a=mix(vec3(.46,.29,.2),vec3(.69,.465,.36),pal);a=mix(a,vec3(.73,.365,.285),red*.62);a=mix(a,vec3(.77,.575,.44),pale*.3);a*=.88+.24*n5;a=mix(a,vec3(.4,.15,.1),min(dk*.42,.6));
 // البصمة
 vec2 q=vF.xy*1000.;float det=smoothstep(.2,.05,pm);float pad=smoothstep(13.,8.,length(q));float ridge=.6,po=0.;vec3 Nn=N;
 Nn=normalize(N-(gr-N*dot(gr,N))*.45);Nn=normalize(Nn+(vec3(texture(uN3,cm*.42).rg,texture(uN3,cm*.42+.37).r)-.5)*.15+(vec3(texture(uN3,cm*1.7).rg,texture(uN3,cm*1.7+.4).g)-.5)*.2*smoothstep(.7,.12,pm));
 if(det>0.&&pal>.1){float e=max(.018,pm*.7),p2;ridge=rid(q,po);float rx=rid(q+vec2(e,0),p2),ry=rid(q+vec2(0,e),p2);vec2 g=vec2(rx-ridge,ry-ridge)/e;Nn=normalize(Nn-vec3(g*.09,0.)*det*mix(.35,1.,pad)*pal);a*=mix(1.,.72+.36*ridge,det);a=mix(a,vec3(.42,.15,.11),(1.-ridge)*.35*det);}
 float sp;vec3 L=lamps(vP,Nn,V_,34.,sp);vec3 k=normalize(vec3(-.62,.5,.62));float cl=smoothstep(-.6,-1.6,uL);float cd=smoothstep(.022,.005,pm)*pal;if(cd>0.){float cs=texture(uN3,cm*44.).b;vec2 cg=vec2(texture(uN3,(cm+vec3(.0012,0,0))*44.).b,texture(uN3,(cm+vec3(0,.0012,0))*44.).b)-cs;Nn=normalize(Nn-vec3(cg,0)*.5*cd);a*=1.-.2*cd*smoothstep(.62,.3,cs);a*=mix(1.,.8+.4*texture(uN3,cm*7.).r,cd);}a*=mix(vec3(1.),vec3(.98,.86,.8),cl);float nd=dot(Nn,k);vec3 wr=max((vec3(nd)+vec3(.55,.24,.16))/(1.+vec3(.55,.24,.16)),0.);
 vec3 lt=L*.7+amb(Nn)*1.6+shopL(vP,Nn)+vec3(1.,.9,.79)*wr*mix(.62,1.05,cl);
 vec3 c=a*lt*mix(.25,1.,vAo)*(1.-min(dk,1.)*.22);
 float ed=pow(1.-max(dot(N,V_),0.),2.4);c+=vec3(.75,.14,.05)*ed*.24*(.8+.2*uPulse);c+=vec3(1.,.68,.42)*pow(1.-max(dot(N,V_),0.),4.)*.28;
 vec3 hv=normalize(k+V_);float nh=max(dot(Nn,hv),0.),gl=pow(nh,70.)*.2+pow(nh,16.)*.055;c+=vec3(1.,.95,.9)*gl*mix(.8,1.25,cl)*(.35+.65*ridge)*(.35+1.3*n5*(.5+n2))*(1.-.6*min(dk,1.))+sp*.01;
 // قطرات عرق دقيقة على المسام
 if(det>0.)c+=vec3(1.,.95,.9)*po*det*pad*pow(max(dot(normalize(N+vec3((n3-.5)*.3)),hv),0.),30.)*.5;
 // عند العبور: يضيء الجلد من الداخل
 float in_=smoothstep(-2.35,-3.1,uL);c=mix(c,c*vec3(1.1,.45,.35)+vec3(.62,.07,.03)*(.55+.45*uPulse)*(.4+.6*ridge),in_*.85);
 o=vec4(c*uFade,uFade);}`);
