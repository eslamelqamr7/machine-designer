// ينشر dist/index.html لو رقم web في version.json أكبر من المنشور
import fs from 'fs';import crypto from 'crypto';
const v=JSON.parse(fs.readFileSync('version.json')),l=JSON.parse(fs.readFileSync('latest.json'));
if(!Number.isInteger(v.web)||v.web<l.web.version)throw Error(`web في version.json (${v.web}) أقل من المنشور (${l.web.version})`);
if(v.web===l.web.version){console.log('مفيش نشر: زوّد web في version.json عشان ينزل للموبايل');process.exit()}
const h=fs.readFileSync('dist/index.html');fs.writeFileSync('index.html',h);
l.versionName=v.name;l.notes=v.notes||l.notes;l.web={version:v.web,file:'index.html',sha256:crypto.createHash('sha256').update(h).digest('hex')};fs.writeFileSync('latest.json',JSON.stringify(l,null,1)+'\n');console.log('اتنشر',v.name,'web',v.web);
