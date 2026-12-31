import * as T from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js';
import {layout} from './calc.js';
let META={},SPEC=null;
export const BELT={NAMES:{belt:'السير',pulleyH:'بكرة الراس (الدرايف)',pulleyT:'بكرة التيل',shaft:'الأعمدة',idler:'الرولات',frame:'الهيكل',leg:'الأرجل',brg:'البلي',drive:'الجيربوكس والموتور',takeup:'الشداد',plate:'ألواح البلي',guard:'الواقيات',load:'الحمل'},
PSTEP:{belt:'sag',pulleyH:'slip',pulleyT:'takeup',shaft:'bend',idler:'idler',frame:'frame',leg:'leg',brg:'brg',drive:'gear',takeup:'takeup',plate:'plate',guard:null,load:'duty'},
COL:{belt:0x2f6b57,pulleyH:0xb9bec4,pulleyT:0xb9bec4,shaft:0x8d949c,idler:0xcfd3d7,frame:0x2c6fa8,leg:0x24577f,brg:0x3d4650,drive:0x9a5b22,takeup:0xc99a2e,plate:0x6d7f8f,guard:0xe6b422,load:0xc9a877},
EXP:{belt:[0,900,0],load:[0,1500,0],pulleyH:[900,250,0],pulleyT:[-900,250,0],shaft:[0,0,0],idler:[0,450,0],leg:[0,-450,0],drive:[500,0,900],brg:[0,0,350],plate:[0,0,220],takeup:[-500,0,220],guard:[0,650,500],frame:[0,0,0]}};
export let NAMES=BELT.NAMES,PSTEP=BELT.PSTEP;let COL=BELT.COL,EXP=BELT.EXP,BM='belt';
let R,scene,cam,ctl,root,groups={},spin=[],loads=[],host=null,tapCb=null,cur={i:null,c:null},st={run:true,ex:0,hid:{guard:true},hl:null},arrows,need=true,last=0,ro;
export let ok=false;
export function machine(K){META=K.META;SPEC=K.spec||null;BM=K.mot?'belt':K.id;NAMES=K.V3.NAMES;PSTEP=K.V3.PSTEP;COL=K.V3.COL;EXP=K.V3.EXP;for(const k in mat){mat[k].dispose();delete mat[k]}st.hid=K.mot?{guard:true}:{};st.hl=null;st.mfg=false}
export function init(cb){tapCb=cb;try{R=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'low-power'})}catch(e){return false}
 ok=true;R.setPixelRatio(Math.min(devicePixelRatio||1,2));R.domElement.className='gl';scene=new T.Scene();cam=new T.PerspectiveCamera(32,1,10,60000);
 scene.add(new T.HemisphereLight(0xffffff,0xb8a898,2.1));const d=new T.DirectionalLight(0xffffff,2);d.position.set(3000,6000,4000);scene.add(d);
 ctl=new OrbitControls(cam,R.domElement);ctl.enableDamping=true;ctl.dampingFactor=.12;ctl.addEventListener('change',()=>need=true);
 let dn=null;R.domElement.addEventListener('pointerdown',e=>dn=[e.clientX,e.clientY]);R.domElement.addEventListener('pointerup',e=>{if(!dn||Math.hypot(e.clientX-dn[0],e.clientY-dn[1])>8)return;const b=R.domElement.getBoundingClientRect();const rc=new T.Raycaster();rc.setFromCamera(new T.Vector2((e.clientX-b.left)/b.width*2-1,-(e.clientY-b.top)/b.height*2+1),cam);const h=rc.intersectObjects(root.children,true).find(x=>x.object.isMesh&&vis(x.object));if(h&&tapCb)tapCb(h.object.userData.p,h.object.userData.no)});
 ro=new ResizeObserver(size);requestAnimationFrame(loop);return true}
