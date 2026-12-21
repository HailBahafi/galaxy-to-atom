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
const TAU=Math.PI*2;
function mulM(a,b){const o=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++)o[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3];return o}
const m3=(x,y,z)=>new Float32Array([...x,...y,...z]); // أعمدة
// ---------- WebGL ----------
const canvas=document.getElementById('gl');
const gl=canvas.getContext('webgl2',{antialias:false,alpha:false,powerPreference:'high-performance',preserveDrawingBuffer:location.hash.includes('debug')});
if(!gl){document.body.classList.add('nogl');throw new Error('WebGL2 غير متاح')}
const HDR=!!gl.getExtension('EXT_color_buffer_float')||!!gl.getExtension('EXT_color_buffer_half_float');
gl.getExtension('OES_texture_float_linear');const PAR=gl.getExtension('KHR_parallel_shader_compile');
const PROGS=[];
const HEAD=`#version 300 es
precision highp float;precision highp int;precision highp sampler3D;
uniform mat4 uVP;uniform vec3 uCam,uR,uU,uF;uniform float uD,uL,uT,uS,uFade;uniform vec2 uRes,uNF;uniform sampler3D uN3;
#define sat(x) clamp(x,0.,1.)
float ss_(float a,float b,float x){float t=clamp((x-a)/(b-a),0.,1.);return t*t*(3.-2.*t);}vec2 ss_(float a,float b,vec2 x){vec2 t=clamp((x-a)/(b-a),0.,1.);return t*t*(3.-2.*t);}vec3 ss_(float a,float b,vec3 x){vec3 t=clamp((x-a)/(b-a),0.,1.);return t*t*(3.-2.*t);}vec2 ss_(vec2 a,vec2 b,vec2 x){vec2 t=clamp((x-a)/(b-a),0.,1.);return t*t*(3.-2.*t);}vec3 ss_(vec3 a,vec3 b,vec3 x){vec3 t=clamp((x-a)/(b-a),0.,1.);return t*t*(3.-2.*t);}
#define smoothstep ss_
float h11(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}
float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec2 h22(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.xx+q.yz)*q.zy);}
float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
vec3 h33(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx);}
`;
const FSH=`
float fbm3(vec3 p){return texture(uN3,p).r*.6+texture(uN3,p*2.71+.3).g*.27+texture(uN3,p*7.13+.7).r*.13;}
float fdepth(vec3 p){float z=dot(p-uCam,uF);z=max(z,uNF.x);return clamp(.5*((uNF.y+uNF.x)/(uNF.y-uNF.x)-2.*uNF.y*uNF.x/((uNF.y-uNF.x)*z))+.5,0.,1.);}
`;
function prog(name,vs,fs){const p=gl.createProgram();const mk=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);gl.attachShader(p,o);return o};
 const v=mk(gl.VERTEX_SHADER,HEAD+vs),f=mk(gl.FRAGMENT_SHADER,HEAD+FSH+fs);
 ['aP','aN','aA','iA','iB','iC','iD'].forEach((n,i)=>gl.bindAttribLocation(p,i,n));gl.linkProgram(p);
 const o={name,p,v,f,u:null};PROGS.push(o);return o}
function finish(o){if(!gl.getProgramParameter(o.p,gl.LINK_STATUS))throw new Error(o.name+': '+(gl.getShaderInfoLog(o.v)||'')+(gl.getShaderInfoLog(o.f)||'')+(gl.getProgramInfoLog(o.p)||''));
 o.u={};const n=gl.getProgramParameter(o.p,gl.ACTIVE_UNIFORMS);let unit=0;gl.useProgram(o.p);
 for(let i=0;i<n;i++){const a=gl.getActiveUniform(o.p,i),nm=a.name.replace('[0]','');const l=gl.getUniformLocation(o.p,a.name);const e={l,t:a.type,s:a.size};
  if(a.type===gl.SAMPLER_2D||a.type===gl.SAMPLER_3D||a.type===gl.SAMPLER_CUBE){e.unit=unit++;gl.uniform1i(l,e.unit)}o.u[nm]=e}}
let CUR=null;const TT={};TT[gl.SAMPLER_2D]=gl.TEXTURE_2D;TT[gl.SAMPLER_3D]=gl.TEXTURE_3D;TT[gl.SAMPLER_CUBE]=gl.TEXTURE_CUBE_MAP;
function set(k,v){const e=CUR.u[k];if(!e||v==null)return;const G=gl;switch(e.t){
 case G.FLOAT:typeof v==='number'?G.uniform1f(e.l,v):G.uniform1fv(e.l,v);break;case G.INT:G.uniform1i(e.l,v);break;
 case G.FLOAT_VEC2:G.uniform2fv(e.l,v);break;case G.FLOAT_VEC3:G.uniform3fv(e.l,v);break;case G.FLOAT_VEC4:G.uniform4fv(e.l,v);break;
 case G.FLOAT_MAT3:G.uniformMatrix3fv(e.l,false,v);break;case G.FLOAT_MAT4:G.uniformMatrix4fv(e.l,false,v);break;
 default:G.activeTexture(G.TEXTURE0+e.unit);G.bindTexture(TT[e.t],v)}}
