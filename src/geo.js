// أدوات الهندسة: فرد الصاج، DXF، والمجسمات. كل الأبعاد mm
export const rect=(x,y,w,h)=>[[x,y],[x+w,y],[x+w,y+h],[x,y+h]];
export const crect=(cx,cy,w,h)=>rect(cx-w/2,cy-h/2,w,h);
export const slot=(cx,cy,len,w,vert)=>{const l=(len-w)/2,r=w/2;return vert?[[cx+r,cy-l],[cx+r,cy+l,1],[cx-r,cy+l],[cx-r,cy-l,1]]:[[cx-l,cy-r],[cx+l,cy-r,1],[cx+l,cy+r],[cx-l,cy+r,1]]};
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1]],len=a=>Math.hypot(a[0],a[1]);
export const area=q=>{const p=q.some(v=>v[2])?tess(q,60):q;let s=0;for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length];s+=a[0]*b[1]-b[0]*a[1]}return Math.abs(s/2)};
// فرد مسار مثني. side=1 المادة على شمال اتجاه المسار، -1 على اليمين
export function fold(pts,t,side,R=t,K=.4){const n=pts.length-1,L=[],D=[];for(let i=0;i<n;i++){const d=sub(pts[i+1],pts[i]),l=len(d);L.push(l);D.push([d[0]/l,d[1]/l])}
 const f=[0],b=[];let acc=0;for(let i=1;i<n;i++){const cr=D[i-1][0]*D[i][1]-D[i-1][1]*D[i][0],dt=D[i-1][0]*D[i][0]+D[i-1][1]*D[i][1],th=Math.atan2(cr,dt),a=Math.abs(th),outer=Math.sign(th)===side,BA=a*(R+K*t),BD=2*(outer?R+t:R)*Math.tan(a/2)-BA;acc+=L[i-1];b.push({u:acc-b.reduce((s,x)=>s+x.BD,0)-BD/2,ang:a*180/Math.PI,dir:Math.sign(th)*1,BD});f.push(acc-b.reduce((s,x)=>s+x.BD,0))}
 const W=L.reduce((a,x)=>a+x,0)-b.reduce((s,x)=>s+x.BD,0);const nrm=D.map(d=>[-d[1]*side,d[0]*side]);const o=[];for(let i=0;i<=n;i++){const p=pts[i];if(i===0||i===n){const m=nrm[i===0?0:n-1];o.push([p[0]+m[0]*t,p[1]+m[1]*t])}else{const a=nrm[i-1],c=nrm[i],k=1+a[0]*c[0]+a[1]*c[1];o.push([p[0]+(a[0]+c[0])*t/k,p[1]+(a[1]+c[1])*t/k])}}
 return{W,f,L,b,poly:pts.concat(o.reverse()),pos:(k,s)=>f[k]+s,t,R}}
