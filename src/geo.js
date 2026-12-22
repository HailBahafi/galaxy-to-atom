// ---------- بناء الأشكال من دوال المسافة (Surface Nets) ----------
const smin=(a,b,k)=>{const h=Math.max(k-Math.abs(a-b),0)/k;return Math.min(a,b)-h*h*k*.25};
const smax=(a,b,k)=>-smin(-a,-b,k);
const cap=(x,y,z,a,b,r0,r1)=>{const bx=b[0]-a[0],by=b[1]-a[1],bz=b[2]-a[2],px=x-a[0],py=y-a[1],pz=z-a[2];const h=clamp((px*bx+py*by+pz*bz)/(bx*bx+by*by+bz*bz));return Math.hypot(px-bx*h,py-by*h,pz-bz*h)-(r0+(r1-r0)*h)};
const ell=(x,y,z,c,r)=>{const a=(x-c[0])/r[0],b=(y-c[1])/r[1],d=(z-c[2])/r[2];const k0=Math.hypot(a,b,d),k1=Math.hypot(a/r[0],b/r[1],d/r[2]);return k1<1e-9?-Math.min(...r):k0*(k0-1)/k1};
const rbox=(x,y,z,c,h,r)=>{const a=Math.abs(x-c[0])-h[0]+r,b=Math.abs(y-c[1])-h[1]+r,d=Math.abs(z-c[2])-h[2]+r;return Math.hypot(Math.max(a,0),Math.max(b,0),Math.max(d,0))+Math.min(Math.max(a,b,d),0)-r};
function polygonize(f,lo,hi,st,attr,wide){const n=[0,1,2].map(i=>Math.ceil((hi[i]-lo[i])/st)+1),[X,Y,Z]=n,g=new Float32Array(X*Y*Z).fill(1),B=6,hd=B*st*.9;
 for(let c=0;c<Z;c+=B)for(let b=0;b<Y;b+=B)for(let a=0;a<X;a+=B){const m=f(lo[0]+(a+B/2)*st,lo[1]+(b+B/2)*st,lo[2]+(c+B/2)*st);const near=Math.abs(m)<hd*1.35;
  for(let k=c;k<Math.min(c+B,Z);k++)for(let j=b;j<Math.min(b+B,Y);j++)for(let i=a;i<Math.min(a+B,X);i++)g[i+X*(j+Y*k)]=near?f(lo[0]+i*st,lo[1]+j*st,lo[2]+k*st):m}
 const id=new Int32Array(X*Y*Z).fill(-1),P=[],I=[];const at=(i,j,k)=>g[i+X*(j+Y*k)];
 for(let k=0;k<Z-1;k++)for(let j=0;j<Y-1;j++)for(let i=0;i<X-1;i++){let m=0;const v=[];for(let q=0;q<8;q++){const d=at(i+(q&1),j+(q>>1&1),k+(q>>2));v.push(d);if(d<0)m|=1<<q}if(m===0||m===255)continue;
  let x=0,y=0,z=0,c=0;for(let q=0;q<8;q++)for(const e of[1,2,4]){if(q&e)continue;const a=v[q],b=v[q|e];if((a<0)===(b<0))continue;const t=a/(a-b);x+=(q&1)+(e===1?t:0);y+=(q>>1&1)+(e===2?t:0);z+=(q>>2)+(e===4?t:0);c++}
  id[i+X*(j+Y*k)]=P.length/3;P.push(lo[0]+(i+x/c)*st,lo[1]+(j+y/c)*st,lo[2]+(k+z/c)*st)}
 for(let k=1;k<Z-1;k++)for(let j=1;j<Y-1;j++)for(let i=1;i<X-1;i++){const s=at(i,j,k)<0;const q=(a,b,c,d,fl)=>{const A=id[a],B_=id[b],C=id[c],D=id[d];if(A<0||B_<0||C<0||D<0)return;fl?I.push(A,B_,C,A,C,D):I.push(A,C,B_,A,D,C)};const o=i+X*(j+Y*k);
  if(s!==(at(i+1,j,k)<0))q(o-X-X*Y,o-X*Y,o,o-X,s);if(s!==(at(i,j+1,k)<0))q(o-1-X*Y,o-1,o,o-X*Y,s);if(s!==(at(i,j,k+1)<0))q(o-1-X,o-X,o,o-1,s)}
 const p=new Float32Array(P),N=new Float32Array(P.length),A=new Float32Array(P.length/3*4),B2=wide?new Float32Array(A.length):null,e=st*.45;
 for(let i=0;i<p.length;i+=3){const x=p[i],y=p[i+1],z=p[i+2];const nn=V.norm([f(x+e,y,z)-f(x-e,y,z),f(x,y+e,z)-f(x,y-e,z),f(x,y,z+e)-f(x,y,z-e)]);N.set(nn,i);
  let ao=0;for(let s=1;s<5;s++){const d=st*s*s*1.4;ao+=clamp((d-f(x+nn[0]*d,y+nn[1]*d,z+nn[2]*d))/d)/s}const v=attr?attr(x,y,z,nn,clamp(1-ao*.42)):[clamp(1-ao*.42),0,0,0];if(wide){A.set(v.slice(0,4),i/3*4);B2.set(v.slice(4,8),i/3*4)}else A.set(v,i/3*4)}
 return{p,n:N,a:A,...(wide?{b:B2}:{}),i:new Uint32Array(I)}}