const GLOB={}; // قيم مشتركة لكل البرامج
function use(o,u){CUR=o;gl.useProgram(o.p);for(const k in GLOB)set(k,GLOB[k]);if(u)for(const k in u)set(k,u[k])}
function mesh({p,n,a,i,inst,mode}){ // p,n: vec3 — a: vec4 — inst: {iA:[Float32Array,size,dynamic]}
 const vao=gl.createVertexArray();gl.bindVertexArray(vao);const o={vao,mode:mode??gl.TRIANGLES,count:0,ic:0,buf:{}};
 const at=(loc,d,s,div,dyn)=>{const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,d,dyn?gl.DYNAMIC_DRAW:gl.STATIC_DRAW);gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,s,gl.FLOAT,false,0,0);if(div)gl.vertexAttribDivisor(loc,1);return b};
 at(0,p,3);o.count=p.length/3;if(n)at(1,n,3);if(a)at(2,a,4);
 if(inst){const L={iA:3,iB:4,iC:5,iD:6};for(const k in inst){const[d,s,dyn]=inst[k];o.buf[k]=at(L[k],d,s,1,dyn);o.ic=d.length/s}}
 if(i){const b=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,b);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,i,gl.STATIC_DRAW);o.idx=i.BYTES_PER_ELEMENT===4?gl.UNSIGNED_INT:gl.UNSIGNED_SHORT;o.count=i.length}
 gl.bindVertexArray(null);return o}
function upd(m,k,d){gl.bindBuffer(gl.ARRAY_BUFFER,m.buf[k]);gl.bufferSubData(gl.ARRAY_BUFFER,0,d)}
function draw(m,ic){gl.bindVertexArray(m.vao);const n=ic??m.ic;if(m.idx)n?gl.drawElementsInstanced(m.mode,m.count,m.idx,0,n):gl.drawElements(m.mode,m.count,m.idx,0);else n?gl.drawArraysInstanced(m.mode,0,m.count,n):gl.drawArrays(m.mode,0,m.count)}
const QUAD=mesh({p:new Float32Array([-1,-1,0,1,-1,0,-1,1,0,1,1,0]),mode:gl.TRIANGLE_STRIP});
const quadInst=inst=>mesh({p:new Float32Array([-1,-1,0,1,-1,0,-1,1,0,1,1,0]),mode:gl.TRIANGLE_STRIP,inst});
function tex(w,h,{f=gl.RGBA8,fmt=gl.RGBA,ty=gl.UNSIGNED_BYTE,data=null,lin=true,mip=false,wrap=gl.CLAMP_TO_EDGE,wrapT}={}){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,f,w,h,0,fmt,ty,data);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,mip?gl.LINEAR_MIPMAP_LINEAR:lin?gl.LINEAR:gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,lin?gl.LINEAR:gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,wrap);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,wrapT??wrap);if(mip)gl.generateMipmap(gl.TEXTURE_2D);return t}
const ANISO=gl.getExtension('EXT_texture_filter_anisotropic');
const mode={opaque(){gl.disable(gl.BLEND);gl.enable(gl.DEPTH_TEST);gl.depthMask(true)},
 alpha(z=false){gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.enable(gl.DEPTH_TEST);gl.depthMask(z)},
 add(dt=true){gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);dt?gl.enable(gl.DEPTH_TEST):gl.disable(gl.DEPTH_TEST);gl.depthMask(false)}};