// لوح مفرود من مسار: x على الطول، y على الفرد
export const flatFold=(F,l,cir=[],cut=[],out=null)=>({out:out||rect(0,0,l,F.W),cir,cut,bend:F.b.map(b=>({a:[0,b.u],b:[l,b.u],ang:b.ang,dir:b.dir,r:F.R})),mark:[]});
export const plate=(out,cir=[],cut=[],mark=[],bend=[])=>({out,cir,cut,bend,mark});
export function bbox(F){const q=tess(F.out);return[Math.min(...q.map(p=>p[0])),Math.min(...q.map(p=>p[1])),Math.max(...q.map(p=>p[0])),Math.max(...q.map(p=>p[1]))]}
export const netArea=F=>area(F.out)-F.cir.reduce((s,c)=>s+Math.PI*c[2]**2/4,0)-F.cut.reduce((s,c)=>s+area(c),0);
// أخطاء المحيط: نقط مكررة، رجوع على نفس الخط، أو تقاطع
export function badOutline(q){const p=tess(q),n=p.length,E=[];for(let i=0;i<n;i++){const a=p[(i+n-1)%n],b=p[i],c=p[(i+1)%n],u=sub(b,a),v=sub(c,b),lu=len(u),lv=len(v);if(lv<.02){E.push('dup');continue}if(lu>.02&&(u[0]*v[0]+u[1]*v[1])/(lu*lv)<-.9999)E.push('spike@'+b.map(x=>x.toFixed(1)))}for(let i=0;i<n;i++)for(let j=i+2;j<n;j++){if(i===0&&j===n-1)continue;const a=p[i],b=p[i+1],c=p[j],d=p[(j+1)%n],k=(o,e,f)=>(e[0]-o[0])*(f[1]-o[1])-(e[1]-o[1])*(f[0]-o[0]);if(k(a,b,c)*k(a,b,d)<-1e-6&&k(c,d,a)*k(c,d,b)<-1e-6)E.push('cross')}return E}
export const cutLen=F=>{const P=p=>p.reduce((s,a,i)=>{const l=len(sub(p[(i+1)%p.length],a));return s+(a[2]?l*Math.PI/2:l)},0);return P(F.out)+F.cir.reduce((s,c)=>s+Math.PI*c[2],0)+F.cut.reduce((s,c)=>s+P(c),0)};
const n6=v=>(Math.abs(v)<1e-9?0:v).toFixed(4);
export function dxf(F){const o=[];const p=(c,v)=>o.push(String(c),String(v));p(0,'SECTION');p(2,'HEADER');p(9,'$ACADVER');p(1,'AC1009');const b=bbox(F);p(9,'$EXTMIN');p(10,n6(b[0]));p(20,n6(b[1]));p(30,'0.0');p(9,'$EXTMAX');p(10,n6(b[2]));p(20,n6(b[3]));p(30,'0.0');p(0,'ENDSEC');
 p(0,'SECTION');p(2,'TABLES');p(0,'TABLE');p(2,'LTYPE');p(70,1);p(0,'LTYPE');p(2,'CONTINUOUS');p(70,64);p(3,'Solid line');p(72,65);p(73,0);p(40,'0.0');p(0,'ENDTAB');p(0,'TABLE');p(2,'LAYER');p(70,4);for(const[l,c]of[['0',7],['CUT',7],['BEND',4],['MARK',2]]){p(0,'LAYER');p(2,l);p(70,0);p(62,c);p(6,'CONTINUOUS')}p(0,'ENDTAB');p(0,'ENDSEC');
 p(0,'SECTION');p(2,'ENTITIES');const pl=q=>{p(0,'POLYLINE');p(8,'CUT');p(66,1);p(10,'0.0');p(20,'0.0');p(30,'0.0');p(70,1);for(const v of q){p(0,'VERTEX');p(8,'CUT');p(10,n6(v[0]));p(20,n6(v[1]));p(30,'0.0');if(v[2])p(42,n6(v[2]))}p(0,'SEQEND');p(8,'CUT')};pl(F.out);F.cut.forEach(pl);
 for(const c of F.cir){p(0,'CIRCLE');p(8,'CUT');p(10,n6(c[0]));p(20,n6(c[1]));p(30,'0.0');p(40,n6(c[2]/2))}
 const ln=(l,a,c)=>{p(0,'LINE');p(8,l);p(10,n6(a[0]));p(20,n6(a[1]));p(30,'0.0');p(11,n6(c[0]));p(21,n6(c[1]));p(31,'0.0')};for(const x of F.bend)ln('BEND',x.a,x.b);for(const m of F.mark){ln('MARK',[m[0]-3,m[1]],[m[0]+3,m[1]]);ln('MARK',[m[0],m[1]-3],[m[0],m[1]+3])}p(0,'ENDSEC');p(0,'EOF');return o.join('\r\n')+'\r\n'}
