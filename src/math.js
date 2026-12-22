'use strict';
// ---------- رياضيات ----------
const V={add:(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],sub:(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],mul:(a,s)=>[a[0]*s,a[1]*s,a[2]*s],
dot:(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross:(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],len:a=>Math.hypot(a[0],a[1],a[2]),
norm:a=>{const l=Math.hypot(a[0],a[1],a[2])||1;return[a[0]/l,a[1]/l,a[2]/l]},mix:(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t],
rot:(v,k,a)=>{const c=Math.cos(a),s=Math.sin(a),d=V.dot(k,v),x=V.cross(k,v);return[0,1,2].map(i=>v[i]*c+x[i]*s+k[i]*d*(1-c))}};
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lerp=(a,b,t)=>a+(b-a)*t,sstep=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t)};
// ظهور مرحلة ضمن مدى لوغاريتمي: تدخل بين a0→a1 وتخرج بين b0→b1 (كلها تنازلية)
const band=(L,a0,a1,b0,b1)=>sstep(a0,a1,L)*(1-sstep(b0,b1,L));
function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const TAU=Math.PI*2,RAD=Math.PI/180;
function mulM(a,b){const o=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++)o[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3];return o}
const m3=(x,y,z)=>new Float32Array([...x,...y,...z]); // أعمدة
// منحنى ناعم يمر بنقاط معطاة بلا تجاوز
const crv=K=>x=>{let i=0;while(i<K.length-2&&x>K[i+1][0])i++;const s=j=>(K[j+1][1]-K[j][1])/(K[j+1][0]-K[j][0]),m=j=>j<=0?s(0):j>=K.length-1?s(K.length-2):s(j-1)*s(j)<=0?0:2*s(j-1)*s(j)/(s(j-1)+s(j)),a=K[i],b=K[i+1],h=b[0]-a[0],t=clamp((x-a[0])/h),q=1-t;return a[1]*(1+2*t)*q*q+b[1]*t*t*(3-2*t)+h*(m(i)*t*q*q-m(i+1)*t*t*q)};