const VFS=`layout(location=0) in vec3 aP;out vec2 vU;void main(){vU=aP.xy;gl_Position=vec4(aP.xy,0,1);}`;
const RAY=`vec3 ray(vec2 n){return normalize(uF+n.x*uR+n.y*uU);}`;
// ---------- ضجيج ثلاثي الأبعاد متكرر ----------
function makeNoise3(){const N=64,d=new Uint8Array(N*N*N*4),r=rng(7);
 const per=(P,seed)=>{const g=[],q=rng(seed);for(let i=0;i<P*P*P;i++){let v;do{v=[q()*2-1,q()*2-1,q()*2-1]}while(V.dot(v,v)>1);g.push(V.norm(v))}
  const G=(x,y,z)=>g[((x%P+P)%P)+P*(((y%P+P)%P)+P*((z%P+P)%P))],F=t=>t*t*t*(t*(t*6-15)+10);
  return(x,y,z)=>{x*=P;y*=P;z*=P;const X=x|0,Y=y|0,Z=z|0;x-=X;y-=Y;z-=Z;const u=F(x),v=F(y),w=F(z);let s=0;
   for(let k=0;k<8;k++){const a=k&1,b=k>>1&1,c=k>>2,q=G(X+a,Y+b,Z+c);s+=(q[0]*(x-a)+q[1]*(y-b)+q[2]*(z-c))*(a?u:1-u)*(b?v:1-v)*(c?w:1-w)}return s}};
 const A=[per(4,1),per(8,2),per(16,3)],B=[per(5,4),per(10,5),per(20,6)],C=per(16,9);
 const W=6,pts=[];for(let i=0;i<W*W*W;i++)pts.push([r(),r(),r()]);
 let o=0;for(let z=0;z<N;z++)for(let y=0;y<N;y++)for(let x=0;x<N;x++){const X=x/N,Y=y/N,Z=z/N;
  const f=q=>q[0](X,Y,Z)+q[1](X,Y,Z)*.5+q[2](X,Y,Z)*.25;let m=9;const cx=X*W,cy=Y*W,cz=Z*W,ix=cx|0,iy=cy|0,iz=cz|0;
  for(let k=-1;k<2;k++)for(let j=-1;j<2;j++)for(let i=-1;i<2;i++){const p=pts[((ix+i+W)%W)+W*(((iy+j+W)%W)+W*((iz+k+W)%W))];const dx=ix+i+p[0]-cx,dy=iy+j+p[1]-cy,dz=iz+k+p[2]-cz;m=Math.min(m,dx*dx+dy*dy+dz*dz)}
  d[o++]=clamp(.5+f(A)*.62)*255;d[o++]=clamp(.5+f(B)*.62)*255;d[o++]=clamp(1-Math.sqrt(m))*255;d[o++]=clamp(.5+C(X,Y,Z)*.8)*255}
 const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_3D,t);gl.texImage3D(gl.TEXTURE_3D,0,gl.RGBA8,N,N,N,0,gl.RGBA,gl.UNSIGNED_BYTE,d);gl.generateMipmap(gl.TEXTURE_3D);
 gl.texParameteri(gl.TEXTURE_3D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_3D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
 for(const w of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T,gl.TEXTURE_WRAP_R])gl.texParameteri(gl.TEXTURE_3D,w,gl.REPEAT);return t}
// ---------- أهداف الرسم وما بعد المعالجة ----------
const POST={w:0,h:0};
const HF=HDR?{f:gl.RGBA16F,fmt:gl.RGBA,ty:gl.HALF_FLOAT}:{f:gl.RGBA8,fmt:gl.RGBA,ty:gl.UNSIGNED_BYTE};
function fbo(t,depth){const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);if(depth)gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,depth,0);return f}
function resizeTargets(w,h,ms){const P=POST;if(P.w===w&&P.h===h&&P.ms===ms)return;for(const x of P.del||[])x();P.del=[];P.w=w;P.h=h;P.ms=ms;
 const T=(a,b,o)=>{const t=tex(a,b,o);P.del.push(()=>gl.deleteTexture(t));return t},F=(t,d)=>{const f=fbo(t,d);P.del.push(()=>gl.deleteFramebuffer(f));return f};
 P.color=T(w,h,HF);P.depth=T(w,h,{f:gl.DEPTH_COMPONENT24,fmt:gl.DEPTH_COMPONENT,ty:gl.UNSIGNED_INT,lin:false});P.scene=F(P.color,P.depth);P.msf=null;
 if(ms>1){const f=gl.createFramebuffer(),c=gl.createRenderbuffer(),d=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,c);gl.renderbufferStorageMultisample(gl.RENDERBUFFER,ms,HF.f,w,h);gl.bindRenderbuffer(gl.RENDERBUFFER,d);gl.renderbufferStorageMultisample(gl.RENDERBUFFER,ms,gl.DEPTH_COMPONENT24,w,h);
  gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.RENDERBUFFER,c);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,d);
  P.del.push(()=>{gl.deleteFramebuffer(f);gl.deleteRenderbuffer(c);gl.deleteRenderbuffer(d)});if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)===gl.FRAMEBUFFER_COMPLETE)P.msf=f}
 P.mips=[];let a=w>>1,b=h>>1;for(let i=0;i<7&&Math.min(a,b)>4;i++){const t=T(a,b,HF),u=T(a,b,HF);P.mips.push({w:a,h:b,t,f:F(t),u,g:F(u)});a>>=1;b>>=1}
 P.dt=T(w>>1,h>>1,HF);P.df=F(P.dt);P.dt2=T(w>>1,h>>1,HF);P.df2=F(P.dt2);P.pt=T(w,h,{});P.pf=F(P.pt)}