// ---------- مجسمات: مقطع ثنائي ممدود على محور. ax: 'z' (x,y) · 'x' (z,y) · 'y' (x,z)
export const tess=(p,n=14)=>{const o=[];p.forEach((a,i)=>{o.push([a[0],a[1]]);if(a[2]){const b=p[(i+1)%p.length],th=4*Math.atan(a[2]),c=len(sub(b,a)),r=c/2/Math.sin(th/2),mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,h=r*Math.cos(th/2),dx=(b[0]-a[0])/c,dy=(b[1]-a[1])/c,cx=mx-dy*h,cy=my+dx*h;const s=Math.atan2(a[1]-cy,a[0]-cx);for(let k=1;k<n;k++){const q=s+th*k/n;o.push([cx+Math.abs(r)*Math.cos(q),cy+Math.abs(r)*Math.sin(q)])}}});return o};
export const circ=(x,y,d,n=28)=>Array.from({length:n},(_,k)=>[x+d/2*Math.cos(2*Math.PI*k/n),y+d/2*Math.sin(2*Math.PI*k/n)]);
const c2=q=>typeof q[0]==='number'?[[q[0]+q[2]/2,q[1],1],[q[0]-q[2]/2,q[1],1]]:q,NT=18;
// r و rh: المقطع الأصلي بأقواسه (لملف STEP). p و h: نفسه مقطّع لخطوط (للعرض وكشف التداخل)
export const sol=(g,ax,a,b,p,h=[])=>{const rh=h.map(c2);return{g,ax,a:Math.min(a,b),b:Math.max(a,b),p:tess(p,NT),h:rh.map(q=>tess(q,NT)),r:p,rh}};
// مجسم في أي اتجاه: o نقطة البداية، u و v محاور المقطع، w اتجاه المد
export const solF=(g,o,u,v,w,a,b,p,h=[])=>({...sol(g,'f',a,b,p,h),fr:{o,u,v,w}});
const fp=(F,q,r,t)=>[0,1,2].map(k=>F.o[k]+F.u[k]*q+F.v[k]*r+F.w[k]*t);
export const frame=s=>s.fr||{z:{o:[0,0,0],u:[1,0,0],v:[0,1,0],w:[0,0,1]},x:{o:[0,0,0],u:[0,0,1],v:[0,1,0],w:[1,0,0]},y:{o:[0,0,0],u:[1,0,0],v:[0,0,1],w:[0,1,0]}}[s.ax];
const flp=k=>k.map(q=>q[2]?[-q[0],q[1],-q[2]]:[-q[0],q[1]]),fly=k=>k.map(q=>q[2]?[q[0],-q[1],-q[2]]:[q[0],-q[1]]);
export const mz=s=>s.fr?{...s,fr:Object.fromEntries(Object.entries(s.fr).map(([k,v])=>[k,[v[0],v[1],-v[2]]]))}:s.ax==='z'?{...s,a:-s.b,b:-s.a}:s.ax==='x'?{...s,p:s.p.map(q=>[-q[0],q[1]]),h:s.h.map(k=>k.map(q=>[-q[0],q[1]])),r:flp(s.r),rh:s.rh.map(flp)}:{...s,p:s.p.map(q=>[q[0],-q[1]]),h:s.h.map(k=>k.map(q=>[q[0],-q[1]])),r:fly(s.r),rh:s.rh.map(fly)};
export const move=(s,x,y,z)=>{const m={x:[z,y,x],y:[x,z,y],z:[x,y,z]}[s.ax],f=k=>k.map(q=>[q[0]+m[0],q[1]+m[1],...q.slice(2)]);return{...s,a:s.a+m[2],b:s.b+m[2],p:f(s.p),h:s.h.map(f),r:f(s.r),rh:s.rh.map(f)}};
const pip=(p,x,y)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if(a[1]>y!==b[1]>y&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c}return c};
const dEdge=(p,x,y)=>{let m=1e9;for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length],dx=b[0]-a[0],dy=b[1]-a[1],l=dx*dx+dy*dy||1,t=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/l));m=Math.min(m,Math.hypot(x-a[0]-t*dx,y-a[1]-t*dy))}return m};
export const box3=s=>{let u=1e9,v=1e9,U=-1e9,V=-1e9;for(const q of s.p){u=Math.min(u,q[0]);U=Math.max(U,q[0]);v=Math.min(v,q[1]);V=Math.max(V,q[1])}if(s.fr){const o=[1e9,1e9,1e9,-1e9,-1e9,-1e9];for(const q of s.p)for(const t of[s.a,s.b])fp(s.fr,q[0],q[1],t).forEach((x,k)=>{o[k]=Math.min(o[k],x);o[k+3]=Math.max(o[k+3],x)});return o}return s.ax==='z'?[u,v,s.a,U,V,s.b]:s.ax==='x'?[s.a,v,u,s.b,V,U]:[u,s.a,v,U,s.b,V]};
// عمق دخول النقطة جوه المجسم (0 لو بره)
export function depth(s,P){const dt=k=>(P[0]-s.fr.o[0])*s.fr[k][0]+(P[1]-s.fr.o[1])*s.fr[k][1]+(P[2]-s.fr.o[2])*s.fr[k][2];const[q,r,w]=s.fr?[dt('u'),dt('v'),dt('w')]:s.ax==='z'?P:s.ax==='x'?[P[2],P[1],P[0]]:[P[0],P[2],P[1]];const e=Math.min(w-s.a,s.b-w);if(e<=0||!pip(s.p,q,r))return 0;let d=Math.min(e,dEdge(s.p,q,r));for(const h of s.h){if(pip(h,q,r))return 0;d=Math.min(d,dEdge(h,q,r))}return d}
export function samples(s,step=12){const o=[],W=s.b-s.a,nz=Math.max(2,Math.min(60,Math.ceil(W/step)));const P=(q,r,w)=>s.fr?fp(s.fr,q,r,w):s.ax==='z'?[q,r,w]:s.ax==='x'?[w,r,q]:[q,w,r];const ring=[s.p,...s.h];for(const k of ring)for(let i=0;i<k.length;i++){const a=k[i],b=k[(i+1)%k.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]),m=Math.max(1,Math.min(80,Math.ceil(l/step)));for(let j=0;j<m;j++){const q=a[0]+(b[0]-a[0])*j/m,r=a[1]+(b[1]-a[1])*j/m;for(let z=0;z<=nz;z++)o.push(P(q,r,s.a+W*z/nz))}}
 let[u,v,U,V]=[1e9,1e9,-1e9,-1e9];for(const q of s.p){u=Math.min(u,q[0]);U=Math.max(U,q[0]);v=Math.min(v,q[1]);V=Math.max(V,q[1])}const nu=Math.min(40,Math.ceil((U-u)/step)),nv=Math.min(40,Math.ceil((V-v)/step));for(let a=0;a<=nu;a++)for(let b=0;b<=nv;b++){const q=u+(U-u)*a/nu,r=v+(V-v)*b/nv;if(pip(s.p,q,r)&&!s.h.some(h=>pip(h,q,r)))for(const w of[s.a,(s.a+s.b)/2,s.b])o.push(P(q,r,w))}return o}
export const STEEL=7.85e-6;
