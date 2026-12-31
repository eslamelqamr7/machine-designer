import {fmt} from './units.js';
import {HU,GBX} from './bparts.js';
const g=9.81,PI=Math.PI,E=207000;
export const BELTS=[300,400,500,650,800,1000,1200,1400];
export const MOTORS=[120,180,250,370,550,750,1100,1500,2200,3000,4000,5500,7500,11000,15000,18500,22000,30000,37000,45000,55000,75000,90000];
export const RATIOS=[7.5,10,15,20,25,30,40,50,60,80,100];
export const KEYS=[[10,3,3],[12,4,4],[17,5,5],[22,6,6],[30,8,7],[38,10,8],[44,12,8],[50,14,9],[58,16,10],[65,18,11],[75,20,12],[85,22,14],[95,25,14],[110,28,16],[130,32,18],[150,36,20],[170,40,22]];
export const UC={25:['205',14.0,7.85],30:['206',19.5,11.3],35:['207',25.7,15.4],40:['208',29.1,17.8],45:['209',34.1,21.3],50:['210',35.1,23.3],55:['211',43.4,29.4],60:['212',52.4,36.2],65:['213',57.2,40.1],70:['214',62.2,44.1],75:['215',67.4,48.3],80:['216',72.7,53],85:['217',84,61.9],90:['218',96.1,71.5],100:['22220',433,490,1],110:['22222',572,640,1],120:['22224',652,765,1],130:['22226',758,930,1],140:['22228 CC',743,900,1]};
export const BOLT={M6:20.1,M8:36.6,M10:58,M12:84.3,M14:115,M16:157,M20:245,M24:353,M30:561,M33:694,M36:817};
export const IDB={20:['6204',12.7,47,6.55],25:['6205',14,52,7.8],30:['6206',19.5,62,11.2],35:['6207',25.5,72,15.3],40:['6208',30.7,80,19],50:['6210',35.1,90,23.2]};
export const keyFor=d=>{const k=KEYS.find(k=>d<=k[0]);return k?{b:k[1],h:k[2]}:{b:28,h:16}};
export const bn=b=>b[3]?b[0]+' (كرسي SNL)':'UC '+b[0];
const up=(l,v)=>l.find(x=>x>=v-1e-9);
// q: نوع الكمية، u: وحدة العرض، d: القيمة بوحدة الأساس (الطول mm)
export const IN={
 mUnit:{t:'وزن الشيكارة أو الكرتونة',q:'mass',u:'kg',d:50,min:.1,max:10000},
 lUnit:{t:'طول الشيكارة في اتجاه السير',q:'len',u:'mm',d:900,min:50,max:6000},
 bUnit:{t:'عرض الشيكارة',q:'len',u:'mm',d:650,min:50,max:1300},
 hUnit:{t:'ارتفاع الشيكارة',q:'len',u:'mm',d:220,min:20,max:3000},
 rig:{t:'نوع الحمل',opt:[['0','مرن: شيكارة بتفرش على السير'],['1','صلب: كرتونة أو طبلية قاعها ناشف']],d:'0'},
 gap:{t:'المسافة بين كل شيكارة والتانية',q:'len',u:'mm',d:0,min:0,max:5000},
 v:{t:'سرعة السير المطلوبة',q:'speed',u:'m/s',d:.264,min:.02,max:3},
 L:{t:'طول المكنة (الناقل)',q:'len',u:'m',d:6000,min:1500,max:20000},
 c:{t:'الفاضي بين الشيكارة وحرف السير',q:'len',u:'mm',d:50,min:10,max:300},
 B:{t:'عرض السير',opt:[['0','اختيار تلقائي'],...BELTS.map(b=>[String(b),b+' mm'])],d:0},
 qB:{t:'وزن متر السير',q:'lin',u:'kg/m',d:5.5,min:.3,max:40,est:'افتراض متحفظ من Rev P. سيور الكتالوج حوالي 2 kg/m'},
 tB:{t:'تخانة السير',q:'len',u:'mm',d:6,min:1,max:25},
 k1:{t:'شد السير عند استطالة 1% (k1%)',q:'kten',u:'N/mm',d:10,min:1,max:1000,est:'تقدير. خده من داتا شيت السير'},
 a:{t:'المسافة بين الرولات',q:'len',u:'mm',d:800,min:150,max:2000},
 sagL:{t:'أقصى ترخيم مسموح',q:'pct',u:'%',d:3,min:.5,max:5},
 T2:{t:'شد السير وقت التركيب T2',q:'force',u:'N',d:2200,min:50,max:1000000},
 kd:{t:'معامل الخبطة وقت التحميل',d:1.5,min:1,max:4,est:'1.5 إنزال هادي، 2 بونش أو كلارك'},
 lz:{t:'طول منطقة التحميل',q:'len',u:'mm',d:1200,min:0,max:5000},
 pz:{t:'خطوة الرولات في منطقة التحميل',q:'len',u:'mm',d:200,min:100,max:1000},
 f:{t:'معامل الاحتكاك f',d:.05,min:.01,max:.2,est:'0.02 إلى 0.03 نضيف، 0.05 جو متربّ'},
 mR:{t:'الوزن الدوّار للرول الواحد',q:'mass',u:'kg',d:6.5,min:.3,max:300},
 FN:{t:'المقاومات الثانوية',q:'force',u:'N',d:110,min:0,max:5000,est:'تقدير: ثني السير والتسارع والجوانب'},
 kF:{t:'معامل التصميم للشد',d:1.5,min:1,max:3},
 D:{t:'قطر البكرة',q:'len',u:'mm',d:180,min:80,max:800},
 Dmin:{t:'أقل قطر بكرة للسير',q:'len',u:'mm',d:120,min:20,max:800,est:'تقدير. من داتا شيت السير'},
 eta:{t:'كفاءة الجيربوكس η',d:.75,min:.3,max:.99},
 sf:{t:'معامل الخدمة للموتور',d:1.5,min:1,max:3},
 nm:{t:'سرعة الموتور',q:'rpm',u:'rpm',d:1400,min:600,max:3000},
 Tgb:{t:'عزم الجيربوكس المقنن من الكتالوج',q:'torque',u:'N·m',d:147,min:1,max:200000},
 vlt:{t:'جهد الموتور (3 فاز)',q:'volt',u:'V',d:220,min:100,max:690},
 cosf:{t:'cos φ',d:.75,min:.4,max:1},
 etam:{t:'كفاءة الموتور',d:.75,min:.4,max:.98},
 mu:{t:'معامل احتكاك السير مع البكرة μ',d:.25,min:.05,max:.6,est:'0.25 صلب جاف، حوالي 0.35 مطاط'},
 wrap:{t:'زاوية اللف',q:'deg',u:'°',d:180,min:90,max:270},
 ds:{t:'قطر العمود عند البلي',opt:Object.keys(UC).map(k=>[k,'Ø'+k+' ('+(UC[k][3]?'':'UC ')+UC[k][0]+')']),d:65},
 arm:{t:'من مركز البلي لمركز الـ hub',q:'len',u:'mm',d:140,min:20,max:600},
 Su:{t:'مقاومة الشد القصوى للعمود Su',q:'stress',u:'MPa',d:600,min:300,max:1200,est:'C45 حوالي 600'},
 Sy:{t:'إجهاد الخضوع للعمود Sy',q:'stress',u:'MPa',d:340,min:180,max:1000},
 de:{t:'قطر طرف العمود في الجيربوكس',q:'len',u:'mm',d:25,min:12,max:160},
 Kf:{t:'معامل تركيز الإجهاد في الانحناء Kf',d:2.14,min:1,max:4},
 Kfs:{t:'معامل تركيز الإجهاد في الالتواء Kfs',d:3,min:1,max:4},
 nReq:{t:'معامل الأمان المطلوب',d:2,min:1.1,max:5},
 lk1:{t:'طول خابور الـ hub',q:'len',u:'mm',d:80,min:10,max:300},
 lk2:{t:'طول خابور الجيربوكس',q:'len',u:'mm',d:40,min:10,max:300},
 lh:{t:'العمر المطلوب للبلي',q:'time',u:'h',d:20000,min:500,max:200000},
 trav:{t:'مشوار الشداد المختار',q:'len',u:'mm',d:250,min:20,max:1000},
 cr:{t:'فقد الشد بالزحف في السير',q:'pct',u:'%',d:35,min:0,max:80,est:'تقدير. اسأل مورد السير'},
 ec:{t:'استطالة دائمة على العمر',q:'pct',u:'%',d:1.5,min:0,max:5,est:'تقدير'},
 tmp:{t:'حرارة الجو',q:'temp',u:'°C',d:40,min:-20,max:120},
 off:{t:'بروز مركز البلي عن وش اللوح',q:'len',u:'mm',d:70,min:10,max:300},
 sb:{t:'المسافة بين مسامير البلي',q:'len',u:'mm',d:149,min:40,max:700},
 blt:{t:'مقاس مسمار البلي (8.8)',opt:Object.keys(BOLT).map(k=>[k,k]),d:'M16'},
 tp:{t:'تخانة لوح البلي',opt:[10,12,16,20,25].map(k=>[String(k),k+' mm']),d:10},
 bay:{t:'المسافة بين الأرجل',q:'len',u:'mm',d:2000,min:500,max:5000},
 hs:{t:'ارتفاع الجنب',q:'len',u:'mm',d:220,min:100,max:800},
 bf:{t:'عرض الفلانشة',q:'len',u:'mm',d:60,min:20,max:120},
 ts:{t:'تخانة صاج الجنب',q:'len',u:'mm',d:3,min:1.5,max:16},
 fy:{t:'إجهاد خضوع صاج الهيكل',q:'stress',u:'MPa',d:235,min:150,max:700},
 mM:{t:'وزن المكنة التقديري',q:'mass',u:'kg',d:718,min:20,max:100000,est:'من Rev P. حدّثه لو غيّرت المقاسات'},
 aL:{t:'ضلع ماسورة الرجل',q:'len',u:'mm',d:60,min:25,max:250},
 tL:{t:'تخانة ماسورة الرجل',q:'len',u:'mm',d:3,min:1.5,max:16},
 Hb:{t:'ارتفاع سطح السير عن الأرض',q:'len',u:'mm',d:850,min:400,max:2500},
 td:{t:'تخانة قرص البكرة',opt:[6,8,10,12,15,20,25,30].map(k=>[String(k),k+' mm']),d:15},
 dr:{t:'قطر الرول',q:'len',u:'mm',d:60,min:30,max:160},
 dsr:{t:'قطر عمود الرول',opt:[20,25,30,35,40,50].map(k=>[String(k),'Ø'+k]),d:20}
};
IN.kj={t:'مضاعف العزم وقت الزنقة',d:2,min:1,max:4,est:'حوالي 2 مع VFD محدود. راجع إعداد حد التيار'};IN.rev={t:'السير بيعكس اتجاهه؟',opt:[['0','لأ، اتجاه واحد'],['1','آه، رايح جاي']],d:0};
IN.gb={t:'مقاس الجيربوكس NMRV',opt:['050','063','075','090','110','130','150'].map(k=>[k,'NMRV '+k]),d:'063'};IN.brk={t:'طول التناية عندك',q:'len',u:'mm',d:3000,min:1000,max:6500};
export const defaults=()=>Object.fromEntries(Object.entries(IN).map(([k,o])=>[k,o.d]));
const f=fmt;
const r=(t,v,q,u,key)=>({t,v,q,u,key});
const S={};
S.duty=(i,c)=>{c.p=(i.lUnit+i.gap)/1000;c.qL=i.mUnit/c.p;c.Q=3.6*c.qL*i.v;c.N=3600*i.v/c.p;c.ql=i.mUnit/(i.lUnit/1000);c.w=(c.ql+i.qB)*g;c.Lm=i.L/1000;
 return{s:'ok',sub:[`qL = ${f(i.mUnit)} / ${f(c.p)} = ${f(c.qL)} kg/m`,`Q = 3.6 × ${f(c.qL)} × ${f(i.v)} = ${f(c.Q)} t/h`,`N = 3600 × ${f(i.v)} / ${f(c.p)} = ${f(c.N)} /h`,`الحمل تحت القطعة نفسها = ${f(i.mUnit)} / ${f(i.lUnit/1000)} = ${f(c.ql)} kg/m`],
 out:[r('الحمل على المتر qL',c.qL,'lin','kg/m',1),r('السعة القصوى Q',c.Q,'flow','t/h'),r('عدد الشكاير في الساعة',c.N)]}};