const vis=o=>{while(o){if(!o.visible)return false;o=o.parent}return true};
function size(){if(!host)return;const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;R.setSize(w,h);cam.aspect=w/h;cam.updateProjectionMatrix();need=true}
export function mount(el){if(!ok||host===el&&R.domElement.parentNode===el)return;ro.disconnect();host=el;if(el){el.prepend(R.domElement);ro.observe(el);size()}}
export function unmount(){host=null;ro&&ro.disconnect();if(ok)R.domElement.remove()}
const mat={};const M=p=>mat[p]||(mat[p]=new T.MeshStandardMaterial({color:COL[p],roughness:.62,metalness:p==='shaft'||p.startsWith('pulley')||p==='idler'?.35:.05,side:T.DoubleSide}));
function add(p,geo,x,y,z){const m=new T.Mesh(geo,M(p));m.position.set(x,y,z);m.userData.p=p;groups[p].add(m);return m}
const box=(p,w,h,d,x,y,z)=>add(p,new T.BoxGeometry(w,h,d),x,y,z);
const cyl=(p,r,l,x,y,z,s=28)=>add(p,new T.CylinderGeometry(r,r,l,s).rotateX(Math.PI/2),x,y,z);
export function build(i,c,P){if(!ok)return;if(BM!=='belt'||(st.mfg&&P)){solids(i,c,P);return}cur={i,c};dimG=null;if(root){root.traverse(o=>o.geometry&&o.geometry.dispose());scene.remove(root)}
 root=new T.Group();groups={};spin=[];loads=[];for(const k in COL){groups[k]=new T.Group();root.add(groups[k])}
 const L=i.L,B=c.B,F=c.face,W=c.web,rp=i.D/2,hs=i.hs,yI=hs+6,yS=yI+i.dr/2-rp,y=layout(i),tb=Math.max(i.tB,4),yf=-(i.Hb-i.tB-i.dr/2-yI);
 const X=x=>x-L/2;
 // السير
 const sh=new T.Shape();const ring=(o,r)=>{o.moveTo(0,-r);o.lineTo(L,-r);o.absarc(L,0,r,-Math.PI/2,Math.PI/2,false);o.lineTo(0,r);o.absarc(0,0,r,Math.PI/2,Math.PI*1.5,false)};ring(sh,rp+tb);const ho=new T.Path();ring(ho,rp+.5);sh.holes.push(ho);
 add('belt',new T.ExtrudeGeometry(sh,{depth:B,bevelEnabled:false,curveSegments:20}),X(0),yS,-B/2);
 // البكر
 for(const[p,x]of[['pulleyH',L],['pulleyT',0]]){const g=new T.Group();g.position.set(X(x),yS,0);groups[p].add(g);const pr=[];const ri=rp-5;const pf=[[ri,-F/2],[rp-.75,-F/2],[rp,0],[rp-.75,F/2],[ri,F/2]].map(a=>new T.Vector2(a[0],a[1]));
  const m=new T.Mesh(new T.LatheGeometry(pf.concat([pf[0]]),36).rotateX(Math.PI/2),M(p));m.userData.p=p;g.add(m);const hx=c.bc/2-i.arm;for(const s of[-1,1]){const h=new T.Mesh(new T.CylinderGeometry(ri,ri,8,30).rotateX(Math.PI/2),M(p));h.position.z=s*Math.min(hx,F/2-15);h.userData.p=p;g.add(h);const b=new T.Mesh(new T.CylinderGeometry(c.d*.7,c.d*.7,90,24).rotateX(Math.PI/2),M(p));b.position.z=s*Math.min(hx,F/2-46);b.userData.p=p;g.add(b);
   for(let k=0;k<4;k++){const q=new T.Mesh(new T.CylinderGeometry(ri*.13,ri*.13,10,12).rotateX(Math.PI/2),M('brg'));q.position.set(Math.cos(k*Math.PI/2)*ri*.78,Math.sin(k*Math.PI/2)*ri*.78,s*Math.min(hx,F/2-15));q.userData.p=p;g.add(q)}}
  spin.push([g,rp])}
 // الأعمدة
 cyl('shaft',c.d/2,c.bc+80,X(L),yS,0);cyl('shaft',i.de/2,112,X(L),yS,c.bc/2+40+56);cyl('shaft',c.d/2,c.bc+20,X(0),yS,0);
 // الرولات
 const idl=(x,yy)=>{const g=new T.Group();g.position.set(X(x),yy,0);groups.idler.add(g);const a=new T.Mesh(new T.CylinderGeometry(i.dr/2,i.dr/2,F,24).rotateX(Math.PI/2),M('idler'));a.userData.p='idler';g.add(a);const b=new T.Mesh(new T.CylinderGeometry(i.dsr/2,i.dsr/2,W-2,14).rotateX(Math.PI/2),M('idler'));b.userData.p='idler';g.add(b);spin.push([a,i.dr/2]);for(const s of[-1,1]){const k=new T.Mesh(new T.BoxGeometry(80,70,4),M('idler'));k.position.set(0,-10,s*(W/2-3));k.userData.p='idler';g.add(k)}};
 y.top.forEach(x=>idl(x,yI));y.ret.forEach(x=>idl(x,yS-rp-tb-i.dr/2));
 // الهيكل
 const x0=-400,fl=L+150-x0;for(const s of[-1,1]){const z=s*(W/2+i.ts/2),zf=s*(W/2+i.bf/2),mx=X(x0+fl/2);const cut=Math.min(160,L*.05),wl=L-100-cut;
  box('frame',wl,hs,i.ts,X(cut+wl/2),hs/2,z);box('frame',cut-x0,78,i.ts,X((x0+cut)/2),39,z);box('frame',250,Math.max(20,yS-c.d/2-15),i.ts,X(L+25),Math.max(20,yS-c.d/2-15)/2,z);
  box('frame',fl,i.ts,i.bf,mx,i.ts/2,zf);box('frame',wl,i.ts,i.bf,X(cut+wl/2),hs-i.ts/2,zf);box('frame',fl,20,i.ts,mx,10,s*(W/2+i.bf));box('frame',wl,20,i.ts,X(cut+wl/2),hs-10,s*(W/2+i.bf));
  // ألواح وبلي
  const zp=s*(W/2+i.ts+5);box('plate',200,268,10,X(L),142,zp);box('plate',610,74,10,X(-145),45,zp);box('plate',610,42,10,X(-145),yS+76+21,zp);box('plate',40,152,10,X(140),yS,zp);
  const zb=s*(W/2+i.ts+34);const k=c.d/65;box('brg',188*k,188*k,24,X(L),yS,s*(W/2+i.ts+22));cyl('brg',68*k,46,X(L),yS,s*(W/2+i.ts+42));box('brg',200*k,150,46,X(0),yS,zb);cyl('brg',60*k,58,X(0),yS,zb);
  for(const a of[-1,1])for(const b of[-1,1])cyl('brg',12,16,X(L)+a*i.sb/2,yS+b*i.sb/2,s*(W/2+i.ts+42),6);
  const q=add('takeup',new T.CylinderGeometry(12,12,420,16).rotateZ(Math.PI/2),X(-310),yS,zb);box('takeup',12,268,80,X(-456),142,s*(W/2+i.ts+40));add('takeup',new T.CylinderGeometry(20,20,20,6).rotateZ(Math.PI/2),X(-474),yS,zb);
  for(const x of[-250,-170])void x;
  // الأرجل
  y.legs.forEach((x,k)=>{const lh=Math.max(60,c.be?c.hls[k]:-yf-66),g=new T.Group();g.position.set(X(x),0,0);g.rotation.z=-(c.be||0);groups.leg.add(g);const p=(geo,y,z)=>{const m=new T.Mesh(geo,M('leg'));m.position.set(0,y,z);m.userData.p='leg';g.add(m)};const z=s*(W/2+i.bf/2);p(new T.BoxGeometry(i.aL,lh+(c.be?i.aL/2*Math.tan(c.be):0),i.aL),-lh/2,z);p(new T.BoxGeometry(100,6,155),-lh-63,z);p(new T.CylinderGeometry(9,9,62,10),-lh-31,z);if(s>0)for(let n=Math.max(1,Math.ceil((lh-150)/1000)),j=0;j<n;j++)p(new T.BoxGeometry(40,40,W+i.bf-i.aL),-lh+lh*(j+.3)/n,0)});
 }
 for(const fx of[.24,.34,.6,.86])box('frame',40,80,W,X(L*fx),Math.max(45,yS-rp-tb-i.dr-50),0);
 for(const s of[-1,1])if(c.be)box('frame',L-180,100,2,X(L/2-20),yI+i.dr/2+tb+58,s*(B/2-8));else if(i.lz>0)box('frame',i.lz,100,2,X(i.lz/2+120),yI+i.dr/2+tb+58,s*(B/2-8));
 // الدرايف
 const gz=c.bc/2+40+56,gs=Math.min(3.2,Math.max(1,Math.cbrt(c.Pm/370)));box('drive',150*gs,190*gs,112,X(L),yS,gz);cyl('drive',62*gs,122,X(L),yS,gz);add('drive',new T.CylinderGeometry(65*gs,65*gs,230*gs,28).rotateZ(Math.PI/2),X(L)-195*gs,yS-75*gs,gz);add('drive',new T.CylinderGeometry(70*gs,70*gs,40,28).rotateZ(Math.PI/2),X(L)-330*gs,yS-75*gs,gz);box('drive',90*gs,45*gs,90*gs,X(L)-190*gs,yS,gz);
 if(c.bk){const b=c.bk;cyl('drive',b[3]/2,b[2],X(L),yS,-(c.zBk+15+b[2]/2));cyl('shaft',b[0]/2,b[2]+30,X(L),yS,-(c.zBk+b[2]/2))}
 // الواقيات
 box('guard',420*gs+150,2,170,X(L)-110*gs,yS+130*gs,gz);box('guard',420*gs+150,250*gs,2,X(L)-110*gs,yS,gz+86);box('guard',440,2,W+130,X(-220),yS+150,0);box('guard',2,200,W+130,X(-490),yS+50,0);box('guard',120,2,W-10,X(L)+rp+tb+75,yS+rp-20,0);
 // الحمل
 const p=i.lUnit+i.gap,n=Math.max(1,Math.min(40,Math.floor(L/p)));const lg=new T.BoxGeometry(i.lUnit*.94,i.hUnit,i.bUnit,1,1,1);for(let k=0;k<n;k++){const m=new T.Mesh(lg,M('load'));m.userData={p:'load',s:k*L/n};m.position.y=yS+rp+tb+i.hUnit/2;groups.load.add(m);loads.push(m)}
 arrows=new T.Group();root.add(arrows);root.rotation.z=c.be||0;scene.add(root);cur.geo={yS,rp,tb,yf,X,W,gz};apply()}
