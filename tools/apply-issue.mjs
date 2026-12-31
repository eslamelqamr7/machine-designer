// يطبق تحديث مكتوب في issue. الصيغة في docs/GUIDE.md
import fs from 'fs';import path from 'path';
const OK=p=>(/^(src|docs)\/[\w./-]+\.(js|css|md)$/.test(p)||p==='version.json')&&!p.includes('..');
export function apply(body,root='.'){const L=body.replace(/\r\n/g,'\n').split('\n');let i=0;const done=[];
 const fence=()=>{while(i<L.length&&!L[i].trim())i++;const m=/^(`{3,})/.exec(L[i]||'');if(!m)throw Error(`سطر ${i+1}: مستني بلوك كود يبدأ بـ \`\`\``);const f=m[1],o=[];i++;while(i<L.length&&L[i].trim()!==f)o.push(L[i++]);if(i>=L.length)throw Error('بلوك كود مش مقفول');i++;return o.join('\n')};
 while(i<L.length){const m=/^###\s+(FILE|EDIT|DELETE)\s+(\S+)\s*$/.exec(L[i]);if(!m){i++;continue}i++;const[,k,p]=m,f=path.join(root,p);if(!OK(p))throw Error('المسار ده مش مسموح: '+p);if(fs.existsSync(f)&&fs.lstatSync(f).isSymbolicLink())throw Error('المسار لينك: '+p);
  if(k==='DELETE'){fs.unlinkSync(f)}else if(k==='FILE'){fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,fence()+'\n')}
  else{const a=fence(),b=fence(),s=fs.readFileSync(f,'utf8'),n=s.split(a).length-1;if(!a||n!==1)throw Error(`${p}: النص القديم موجود ${n} مرة، ولازم مرة واحدة بالظبط`);fs.writeFileSync(f,s.split(a).join(b))}done.push(k+' '+p)}
 if(!done.length)throw Error('مفيش FILE أو EDIT أو DELETE في الـ issue');return done}
if(process.argv[1]&&process.argv[1].endsWith('apply-issue.mjs')){try{console.log(apply(process.env.BODY||'').join('\n'))}catch(e){console.error('الـ issue متطبقش: '+e.message);process.exit(1)}}