S.width=(i,c)=>{c.Br=i.bUnit+2*i.c;const sel=up(BELTS,c.Br);c.B=+i.B||sel||1400;c.face=c.B+50;c.web=c.face+50;c.bc=c.web+100;const ok=c.B>=c.Br;
 return{s:ok?'ok':'bad',m:ok?`${c.B} mm بيسيب ${f((c.B-i.bUnit)/2)} mm كل جنب`:`العرض ده أقل من المطلوب ${f(c.Br)} mm`,sub:[`B_req = ${f(i.bUnit)} + 2 × ${f(i.c)} = ${f(c.Br)} mm`,`B = ${c.B} mm`,`وش البكرة = ${c.B} + 50 = ${c.face} mm`,`بين الجنبين = ${c.face} + 50 = ${c.web} mm`],
 out:[r('عرض السير B',c.B,'len','mm',1),r('العرض المطلوب',c.Br,'len','mm'),r('وش البكرة والرول',c.face,'len','mm'),r('الفاضي بين الجنبين',c.web,'len','mm'),r('بين مركزي البلي',c.bc,'len','mm')]}};
S.sag=(i,c)=>{const a=i.a/1000;c.Tsag=c.w*a/(8*i.sagL/100);c.sag=c.w*a*a/(8*i.T2)*1000;c.sagp=c.sag/i.a*100;const ok=c.sagp<=i.sagL+1e-9;
 return{s:ok?'ok':'bad',m:ok?`الترخيم ${f(c.sagp)}% أقل من ${f(i.sagL)}%`:`الترخيم ${f(c.sagp)}% زيادة. ارفع الشد لـ ${f(c.Tsag)} N أو قرّب الرولات`,sub:[`w = (${f(c.ql)} + ${f(i.qB)}) × 9.81 = ${f(c.w)} N/m`,`T_min = ${f(c.w)} × ${f(a)} / (8 × ${f(i.sagL/100)}) = ${f(c.Tsag)} N`,`δ = ${f(c.w)} × ${f(a)}² / (8 × ${f(i.T2)}) = ${f(c.sag)} mm`],
 out:[r('الترخيم δ',c.sag,'len','mm',1),r('نسبة الترخيم',c.sagp,'pct','%'),r('أقل شد مطلوب للترخيم',c.Tsag,'force','N'),r('الحمل الموزع w (N/m)',c.w)]}};