// مجسم من القطع الحقيقية
const M2=(p,k)=>{const id=k?p+'|'+k:p;return M(p)};
function geoOf(s){const sh=new T.Shape(s.p.map(q=>new T.Vector2(q[0],q[1])));s.h.forEach(h=>sh.holes.push(new T.Path(h.map(q=>new T.Vector2(q[0],q[1])))));const g=new T.ExtrudeGeometry(sh,{depth:s.b-s.a,bevelEnabled:false});g.translate(0,0,s.a);const m=new T.Matrix4();if(s.fr){const{o,u,v,w}=s.fr;m.set(u[0],v[0],w[0],o[0],u[1],v[1],w[1],o[1],u[2],v[2],w[2],o[2],0,0,0,1);g.applyMatrix4(m);g.computeVertexNormals();return g}if(s.ax==='x')m.set(0,0,1,0, 0,1,0,0, 1,0,0,0, 0,0,0,1);else if(s.ax==='y')m.set(1,0,0,0, 0,0,1,0, 0,1,0,0, 0,0,0,1);else return g;g.applyMatrix4(m);const ix=g.index,ps=g.attributes.position;if(ix){for(let k=0;k<ix.count;k+=3){const a=ix.getX(k);ix.setX(k,ix.getX(k+1));ix.setX(k+1,a)}}else for(const n of['position','normal','uv']){const A=g.attributes[n];if(!A)continue;const z=A.itemSize;for(let k=0;k<A.count;k+=3)for(let q=0;q<z;q++){const t=A.array[k*z+q];A.array[k*z+q]=A.array[(k+1)*z+q];A.array[(k+1)*z+q]=t}}g.computeVertexNormals();return g}
const join=l=>{const g=l.map(s=>{const q=geoOf(s);return q.index?q.toNonIndexed():q});return g.length>1?mergeGeometries(g):g[0]};
function solids(i,c,P){cur={i,c,P};dimG=null;if(root){root.traverse(o=>o.geometry&&o.geometry.dispose());scene.remove(root)}root=new T.Group();groups={};spin=[];loads=[];for(const k in COL){groups[k]=new T.Group();root.add(groups[k])}const off=BM==='belt'?-i.L/2:0;
 P.list.forEach(p=>{const by={};p.sol.forEach(s=>(by[s.g]=by[s.g]||[]).push(s));for(const k in by){const G=groups[k]?k:Object.keys(COL)[0],m=new T.Mesh(join(by[k]),M(G));m.position.x=off;m.userData={p:k,no:p.no,part:p};groups[G].add(m)}});(P.extra||[]).forEach(s=>{const m=new T.Mesh(geoOf(s),M(s.g));m.position.x=off;m.userData.p=s.g;groups[s.g].add(m)});arrows=new T.Group();root.add(arrows);root.rotation.z=P.V&&P.V.rot||0;scene.add(root);cur.geo={X:x=>x+off,...(P.V||{})};apply()}
