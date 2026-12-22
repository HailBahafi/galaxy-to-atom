// يدمج ملفات src في ملف HTML واحد مستقل، ونسخة منه في public للنشر
import fs from 'node:fs';
const SITE='https://galaxy-to-atom.vercel.app';
const S='src/',pure=['math.js','geo.js','earthmap.js','art.js','shapes.js','figure.js','hero.js'],boot=['jobs.js','i18n.js'],order=['core.js','space.js','earth.js','city.js','street.js','kit.js','hand.js','crowd.js','people.js','micro.js','audio.js','main.js'];
const join=l=>l.map(f=>`// ==== ${f} ====\n`+fs.readFileSync(S+f,'utf8')).join('\n');
const html=fs.readFileSync(S+'shell.html','utf8').replaceAll('__SITE__',SITE).replace('/*__PURE__*/',()=>join(pure)).replace('/*__BOOT__*/',()=>join(boot)).replace('/*__JS__*/',()=>join(order));
fs.writeFileSync('galaxy-to-atom.html',html);
fs.mkdirSync('public',{recursive:true});fs.writeFileSync('public/index.html',html);
console.log('built',(html.length/1024).toFixed(0)+' KB');
