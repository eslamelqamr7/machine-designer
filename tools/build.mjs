import {build} from 'esbuild';import fs from 'fs';import crypto from 'crypto';
const v=JSON.parse(fs.readFileSync('version.json'));const D='node_modules/@fontsource/ibm-plex-sans-arabic/files/ibm-plex-sans-arabic-';
const r=await build({entryPoints:['src/main.js'],bundle:true,minify:true,format:'iife',target:'chrome90',write:false,legalComments:'none',define:{__WEB__:String(v.web),__VER__:JSON.stringify(v.name)}});
const ff=[400,600].flatMap(w=>[['arabic','U+0600-06FF,U+0750-077F,U+FB50-FDFF,U+FE70-FEFC'],['latin','U+0000-00FF,U+2000-206F']].map(([s,u])=>`@font-face{font-family:Plex;font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(D+s+'-'+w+'-normal.woff2').toString('base64')}) format('woff2');unicode-range:${u}}`)).join('');
const js=r.outputFiles[0].text.replace(/<\/script/gi,'<\\/script');
const h=`<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover"><title>مصمم المكن</title><!-- three.js MIT (c) three.js authors. IBM Plex Sans Arabic, SIL OFL 1.1 --><style>${ff}${fs.readFileSync('src/style.css')}</style></head><body><div id="app"></div><script>${js}</script></body></html>`;
fs.mkdirSync('dist',{recursive:true});fs.writeFileSync('dist/index.html',h);console.log(h.length,crypto.createHash('sha256').update(h).digest('hex'));
