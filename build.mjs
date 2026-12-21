// يدمج ملفات src في ملف HTML واحد مستقل، ونسخة منه في public للنشر
import fs from 'node:fs';
const SITE='https://galaxy-to-atom.vercel.app';
const S='src/',order=['i18n.js','core.js','geo.js','space.js','earth.js','city.js','people.js','micro.js','audio.js','main.js'];
const js=order.map(f=>`// ==== ${f} ====\n`+fs.readFileSync(S+f,'utf8')).join('\n');
const html=fs.readFileSync(S+'shell.html','utf8').replaceAll('__SITE__',SITE).replace('/*__JS__*/',()=>js);
fs.writeFileSync('galaxy-to-atom.html',html);
fs.mkdirSync('public',{recursive:true});fs.writeFileSync('public/index.html',html);
console.log('built',(html.length/1024).toFixed(0)+' KB');