export function layout(i){const x=[],s0=Math.max(i.pz,i.D/2+i.tB+i.dr/2+32),e0=Math.max(i.a/2,i.D/2+i.dr/2+20);if(i.lz>0)for(let p=s0;p<=Math.min(i.lz+1,i.L-e0-i.dr-20);p+=i.pz)x.push(p);const lim=Math.max(s0-1,(x.length?x[x.length-1]+Math.max(i.a*.25,i.dr+20):0));const t=[];for(let p=i.L-e0;p>lim;p-=i.a)t.push(p);t.reverse();
 const n=Math.max(1,Math.round(i.L/3000));const b=[];for(let k=0;k<n;k++)b.push(i.L*(k+.5)/n);const m=Math.max(1,Math.round(i.L/i.bay));const l=[];for(let k=0;k<=m;k++)l.push(i.L*k/m);return{top:x.concat(t),ret:b,legs:l}}
S.pull=(i,c)=>{const y=layout(i);c.nT=y.top.length;c.nR=y.ret.length;c.nLeg=y.legs.length*2;c.bayA=i.L/(y.legs.length-1);c.qRO=c.nT*i.mR/c.Lm;c.qRU=c.nR*i.mR/c.Lm;c.FH=i.f*g*c.Lm*(c.qRO+c.qRU+2*i.qB+c.qL);c.F0=c.FH+i.FN;c.F=c.F0*i.kF;
 return{s:'ok',sub:[`qRO = ${c.nT} × ${f(i.mR)} / ${f(c.Lm)} = ${f(c.qRO)} kg/m`,`qRU = ${c.nR} × ${f(i.mR)} / ${f(c.Lm)} = ${f(c.qRU)} kg/m`,`FH = ${f(i.f)} × 9.81 × ${f(c.Lm)} × (${f(c.qRO)} + ${f(c.qRU)} + 2×${f(i.qB)} + ${f(c.qL)}) = ${f(c.FH)} N`,`F = (${f(c.FH)} + ${f(i.FN)}) × ${f(i.kF)} = ${f(c.F)} N`],
 out:[r('قوة الشد المطلوبة F',c.F,'force','N',1),r('المقاومة الأساسية FH',c.FH,'force','N'),r('عدد الرولات العلوية',c.nT),r('عدد الرولات الراجعة',c.nR)]}};
S.power=(i,c)=>{c.P=c.F*i.v/i.eta;c.Pd=c.P*i.sf;c.Pm=up(MOTORS,c.Pd)||c.Pd;const top=c.Pd<=90000;c.I=c.Pm/(Math.sqrt(3)*i.vlt*i.etam*i.cosf);
 return{s:top?'ok':'bad',m:top?`موتور ${f(c.Pm/1000)} kW (${f(c.Pm/745.7)} HP) يكفي`:'القدرة أكبر من جدول البرنامج (90 kW)',sub:[`P = F·v/η = ${f(c.F)} × ${f(i.v)} / ${f(i.eta)} = ${f(c.P)} W`,`P_design = ${f(c.P)} × ${f(i.sf)} = ${f(c.Pd)} W = ${f(c.Pd/745.7)} HP`,`الموتور القياسي اللي فوقها = ${f(c.Pm/1000)} kW`,`I = ${f(c.Pm)} / (√3 × ${f(i.vlt)} × ${f(i.etam)} × ${f(i.cosf)}) = ${f(c.I)} A`],
 out:[r('الموتور المختار',c.Pm,'power','HP',1),r('القدرة المحسوبة',c.P,'power','W'),r('القدرة بمعامل الخدمة',c.Pd,'power','W'),r('تيار الموتور (تقديري)',c.I,'cur','A')]}};
S.gear=(i,c)=>{c.nr=60*i.v/(PI*i.D/1000);c.ir=i.nm/c.nr;c.i=RATIOS.reduce((a,b)=>Math.abs(b-c.ir)<Math.abs(a-c.ir)?b:a);c.n=i.nm/c.i;c.va=PI*i.D/1000*c.n/60;c.Tr=c.F*i.D/2000;c.To=9.55*c.Pm*i.eta/c.n;c.mg=c.To/c.Tr;c.fs=i.Tgb/c.To;const dv=Math.abs(c.va/i.v-1)*100;const s=c.mg<1||c.fs<1?'bad':dv>10||c.fs<1.2?'warn':'ok';
 return{s,m:c.mg<1?'العزم الخارج أقل من المطلوب':c.fs<1?'الجيربوكس أضعف من الموتور. كبّر الفريم':dv>10?`السرعة الفعلية هتفرق ${f(dv)}%. اظبطها بالـ VFD أو غيّر قطر البكرة`:`هامش العزم ${f(c.mg)}، ومعامل خدمة الجيربوكس ${f(c.fs)}`,sub:[`n = 60 × ${f(i.v)} / (π × ${f(i.D/1000)}) = ${f(c.nr)} rpm`,`i = ${f(i.nm)} / ${f(c.nr)} = ${f(c.ir)} → ${c.i}`,`v الفعلية = π × ${f(i.D/1000)} × ${f(c.n)} / 60 = ${f(c.va)} m/s`,`T_req = ${f(c.F)} × ${f(i.D/2000)} = ${f(c.Tr)} N·m`,`T_out = 9550 × ${f(c.Pm/1000)} × ${f(i.eta)} / ${f(c.n)} = ${f(c.To)} N·m`],
 out:[r('نسبة الجيربوكس',`1 : ${c.i}`,null,null,1),r('سرعة البكرة',c.n,'rpm','rpm'),r('سرعة السير الفعلية',c.va,'speed','m/s'),r('العزم المطلوب',c.Tr,'torque','N·m'),r('العزم الخارج الصافي',c.To,'torque','N·m'),r('هامش العزم',c.mg),r('معامل خدمة الجيربوكس',c.fs)]}};