export function onlyPart(no){if(!ok||!root)return;const b=new T.Box3();root.traverse(o=>{if(o.isMesh&&o.userData.part){const on=!no||o.userData.no===no;o.material=on&&no?PM:M(o.userData.p);o.renderOrder=on&&no?2:0;if(on)b.expandByObject(o)}});if(no){for(const k in mat){mat[k].transparent=true;mat[k].opacity=.1;mat[k].depthWrite=false}if(!b.isEmpty()){const s=new T.Sphere();b.getBoundingSphere(s);fly(s.center,Math.max(120,s.radius),b)}}else apply();need=true}
const PM=new T.MeshStandardMaterial({color:0xc62828,roughness:.6,side:T.DoubleSide});
function arr(x,y,z,dx,dy,dz,len,col){const a=new T.ArrowHelper(new T.Vector3(dx,dy,dz).normalize(),new T.Vector3(x,y,z),len,col,len*.28,len*.16);a.line.material.linewidth=2;a.traverse(o=>{if(o.material){o.material.depthTest=false;o.renderOrder=9}});arrows.add(a)}
export function forces(k){if(!ok||!arrows)return;arrows.clear();if(BM!=='belt'){need=true;return}const{i,c,geo:q}=cur;const red=0xc62828,b=0x7a3fb0;if(k==='t12'){arr(q.X(i.L+40),q.yS+q.rp+40,c.B/2,-1,0,0,460,red);arr(q.X(i.L+40),q.yS-q.rp-40,c.B/2,-1,0,0,460*i.T2/c.T1,b)}
 if(k==='shaft')for(const s of[-1,1]){arr(q.X(i.L),q.yS,s*(c.bc/2-i.arm),-1,0,0,520,red);arr(q.X(i.L),q.yS,s*c.bc/2,1,0,0,520,b)}
 if(k==='frame'){const l=layout(i).legs;for(let x=l[0]+c.bayA*.1;x<l[1];x+=c.bayA*.2)arr(q.X(x),i.hs+300,q.W/2+20,0,-1,0,280,red)}
 if(k==='leg')for(const x of layout(i).legs){arr(q.X(x),300,q.W/2+30,0,-1,0,280,red);arr(q.X(x),q.yf-280,q.W/2+30,0,1,0,270,b)}need=true}
