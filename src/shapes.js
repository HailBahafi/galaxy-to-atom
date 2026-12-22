// ---------- حسابات بحتة بلا رسم: تعمل في خيوط منفصلة أثناء بدء الرحلة ----------
const SKIN_D=.00035; // نقطة التركيز تحت سطح الجلد بـ0.35 ملم
const HB=[.31,-.31]; // موضع الشخص بالنسبة للإصبع
// اليد: عظام وأصابع بالسنتيمتر، الأصل عند الرسغ
const HAND=(()=>{const F=[{m:[2.55,9.1,.25],a:5,l:[4.3,2.55,2.05],b:[3,6,5],r:[.93,.83,.77,.66]},{m:[.45,9.55,0],a:.5,l:[4.75,2.95,2.15],b:[6,9,7],r:[.96,.86,.79,.68]},{m:[-1.6,9.05,.08],a:-4.5,l:[4.4,2.75,2.1],b:[9,12,8],r:[.9,.8,.74,.64]},{m:[-3.4,8.0,.35],a:-13,l:[3.4,2.05,1.85],b:[11,13,9],r:[.78,.69,.63,.55]}];
 const J=[],D=[];const fs=F.map(f=>{const a=f.a*RAD;let b=0;const P=[f.m];let p=f.m;f.l.forEach((l,i)=>{b+=f.b[i]*RAD;const d=[Math.sin(a)*Math.cos(b),Math.cos(a)*Math.cos(b),Math.sin(b)];if(i===0){J.push(V.add(p,V.mul(d,2.15)));D.push(d)}else{J.push(p);D.push(d)}p=V.add(p,V.mul(d,l));P.push(p)});return{P,r:f.r}});
 const T=[[2,1.7,.5],[4.75,4.7,1.35],[6.25,7.35,1.75],[7.2,9.55,1.75]],tr=[1.35,1.08,.98,.78];J.push(T[1],T[2]);D.push(V.norm(V.sub(T[2],T[1])),V.norm(V.sub(T[3],T[2])));
 const PD=fs.map(q=>[0,1,2].map(k=>{const c=V.mix(q.P[k],q.P[k+1],k===2?.62:.55),s=k===2?1:.9,r=q.r[k+1];c[2]+=r*.34;return[c,[r*.78*s,k===0?1.35:.85,r*.78]]})),tc=V.mix(T[2],T[3],.55),TP=[[tc[0]-.12,tc[1],tc[2]+.3],[.72,1,.68]];
 const WR0=[0,-9,0],WR1=[0,1.3,.1];
 const mc=[[1.3,1.4,.1],[.45,1.3,0],[-.5,1.3,0],[-1.35,1.4,.1]];
 const f=(x,y,z)=>{let p=9;if(y<11.5){fs.forEach((q,i)=>{p=smin(p,cap(x,y,z,mc[i],q.P[0],1.12,1.02-(i===3?.14:0)),i?.95:.01)});p=smin(p,ell(x,y,z,[2.5,3.9,.95],[1.75,2.9,1.25]),.9);p=smin(p,ell(x,y,z,[-2.35,3.6,.75],[1.35,3.0,1.15]),.9);p=smin(p,ell(x,y,z,[-.2,8.1,.45],[3.4,1.0,.85]),.7);p=smax(p,-ell(x,y,z,[.1,5.4,2.35],[1.9,2.5,1.25]),1.1);
   p=smin(p,Math.max(cap(x*.7,y,z+.05,WR0,WR1,1.85,1.72),-6.9-y),1.5)}
  let d=p;if(y>6)for(let i=0;i<4;i++){const q=fs[i],P=q.P,r=q.r;let g=cap(x,y,z,P[0],P[1],r[0],r[1]);g=smin(g,cap(x,y,z,P[1],P[2],r[1]*.97,r[2]),.12);g=smin(g,cap(x,y,z,P[2],P[3],r[2]*.96,r[3]),.12);
   // حشوات الأصابع
   for(let k=0;k<3;k++)g=smin(g,ell(x,y,z,PD[i][k][0],PD[i][k][1]),.3);d=smin(d,g,.42)}
  if(x<-1||y<-1.6||y>12.4)return d;let g=cap(x,y,z,T[0],T[1],tr[0],tr[1]);g=smin(g,cap(x,y,z,T[1],T[2],tr[1]*.96,tr[2]),.2);g=smin(g,cap(x,y,z,T[2],T[3],tr[2]*.97,tr[3]),.15);g=smin(g,ell(x,y,z,TP[0],TP[1]),.3);d=smin(d,g,.95);return d};
 const c=V.mix(fs[0].P[2],fs[0].P[3],.6);let z=0;for(let i=0;i<60;i++){z+=Math.max(-f(c[0],c[1],c[2]+z),0)*.8;}const pad=[c[0],c[1],c[2]+z],e=.02,g=V.norm([f(pad[0]+e,pad[1],pad[2])-f(pad[0]-e,pad[1],pad[2]),f(pad[0],pad[1]+e,pad[2])-f(pad[0],pad[1]-e,pad[2]),f(pad[0],pad[1],pad[2]+e)-f(pad[0],pad[1],pad[2]-e)]);
 const ax=V.norm(V.cross(g,[0,0,1])),an=Math.acos(clamp(g[2],-1,1));const R=v=>V.rot(v,ax,an);const toW=p=>V.add(V.mul(R(V.sub(p,pad)),.01),[0,0,SKIN_D]);return{f,R,toW,J,D,pad}})();