S.slip=(i,c)=>{const th=i.wrap*PI/180;c.T1=i.T2+c.F;c.eu=Math.exp(i.mu*th);c.T2s=c.F/(c.eu-1);c.ratio=c.T1/i.T2;c.gm=i.T2/c.T2s;const ok=c.gm>=1.2;
 return{s:c.gm<1?'bad':ok?'ok':'warn',m:c.gm<1?`السير هيزحلق. T2 لازم أكبر من ${f(c.T2s)} N`:`الشد ${f(c.gm)} مرة قد أقل شد يمنع الزحلقة`,sub:[`T1 = ${f(i.T2)} + ${f(c.F)} = ${f(c.T1)} N`,`e^(μθ) = e^(${f(i.mu)} × ${f(th)}) = ${f(c.eu)}`,`T1/T2 = ${f(c.ratio)}  ≤  ${f(c.eu)}`,`T2_min = ${f(c.F)} / (${f(c.eu)} − 1) = ${f(c.T2s)} N`],
 out:[r('الشد المشدود T1',c.T1,'force','N',1),r('أقل T2 ضد الزحلقة',c.T2s,'force','N'),r('النسبة الفعلية T1/T2',c.ratio),r('النسبة المسموحة',c.eu)]}};
S.belt=(i,c)=>{c.kw=c.T1/c.B;c.el=c.kw/i.k1;const s=i.D<i.Dmin?'bad':c.el>1?'bad':c.el>.8?'warn':'ok';
 return{s,m:i.D<i.Dmin?'قطر البكرة أصغر من المسموح للسير':c.el>1?'الشد عدّى حد الـ 1% للسير':`السير شغال على ${f(c.el*100)}% من شد الـ 1%`,sub:[`k = T1/B = ${f(c.T1)} / ${c.B} = ${f(c.kw)} N/mm`,`ε = k / k1% = ${f(c.kw)} / ${f(i.k1)} = ${f(c.el)} %`,`D = ${f(i.D)} mm ≥ D_min = ${f(i.Dmin)} mm`],
 out:[r('شد السير لكل mm عرض',c.kw,'kten','N/mm',1),r('الاستطالة المرنة',c.el,'pct','%')]}};
S.creep=(i,c)=>{c.Ta=i.T2*(1-i.cr/100);c.sagc=c.w*(i.a/1000)**2/(8*c.Ta)*1000;c.scp=c.sagc/i.a*100;c.hom=(i.tmp+273.15)/1770;const bad=c.scp>i.sagL||c.Ta<c.T2s;
 return{s:bad?'warn':'ok',m:bad?`بعد الزحف الترخيم يبقى ${f(c.scp)}%. لازم إعادة شد بعد أول أسبوع`:'حتى بعد الزحف الشد لسه كافي',sub:[`T_after = ${f(i.T2)} × (1 − ${f(i.cr/100)}) = ${f(c.Ta)} N`,`δ_after = ${f(c.sagc)} mm = ${f(c.scp)} %`,`للصلب: T/Tm = ${f(i.tmp+273.15)} / 1770 = ${f(c.hom)}  <  0.3`],
 out:[r('الشد بعد الزحف',c.Ta,'force','N',1),r('الترخيم بعد الزحف',c.scp,'pct','%'),r('نسبة حرارة الصلب T/Tm',c.hom)]}};
S.takeup=(i,c)=>{c.Lb=2*i.L+PI*i.D;const e=((i.T2+c.T1)/2/c.B)/i.k1;c.trn=c.Lb*(e+i.ec)/100/2;c.tr2=c.Lb*.02;const ok=i.trav>=c.trn;const sc=(HU[+i.ds]||HU[85])[13];c.ss=i.T2/BOLT['M'+sc];
 return{s:ok?'ok':'bad',m:ok?`المشوار ${f(i.trav)} mm يغطي المطلوب ${f(c.trn)} mm`:'المشوار أقل من استطالة السير',sub:[`Lb = 2 × ${f(i.L)} + π × ${f(i.D)} = ${f(c.Lb)} mm`,`ε = ${f(e)} % مرنة + ${f(i.ec)} % دائمة`,`المشوار = Lb × ε / 2 = ${f(c.trn)} mm`,`قاعدة 2% المتحفظة = ${f(c.tr2)} mm`,`إجهاد مسمار الشد M${sc} = ${f(i.T2)} / ${BOLT['M'+sc]} = ${f(c.ss)} MPa`],
 out:[r('طول السير المفتوح',c.Lb,'len','m',1),r('المشوار المحسوب',c.trn,'len','mm'),r('المشوار بقاعدة 2%',c.tr2,'len','mm'),r('إجهاد مسمار الشد',c.ss,'stress','MPa')]}};