// ---------- علامات المقاسات على الـ 3D
let dimG=null;
function tag(t){const c=document.createElement('canvas'),x=c.getContext('2d');const F='600 44px Plex,system-ui,sans-serif';x.font=F;const w=Math.ceil(x.measureText(t).width)+48;c.width=w;c.height=76;x.font=F;x.fillStyle='#C62828';x.beginPath();x.rect(0,0,w,76);x.fill();x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';x.fillText(t,w/2,40);const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;const m=new T.Sprite(new T.SpriteMaterial({map:tx,depthTest:false,sizeAttenuation:false}));m.renderOrder=12;m.userData.w=w/76;return m}
function spec(k){if(SPEC)return SPEC(k,cur.i,cur.c,cur.geo);const{i,c,geo:q}=cur,y=layout(i),X=q.X,W=q.W,yS=q.yS,rp=q.rp,tb=q.tb,yI=i.hs+6,top=yS+rp+tb,zo=W/2+i.bf+70,xm=X(i.L/2);
 const l1=y.top[y.top.length-1],l0=y.top[y.top.length-2]??l1-i.a,x2=y.top[1]??y.top[0]+i.pz,m=X(i.L*.45),hl=i.lUnit*.47,bh=i.bUnit/2,ht=top+i.hUnit,g=y.legs,zl=W/2+i.bf/2,hh=Math.max(60,-q.yf-66),dg=(d,x,yy,z)=>[[x,yy-d/2,z],[x,yy+d/2,z]];
 const vert=(x,h,lo)=>{const s=Math.sin(c.be||0),k=Math.cos(c.be||0),x0=lo?X(0):X(i.L);return[[x-s*h,top-(x-x0)*0-k*h,zl],[x,top,zl]]};
 const S={lUnit:[[m-hl,ht+30,bh],[m+hl,ht+30,bh]],bUnit:[[m+hl,ht+30,-bh],[m+hl,ht+30,bh]],hUnit:[[m+hl+30,top,bh],[m+hl+30,ht,bh]],gap:[[m+hl,ht+40,bh],[m+hl+Math.max(i.gap,25),ht+40,bh]],c:[[m,top+15,bh],[m,top+15,bh+i.c]],
 L:[[X(0),yS,zo+120],[X(i.L),yS,zo+120]],B:[[m,top+25,-c.B/2],[m,top+25,c.B/2]],tB:[[X(i.L*.5),yS+rp,c.B/2+6],[X(i.L*.5),yS+rp+tb,c.B/2+6]],
 a:[[X(l0),yI+i.dr/2+30,c.face/2],[X(l1),yI+i.dr/2+30,c.face/2]],pz:[[X(y.top[0]),yI+i.dr/2+30,c.face/2],[X(x2),yI+i.dr/2+30,c.face/2]],lz:[[X(0),top+40,c.B/2],[X(i.lz),top+40,c.B/2]],
 D:dg(i.D,X(i.L),yS,c.face/2+8),Dmin:dg(i.D,X(0),yS,c.face/2+8),ds:dg(c.d,X(i.L),yS,c.bc/2-i.arm*.35),arm:[[X(i.L),yS+c.d/2+50,c.bc/2-i.arm],[X(i.L),yS+c.d/2+50,c.bc/2]],de:dg(i.de,X(i.L),yS,c.bc/2+152),lk1:[[X(i.L),yS+c.d/2+12,c.bc/2-i.arm-i.lk1/2],[X(i.L),yS+c.d/2+12,c.bc/2-i.arm+i.lk1/2]],lk2:[[X(i.L),yS+i.de/2+10,q.gz-i.lk2/2],[X(i.L),yS+i.de/2+10,q.gz+i.lk2/2]],
 trav:[[X(-i.trav),yS+rp+60,zo],[X(0),yS+rp+60,zo]],off:[[X(i.L),yS+115,W/2+i.ts+10],[X(i.L),yS+115,W/2+i.ts+10+i.off]],sb:[[X(i.L)-i.sb/2,yS+i.sb/2+25,W/2+80],[X(i.L)+i.sb/2,yS+i.sb/2+25,W/2+80]],
 bay:[[X(g[1]),-hh*.4,zl+70],[X(g[2]??g[0]),-hh*.4,zl+70]],hs:[[xm,0,zo-20],[xm,i.hs,zo-20]],bf:[[xm,i.hs+25,W/2],[xm,i.hs+25,W/2+i.bf]],ts:[[xm,i.hs+18,W/2],[xm,i.hs+18,W/2+i.ts]],aL:[[X(i.L)-i.aL/2,-hh*.5,zl+i.aL/2+12],[X(i.L)+i.aL/2,-hh*.5,zl+i.aL/2+12]],tL:[[X(i.L)+i.aL/2-i.tL,-hh*.5,zl+i.aL/2+8],[X(i.L)+i.aL/2,-hh*.5,zl+i.aL/2+8]],hl:[[X(i.L)+80,-hh,zl],[X(i.L)+80,0,zl]],Hb:c.be?vert(X(0)-rp-250,i.Hb,1):[[X(i.L)+rp+190,q.yf,zl],[X(i.L)+rp+190,top,zl]],Hh:vert(X(i.L)+rp+260,i.Hh,0),
 dr:dg(i.dr,X(l1),yI,c.face/2+6),dsr:dg(i.dsr,X(l1),yI,c.face/2+14),face:[[X(i.L),yS+rp+60,-c.face/2],[X(i.L),yS+rp+60,c.face/2]],web:[[xm,i.hs+60,-W/2],[xm,i.hs+60,W/2]],bc:[[X(i.L),yS+rp+110,-c.bc/2],[X(i.L),yS+rp+110,c.bc/2]]};
 const A={v:[[m-700,top+70,0],[m+500,top+70,0]],T2:[[X(i.L),yS-rp-45,c.B/2],[X(i.L)-650,yS-rp-45,c.B/2]],T1:[[X(i.L),yS+rp+45,c.B/2],[X(i.L)-650,yS+rp+45,c.B/2]],sagL:[[X((l0+l1)/2),top+260,c.B/2],[X((l0+l1)/2),top+8,c.B/2]]};
 return S[k]?{p:S[k],two:true}:A[k]?{p:A[k]}:null}
export const EXTRA={face:'pulleyH',web:'frame',bc:'brg',T1:'belt',hl:'leg'};
export const partOf=k=>META[k]?META[k][2]:(BM==='belt'&&EXTRA[k])||(groups[k]?k:null);
let shown=null;
export function clearDim(){shown=null;st.hold=false;if(dimG){dimG.traverse(o=>{if(o.geometry&&!o.isSprite)o.geometry.dispose();if(o.material){o.material.map&&o.material.map.dispose();o.material.dispose()}});dimG.removeFromParent();dimG=null}need=true}
export function show(k,txt){if(!ok||!root)return;const p=partOf(k);clearDim();if(arrows)arrows.clear();shown=[k,txt];const s=spec(k),L=cur.i.L;const ld=BM==='belt'&&p==='load';st.hold=ld;
 if(ld&&loads.length){const l=cur.i.lUnit+cur.i.gap,n=loads.length,mid=Math.min(n-1,Math.floor(n/2));loads.forEach((m,j)=>{m.userData.s=((L*.45+(j-mid)*l)%L+L)%L;m.position.x=m.userData.s-L/2})}
 st.hl=BM==='belt'&&(k==='B'||k==='L')?'belt':p;st.ex=0;st.hid=BM==='belt'?{guard:p!=='guard',load:!ld}:{};apply();
 if(!s){focus(p||'all');return}
 const a=new T.Vector3(...s.p[0]),b=new T.Vector3(...s.p[1]),len=a.distanceTo(b),mid=a.clone().add(b).multiplyScalar(.5);
 root.updateMatrixWorld(true);const wd=v=>v.clone().applyMatrix4(root.matrixWorld),midW=wd(mid);const R0=Math.max(len*.62,len<40?130:len<200?230:300);const bx=new T.Box3().setFromCenterAndSize(midW,new T.Vector3(1,1,1).multiplyScalar(R0*1.1));let dir=null;
 if(k==='L'&&BM==='belt'){bx.setFromObject(groups.belt);bx.expandByPoint(wd(a));bx.expandByPoint(wd(b));dir=[.3,.38,.9]}
 fly(midW,R0,bx,dir);const dist=anim.d.distanceTo(midW),t=dist*.0042;
 dimG=new T.Group();const mt=()=>new T.MeshBasicMaterial({color:0xc62828,depthTest:false,transparent:true});const d=b.clone().sub(a).normalize(),qn=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),d);
 const cone=Math.min(t*7,len*.3),bar=(u,l,r)=>{const m=new T.Mesh(new T.CylinderGeometry(r,r,l,8),mt());m.position.copy(u);m.quaternion.copy(qn);m.renderOrder=10;dimG.add(m)};
 const small=len<t*14;if(small&&s.two){for(const[e,sg]of[[a,-1],[b,1]]){bar(e.clone().addScaledVector(d,sg*t*9),t*18,t*.8);const h=new T.Mesh(new T.ConeGeometry(t*2.2,t*6,14),mt());h.position.copy(e).addScaledVector(d,sg*t*3);h.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.clone().multiplyScalar(-sg));h.renderOrder=10;dimG.add(h)}}
 else{bar(mid,len,t*.8);for(const[e,sg]of s.two?[[a,-1],[b,1]]:[[b,1]]){const h=new T.Mesh(new T.ConeGeometry(cone*.36,cone,14),mt());h.position.copy(e).addScaledVector(d,-sg*cone/2);h.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.clone().multiplyScalar(sg));h.renderOrder=10;dimG.add(h)}
  if(s.two){const n=Math.abs(d.y)>.5?new T.Vector3(1,0,0):new T.Vector3(0,1,0);for(const e of[a,b]){const m=new T.Mesh(new T.BoxGeometry(t*1.2,t*1.2,t*1.2),mt());m.scale.set(1+Math.abs(n.x)*14,1+Math.abs(n.y)*14,1);m.position.copy(e);m.renderOrder=10;dimG.add(m)}}}
 if(txt){const g=tag(txt);const h=.075*(host&&host.clientHeight<260?1.35:.62);g.scale.set(h*g.userData.w,h,1);Math.abs(d.y)>.5&&!small?g.center.set(-.1,.5):g.center.set(.5,-.35);g.position.copy(small?b.clone().addScaledVector(d,t*14):mid);dimG.add(g)}
 root.add(dimG);need=true}