const HERO=(()=>{const w=HAND.toW([0,-3.2,0]);return{wr:w,el:[w[0]-HB[0]-.012,1.135,w[2]-HB[1]-.13]}})();
// ---------- ضجيج ثلاثي الأبعاد متكرر ----------
function noiseData(){const N=64,n=N*N*N,d=new Uint8Array(n*4),r=rng(7),S=[0,1,2].map(()=>new Float64Array(n)),F=t=>t*t*t*(t*(t*6-15)+10),i0=new Int32Array(N),i1=new Int32Array(N),f=new Float64Array(N),u=new Float64Array(N);
 // نقاط الأخذ ثابتة على كل محور، فنحسب موضعها ومزجها مرة واحدة لكل تردد
 const add=(o,P,seed,amp)=>{const g=new Float64Array(P*P*P*3),q=rng(seed);for(let i=0;i<g.length;i+=3){let a,b,c,l;do{a=q()*2-1;b=q()*2-1;c=q()*2-1;l=a*a+b*b+c*c}while(l>1);l=Math.sqrt(l);g[i]=a/l;g[i+1]=b/l;g[i+2]=c/l}
  for(let i=0;i<N;i++){const x=i/N*P,X=x|0;i0[i]=X%P;i1[i]=(X+1)%P;f[i]=x-X;u[i]=F(x-X)}
  let k=0;for(let z=0;z<N;z++)for(let y=0;y<N;y++){const A=3*P*(i0[y]+P*i0[z]),B=3*P*(i1[y]+P*i0[z]),C=3*P*(i0[y]+P*i1[z]),D=3*P*(i1[y]+P*i1[z]),Y=f[y],Z=f[z],y1=Y-1,z1=Z-1,v=u[y],w=u[z];
   for(let x=0;x<N;x++){const p=3*i0[x],q=3*i1[x],X=f[x],x1=X-1,t=u[x];const a0=g[A+p]*X+g[A+p+1]*Y+g[A+p+2]*Z,a1=g[A+q]*x1+g[A+q+1]*Y+g[A+q+2]*Z,b0=g[B+p]*X+g[B+p+1]*y1+g[B+p+2]*Z,b1=g[B+q]*x1+g[B+q+1]*y1+g[B+q+2]*Z,c0=g[C+p]*X+g[C+p+1]*Y+g[C+p+2]*z1,c1=g[C+q]*x1+g[C+q+1]*Y+g[C+q+2]*z1,d0=g[D+p]*X+g[D+p+1]*y1+g[D+p+2]*z1,d1=g[D+q]*x1+g[D+q+1]*y1+g[D+q+2]*z1;
    const a=a0+(a1-a0)*t,b=b0+(b1-b0)*t,c=c0+(c1-c0)*t,e=d0+(d1-d0)*t,m=a+(b-a)*v;o[k++]+=amp*(m+(c+(e-c)*v-m)*w)}}};
 [[4,1],[8,2],[16,3]].forEach((a,i)=>add(S[0],...a,1/(1<<i)));[[5,4],[10,5],[20,6]].forEach((a,i)=>add(S[1],...a,1/(1<<i)));add(S[2],16,9,1);
 const W=6,p=new Float64Array(W*W*W*3);for(let i=0;i<p.length;i++)p[i]=r();
 for(let z=0,o=0,k=0;z<N;z++)for(let y=0;y<N;y++)for(let x=0;x<N;x++,k++){let m=9;const cx=x/N*W,cy=y/N*W,cz=z/N*W,ix=cx|0,iy=cy|0,iz=cz|0;
  for(let c=-1;c<2;c++)for(let b=-1;b<2;b++){const e=W*((iy+b+W)%W+W*((iz+c+W)%W));for(let a=-1;a<2;a++){const j=3*((ix+a+W)%W+e),dx=ix+a+p[j]-cx,dy=iy+b+p[j+1]-cy,dz=iz+c+p[j+2]-cz,s=dx*dx+dy*dy+dz*dz;if(s<m)m=s}}
  d[o++]=clamp(.5+S[0][k]*.62)*255;d[o++]=clamp(.5+S[1][k]*.62)*255;d[o++]=clamp(1-Math.sqrt(m))*255;d[o++]=clamp(.5+S[2][k]*.8)*255}
 return{d,N}}