function boxGeo(){const p=[],n=[],i=[];for(let f=0;f<6;f++){const ax=f>>1,s=f&1?1:-1,u=(ax+1)%3,v=(ax+2)%3,b=p.length/3;for(const[a,c]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const q=[0,0,0];q[ax]=s;q[u]=a;q[v]=c;p.push(...q);const m=[0,0,0];m[ax]=s;n.push(...m)}s>0?i.push(b,b+1,b+2,b,b+2,b+3):i.push(b,b+2,b+1,b,b+3,b+2)}return{p:new Float32Array(p),n:new Float32Array(n),i:new Uint16Array(i)}}
function sphereGeo(a=48,b=32){const p=[],i=[];for(let y=0;y<=b;y++)for(let x=0;x<=a;x++){const t=y/b*Math.PI,f=x/a*TAU;p.push(Math.sin(t)*Math.cos(f),Math.cos(t),Math.sin(t)*Math.sin(f))}for(let y=0;y<b;y++)for(let x=0;x<a;x++){const q=y*(a+1)+x;i.push(q,q+1,q+a+1,q+1,q+a+2,q+a+1)}const P=new Float32Array(p);return{p:P,n:P,i:new Uint32Array(i)}}
// أنبوب حول منحنى: يخزن الموضع على المحور في p والاتجاه في n، و a = (نسبة الطول، الزاوية، -، -)
function tubeGeo(curve,seg,sides,closed){const p=[],n=[],a=[],i=[];let U=null;for(let s=0;s<=seg;s++){const t=s/seg,c=curve(t),d=V.norm(V.sub(curve(Math.min(t+1e-3,closed?2:1)),curve(Math.max(t-1e-3,closed?-1:0))));if(!U)U=V.norm(V.cross(d,Math.abs(d[1])<.9?[0,1,0]:[1,0,0]));U=V.norm(V.sub(U,V.mul(d,V.dot(U,d))));const W=V.cross(d,U);
  for(let k=0;k<=sides;k++){const f=k/sides*TAU;p.push(...c);n.push(...V.add(V.mul(U,Math.cos(f)),V.mul(W,Math.sin(f))));a.push(t,k/sides,0,0)}}
 for(let s=0;s<seg;s++)for(let k=0;k<sides;k++){const q=s*(sides+1)+k;i.push(q,q+1,q+sides+1,q+1,q+sides+2,q+sides+1)}return{p:new Float32Array(p),n:new Float32Array(n),a:new Float32Array(a),i:new Uint32Array(i)}}
function merge(list){let P=[],N=[],A=[],I=[];for(const g of list){const b=P.length/3;for(const v of g.p)P.push(v);for(const v of g.n)N.push(v);const c=g.p.length/3;for(let k=0;k<c*4;k++)A.push(g.a?g.a[k]:(g.tag||[0,0,0,0])[k%4]);for(const v of g.i)I.push(v+b)}return{p:new Float32Array(P),n:new Float32Array(N),a:new Float32Array(A),i:new Uint32Array(I)}}
const xform=(g,f,fn)=>{const p=new Float32Array(g.p.length),n=new Float32Array(g.n.length);for(let k=0;k<p.length;k+=3){p.set(f([g.p[k],g.p[k+1],g.p[k+2]]),k);n.set(V.norm(fn?fn([g.n[k],g.n[k+1],g.n[k+2]]):[g.n[k],g.n[k+1],g.n[k+2]]),k)}return{...g,p,n}};