export const reshow=()=>{if(shown){const[k,t]=shown;show(k,t)}};export const isShown=()=>shown&&shown[0];
function apply(){for(const k in groups){groups[k].visible=!st.hid[k];const e=EXP[k];groups[k].position.set(e[0]*st.ex,e[1]*st.ex,e[2]*st.ex)}
 for(const k in mat){const on=!st.hl||st.hl===k;const m=mat[k];m.transparent=!on;m.opacity=on?1:.13;m.depthWrite=on;m.emissive.setHex(st.hl===k?0x1c0d00:0);m.needsUpdate=true}need=true}
export function set(o){Object.assign(st,o);if(ok&&root)apply()}
export const state=()=>st;
export function hide(k,v){st.hid[k]=v;if(ok)apply()}
export function focus(p){if(!ok||!root)return;if(p==='all'){fitAll();return}const g=groups[p];let bx=new T.Box3();const wasV=g&&g.visible;if(g){g.visible=true;bx.setFromObject(g);g.visible=wasV}if(!g||bx.isEmpty())bx.setFromObject(root);
 if(BM==='belt'&&(p==='shaft'||p==='plate'||p==='brg')){const q=cur.geo;bx=new T.Box3(new T.Vector3(q.X(cur.i.L)-420,q.yS-250,-q.gz),new T.Vector3(q.X(cur.i.L)+250,q.yS+250,q.gz+80));root.updateMatrixWorld(true);bx.applyMatrix4(root.matrixWorld)}
 const s=new T.Sphere();bx.getBoundingSphere(s);fly(s.center,s.radius,null)}