// ---------- المهام: كل واحدة تعمل في خيط منفصل ----------
const JOBS={noise:noiseData,goods:()=>goodsArt(),signs:()=>signsArt(),earth:()=>earthMap(2048,1024,-180,180,-90,90),arabia:()=>earthMap(2048,1933,30,66,8,42),
 slv(){const wl=[HERO.wr[0]-HB[0],HERO.wr[1]+1.52,HERO.wr[2]-HB[1]],e=HERO.el,ax=V.norm(V.sub(wl,e)),we=V.add(wl,V.mul(ax,.05));const s=(x,y,z)=>{let d=cap(x,y,z,e,wl,.0545,.042);const q=V.dot([x-wl[0],y-wl[1],z-wl[2]],ax);d=smax(d,q-.004,.004);d=smax(d,-Math.max(cap(x,y,z,e,we,.029,.029),-q-.025),.003);const f=t=>Math.pow(.5+.5*Math.sin(t),2.4),k=sstep(-.015,-.07,q);return d-k*(.0055*f(q*52+x*34+z*26)+.0035*f(q*81-x*40+z*31+1.4)-.0025)};
  return polygonize(s,[e[0]-.09,e[1]-.08,e[2]-.1],[wl[0]+.1,wl[1]+.05,wl[2]+.09],.005,(x,y,z,n,ao)=>[Math.max(ao,.4),0,0,0,.95,.9,V.dot([x-e[0],y-e[1],z-e[2]],ax),1],true)},
 hand(){const H=HAND,g=polygonize(H.f,[-6.2,-6.2,-2.4],[8.6,20.2,4.6],.105,(x,y,z,n,ao)=>[ao,x,y,z]);const p=new Float32Array(g.p.length),n=new Float32Array(p.length);for(let i=0;i<p.length;i+=3){p.set(H.toW([g.p[i],g.p[i+1],g.p[i+2]]),i);n.set(H.R([g.n[i],g.n[i+1],g.n[i+2]]),i)}return{p,n,a:g.a,i:g.i}}};