S.load=(i,c)=>{c.R=c.T1+i.T2;c.Ph=c.R/2;c.d=+i.ds;return{s:'ok',sub:[`R = T1 + T2 = ${f(c.T1)} + ${f(i.T2)} = ${f(c.R)} N`,`P = R/2 = ${f(c.Ph)} N لكل hub ولكل بلي`],out:[r('الحمل الكلي على البكرة R',c.R,'force','N',1),r('حمل كل hub وكل بلي P',c.Ph,'force','N')]}};
S.bend=(i,c)=>{c.M=c.Ph*i.arm/1000;c.sb=32*c.M*1000/(PI*c.d**3);c.nb=i.Sy/c.sb;return{s:c.nb>=i.nReq?'ok':'bad',m:`معامل الأمان على الخضوع ${f(c.nb)}`,sub:[`M = ${f(c.Ph)} × ${f(i.arm/1000)} = ${f(c.M)} N·m`,`σ = 32 × ${f(c.M*1000)} / (π × ${c.d}³) = ${f(c.sb)} MPa`],out:[r('إجهاد الانحناء σ',c.sb,'stress','MPa',1),r('عزم الانحناء M',c.M,'torque','N·m')]}};
S.tors=(i,c)=>{c.tau=16*c.To*1000/(PI*c.d**3);c.te=16*c.To*1000/(PI*i.de**3);c.tg=16*i.Tgb*1000/(PI*i.de**3);c.nt=.577*i.Sy/Math.max(c.te,c.tg);return{s:c.nt>=i.nReq?'ok':c.nt>=1?'warn':'bad',m:`أضعف نقطة طرف Ø${f(i.de)}، والأمان ${f(c.nt)}`,sub:[`τ عند Ø${c.d} = 16 × ${f(c.To*1000)} / (π × ${c.d}³) = ${f(c.tau)} MPa`,`τ عند Ø${f(i.de)} = ${f(c.te)} MPa`,`τ عند عزم الجيربوكس المقنن = ${f(c.tg)} MPa`,`n = 0.577 × ${f(i.Sy)} / ${f(Math.max(c.te,c.tg))} = ${f(c.nt)}`],out:[r('إجهاد القص عند طرف الجيربوكس',c.te,'stress','MPa',1),r('إجهاد القص عند العمود',c.tau,'stress','MPa'),r('معامل الأمان',c.nt)]}};
S.comb=(i,c)=>{c.se=Math.sqrt(c.sb**2+3*c.tau**2);c.nc=i.Sy/c.se;return{s:c.nc>=i.nReq?'ok':'bad',m:`معامل الأمان ${f(c.nc)}`,sub:[`σ' = √(${f(c.sb)}² + 3 × ${f(c.tau)}²) = ${f(c.se)} MPa`,`n = ${f(i.Sy)} / ${f(c.se)} = ${f(c.nc)}`],out:[r("الإجهاد المكافئ σ'",c.se,'stress','MPa',1),r('معامل الأمان',c.nc)]}};
S.fat=(i,c)=>{const d=c.d;c.ka=Math.min(1,4.51*i.Su**-.265);c.kb=d<=51?1.24*d**-.107:1.51*d**-.157;c.Se=c.ka*c.kb*.814*.5*i.Su;c.nf=1/(16/(PI*d**3)*(2*i.Kf*c.M*1000/c.Se+Math.sqrt(3)*i.Kfs*c.To*1000/i.Su));
 c.dreq=(16*i.nReq/PI*(2*i.Kf*c.M*1000/c.Se+Math.sqrt(3)*i.Kfs*c.To*1000/i.Su))**(1/3);
 return{s:c.nf>=i.nReq?'ok':c.nf>=1?'warn':'bad',m:c.nf>=i.nReq?`أمان التعب ${f(c.nf)}، أكبر من ${f(i.nReq)}`:`أمان التعب ${f(c.nf)} قليل. القطر المطلوب حوالي Ø${f(c.dreq)}`,sub:[`ka = 4.51 × ${f(i.Su)}^-0.265 = ${f(c.ka)}`,`kb = ${f(c.kb)}   ·   ke = 0.814 (99%)`,`Se = ${f(c.ka)} × ${f(c.kb)} × 0.814 × 0.5 × ${f(i.Su)} = ${f(c.Se)} MPa`,`1/n = 16/(π·${d}³) × [2·${f(i.Kf)}·${f(c.M*1000)}/${f(c.Se)} + √3·${f(i.Kfs)}·${f(c.To*1000)}/${f(i.Su)}]`,`n = ${f(c.nf)}`],out:[r('معامل أمان التعب n',c.nf,null,null,1),r('حد التحمل Se',c.Se,'stress','MPa'),r('أقل قطر مطلوب بالتعب',c.dreq,'len','mm')]}};
S.defl=(i,c)=>{const I=PI*c.d**4/64,l=c.bc,a=i.arm;c.I4=I;c.dl=c.Ph*a*(3*l*l-4*a*a)/(24*E*I);c.sl=c.Ph*a*(l-a)/(2*E*I)*180/PI;c.dL=l/1000;const s=c.dl>c.dL?'bad':c.sl>.5?'warn':'ok';return{s,m:`${f(c.dl)} mm مقابل حد ${f(c.dL)} mm`,sub:[`I = π × ${c.d}⁴ / 64 = ${f(I)} mm⁴`,`δ = ${f(c.Ph)}×${f(a)}×(3×${l}² − 4×${f(a)}²) / (24×207000×${f(I)}) = ${f(c.dl)} mm`,`الميل عند البلي = P·a·(l − a) / (2EI) = ${f(c.sl)}°`],out:[r('الترخيم في نص العمود',c.dl,'len','mm',1),r('الحد (l/1000)',c.dL,'len','mm'),r('ميل العمود عند البلي (°)',c.sl)]}};
S.key=(i,c)=>{const one=(d,L,T)=>{const k=keyFor(d);return{...k,t:2*T*1000/(d*k.b*L),p:4*T*1000/(d*k.h*L)}};c.k1=one(c.d,i.lk1,c.To);c.k2=one(i.de,i.lk2,Math.max(c.To,i.Tgb));const n=Math.min(.577*i.Sy/Math.max(c.k1.t,c.k2.t),i.Sy/Math.max(c.k1.p,c.k2.p));c.nk=n;return{s:n>=1.5?'ok':n>=1?'warn':'bad',m:`أقل معامل أمان ${f(n)}، عند خابور الجيربوكس في الغالب`,sub:[`عند Ø${c.d}: خابور ${c.k1.b}×${c.k1.h}×${f(i.lk1)} · τ = ${f(c.k1.t)} MPa · p = ${f(c.k1.p)} MPa`,`عند Ø${f(i.de)}: خابور ${c.k2.b}×${c.k2.h}×${f(i.lk2)} · τ = ${f(c.k2.t)} MPa · p = ${f(c.k2.p)} MPa`,`العزم عند الجيربوكس = ${f(Math.max(c.To,i.Tgb))} N·m`],out:[r('خابور الـ hub (b×h)',`${c.k1.b}×${c.k1.h}`,null,null,1),r('خابور الجيربوكس (b×h)',`${c.k2.b}×${c.k2.h}`),r('قص خابور الجيربوكس',c.k2.t,'stress','MPa'),r('ضغط خابور الجيربوكس',c.k2.p,'stress','MPa')]}};
S.jam=(i,c)=>{c.Tj=i.kj*c.To;c.Fj=2000*c.Tj/i.D;c.Fs=i.T2*(c.eu-1);c.tj=16*c.Tj*1000/(PI*i.de**3);const k=c.k2;c.kt=2*c.Tj*1000/(i.de*k.b*i.lk2);c.kpj=4*c.Tj*1000/(i.de*k.h*i.lk2);const Rj=2*i.T2+Math.min(c.Fj,c.Fs);c.sbj=32*(Rj/2*i.arm)/(PI*c.d**3);c.tsj=16*c.Tj*1000/(PI*c.d**3);c.sej=Math.sqrt(c.sbj**2+3*c.tsj**2);c.nj=Math.min(.577*i.Sy/c.tj,.577*i.Sy/c.kt,i.Sy/c.kpj,i.Sy/c.sej);const l=c.Fs<c.Fj;
 return{s:c.nj>=1.5?'ok':c.nj>=1?'warn':'bad',m:`أقل أمان وقت الزنقة ${f(c.nj)}. ${l?'السير هيزحلق على البكرة الأول':'السير مش هيزحلق، والحماية هي الـ VFD'}`,sub:[`T_jam = ${f(i.kj)} × ${f(c.To)} = ${f(c.Tj)} N·m`,`F_jam = 2T/D = ${f(c.Fj)} N`,`أقصى شد قبل الزحلقة = T2 · (e^(μθ) − 1) = ${f(c.Fs)} N`,`τ عند Ø${f(i.de)} = ${f(c.tj)} MPa`,`خابور الجيربوكس: τ = ${f(c.kt)} MPa · p = ${f(c.kpj)} MPa`,`σ' عند Ø${c.d} = ${f(c.sej)} MPa`,`n = ${f(c.nj)}`],out:[r('أقل معامل أمان وقت الزنقة',c.nj,null,null,1),r('عزم الزنقة',c.Tj,'torque','N·m'),r('قص طرف العمود',c.tj,'stress','MPa'),r('قص خابور الجيربوكس في الزنقة',c.kt,'stress','MPa'),r('ضغط خابور الجيربوكس في الزنقة',c.kpj,'stress','MPa')]}};