const pDown=prog('down',VFS,`in vec2 vU;out vec4 o;uniform sampler2D uTx;uniform vec2 uPx;uniform float uFirst;
vec3 s(vec2 d){vec3 c=max(min(texture(uTx,vU*.5+.5+d*uPx).rgb,vec3(60.)),0.);if(uFirst>.5){float l=max(c.r,max(c.g,c.b));c*=max(l-.72,0.)/(l+.35);c/=1.+l*.06;}return c;}
void main(){vec3 c=s(vec2(0))*.125;c+=(s(vec2(-1,-1))+s(vec2(1,-1))+s(vec2(-1,1))+s(vec2(1,1)))*.125;c+=(s(vec2(-2,0))+s(vec2(2,0))+s(vec2(0,-2))+s(vec2(0,2)))*.0625;c+=(s(vec2(-2,-2))+s(vec2(2,-2))+s(vec2(-2,2))+s(vec2(2,2)))*.03125;o=vec4(max(c,0.),1);}`);
const pUp=prog('up',VFS,`in vec2 vU;out vec4 o;uniform sampler2D uTx,uBase;uniform vec2 uPx;uniform float uW;
void main(){vec2 u=vU*.5+.5;vec3 c=vec3(0);for(int y=-1;y<2;y++)for(int x=-1;x<2;x++)c+=texture(uTx,u+vec2(x,y)*uPx).rgb*float((2-abs(x))*(2-abs(y)));o=vec4(texture(uBase,u).rgb+c/16.*uW,1);}`);
// عمق ميدان: تجميع حلزوني يراعي العمق
const pCoc=prog('coc',VFS,`in vec2 vU;out vec4 o;uniform sampler2D uTx,uDp;uniform float uAp,uFoc;
void main(){vec2 u=vU*.5+.5;float d=texture(uDp,u).r*2.-1.;float z=2.*uNF.x*uNF.y/(uNF.y+uNF.x-d*(uNF.y-uNF.x));float c=clamp((1./uFoc-1./z)*uAp,-1.,1.);o=vec4(min(texture(uTx,u).rgb,vec3(30.)),c);}`);
const pDof=prog('dof',VFS,`in vec2 vU;out vec4 o;uniform sampler2D uTx;uniform float uMax;
void main(){vec2 u=vU*.5+.5,px=vec2(uRes.y/uRes.x,1.)*uMax;vec4 c=texture(uTx,u);float cc=abs(c.a);vec3 a=c.rgb;float w=1.,al=0.,nr=0.;float r0=h21(gl_FragCoord.xy)*.5;float lod=log2(max(1.,uMax*uRes.y*.15*max(cc,.3)));
 for(int i=1;i<44;i++){float r=sqrt((float(i)-r0)/44.);float t=float(i)*2.39996;vec4 s=textureLod(uTx,u+vec2(cos(t),sin(t))*r*px,lod);float sc=abs(s.a);if(s.a>c.a)sc=min(sc,max(cc*2.,.0)+max(-c.a,0.));float m=smoothstep(r-.12,r+.04,sc);
  a+=mix(a/w,s.rgb,m);w+=1.;if(s.a<0.)nr+=m;}
 o=vec4(a/w,sat(max(smoothstep(.02,.14,cc),nr/14.)));}`);
const pComp=prog('comp',VFS,`in vec2 vU;out vec4 o;uniform sampler2D uTx,uBl,uDf;uniform float uDof,uZoom,uBloom,uExp,uVig,uIn;uniform vec3 uTint;
vec3 sm(vec2 u){vec3 c=texture(uTx,u).rgb;if(uDof>0.){vec4 d=texture(uDf,u);c=mix(c,d.rgb,d.a);}return c;}
vec3 aces(vec3 v){v=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777)*v;vec3 a=v*(v+.0245786)-.000090537,b=v*(.983729*v+.4329510)+.238081;return mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*(a/b);}
void main(){vec2 u=vU*.5+.5,c=u-.5;vec3 col;float j=h21(gl_FragCoord.xy+fract(uT)*61.);
 if(abs(uZoom)>.004){col=vec3(0);float W=0.;for(int i=0;i<12;i++){float t=(float(i)+j)/12.;vec2 q=.5+c*(1.-uZoom*t);float w=1.-t*.6;vec3 s=sm(q);s.r=mix(s.r,texture(uTx,.5+c*(1.-uZoom*t*1.25)).r,.5);col+=min(s,vec3(40.))*w;W+=w;}col/=W;}
 else{col=sm(u);vec2 e=c*dot(c,c)*.0032;col.r=mix(col.r,sm(u+e).r,.8);col.b=mix(col.b,sm(u-e).b,.8);}
 col+=texture(uBl,u).rgb*uBloom;col*=uExp*uTint;float v=dot(c,c);col*=1.-v*uVig;
 col=aces(col);col=pow(sat(col),vec3(1./2.2));float l=dot(col,vec3(.3,.6,.1));col=mix(vec3(l),col,1.07);
 col+=(j-.5)*(.016+.012*(1.-l))*smoothstep(-.02,.12,l);o=vec4(col*uIn,1);}`.replace('sat(col)','clamp(col,0.,1.)'));
