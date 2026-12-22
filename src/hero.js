// ---------- الشخص الذي يلوّح: وجه بدقة 2.4 ملم، شماغ وعقال وياقة، ثوب بطياته، ويد يسرى مرتخية ----------
// المواد في القناة: جلد [1,0,0]، شماغ [0,1,0]، عقال وحذاء [0,0,1]، ثوب [0,0,0]. والبيانات الإضافية: ظل العمود، ظل المحلات، موضع على الكم أو القماش
const HK=V.norm([3.6,6.6,8.4]),HS=V.norm([-.86,.2,.5]);
const heroJobs=(()=>{const S=[.176,1.393,-.012],EL=HERO.el,E2=[.226,1.118,-.034],W2=[.243,.875,.035],S1=[-.176,1.393,-.012];
 const W=table([[0,.205],[.4,.19],[.85,.174],[1.08,.161],[1.26,.172],[1.4,.158]]),D=table([[0,.166],[.4,.146],[.85,.128],[1.08,.117],[1.24,.127],[1.4,.1]]),Zc=table([[0,0],[.85,-.01],[1.08,-.002],[1.26,.008],[1.42,-.01]]);
 const wv=(x,k)=>Math.sin(x*k),fd=t=>Math.pow(.5+.5*Math.sin(t),2.4);
 // وجه: جمجمة وفك ووجنتان وحاجبان وعينان وأنف وشفتان ولحية قصيرة
 const beardY=ax=>1.5925-ax*.1+Math.max(ax-.03,0)*1.36;
 const face=(x,y,z)=>{const ax=Math.abs(x);let h=ell(x,y,z,[0,1.668,-.012],[.0755,.09,.0985]);h=smin(h,ell(x,y,z,[0,1.602,.016],[.0585,.082,.067]),.035);h=smin(h,cap(ax,y,z,[.05,1.588,.004],[.02,1.535,.062],.0215,.0175),.028);h=smin(h,ell(x,y,z,[0,1.538,.0715],[.0205,.0165,.0155]),.02);
  h=smin(h,ell(ax,y,z,[.0455,1.612,.0565],[.0215,.0165,.0195]),.026);h=smin(h,cap(ax,y,z,[.011,1.6625,.0815],[.047,1.6605,.0625],.0085,.0068),.016);h=smax(h,-ell(ax,y,z,[.0318,1.6425,.103],[.0195,.0128,.0195]),.013);
  h=smin(h,ell(x,y,z,[0,1.577,.0715],[.026,.0175,.0175]),.018);
  h=smin(h,cap(x,y,z,[0,1.654,.0855],[0,1.6125,.1045],.0062,.0078),.0115);h=smin(h,ell(x,y,z,[0,1.6072,.1065],[.0095,.0082,.0092]),.007);h=smin(h,ell(ax,y,z,[.0122,1.6045,.0945],[.0068,.0068,.0085]),.0055);h=smax(h,-ell(ax,y,z,[.0062,1.5968,.1015],[.0034,.0038,.0052]),.0022);
  h=smin(h,ell(ax,y,z,[.0318,1.6405,.0655],[.0128,.0122,.0128]),.0022);
  const ym=1.5762+x*x*9;h=smin(h,ell(x,y,z,[0,1.5812,.0868],[.0205,.0055,.0085]),.005);h=smin(h,ell(x,y,z,[0,1.5718,.0862],[.0172,.0064,.0088]),.005);h+=.0016*Math.exp(-Math.pow((y-ym)/.0013,2))*(ax<.026&&z>.06?1:0);h+=.0011*Math.exp(-Math.pow(cap(ax,y,z,[.0185,1.602,.088],[.0315,1.58,.07],.001,.001)/.004,2));
  if(y<1.65&&z>-.02){const b=sstep(1.516,1.528,y+(.07-z)*.12)*sstep(.006,-.008,y-beardY(ax))*(1-sstep(.0055,.0025,Math.abs(y-1.5755))*sstep(.026,.02,ax));h-=b*(.0042+.0011*wv(x*1.1+y*.5,410)*wv(y+x*.3,360)+.0008*wv(z-y*.4,300))}
  return smin(h,cap(x,y,z,[0,1.44,-.012],[0,1.56,.0],.054,.05),.02)};
 // الشماغ: يلتصق بالرأس حتى العقال، ثم ينسدل بطيات على الكتفين والصدر، وفوق الجبهة ثنية المرزام
 const sW=table([[1.1,.2],[1.3,.188],[1.4,.176],[1.47,.156],[1.54,.126],[1.61,.1035],[1.68,.0935]]),sD=table([[1.1,.172],[1.3,.17],[1.4,.158],[1.47,.142],[1.54,.124],[1.61,.1135],[1.68,.109]]),oX=table([[1.2,.05],[1.3,.056],[1.4,.058],[1.48,.055],[1.54,.0605],[1.6,.0665],[1.64,.063],[1.662,.0555],[1.68,.0425],[1.692,.027],[1.7,.009]]);
 const shem=(x,y,z)=>{const ax=Math.abs(x);let c=ell(x,y,z,[0,1.674,-.012],[.0935,.0885,.109]);c=smin(c,Math.max(cap(x,y,z,[0,1.7,.085],[0,1.735,.05],.0085,.006),-z),.012);
  if(y<1.705){const zc=-.012,an=Math.atan2(x,z-zc),aa=Math.abs(an),w=sW(y),d=sD(y),k=clamp((1.665-y)/.3),fo=k*(.0095*Math.sin(an*9+x*8+1.7*Math.sin(y*9+an))+.0055*Math.sin(an*17-1.5*Math.sin(y*13+2)+1)*sstep(.12,.45,k));let s=(Math.hypot(x/w,(z-zc)/d)-1)*Math.min(w,d)*.86-fo;
   const hem=lerp(lerp(x<0?1.245:1.2,1.452,sstep(.75,1.25,aa)),1.16,sstep(1.85,2.35,aa))+.006*Math.sin(an*23);s=smax(s,hem-y,.012);s=smax(s,y-1.7,.01);c=smin(c,s,.02)}
  const o=oX(y)+.0035*Math.sin(y*41+(x<0?1.3:0))*clamp((1.6-y)*6);c=smax(c,-Math.max(ax-o,.012-z),.0085);return c};
 const agal=(x,y,z)=>{const r=v=>{const yy=v+.085*(z+.012),q=Math.sqrt(Math.max(1-Math.pow((yy-1.674)/.0885,2),.08)),R=Math.hypot(x/(.0935*q),(z+.012)/(.109*q));return Math.hypot((R-1)*.1*q-.0022,y-yy)-.0066};return Math.min(r(1.7045),r(1.7172))};
 const collar=(x,y,z)=>{const yy=y+.16*z,R=(Math.hypot(x/.0665,(z+.002)/.0665)-1)*.0665;const b=Math.max(Math.abs(R)-.0032,Math.abs(yy-1.4725)-.022);return Math.hypot(Math.max(b,0),0)+Math.min(b,0)-.0014};
 // الثوب: طيات الصدر تنسحب من الإبط المرفوع، والكم يتجعد عند المرفق
 const body=(x,y,z,o)=>{const z0=Zc(y),an=Math.atan2(z-z0,x),q=clamp(y/1.15),w=W(y),dp=D(y);
  const fo=(.0135*(1-q)*(1-q*.4)+.001)*(.6*Math.sin(an*5+.7+1.5*Math.sin(y*2.1))+.42*Math.sin(an*9+2-1.3*Math.sin(y*2.9+1)));
  let b=(Math.hypot(x/w,(z-z0)/dp)-1)*Math.min(w,dp)*.88-fo;b=Math.max(b,.06-y,y-1.395);
  b=smin(b,cap(x,y,z,[-.14,1.4,-.012],[.14,1.4,-.012],.052,.052),.075);b=smin(b,cap(x,y,z,[0,1.4,-.014],[0,1.468,-.004],.08,.0665),.05);
  if(z>0&&y>.95&&y<1.42){const u=x+.15,v=1.36-y,l=Math.hypot(u,v),t=Math.atan2(v,u);b-=.0085*fd(t*11+.9*Math.sin(l*16))*sstep(.03,.1,l)*sstep(.36,.16,l)*sstep(-.1,.25,t)*sstep(1.62,1.2,t);const u2=.165-x,l2=Math.hypot(u2,v),t2=Math.atan2(v,u2);b-=.006*fd(t2*12+2+.7*Math.sin(l2*19))*sstep(.03,.09,l2)*sstep(.26,.12,l2)*sstep(.3,.6,t2)*sstep(1.62,1.25,t2)}
  let sl=9,st=0,r1=9;if(x>.1){const t=V.dot([x-S[0],y-S[1],z-S[2]],V.norm(V.sub(E2,S)));sl=smin(cap(x,y,z,S,E2,.058,.0495),cap(x,y,z,E2,W2,.0485,.043),.025);sl-=(.0075*fd(t*47+z*36+x*22)+.0045*fd(t*76-z*44+1)-.003)*sstep(.1,.2,t)*sstep(.56,.4,t);sl=Math.max(sl,.868-y);st=t}
  if(x<-.1){const t=V.dot([x-S1[0],y-S1[1],z-S1[2]],V.norm(V.sub(EL,S1)));r1=smin(cap(x,y,z,S1,EL,.058,.0505),ell(x,y,z,EL,[.051,.051,.051]),.01);r1-=(.0075*fd(t*44+z*32+.6)+.004*fd(t*73-z*38)-.003)*sstep(.08,.17,t)*sstep(.3,.24,t);if(st===0)st=t}
  const arm=Math.min(sl,r1);let c=smin(b,arm,.034);const ft=Math.max(ell(Math.abs(x),y,z,[.088,.046,.052],[.044,.046,.135]),.004-y);if(o){o.c=c;o.ft=ft;o.t=st;o.arm=sstep(.012,-.006,arm-b)}return Math.min(c,ft)};
 // ظل ناعم: خطوات قليلة باتجاه الضوء داخل شكل مبسّط للجسم كله
 const occ=(x,y,z)=>{let d=ell(x,y,z,[0,1.655,-.012],[.1,.108,.118]);d=Math.min(d,ell(x,y,z,[0,1.5,-.045],[.14,.13,.095]),cap(Math.abs(x),y,z,[.09,1.52,.06],[.1,1.25,.118],.03,.028),cap(x,y,z,S1,EL,.058,.05),cap(x,y,z,EL,[-.355,1.46,.27],.046,.044),ell(x,y,z,[-.352,1.5,.285],[.045,.08,.03]),cap(x,y,z,S,E2,.058,.049),cap(x,y,z,E2,W2,.048,.042));const w=W(y),q=D(y);return Math.min(d,Math.max((Math.hypot(x/w,(z-Zc(y))/q)-1)*Math.min(w,q)*.88+.01,y-1.39))};
 const vis=(f,p,n,d,k)=>{let t=.012,r=1;for(let i=0;i<13&&t<.62;i++){const h=f(p[0]+n[0]*.006+d[0]*t,p[1]+n[1]*.006+d[1]*t,p[2]+n[2]*.006+d[2]*t);r=Math.min(r,.5+.5*k*h/t);if(r<=0)return 0;t+=clamp(h*.9,.012,.07)}r=clamp(r);return r*r*(3-2*r)};
 const at=(f,m,uv)=>(x,y,z,n,ao)=>{const p=[x,y,z],M=m(x,y,z);return[ao,...M,vis(f,p,n,HK,7),vis(f,p,n,HS,3.2),...uv(x,y,z)]};
 const join=(a,b)=>{const J=k=>{const o=new Float32Array(a[k].length+b[k].length);o.set(a[k]);o.set(b[k],a[k].length);return o},n=a.p.length/3,i=new Uint32Array(a.i.length+b.i.length);i.set(a.i);b.i.forEach((v,k)=>i[a.i.length+k]=v+n);return{p:J('p'),n:J('n'),a:J('a'),b:J('b'),i}};
 return{
  hero(){const o={},g=polygonize(body,[-.42,-.012,-.26],[.34,1.52,.28],.0082,at(occ,(x,y,z)=>{body(x,y,z,o);return[0,0,o.ft<o.c?1:0]},()=>[o.t,o.arm]),true);
   // اليد اليسرى: نفس عظام اليد الكبيرة معكوسة، وأصابعها منثنية قليلًا كيد مرتخية
   const H=polygonize(HAND.f,[-6.2,-2,-2.4],[8.6,20.2,4.6],.3,null),bend=v=>{let[a,b,c]=v;const k=clamp((b-7)/11),t=k*k*1.05+k*.25,y0=7;if(b>y0){const l=b-y0;b=y0+l*Math.cos(t*.62);c+=l*Math.sin(t*.62)}if(a>3){const q=clamp((a-3)/5);c+=q*2.2;a-=q*1.6}return[a,b,c]},P=v=>{const[a,b,c]=bend(v);return[W2[0]+.003-c*.0094,W2[1]+.006-b*.0097,W2[2]+.006+a*.0094]};
   const p=new Float32Array(H.p.length),nn=new Float32Array(p.length),A=new Float32Array(p.length/3*4),B=new Float32Array(A.length);for(let i=0;i<p.length;i+=3){const v=[H.p[i],H.p[i+1],H.p[i+2]],n=[H.n[i],H.n[i+1],H.n[i+2]],q=P(v),e=P(V.add(v,V.mul(n,.05)));p.set(q,i);const m=V.norm(V.sub(e,q));nn.set(m,i);A.set([H.a[i/3*4],1,0,0],i/3*4);B.set([vis(occ,q,m,HK,7),vis(occ,q,m,HS,3.2),0,0],i/3*4)}
   return join(g,{p,n:nn,a:A,b:B,i:H.i})},
  bust(){const f=(x,y,z)=>Math.min(shem(x,y,z),agal(x,y,z),collar(x,y,z));return polygonize(f,[-.23,1.13,-.19],[.23,1.78,.17],.0042,at(occ,(x,y,z)=>{const a=shem(x,y,z),b=agal(x,y,z),c=collar(x,y,z),m=Math.min(a,b,c);return m===a?[0,1,0]:m===b?[0,0,1]:[0,0,0]},(x,y,z)=>[Math.atan2(x,z+.012)*Math.min(sW(y),.13),0]),true)},
  face(){const f=(x,y,z)=>Math.min(face(x,y,z),shem(x,y,z)+.002);return polygonize(face,[-.079,1.455,.0],[.079,1.725,.124],.0025,at(f,()=>[1,0,0],()=>[0,0]),true)}}})();
Object.assign(JOBS,heroJobs);
