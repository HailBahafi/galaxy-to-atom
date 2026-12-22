// ---------- قطع الشارع المجسمة: كرانيش وشرفات ومكيفات ومظلات ولوحات بارزة ومقاعد وموقف حافلة ----------
const pKit=prog('kit',WM+`layout(location=0) in vec3 aP;layout(location=1) in vec3 aN;layout(location=2) in vec4 aA;layout(location=3) in vec4 iA;layout(location=4) in vec4 iB;out vec3 vP,vN,vL;out vec4 vA;flat out float vS;
void main(){float c=cos(iA.w),s=sin(iA.w);vec3 q=aP*iB.xyz,n=normalize(aN/iB.xyz);vL=q;q.xz=vec2(c*q.x+s*q.z,-s*q.x+c*q.z);n.xz=vec2(c*n.x+s*n.z,-s*n.x+c*n.z);vP=q+iA.xyz;vN=n;vA=aA;vS=iB.w;gl_Position=toClip(vP);}`,
LIT+ENVF+`in vec3 vP,vN,vL;in vec4 vA;flat in float vS;out vec4 o;uniform sampler2D uSg;vec3 P3(vec3 c){return pow(c,vec3(2.2));}
void main(){vec3 N=normalize(vN),rd=normalize((vP-vec3(0,H0,0))/uD-uCam);if(dot(N,rd)>0.)N=-N;float d=length(vP-vec3(0,H0,0)-uCam*uD),m=floor(vA.x+.5),sp;vec2 uv=vA.yz;vec3 L=lamps(vP,N,-rd,40.,sp),lt=L+amb(N)*1.25+shopL(vP,N),a,c;float fw=max(length(fwidth(vP)),1e-4),nz=texture(uN3,vP*1.7).r;
 if(m<.5){float wh=h11(vS*31.),Y=max(vP.y,0.);a=wh<.4?vec3(.34,.265,.185):wh<.7?vec3(.38,.35,.31):wh<.88?vec3(.27,.2,.145):vec3(.16,.165,.18);a*=.86+.42*fbm3(vP*.06+vS*7.);c=a*(amb(N)*.5+L*.62+vec3(1.,.64,.33)*(.62*exp(-Y/7.)+.12*exp(-Y/38.))+shopL(vP,N)*.6);c*=.86+.28*nz;}
 else if(m<1.5){a=vec3(.045,.047,.05);c=a*lt+envB(vP,reflect(rd,N),4.)*.09+sp*vec3(1.,.85,.65)*.03;}
 else if(m<3.5){a=vec3(.46,.45,.42)*(.82+.3*nz);if(m>2.5){vec2 p=(uv-vec2(.36,.5))*vec2(.84,.62);float r=length(p),k=smoothstep(fw,-fw,r-.245);a*=1.-k*.88*(1.-.75*smoothstep(.35,.5,abs(fract(r/.034)-.5))*smoothstep(.012,.004,fw))*(1.-smoothstep(.05,.045,r));a*=1.-.5*step(.76,uv.x)*step(uv.x,.96)*step(.4,fract(uv.y*9.));}c=a*lt*.85;}
 else if(m<4.5){a=vec3(.27,.145,.07)*(.7+.6*texture(uN3,vL*vec3(7.,7.,.9)).a);c=a*lt+sp*.02;}
 else if(m<5.5){vec3 t=P3(texture(uSg,vec2((vS+clamp(uv.x,.01,.99))/8.,(24.+clamp(uv.y,.01,.99))/32.)).rgb);c=t*2.1+.01;}
 else if(m<6.5){vec3 t=P3(texture(uSg,vec2(uv.x,(25.+clamp(uv.y,.004,.996)*3.)/32.)).rgb);c=t*(lt+.75);}
 else if(m<7.5){vec3 t=P3(texture(uSg,vec2((vA.w+clamp(uv.x,.01,.99))/4.,(28.+clamp(uv.y,.004,.996)*4.)/32.)).rgb);c=t*(1.45+.5*smoothstep(.7,.2,length(uv-.5)));}
 else if(m<8.5){float g=texture(uN3,vP*2.9).b,h=texture(uN3,vP*6.3).a;N=normalize(N+(vec3(texture(uN3,vP*5.1).rg,texture(uN3,vP*5.1+.4).r)-.5)*2.2);a=mix(vec3(.012,.03,.008),vec3(.075,.125,.03),g*.7+h*.45);a=mix(a,vS<.5?vec3(.6,.08,.13):vec3(.62,.5,.55),step(.78,h)*step(.5,g)*step(-.5,vS)*.8);c=a*(lamps(vP,N,-rd,20.,sp)+amb(N)*1.6+shopL(vP,N))*(.45+.8*g);}
 else if(m<9.5){int k=int(vS+.5);vec3 b=k==0?vec3(.03,.13,.07):k==1?vec3(.24,.1,.035):k==2?vec3(.36,.03,.03):vec3(.5,.13,.2);float s=smoothstep(.25-fw*.6,.25+fw*.6,abs(fract(vL.z/.72)-.5));a=mix(b,vec3(.62,.57,.48),mix(s,.5,smoothstep(.2,.5,fw)));if(vA.w>.5&&uv.y>.72+.2*abs(sin(vL.z*8.727)))discard;vec3 G=shopL(vP,vec3(0,-1,0)+N*.2);c=a*(lt*.95+shT(vP.z/8.,vP.x>13.?50.:0.)*(vA.w>.5?.28:.42));}
 else if(m<10.5){a=vec3(.33,.3,.26)*(.75+.5*nz);c=a*lt;}
 else c=vec3(1.,.82,.55)*3.2;
 c=haze(c,vP,rd,d);o=vec4(c*uFade,uFade);}`);