const pFxaa=prog('fxaa',VFS,`in vec2 vU;out vec4 o;uniform sampler2D uTx;float L(vec3 c){return dot(c,vec3(.299,.587,.114));}
void main(){vec2 u=vU*.5+.5,p=1./vec2(textureSize(uTx,0));vec3 m=texture(uTx,u).rgb;float a=L(texture(uTx,u+vec2(-1,-1)*p).rgb),b=L(texture(uTx,u+vec2(1,-1)*p).rgb),c=L(texture(uTx,u+vec2(-1,1)*p).rgb),d=L(texture(uTx,u+vec2(1,1)*p).rgb),e=L(m);
 float lo=min(e,min(min(a,b),min(c,d))),hi=max(e,max(max(a,b),max(c,d)));vec2 D=vec2(-((a+b)-(c+d)),(a+c)-(b+d));float r=max((a+b+c+d)*.03125,.0078);float k=1./(min(abs(D.x),abs(D.y))+r);D=clamp(D*k,-8.,8.)*p;
 vec3 A=.5*(texture(uTx,u+D*(1./3.-.5)).rgb+texture(uTx,u+D*(2./3.-.5)).rgb),B=A*.5+.25*(texture(uTx,u-D*.5).rgb+texture(uTx,u+D*.5).rgb);float l=L(B);o=vec4(l<lo||l>hi?A:B,1);}`);
function postFX(S,W,H){const P=POST;gl.disable(gl.BLEND);gl.disable(gl.DEPTH_TEST);gl.depthMask(true);
 if(P.msf){gl.bindFramebuffer(gl.READ_FRAMEBUFFER,P.msf);gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,P.scene);gl.blitFramebuffer(0,0,P.w,P.h,0,0,P.w,P.h,gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT,gl.NEAREST)}
 if(S.dof>0){gl.viewport(0,0,P.w>>1,P.h>>1);gl.bindFramebuffer(gl.FRAMEBUFFER,P.df);use(pCoc,{uTx:P.color,uDp:P.depth,uAp:S.aperture,uFoc:S.focus});draw(QUAD);
  gl.bindTexture(gl.TEXTURE_2D,P.dt);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.generateMipmap(gl.TEXTURE_2D);
  gl.bindFramebuffer(gl.FRAMEBUFFER,P.df2);use(pDof,{uTx:P.dt,uMax:S.dof});draw(QUAD)}
 let src=P.color,sw=P.w,sh=P.h;P.mips.forEach((m,i)=>{gl.bindFramebuffer(gl.FRAMEBUFFER,m.f);gl.viewport(0,0,m.w,m.h);use(pDown,{uTx:src,uPx:[1/sw,1/sh],uFirst:i?0:1});draw(QUAD);src=m.t;sw=m.w;sh=m.h});
 let up=P.mips[P.mips.length-1].t;for(let i=P.mips.length-2;i>=0;i--){const m=P.mips[i],n=P.mips[i+1];gl.bindFramebuffer(gl.FRAMEBUFFER,m.g);gl.viewport(0,0,m.w,m.h);use(pUp,{uTx:up,uBase:m.t,uPx:[1/n.w,1/n.h],uW:.92});draw(QUAD);up=m.u}
 gl.bindFramebuffer(gl.FRAMEBUFFER,P.pf);gl.viewport(0,0,P.w,P.h);use(pComp,{uTx:P.color,uBl:up,uDf:P.dt2,uDof:S.dof,uZoom:S.zoom,uBloom:S.bloom,uExp:S.exp,uVig:S.vig,uTint:S.tint,uIn:S.fadeIn});draw(QUAD);
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,W,H);use(pFxaa,{uTx:P.pt});draw(QUAD)}
