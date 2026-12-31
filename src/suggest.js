import {run,UC,layout} from './calc.js';
import {HU,GBX,parts} from './bparts.js';
const up=(v,s)=>Math.ceil(v/s-1e-9)*s;
const J={25:70,30:83,35:92,40:102,45:105,50:111,55:130,60:143,65:149,70:152,75:159,80:165,85:175,90:187,100:320,110:350,120:350,130:380,140:420};
const BL=d=>HU[d]?HU[d][2]:d<=90?'M20':'M24';
export const AUTO=['a','lz','pz','gb','T2','k1','Dmin','D','ds','arm','de','sb','blt','Tgb','trav','bay','mM','mR','dr','dsr','lk1','lk2','hs','ts','aL','tL','bf','td','tp','off'];
const K=[[10,120],[16,160],[20,200],[31.5,250],[40,315],[63,400],[100,500],[160,630],[250,800]],DD=[180,200,250,315,400,500,630,800],DS=[20,25,30,35,40,50];
// بيملا القيم اللي المستخدم ملمسهاش، من الأصغر للأكبر لحد ما الفحص يعدّي
export function suggest(i,t){const set=(k,v)=>{if(!t[k])i[k]=v};const ok=(o,l)=>l.every(k=>o[k].s!=='bad');
 set('k1',10);set('Dmin',120);set('D',180);set('ds',65);set('hs',220);set('ts',3);set('aL',60);set('tL',3);set('dr',60);set('dsr',20);set('bay',2000);
 set('lz',Math.max(200,Math.min(1200,up(i.L*.2,200))));set('pz',Math.min(200,i.lz||200));
 const a0=Math.max(200,Math.min(800,up(i.L/8,100)));set('mM',up(718*(.25+.75*i.L/6000)*(.4+.6*run(i).c.B/800),10));
 // الرولات: أوسع مسافة وأصغر عمود يعدّوا
 done:for(const a of[800,600,500,400,300,200].filter(x=>x<=a0).concat(a0<800&&![600,500,400,300,200].includes(a0)?[a0]:[]).sort((x,y)=>y-x)){set('a',a);for(const d of DS){set('dsr',d);set('dr',d<=20?60:d<=35?89:108);const r=run(i);set('mR',Math.round(6.5*(i.dr/60)**1.5*r.c.face/850*10)/10);if(r.o.idler.s==='ok'&&r.c.Tsag/r.c.B<=45)break done;if(t.dsr)break}if(t.a)break}
 for(let n=0;n<3;n++){let c=run(i).c;set('T2',up(Math.max(c.Tsag*1.08,c.T2s*1.5,200),50));c=run(i).c;
  const k=K.find(x=>c.T1/c.B<=.8*x[0])||K[K.length-1];set('k1',k[0]);set('Dmin',i.k1>=250?800:(K.find(x=>x[0]>=i.k1)||k)[1]);
  set('D',DD.find(d=>d>=Math.max(180,i.Dmin,+i.ds*2.3,i.dr+110))||800);c=run(i).c;{const e=Object.entries(GBX).sort((a,b)=>a[1][2]-b[1][2]),q=e.find(x=>x[1][2]>=c.To*1.25)||e[e.length-1];set('gb',q[0]);const G=GBX[i.gb];if(G[2]>=c.To*1.05){set('Tgb',G[2]);set('de',G[0]);t={...t,de:1}}else set('Tgb',up(c.To*1.4,1))}
  set('de',[14,18,19,24,25,28,30,35,38,42,48,55,60,70,80,90,100,110,125,140,160].find(d=>.577*i.Sy/(16*Math.max(c.To,i.Tgb)*1000/(Math.PI*d**3))>=2.5)||160);
  if(!t.ds)for(const d of Object.keys(UC).map(Number)){i.ds=d;if(d<i.de+5&&d<140)continue;if(HU[d])set('arm',Math.max(100,up(105+HU[d][3]+Math.max(0,(i.lk1-80)/2),5)));const o=run(i).o;if(['bend','comb','fat','defl','brg'].every(k=>o[k].s==='ok')&&(t.td||[15,20,25,30].some(v=>{i.td=v;return run(i).o.pul.s==='ok'})))break}}
 set('lk1',up(Math.max(80,+i.ds*1.2),5));set('lk2',Math.min(up(Math.max(40,i.de*1.6),5),(GBX[i.gb]||[0,112])[1]-10));let c=run(i).c;set('trav',Math.min(1000,up(Math.max(c.trn*1.5,c.Lb*.012,100),50)));
 if(!t.lk2)for(let n=0;n<20&&run(i).c.nj<1.5&&i.lk2+5<=(GBX[i.gb]||[0,112])[1]-10;n++)i.lk2+=5;
 set('sb',J[+i.ds]||149);set('blt',BL(+i.ds));const hm=Math.max(220,up(i.D+i.tB+i.dr/2+4,10));set('hs',Math.min(800,hm));
 fr:for(const s of[3,4,5,6,8,10,12]){set('ts',s);for(const m of[1,1.3,1.6]){set('hs',Math.min(800,up(hm*m,10)));if(run(i).o.frame.s==='ok')break fr;if(t.hs)break}if(t.ts)break}
 lg:for(const s of[60,80,100,120]){set('aL',s);set('bf',Math.max(60,i.aL));for(const w of[3,4,5,6,8,10]){set('tL',w);if(run(i).o.leg.s==='ok')break lg;if(t.tL)break}if(t.aL)break}
 set('off',Math.max(70,(HU[+i.ds]||HU[85])[3]+10));for(const v of[10,12,16,20,25]){if(v>10&&v>(HU[+i.ds]||HU[85])[9]-1)break;set('tp',v);if(t.tp||run(i).o.plate.s==='ok')break}
 for(const v of[6,8,10,12,15,20,25,30]){set('td',v);if(t.td||run(i).o.pul.s==='ok')break}
 if(!t.mM){const P=parts(i,run(i).c);if(P.kgMade)i.mM=up(P.kgMade+P.kgBuy,1)}
 return i}
