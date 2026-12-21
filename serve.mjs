// خادم محلي للمعاينة فقط؛ الملف النهائي لا يحتاجه
import http from 'node:http';import fs from 'node:fs';import {execSync} from 'node:child_process';import path from 'node:path';import {fileURLToPath} from 'node:url';
process.chdir(path.dirname(fileURLToPath(import.meta.url)));
http.createServer((q,r)=>{try{execSync('node build.mjs');r.writeHead(200,{'content-type':'text/html; charset=utf-8','cache-control':'no-store'});r.end(fs.readFileSync('galaxy-to-atom.html'))}catch(e){r.writeHead(500);r.end(String(e))}}).listen(8123,'127.0.0.1',()=>console.log('http://localhost:8123'));
