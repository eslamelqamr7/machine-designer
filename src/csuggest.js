import {use,run,swing,SEC,PIPE,SRB,AS,hoist,geom,sec,pipe,tip,ltb,boomM} from './ccalc.js';
const MG=.92,good=(i,k)=>{const{c,o}=run(i),u=use(i,c);return k.every(x=>o[x].s!=='bad'&&!(u[x]>MG))};
const up=(v,s)=>Math.ceil(v/s-1e-9)*s,g=9.81;
export const AUTO=['mh','C','vh','sec','pip','hh','dt','dr','wr','Lr','tb','tt','tc','tl','te','be','nb','db','Db','tp','hg','tg','aw','Bf','hf','hef'];
const TH=[8,10,12,15,16,20,25,30,35,40,50,60];
export function suggest(i,t){const set=(k,v)=>{if(!t[k])i[k]=v};const h=hoist(i.Q);set('mh',h[1]);set('C',h[2]);set('vh',h[3]);
 const st={dt:60,dr:45,wr:15,Lr:50,tb:10,tt:15,tc:8,tl:12,te:15,be:'M16'};for(const k in st)set(k,st[k]);
 const Sx=t.sec?[i.sec]:Object.keys(SEC).filter(k=>SEC[k][1]>=h[4]&&SEC[k][1]<=h[5]),Px=t.pip?[i.pip]:PIPE;const f2=1.2+.68*i.vh,Ps=(i.Q+i.mL+i.mh)*g,Pd=1.5*f2*(i.Q+i.mL)*g+1.35*1.05*i.mh*g,Hh=Math.max(250,.05*Ps);
 for(let n=0;n<3;n++){let best=null;for(const s of Sx)for(const p of Px){const q={...i,sec:s,pip:p};if(!t.hh)q.hh=Math.max(SEC[s][0]+90,Math.min(1400,up(.12*i.R+.9*+p.split('x')[0],10)));const o=geom(q),S=o.s,P=o.p,Wb=S.m*o.Lb/1000*g;if(o.Lb<400||o.yL<i.hg+i.tp+80)continue;const cost=S.m*o.Lb/1000*1.15+P.m*o.hcol/1000*(P.D>410?1.15:1)+.35*o.w*o.hh*2*10*7.85e-6;if(best&&cost>=best[0])continue;
   if(tip(q,o,Ps).d>i.R/i.lim*.9)continue;const b=boomM(q,o,Pd,Wb,Hh),l=ltb(S,o.lc,+i.fyb),fd=i.fyb/1.1;if(b.My/l.Mb+b.Mz/S.Wz/fd>.9||P.D/P.t>90*235/i.fyp)continue;{const e=Math.min(25,.2*S.b),m=.5*(S.b-S.tw)-.8*S.r-e;if(Pd*.375>MG*2*(m+e)*S.tf**2*i.fyb/(4*m))continue}const M=Pd*i.R+1.42*Wb*o.Lb*.6+1.5*Hh*o.yb;if(M/P.W>.8*i.fyp/1.1)continue;
   const Ml=f2*(i.Q+i.mL)*g*i.R,Md=(i.mh*g*i.R+Wb*o.Lb*.6),nc=i.cy*300*i.yr,L=(i.wt==='1'?56:40)*Math.pow(2e6/nc,nc<=5e6?1/3:1/5)*(nc<=5e6?1:.885)/1.15;if(swing(i.kq*Ml,Md,+i.swg)/P.W>L*.9||i.kq*Ml/S.Wy>L*71/(i.wt==='1'?56:40)*.9)continue;best=[cost,s,p,q.hh]}
  if(best){set('sec',best[1]);set('pip',best[2]);set('hh',best[3])}else{if(!t.sec)i.sec='HEB 500';if(!t.pip)i.pip='914x25';if(!t.hh)i.hh=1200}
  const ok=(...k)=>good(i,k);const D=Object.keys(SRB).map(Number);
  const tr=(k,L,...s)=>{if(t[k])return ok(...s);for(const v of L){i[k]=v;if(ok(...s))return true}return false};
  tr('dt',D.filter(d=>d>=40),'brg','pin');
  const rol=()=>{if(!t.dr&&!t.wr&&!t.Lr){let done=false;for(const d of D){i.dr=d;const q=SRB[d];for(const[w,l]of[[.15,2],[.22,2.6],[.3,3.2],[.4,4]]){i.wr=Math.max(10,up(q[1]*w,2.5));i.Lr=up(Math.max(q[2]+16,q[2]*l*.8),5);i.tl=Math.max(12,TH.find(x=>x>=d*.22));if(t.tl)i.tl=t.tl===1?i.tl:i.tl;if(ok('axle','roll')){done=true;break}}if(done)break}}else{tr('Lr',[40,50,60,80,100,120,150,180],'roll');tr('dr',D,'axle')}
  tr('tl',TH.filter(x=>x>=12),'axle');return tr('tb',[10,12,15,16,20,25,30,...X],'ring')};let X=[];const h0=i.hh;if(!rol()&&!t.hh)for(let k=0;k<14;k++){i.hh+=60;if(geom(i).yL<i.hg+i.tp+80){i.hh-=60;break}if(rol())break}if(!ok('ring')&&!t.hh){X=[35,40,50,60];for(let k=0;k<14;k++){i.hh=h0+k*100;if(geom(i).yL<i.hg+i.tp+80){i.hh-=100;break}if(rol())break}}
  if(!tr('dt',D.filter(d=>d>=40),'brg','pin')&&!t.hh)for(let k=0;k<10;k++){i.hh+=100;if(geom(i).yL<i.hg+i.tp+80){i.hh-=100;break}rol();if(tr('dt',D.filter(d=>d>=40),'brg','pin'))break}
  if(!t.tt||!t.tc){for(const a of TH.filter(x=>x>=15)){set('tt',a);if(run(i).c.st2<=MG*i.fy/1.1)break}for(const a of TH.filter(x=>x>=(i.Q>2500?12:i.Q>800?10:8))){set('tc',a);if(ok('plates'))break}}
  cn:for(const b of['M16','M20','M24','M30','M36']){set('be',b);for(const e of TH.filter(x=>x>=15&&x>=.8*+b.slice(1))){set('te',e);if(ok('conn'))break cn}}}
 if(!t.dt)for(let k=0;k<4&&!good(i,['brg','pin']);k++){const d=[40,45,50,60,70,80,90,100,110,120,130],j=d.indexOf(+i.dt);if(j<d.length-1)i.dt=d[j+1]}
 const P=pipe(i.pip),ok=k=>good(i,[k]);
 an:for(const n of[8,12,16])for(const b of['M16','M20','M24','M30','M36']){const d=+b.slice(1);set('nb',n);set('db',b);set('Db',up(P.D+2*(2.2*d+25),10));if(t.nb&&t.db&&t.Db)break an;const m=Math.max(6,Math.ceil(i.Db/2/40)*0+0);if(Math.PI*i.Db/i.nb<3.2*d)continue;const c=run(i).c;if(c.ua<=.75)break an}
 bs:for(const a of TH.filter(x=>x>=20)){set('tp',a);for(const q of[8,10,12,15,16,20,25]){set('tg',q);set('hg',up(Math.max(120,Math.min(22*i.tg,2.2*(i.Db-P.D)/2)),10));if(ok('base'))break bs}}
 for(let a=Math.min(5,Math.floor(P.t*.75));a<=P.t*.75;a++){set('aw',a);if(good(i,['weld']))break}
 const d=+i.db.slice(1);if(i.fd==='0')set('hef',Math.floor(i.sl/1.5/5)*5);else{fd:for(const H of[600,800,1000,1200,1500]){set('hf',H);for(let k=15;k<=40;k+=5){if(k*d>i.hf-150)break;set('hef',Math.max(200,up(k*d,10)));let b=1200;set('Bf',4000);if(ok('found')){break fd}}if(i.Bf&&t.hf)break}
  for(let b=800;b<=6000;b+=100){set('Bf',b);if(b>=i.Db+300&&ok('stab')&&ok('found'))break}}
 return i}
