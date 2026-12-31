// [مفتاح، الاسم، الإنجليزي، الكمية، الوحدة، سعر تقديري بالجنيه، ملاحظة]
export const LINES=[
['fr','الهيكل والأرجل والأغطية','Frame, legs and guards',(i,c)=>406*i.mM/718,'kg',55.5,'متوسط Rev P للكيلو، من غير المصنعية'],
['gm','الجيربوكس بالموتور','Gearmotor',(i,c)=>(c.Pm/370)**.65*(i._inc?1.25:1),'مقاس',11000,'محتاج عرض سعر. الكمية هنا معامل حجم: موتور 0.37 kW = 1. السعر العالمي المعلن للمقاس ده حوالي 38,700'],
['ta','ذراع العزم والخوابير','Torque arm and keys',()=>1,'طقم',170],
['bl','السير','Belt',(i,c)=>c.Lb/1000*c.B/1000,'m²',587,'محتاج عرض سعر'],
['sp','لحام السير','Belt splice',()=>1,'وصلة',900],
['el','الكهربا والأمان','Electrical and safety',()=>1,'طقم',40510,'بالبدايل المعتمدة لمفاتيح الحبل والريليه (السيناريو 2 عند سيد). Rev P كان 15,910 والأسعار فيه أقل من الحقيقي'],
['pu','البكر','Pulleys',(i,c)=>2*(i.D/180)**1.6*c.face/850,'مقاس',1650,'معامل حجم: بكرة Ø180 × 850 = 1'],
['sh','الأعمدة','Shafts',(i,c)=>2*(c.d/65)**2*c.bc/1000,'مقاس',1630,'معامل حجم: عمود Ø65 = 1'],
['br','كراسي البلي','Bearing units',(i,c)=>4*(c.d/65)**2,'مقاس',1000,'محتاج عرض سعر'],
['id','الرولات','Idlers',(i,c)=>(c.nT+c.nR)*(i.dr/60)**1.5,'مقاس',620,'معامل حجم: رول Ø60 = 1'],
['bk','مانع الرجوع والفرملة','Backstop and brake',(i,c)=>c.bk?1:0,'طقم',9000,'تقدير. محتاج عرض سعر'],
['ac','مسامير ودهان ولوحات','Fasteners, paint, labels',()=>1,'طقم',2886]];
export const DEF={hrs:141.5,rate:350,oh:0,mk:35};
export function cost(i,c,o={}){const rows=LINES.filter(l=>l[0]!=='bk'||c.bk).map(([k,t,en,q,u,p,n])=>{const Q=q(i,c),P=o[k]??p;return{k,t,en,Q,u,P,n,sum:Q*P,mine:o[k]!==undefined}});const g=k=>o[k]??DEF[k];const mat=rows.reduce((a,r)=>a+r.sum,0),lab=g('hrs')*g('rate'),oh=(mat+lab)*g('oh')/100,tot=mat+lab+oh,sell=tot*(1+g('mk')/100);return{rows,mat,lab,oh,tot,sell,profit:sell-tot,margin:sell?(sell-tot)/sell*100:0,g}}