// صندوق له مادة وإحداثيات صورة على أوجهه الرأسية
const UB=boxGeo();
const kb=(c,h,m,o={})=>{const p=[],a=[],n=UB.n;for(let i=0;i<UB.p.length;i+=3){const x=UB.p[i],y=UB.p[i+1],z=UB.p[i+2],N=[n[i],n[i+1],n[i+2]];p.push(c[0]+x*h[0],c[1]+y*h[1],c[2]+z*h[2]);const u=N[2]?(1+N[2]*x)/2:N[0]?(1-N[0]*z)/2:0;a.push(!o.on||o.on(N)?m:o.e??1,u,(1-y)/2,o.w||0)}return{p:new Float32Array(p),n,a:new Float32Array(a),i:UB.i}};
const kt=(a,b,r,m,s=8)=>{const t=tubeGeo(q=>V.mix(a,b,q),1,s);return{p:t.p.map((v,i)=>v+t.n[i]*r),n:t.n,i:t.i,tag:[m,0,0,0]}};
const bush=(c,s,k)=>{const r=rng(k),g=sphereGeo(9,6),q=xform(g,v=>{const e=s*(.82+.34*r());return[c[0]+v[0]*e,c[1]+v[1]*e*.8,c[2]+v[2]*e]});return{p:q.p,n:g.n,i:g.i,tag:[8,0,0,0]}};
// نفس دالة العشوائية التي في كرت الشاشة، حتى تقع القطع على نوافذ ومحلات الواجهة تمامًا
const H11=p=>{const f=Math.fround,q=x=>f(x-Math.floor(x));p=q(f(f(p)*f(.1031)));p=f(p*f(p+f(33.33)));p=f(p*f(p+p));return q(p)};
const Kit={M:[],
 build(C){const I={},r=rng(91),add=(k,x,y,z,ro,a,b,c,s=0)=>{const q=I[k]??=[[],[]];q[0].push(x,y,z,ro);q[1].push(a,b,c,s)},G={box:[kb([0,0,0],[1,1,1],0)]};
  G.balc=[kb([.5,-.07,0],[.5,.09,1],0),kb([.965,.44,0],[.035,.44,1],0),kb([.5,.44,.97],[.5,.44,.03],0),kb([.5,.44,-.97],[.5,.44,.03],0),kb([.965,.92,0],[.055,.035,1.015],1)];
  G.ac=[kb([.24,0,0],[.2,.31,.42],3,{on:n=>n[0]>0,e:2}),kb([.22,-.34,0],[.22,.025,.36],1)];
  G.blade=[kb([0,0,0],[.44,.44,.07],5,{on:n=>n[2]!==0}),kb([-.52,0,0],[.09,.03,.03],1)];
  {const p=[],n=[],a=[],i=[],Q=(v,N,w)=>{const b=p.length/3;v.forEach((q,k)=>{p.push(...q);n.push(...N);a.push(9,k%3?1:0,k>1?1:0,w)});i.push(b,b+1,b+2,b,b+2,b+3)};Q([[0,0,-1],[0,0,1],[1,-1,1],[1,-1,-1]],[.6,.8,0],0);Q([[1,-1,-1],[1,-1,1],[1,-1.55,1],[1,-1.55,-1]],[1,0,0],1);for(const s of[1,-1])Q([[0,0,s],[1,-1,s],[1,-1.02,s],[0,-1,s]],[0,0,s],0);G.awn=[{p:new Float32Array(p),n:new Float32Array(n),a:new Float32Array(a),i:new Uint16Array(i)}]}
  G.pot=[kb([0,.23,.6],[.66,.23,.06],10),kb([0,.23,-.6],[.66,.23,.06],10),kb([.6,.23,0],[.06,.23,.6],10),kb([-.6,.23,0],[.06,.23,.6],10)];for(let k=0;k<9;k++){const a=k*2.4,q=.24+.18*(k%3)/2;G.pot.push(bush([Math.cos(a)*q,.45,Math.sin(a)*q],.2+.05*(k%2),k+3))}
  G.bench=[];for(let k=0;k<4;k++)G.bench.push(kb([-.2+k*.13,.45,0],[.055,.022,.9],4));for(let k=0;k<3;k++)G.bench.push(kb([-.3-k*.025,.6+k*.13,0],[.018,.055,.9],4));for(const s of[-.7,.7])G.bench.push(kb([0,.21,s],[.24,.21,.03],1),kb([-.33,.62,s],[.025,.25,.03],1));
  G.bin=[kt([0,0,0],[0,.86,0],.23,1,14),kt([0,.86,0],[0,.93,0],.26,2,14),kb([0,.98,0],[.17,.02,.17],1)];
  G.bol=[kt([0,0,0],[0,.82,0],.07,1,10),kt([0,.66,0],[0,.71,0],.074,11,10),kt([0,.82,0],[0,.86,0],.078,2,10)];
  G.bus=[kb([-.55,2.52,0],[.95,.05,2.4],1),kb([-.55,2.455,0],[.8,.015,2.2],11),kb([-1.38,.42,-.3],[.2,.03,1.5],4),kb([-1.38,.2,.7],[.16,.2,.03],1),kb([-1.38,.2,-1.3],[.16,.2,.03],1),kb([-1.62,1.45,-.35],[.03,.62,1.75],7,{on:n=>n[0]>0,e:1,w:0})];for(const z of[-2.25,-.7,.85,2.25])G.bus.push(kt([-1.6,0,z],[-1.6,2.5,z],.04,1));for(const z of[-2.25,2.25])G.bus.push(kt([.25,0,z],[.25,2.5,z],.04,1));
  G.ad=[kb([0,1.42,0],[.68,1.3,.1],7,{on:n=>n[2]!==0,w:0}),kb([0,.06,0],[.72,.06,.14],1),kb([0,2.76,0],[.72,.04,.14],1)];G.ad2=[kb([0,1.42,0],[.68,1.3,.1],7,{on:n=>n[2]!==0,w:3}),kb([0,.06,0],[.72,.06,.14],1),kb([0,2.76,0],[.72,.04,.14],1)];G.bus[5]=null;
  G.gan=[kt([0,0,0],[0,7.7,0],.15,2,12),kt([0,7.4,0],[-9.6,7.4,0],.1,2),kt([0,6.2,0],[-9.6,6.2,0],.07,2),kb([-5.6,6.65,.16],[3.9,1.46,.05],6,{on:n=>n[2]>0,e:2})];for(let k=0;k<8;k++)G.gan.push(kt([-1.2*k,6.2,0],[-1.2*(k+1),7.4,0],.03,2,5));
  const f=Math.fround,fl=Math.floor,fc=x=>x-fl(x);
  for(const[s,X,a,b,h,S]of C.row){const o=-s,ro=o>0?0:Math.PI,m=(a+b)/2,W=(b-a)/2,sd=f(S),e=s<0?0:50,near=m>-420&&m<160;
   add('box',X+o*.15,5.44,m,0,.17,.12,W,sd);add('box',X+o*.18,h-.16,m,0,.22,.3,W,sd);add('box',X+o*.05,.16,m,0,.07,.17,W,sd);
   for(let k=Math.ceil((a+.3)/8);k*8<b-.3;k++)add('box',X+o*.07,1.98,k*8,0,.1,1.97,.25,sd);
   for(let k=Math.ceil(a/8);k*8+8<=b;k++){const t=H11(f(k*f(3.7)+e)),ix=fl(t*7.99);if(t>.93)continue;if(H11(k*9.1+e)<.78)add('blade',X+o*.66,4.5,k*8+(k&1?.5:7.5),ro,1,1,1,ix);const c={0:0,1:1,4:2,6:3}[ix];if(c!=null&&H11(k*5.3+e)<.62)add('awn',X,3.9,k*8+4,ro,1.35,.44,3.74,c)}
   if(!near)continue;const st=H11(f(sd*f(23.7))),ww=2.4+1.5*H11(f(sd*17)),of=fc(f(sd*9))>.5?.5:0,bal=H11(sd*41)<.55;
   for(let k=fl(-W/ww)-1;k<W/ww+1;k++){const u=(k+.5-of)*ww,p=(k-of)*ww;if(st>=.62){if(Math.abs(p)<W-.1)add('box',X+o*.1,(h+4.8)/2,m+p,0,.15,(h-5.9)/2,.13,sd);continue}if(st>=.34||Math.abs(u)>W-ww*.45)continue;
    for(let y=5.4,j=0;y+3.2<h-1.3;y+=3.45,j++){const q=r();if(bal&&(k+(j>>9))%2===0)add('balc',X,y+.05,m+u,ro,1.02,1.02,ww*.41,sd);else if(q<.32)add('ac',X,y+.42,m+u+(q<.16?.18:-.18)*ww,ro,1,1,1,sd)}}
   if(st>=.34&&st<.62)for(let y=5.4;y+3<h-1;y+=3.45)add('box',X+o*.12,y+1.16,m,0,.16,.05,W,sd)}
  for(const[x,z,k]of C.tubs)add('pot',x,0,z,k,1,1,1,k>3?1:0);
  for(let z=-372;z<150;z+=26){if(Math.abs(z+78)<18)continue;for(const[x,ro,u]of[[-4.9,0,0],[30.9,Math.PI,1]]){if(!u&&z>-8&&z<34)continue;add('bench',x,0,z+4+u*3,ro,1,1,1);add('bin',x,0,z+5.7+u*3,0,1,1,1)}}
  for(const z of[-62,-64,-66,-90,-92,-94])for(const x of[.45,25.55])add('bol',x,0,z,0,1,1,1);
  add('bus',-.35,0,-37,0,1,1,1);add('ad',-1.05,0,-40.1,0,1,1,1);add('ad2',-5.9,0,-23,0,1,1,1);add('ad2',31.4,0,-30,0,1,1,1);add('ad',31.4,0,18,0,1,1,1);add('gan',26.1,0,-44,0,1,1,1);
  for(const k in G){const q=I[k];if(q)this.M.push([k,mesh({...merge(G[k].filter(Boolean)),inst:{iA:[new Float32Array(q[0]),4],iB:[new Float32Array(q[1]),4]}})])}},
 draw(C,f,few){use(pKit,{uSg:C.sg,uFade:f});for(const[k,m]of this.M)if(!few||k==='blade'||k==='bus'||k==='ad'||k==='ad2'||k==='awn')draw(m)}};