export function fitAll(dir){const b=new T.Box3();for(const k in groups)if(groups[k].visible&&(k!=='guard'||BM!=='belt'))b.expandByObject(groups[k]);fly(b.getCenter(new T.Vector3()),b.getSize(new T.Vector3()).length()/2,b,dir)}
let anim=null;function fly(ct,r,bx,dir){const v=(dir?new T.Vector3(...dir):new T.Vector3(.62,.42,.8)).normalize();const tv=Math.tan(cam.fov*Math.PI/360),th=tv*cam.aspect;let d=r/Math.sin(Math.atan(Math.min(tv,th)))*1.05;
 if(bx&&bx.isBox3){const f=v.clone().negate(),rt=new T.Vector3().crossVectors(f,new T.Vector3(0,1,0));if(rt.lengthSq()<1e-6)rt.set(1,0,0);rt.normalize();const up=new T.Vector3().crossVectors(rt,f);d=0;for(let n=0;n<8;n++){const c=new T.Vector3(n&1?bx.min.x:bx.max.x,n&2?bx.min.y:bx.max.y,n&4?bx.min.z:bx.max.z).sub(ct);d=Math.max(d,Math.abs(c.dot(rt))/th-c.dot(f),Math.abs(c.dot(up))/tv-c.dot(f))}d*=1.07}
 anim={a:ctl.target.clone(),b:ct.clone(),c:cam.position.clone(),d:ct.clone().addScaledVector(v,d),t:0};ctl.maxDistance=60000}
function loop(t){requestAnimationFrame(loop);if(!host||!root||document.hidden){last=t;return}const dt=Math.min(.05,(t-last)/1000);last=t;
 if(anim){anim.t=Math.min(1,anim.t+dt*2.2);const e=1-(1-anim.t)**3;ctl.target.lerpVectors(anim.a,anim.b,e);cam.position.lerpVectors(anim.c,anim.d,e);need=true;if(anim.t>=1)anim=null}
 if(st.run&&!st.hold&&spin.length){const v=(cur.c.va||cur.i.v)*1000;for(const[g,r]of spin)g.rotation.z-=v/r*dt;const L=cur.i.L;for(const m of loads){m.userData.s=(m.userData.s+v*dt)%L;m.position.x=m.userData.s-L/2}need=true}
 ctl.update();if(need){need=false;R.render(scene,cam)}}
export function jump(){if(anim){anim.t=1}}