S.brg=(i,c)=>{const b=UC[c.d];c.uc=b;c.L10=(b[1]*1000/c.Ph)**(b[3]?10/3:3)*1e6/(60*c.n);c.s0=b[2]*1000/c.Ph;return{s:c.L10>=i.lh&&c.s0>=1.5?'ok':'bad',m:`${bn(b)} عمره النظري ${f(c.L10)} ساعة`,sub:[`P = ${f(c.Ph)} N · C = ${b[1]} kN · C0 = ${b[2]} kN`,`L10h = (${b[1]*1000}/${f(c.Ph)})^${b[3]?'10/3':'3'} × 10⁶ / (60 × ${f(c.n)}) = ${f(c.L10)} h`,`s0 = C0/P = ${f(c.s0)}`],out:[r('البلي',bn(b),null,null,1),r('العمر L10h',c.L10,'time','h'),r('الأمان الاستاتيكي s0',c.s0)]}};
S.plate=(i,c)=>{const A=BOLT[i.blt];c.Mp=c.Ph*i.off/1000;c.Fb=c.Mp*1000/i.sb;c.Fp=.6*580*A;c.ub=c.Fb/2/c.Fp;const Fv=c.Ph/4;c.uBt=Fv/(.6*800*A/1.25)+c.Fb/2/(1.4*.9*800*A/1.25);const hp=i.sb+70;c.sPl=6*c.Mp*1000/(hp*(+i.tp)**2);c.mt=.2*.6*580*A*parseInt(i.blt.slice(1))/1000;return{s:c.Fb/2<c.Fp&&c.uBt<=.67&&c.sPl<=355/1.5?'ok':'bad',m:c.sPl>355/1.5?`لوح البلي بيتني بإجهاد ${f(c.sPl)} MPa. زوّد التخانة`:`كل مسمار شايل ${f(c.uBt*100)}% من قدرته (شد وقص مع بعض)`,sub:[`M = ${f(c.Ph)} × ${f(i.off/1000)} = ${f(c.Mp)} N·m`,`قوة الازدواج = ${f(c.Mp*1000)} / ${f(i.sb)} = ${f(c.Fb)} N على مسمارين`,`قص وشد المسمار مع بعض = ${f(c.uBt)}، والحد 0.67`,`انحناء اللوح = 6 × ${f(c.Mp*1000)} / (${f(i.sb+70)} × ${f(+i.tp)}²) = ${f(c.sPl)} MPa، والحد 237`,`العزم = 0.2 × 0.6 × 580 × ${A} × ${i.blt.slice(1)} / 1000 = ${f(c.mt)} N·m`],out:[r('قوة الازدواج على صف المسامير',c.Fb,'force','N',1),r('عزم الربط',c.mt,'torque','N·m'),r('عزم الانحناء على اللوح',c.Mp,'torque','N·m'),r('إجهاد لوح البلي',c.sPl,'stress','MPa')]}};
export function sect(h,b,t,lip=20){const hw=h-2*t;const Iw=t*hw**3/12;const If=2*(b*t**3/12+b*t*((h-t)/2)**2);const ll=lip-t;const Il=2*(t*ll**3/12+t*ll*(h/2-t-ll/2)**2);const I=Iw+If+Il;return{I,Z:I/(h/2),A:t*hw+2*b*t+2*t*ll}}
S.frame=(i,c)=>{const s=sect(i.hs,i.bf,i.ts);c.sec=s;const L=c.bayA/1000;const sw=s.A*7850e-6*g;c.wf=c.w/2*i.kd+sw;c.Mf=c.wf*L*L/8;c.Nf=(c.T1+i.T2)/2;c.ef=Math.abs(i.hs+6+i.dr/2-i.D/2-i.hs/2);c.sN=c.Nf/s.A+c.Nf*c.ef/s.Z;c.sf=c.Mf*1000/s.Z+c.sN;c.df=5*c.wf/1000*c.bayA**4/(384*E*s.I);const n=i.fy/c.sf;return{s:n>=1.5&&c.df<c.bayA/500?'ok':'bad',m:`الإجهاد ${f(c.sf/i.fy*100)}% من الخضوع`,sub:[`w = ${f(c.w)}/2 × ${f(i.kd)} + وزن الجنب = ${f(c.wf)} N/m`,`M = ${f(c.wf)} × ${f(L)}² / 8 = ${f(c.Mf)} N·m`,`I = ${f(s.I)} mm⁴ · Z = ${f(s.Z)} mm³`,`شد السير بيضغط الجنب: N = (T1 + T2)/2 = ${f(c.Nf)} N، والترحيل ${f(c.ef)} mm → ${f(c.sN)} MPa`,`σ = M/Z + N/A + N·e/Z = ${f(c.sf)} MPa`,`δ = 5wL⁴/(384EI) = ${f(c.df)} mm`],out:[r('إجهاد الانحناء في الجنب',c.sf,'stress','MPa',1),r('عزم الانحناء',c.Mf,'torque','N·m'),r('الترخيم بين الأرجل',c.df,'len','mm')]}};
S.leg=(i,c)=>{const a=i.aL,t=i.tL,b=a-2*t;const A=a*a-b*b,I=(a**4-b**4)/12;c.hl=Math.max(100,i.Hb-i.tB-i.dr/2-(i.hs+6)-66);const rg=Math.sqrt(I/A);c.Wl=1.5*(i.mM+c.qL*c.Lm)*g/c.nLeg;c.scm=c.Wl/A+.1*c.Wl*c.hl/(I/(a/2));c.lam=2*c.hl/rg;c.Ncr=PI*PI*E*I/((2*c.hl)**2);c.nl=Math.min(c.Ncr/c.Wl,i.fy/c.scm);return{s:c.nl>=3?'ok':'bad',m:`الرجل تستحمل ${f(c.nl)} مرة قد الحمل`,sub:[`W = 1.5 × (${f(i.mM)} + ${f(c.qL*c.Lm)}) × 9.81 / ${c.nLeg} = ${f(c.Wl)} N (الـ 1.5 لأن الأرجل عمرها ما بتشيل بالتساوي)`,`A = ${f(A)} mm² · r = ${f(rg)} mm`,`σ = W/A + زقة جنبية 10% × الطول / Z = ${f(c.scm)} MPa`,`λ = 2 × ${f(c.hl)} / ${f(rg)} = ${f(c.lam)}`,`N_cr = π²EI/(2L)² = ${f(c.Ncr/1000)} kN`],out:[r('حمل الرجل الواحدة',c.Wl,'force','N',1),r('إجهاد الضغط',c.scm,'stress','MPa'),r('النحافة λ',c.lam),r('حمل الانبعاج',c.Ncr,'force','kN'),r('طول ماسورة الرجل',c.hl,'len','mm')]}};
S.idler=(i,c)=>{const rg=String(i.rig)==='1',am=i.a;c.nC=i.lUnit/am;c.Wi=Math.max(c.w*i.a/1000,rg?i.mUnit*g/3+i.qB*g*i.a/1000:0)*i.kd;c.Mi=c.Wi*(c.web-200)/1000/8;c.si=32*c.Mi*1000/(PI*i.dsr**3);c.ni=60*c.va/(PI*i.dr/1000);const ib=IDB[i.dsr]||IDB[20];c.ib=ib;c.Li=(ib[1]*1000/(c.Wi/2/i.kd))**3*1e6/(60*c.ni);const n=i.Sy/c.si;c.s0i=ib[3]*1000/(c.Wi/2);const it=i.dr<=76?3.6:4,di=i.dr-2*it;c.sTu=c.Wi*c.face/8*32*i.dr/(PI*(i.dr**4-di**4));const nr=rg&&c.nC<3,bd=n<2||c.s0i<1.5||c.sTu>235/1.5||nr;return{s:!bd&&c.Li>=i.lh?'ok':'bad',m:nr?`الحمل الصلب لازم يبقى على 3 رولات على الأقل. قرّب الرولات لـ ${f(i.lUnit/3)} mm`:c.s0i<1.5?`بلي الرول أمانه الاستاتيكي ${f(c.s0i)}، أقل من 1.5`:c.sTu>235/1.5?`ماسورة الرول بتتني بإجهاد ${f(c.sTu)} MPa`:n>=2&&c.Li<i.lh?`عمر بلي الرول ${f(c.Li)} ساعة، أقل من المطلوب`:`أمان عمود الرول ${f(n)}${n<2?'. قرّب الرولات أو كبّر العمود':''}`,sub:[rg?`حمل صلب على 3 رولات: W = max(${f(c.w)} × ${f(i.a/1000)}، ${f(i.mUnit)} × 9.81/3 + السير) × ${f(i.kd)} = ${f(c.Wi)} N`:`W = ${f(c.w)} × ${f(i.a/1000)} × ${f(i.kd)} = ${f(c.Wi)} N`,`M = W × ${f((c.web-200)/1000)} / 8 = ${f(c.Mi)} N·m`,`σ = 32M/(π × ${f(i.dsr)}³) = ${f(c.si)} MPa`,`n = 60 × ${f(c.va)} / (π × ${f(i.dr/1000)}) = ${f(c.ni)} rpm`,`L10h لبلي ${ib[0]} (C = ${ib[1]} kN) = ${f(c.Li)} h`,`الأمان الاستاتيكي = C0/(W/2) = ${f(c.s0i)}، والحد 1.5`,`انحناء ماسورة الرول Ø${f(i.dr)}×${it} = ${f(c.sTu)} MPa`],out:[r('حمل الرول',c.Wi,'force','N',1),r('إجهاد عمود الرول',c.si,'stress','MPa'),r('سرعة الرول',c.ni,'rpm','rpm'),r('عمر بلي الرول',c.Li,'time','h'),r('الأمان الاستاتيكي للبلي',c.s0i),r('إجهاد ماسورة الرول',c.sTu,'stress','MPa')]}};
// صلابة وإجهاد قرص مثبّت من بره وعزم على جلبة صلبة في النص: w = (Ar + Br³ + C/r + D·r·ln r)·cosθ
export function disc(b){const nu=.3,ln=Math.log,W=r=>[r,r**3,1/r,r*ln(r)],W1=r=>[1,3*r*r,-1/r**2,ln(r)+1],W2=r=>[0,6*r,2/r**3,1/r],A=[[...W(1),0],[...W1(1),0],[...W(b),b],[...W1(b),1]];for(let k=0;k<4;k++){let p=k;for(let r=k;r<4;r++)if(Math.abs(A[r][k])>Math.abs(A[p][k]))p=r;[A[k],A[p]]=[A[p],A[k]];for(let r=0;r<4;r++)if(r!==k){const q=A[r][k]/A[k][k];for(let j=k;j<5;j++)A[r][j]-=q*A[k][j]}}const s=A.map((r,k)=>r[4]/r[k]),D=1/12/(1-nu*nu),dot=v=>v.reduce((a,x,k)=>a+x*s[k],0),M=4*PI*D*Math.abs(s[3]),mr=r=>D*Math.abs(dot(W2(r))+nu*(dot(W1(r))/r-dot(W(r))/r**2));return{al:1/M,be:6*mr(b)/M,bo:6*mr(1)/M}}
export const tubeT=D=>D<=200?5:D<=315?8:10,hubD=d=>d+Math.max(25,Math.ceil(d*.35/5)*5);
S.pul=(i,c)=>{const tp=tubeT(i.D),a=i.D/2-tp,b=hubD(c.d)/2,k=disc(Math.min(.95,b/a)),t=+i.td,s=c.bc-2*i.arm,Kd=E*t**3/k.al,Ks=2*E*c.I4/s;c.th0=c.Ph*i.arm*s/(2*E*c.I4);c.Md=c.th0/(1/Kd+1/Ks);c.sdi=2*(k.be*c.Md/(a*t*t)+c.Ph/(2*b*t));c.sdo=2*k.bo*c.Md/(a*t*t);const q=(c.T1+i.T2)/c.B;c.ssh=6*.0152*q*i.D/2/tp**2;const L1=.737*71/1.15,L2=.737*36/1.15,u=Math.max(c.sdi/L1,c.sdo/L2,2*c.ssh/L2);c.upul=u;
 return{s:u<=1?'ok':u<=1.15?'warn':'bad',m:u<=1?`القرص شغال على ${f(u*100)}% من حد التعب اللانهائي`:`القرص ${f(t)} mm أضعف من المطلوب للتعب. زوّد التخانة أو قطر العمود`,sub:[`ميل العمود عند الـ hub = ${f(c.Ph)} × ${f(i.arm)} × ${f(s)} / (2EI) = ${f(c.th0*1000)} mrad`,`نسبة الـ hub للقرص = ${f(b)} / ${f(a)} = ${f(b/a)} → α = ${f(k.al)}، β = ${f(k.be)}`,`عزم القرص = θ / (1/Kd + 1/Ks) = ${f(c.Md/1000)} N·m`,`مدى الإجهاد عند لحام الـ hub = ${f(c.sdi)} MPa، والحد ${f(L1)}`,`مدى الإجهاد عند لحام الماسورة = ${f(c.sdo)} MPa، والحد ${f(L2)}`,`جدار الماسورة: M = 0.0152 × ${f(q)} × ${f(i.D/2)}، σ = ${f(c.ssh)} MPa`],out:[r('مدى إجهاد لحام الـ hub',c.sdi,'stress','MPa',1),r('مدى إجهاد لحام الماسورة',c.sdo,'stress','MPa'),r('عزم القرص',c.Md/1000,'torque','N·m'),r('إجهاد جدار البكرة',c.ssh,'stress','MPa')]}};
