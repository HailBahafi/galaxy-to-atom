// ---------- توزيع الحسابات الثقيلة على خيوط المعالج ----------
const Jobs=(()=>{const order=['noise','earth','arabia','hand','hero','bust','face','goods','signs','slv','m1','w1','m2','w2','m3','m4'],res={},P={},pool=[],left=new Set(order),queue=[...order];for(const n of order)P[n]=new Promise(r=>res[n]=r);
 const o={P,local:false},done=(n,g)=>{if(left.delete(n))res[n](g||JOBS[n]())}; // لو تعذرت مهمة واحدة نحسبها هنا وحدها
 // إن منع المتصفح الخيوط المنفصلة نحسبها هنا واحدة تلو الأخرى قبل البدء
 const here=()=>{if(o.local)return;o.local=true;for(const w of pool)w.terminate();const next=()=>{const[n]=left;if(!n)return;done(n,JOBS[n]());setTimeout(next,20)};setTimeout(next,0)};
 const feed=w=>{const n=queue.shift();n?w.postMessage(n):w.terminate()};
 try{const url=URL.createObjectURL(new Blob([document.getElementById('pure').textContent+';onmessage=e=>{let g=null;try{g=JOBS[e.data]()}catch{}postMessage([e.data,g],Object.values(g||{}).filter(v=>v.buffer).map(v=>v.buffer))}'],{type:'text/javascript'}));
  for(let i=Math.min(Math.max((navigator.hardwareConcurrency||4)-1,1),4);i--;){const w=new Worker(url);pool.push(w);w.onerror=e=>{e.preventDefault();here()};w.onmessage=e=>{done(...e.data);if(!o.local)feed(w)};feed(w)}}catch{here()}
 return o})();