export function snap(){if(!ok||!root)return'';const w=st.hid,h=st.hl,e=st.ex,cp=cam.position.clone(),tg=ctl.target.clone(),as=cam.aspect,sz=R.getSize(new T.Vector2());clearDim();if(arrows)arrows.clear();st.hid=BM==='belt'?{guard:true}:{};st.hl=null;st.ex=0;apply();root.updateMatrixWorld(true);R.setSize(700,340);cam.aspect=700/340;cam.updateProjectionMatrix();fitAll();cam.position.copy(anim.d);cam.lookAt(anim.b);anim=null;R.render(scene,cam);const u=R.domElement.toDataURL('image/png');st.hid=w;st.hl=h;st.ex=e;cam.position.copy(cp);ctl.target.copy(tg);cam.aspect=as;cam.updateProjectionMatrix();R.setSize(sz.x,sz.y);apply();return u}

// صور عرض السعر: 3D ملوّن، و3 مساقط خطوط على أبيض. بترجع مكان المكنة جوه كل صورة عشان الأبعاد
export function shots(P,col){if(!ok)return null;const C=col||COL,S=new T.Scene(),G=new T.Group(),W=new T.Group(),mats={},lm=new T.LineBasicMaterial({color:0x2b211a}),wm=new T.MeshLambertMaterial({color:0xf2efeb,emissive:0x2a2a2a,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:1.5,polygonOffsetUnits:2}),geos=[];
 const by={},IN=/^(N\d|B3|IH|IS|K\d|HB|PD)/,sd=[];P.list.filter(p=>!IN.test(p.no)).forEach(p=>p.sol.forEach(s=>{if(s.g==='pad'||s.g==='anchor')return;const g0=geoOf(s),g=g0.index?g0.toNonIndexed():g0;const c=C[s.g]??0x888888;(by[c]=by[c]||[]).push(g);sd.push(new T.EdgesGeometry(g,32))}));for(const c in by){const g=mergeGeometries(by[c]);by[c].forEach(q=>q.dispose());geos.push(g);const m=mats[c]=new T.MeshStandardMaterial({color:+c,roughness:.62,metalness:.05,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:1.5,polygonOffsetUnits:2});G.add(new T.Mesh(g,m))}const eg=mergeGeometries(sd);sd.forEach(q=>q.dispose());geos.push(eg);W.add(new T.LineSegments(eg,lm));const A=new T.Group();A.add(G,W);A.rotation.z=P.V&&P.V.rot||0;S.add(A);S.add(new T.HemisphereLight(0xffffff,0xb8a898,2.1));const d=new T.DirectionalLight(0xffffff,2);d.position.set(3000,6000,4000);S.add(d);A.updateMatrixWorld(true);const b=new T.Box3().setFromObject(G),ct=b.getCenter(new T.Vector3()),sz=b.getSize(new T.Vector3()),far=sz.length()*2+2000;
 const old=R.getSize(new T.Vector2()),pr=R.getPixelRatio(),out={};R.setPixelRatio(1);R.setClearColor(0xffffff,1);try{const p=new T.PerspectiveCamera(26,1.7,10,far*8),v=new T.Vector3(.55,.42,.8).normalize(),tv=Math.tan(p.fov*Math.PI/360),th=tv*1.7,f=v.clone().negate(),rt=new T.Vector3().crossVectors(f,new T.Vector3(0,1,0)).normalize(),up=new T.Vector3().crossVectors(rt,f);let q=0;for(let n=0;n<8;n++){const c=new T.Vector3(n&1?b.min.x:b.max.x,n&2?b.min.y:b.max.y,n&4?b.min.z:b.max.z).sub(ct);q=Math.max(q,Math.abs(c.dot(rt))/th-c.dot(f),Math.abs(c.dot(up))/tv-c.dot(f))}p.position.copy(ct).addScaledVector(v,q*1.05);p.lookAt(ct);R.setSize(1360,800,false);R.render(S,p);out.iso=R.domElement.toDataURL('image/jpeg',.9);
 G.children.forEach(m=>m.material=wm);for(const[k,w,h,dir,u]of[['front',sz.x,sz.y,[0,0,1],[0,1,0]],['top',sz.x,sz.z,[0,1,0],[0,0,-1]],['side',sz.z,sz.y,[1,0,0],[0,1,0]]]){const mg=Math.max(w,h)*.02,k1=Math.min(1500/(w+2*mg),900/(h+2*mg)),X=Math.round((w+2*mg)*k1),Y=Math.round((h+2*mg)*k1),o=new T.OrthographicCamera(-w/2-mg,w/2+mg,h/2+mg,-h/2-mg,1,far*2);o.up.set(...u);o.position.copy(ct).addScaledVector(new T.Vector3(...dir),far*.8);o.lookAt(ct);R.setSize(X,Y,false);R.render(S,o);out[k]={u:R.domElement.toDataURL('image/png'),w:X,h:Y,x0:mg*k1,x1:(w+mg)*k1,y0:mg*k1,y1:(h+mg)*k1}}
 }finally{R.setPixelRatio(pr);R.setClearColor(0,0);R.setSize(old.x,old.y);geos.forEach(g=>g.dispose());Object.values(mats).forEach(m=>m.dispose());lm.dispose();wm.dispose();need=true}return out}