// مكان الجيربوكس وسنده. بيستعملها الحساب والمجسم الاتنين عشان ميختلفوش
export function drive(i,c){const h=HU[c.d]||HU[85],G=GBX[i.gb]||GBX['063'],zi=c.web/2,zh=zi+i.ts+(+i.tp||10)+h[3],zJ=zh+h[11]-h[12]+5.3,mr=Math.max(65,62*(c.Pm/370)**.33),zS=Math.max(zJ+2,zi+i.bf+12,Math.ceil(zi+i.bf+4+mr-6-(G[1]-6)/2)),dx=Math.max(125,G[3]/2+75),r0=Math.max(62,G[3]/2+14);return{G,zi,zh,zJ,mr,zS,dx,r0}}
const BR=[[40,6],[60,8],[80,10],[80,12],[100,15],[100,20],[120,25],[140,30],[160,35]],TAB=[[12,84.3],[16,157],[20,245],[24,353]];
S.react=(i,c)=>{const q=drive(i,c);c.Fr=1000*c.Tj/q.dx;const lim=i.fy/1.5,e=q.zS-7-q.zi-i.bf,et=q.zS-7-q.zi;c.tbB=(TAB.find(x=>.6*800*x[1]/1.5>=c.Fr)||TAB[3])[0];const r1=Math.max(22,c.tbB+10),st=(w,t)=>Math.max(6*c.Fr*e/(w*t*t),6*c.Fr*(t/2+7)/(w*t*t)+c.Fr/(w*t));c.tb=BR.find(x=>x[0]>=c.tbB*2.5&&st(...x)<=lim)||BR[BR.length-1];c.sB=st(...c.tb);
 const v=Math.hypot(q.dx,60),X=Math.max(20,v-q.r0),w=2*(r1+(q.r0-r1)*X/v);c.ta=[6,8,10,12,15,20,25].find(t=>6*c.Fr*X/(t*w*w)<=lim)||25;c.sA=6*c.Fr*X/(c.ta*w*w);const tc=c.tcr=Math.max(3,Math.min(6,i.ts)),Zc=sect(80,40,tc,15).Z;c.sC=c.Fr*et/2/Zc;const a=.7*Math.min(i.ts,6),wl=c.Fr*(et-i.bf/2)/i.bf/(a*c.tb[0]);c.sW=wl;const u=Math.max(c.sB,c.sA,c.sC)/lim,uw=wl/94;
 return{s:u<=1&&uw<=1?'ok':'bad',m:u<=1&&uw<=1?`السند ${c.tb[0]}×${c.tb[1]} mm يستحمل رد فعل الزنقة ${f(c.Fr)} N`:'السند أو العارضة أضعف من رد فعل الزنقة. زوّد تخانة الجنب',sub:[`F = T_jam / l = ${f(c.Tj)} / ${f(q.dx/1000)} = ${f(c.Fr)} N`,`بروز السند عن حرف الجنب = ${f(e)} mm`,`σ السند = 6·F·e / (b·t²) = ${f(c.sB)} MPa`,`σ ذراع العزم (تخانة ${c.ta}) = ${f(c.sA)} MPa`,`σ العارضتين جنب الراس من اللي = ${f(c.sC)} MPa`,`إجهاد لحام القاعدة = ${f(wl)} MPa، والحد 94`,`الحد المسموح = ${f(i.fy)} / 1.5 = ${f(lim)} MPa`],out:[r('رد فعل ذراع العزم وقت الزنقة',c.Fr,'force','N',1),r('مقاس السند (عرض × تخانة)',`${c.tb[0]}×${c.tb[1]}`),r('إجهاد السند',c.sB,'stress','MPa'),r('تخانة ذراع العزم',c.ta,'len','mm'),r('إجهاد العارضة',c.sC,'stress','MPa')]}};
export const ORDER=['duty','width','sag','pull','power','gear','slip','belt','creep','takeup','load','bend','tors','comb','fat','defl','key','pul','jam','react','brg','plate','frame','leg','idler'];
export function run(i){const c={},o={};for(const k of ORDER)o[k]=S[k](i,c);return{c,o}}
