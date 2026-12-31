// فحص التجميع: كل مسمار بيعدّي في خرم في قطعتين على الأقل، ومفيش قطعة سايبة. node tests/assembly.mjs [id]
import M from '../src/machines/index.js';import {box3,depth,dist,samples,frame} from '../src/geo.js';
const only=process.argv.slice(2).find(a=>a!=='full'),full=process.argv.includes('full');let bad=0;
for(const K of M){if(only&&K.id!==only)continue;const E={},S=K.sweep(full).filter((_,k,a)=>k%Math.max(1,Math.ceil(a.length/(full?24:3)))===0);let nb=0;
 for(const t of[{},...S]){const i={...K.defaults(),...t};K.suggest(i,{});const{c,o}=K.run(i),P=K.parts(i,c);if(!P.list.length||Object.values(o).some(x=>x.s==='bad'))continue;const A=[];P.list.forEach(p=>p.sol.forEach((s,k)=>A.push({p,s,k,b:box3(s)})));const near=(a,b,g)=>[0,1,2].every(q=>a.b[q]-g<=b.b[q+3]&&b.b[q]-g<=a.b[q+3]);const err=(k,x)=>(E[k]=E[k]||[]).push(x+' '+JSON.stringify(t));
  // مسامير
  for(const a of A)if(a.s.shank){nb++;const F=frame(a.s),m=a.s.p.reduce((q,p)=>[q[0]+p[0]/a.s.p.length,q[1]+p[1]/a.s.p.length],[0,0]),at=(r,g,w)=>[0,1,2].map(n=>F.o[n]+F.u[n]*(m[0]+r*Math.cos(g))+F.v[n]*(m[1]+r*Math.sin(g))+F.w[n]*w),through=new Set();for(const b of A){if(b.p===a.p||!near(a,b,1))continue;for(let w=a.s.a+.6;w<a.s.b;w+=1){let n=0;for(let g=0;g<8;g++)if(depth(b.s,at(a.s.shank/2+2.2,g*Math.PI/4,w))>0)n++;if(n>=7&&depth(b.s,at(0,0,w))===0){through.add(b.p.no);break}}}
    if(through.size<2)err('مسمار '+a.p.no+' ماسك قطعة واحدة',[...through]+' @'+at(0,0,(a.s.a+a.s.b)/2).map(x=>Math.round(x)))}
  // قطع سايبة: اتحاد كل اللي لازق في بعضه (1.2 mm)
  const par=A.map((_,k)=>k),root=k=>par[k]===k?k:(par[k]=root(par[k]));const sm=A.map(()=>null);for(let x=0;x<A.length;x++)for(let z=x+1;z<A.length;z++){if(root(x)===root(z)||!near(A[x],A[z],1.2))continue;const T=(u,v)=>{sm[u]=sm[u]||samples(A[u].s,14);return sm[u].some(q=>q[0]>=A[v].b[0]-1.3&&q[0]<=A[v].b[3]+1.3&&q[1]>=A[v].b[1]-1.3&&q[1]<=A[v].b[4]+1.3&&q[2]>=A[v].b[2]-1.3&&q[2]<=A[v].b[5]+1.3&&dist(A[v].s,q)<=1.2)};if(T(x,z)||T(z,x))par[root(x)]=root(z)}
  const g={};A.forEach((a,k)=>{const r=root(k);(g[r]=g[r]||[]).push(a.p.no)});const G=Object.values(g).sort((a,b)=>b.length-a.length);G.slice(1).forEach(q=>err('قطعة سايبة '+[...new Set(q)].join('+'),`(${q.length})`))}
 const n=Object.keys(E).length;bad+=n;console.log(`${n?'✗':'✓'} ${K.id}: ${nb} مسمار متراجع`);for(const k in E)console.log('   ✗',k,'×'+E[k].length,E[k][0].slice(0,170))}
if(bad)process.exit(1)
