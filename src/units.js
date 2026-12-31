// كل كمية ليها وحدة أساس، والمعامل = كام أساس في الوحدة
export const U={
 len:{mm:1,cm:10,m:1000,in:25.4,ft:304.8},
 mass:{kg:1,g:0.001,ton:1000,lb:0.45359237},
 speed:{'m/s':1,'m/min':1/60,'mm/s':0.001,'ft/min':0.00508},
 force:{N:1,kN:1000,kgf:9.80665,lbf:4.4482216},
 torque:{'N·m':1,'kgf·m':9.80665,'N·mm':0.001,'lbf·ft':1.3558179},
 power:{W:1,kW:1000,HP:745.699872,'PS':735.49875},
 stress:{MPa:1,'N/mm²':1,'kgf/mm²':9.80665,psi:0.00689475729,ksi:6.89475729,bar:0.1},
 lin:{'kg/m':1,'lb/ft':1.48816394},
 kten:{'N/mm':1,'kN/m':1,'lbf/in':0.17512684},
 rpm:{rpm:1,'rad/s':9.54929659},
 flow:{'t/h':1,'kg/h':0.001,'kg/s':3.6,'lb/h':0.00045359237},
 area:{'mm²':1,'cm²':100,'in²':645.16},
 time:{h:1,day:24,year:8760},
 cur:{A:1,mA:0.001},volt:{V:1,kV:1000}
};
export const conv=(v,q,u)=>U[q]&&U[q][u]?v/U[q][u]:v;
export const back=(v,q,u)=>U[q]&&U[q][u]?v*U[q][u]:v;
export function fmt(v){ if(v===null||v===undefined||Number.isNaN(v))return'—'; if(!Number.isFinite(v))return'∞';
 const a=Math.abs(v); if(a===0)return'0'; if(a>=1e7)return v.toExponential(2);
 const d=a>=1000?0:a>=100?1:a>=10?2:a>=1?2:a>=.1?3:4; let s=v.toFixed(d); if(s.includes('.'))s=s.replace(/0+$/,'').replace(/\.$/,'');
 const [i,f]=s.split('.'); return i.replace(/\B(?=(\d{3})+(?!\d))/g,',')+(f?'.'+f:''); }
