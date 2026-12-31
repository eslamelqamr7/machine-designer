export const R=[3,6,10,18,30,50,80,120,180,250];
export const IT={5:[4,5,6,8,9,11,13,15,18,20],6:[6,8,9,11,13,16,19,22,25,29],7:[10,12,15,18,21,25,30,35,40,46],8:[14,18,22,27,33,39,46,54,63,72],9:[25,30,36,43,52,62,74,87,100,115],10:[40,48,58,70,84,100,120,140,160,185],11:[60,75,90,110,130,160,190,220,250,290]};
const ES={d:[20,30,40,50,65,80,100,120,145,170],e:[14,20,25,32,40,50,60,72,85,100],f:[6,10,13,16,20,25,30,36,43,50],g:[2,4,5,6,7,9,10,12,14,15],h:[0,0,0,0,0,0,0,0,0,0]};
const EI={k:[0,1,1,1,2,2,2,3,3,4],m:[2,4,6,7,8,9,11,13,15,17],n:[4,8,10,12,15,17,20,23,27,31],p:[6,12,15,18,22,26,32,37,43,50]};
const N7=[[-4,-14],[-4,-16],[-4,-19],[-5,-23],[-7,-28],[-8,-33],[-9,-39],[-10,-45],[-12,-52],[-14,-60]];
const M7=[[-2,-12],[0,-12],[0,-15],[0,-18],[0,-21],[0,-25],[0,-30],[0,-35],[0,-40],[0,-46]],P7=[[-6,-16],[-8,-20],[-9,-24],[-11,-29],[-14,-35],[-17,-42],[-21,-51],[-24,-59],[-28,-68],[-33,-79]],P9=[[-6,-31],[-12,-42],[-15,-51],[-18,-61],[-22,-74],[-26,-88],[-32,-106],[-37,-124],[-43,-143],[-50,-165]];
export const ix=d=>{const i=R.findIndex(r=>d<=r);return i<0||d<=0?null:i};
// يرجع [أعلى، أقل] بالميكرون
export function shaft(d,c){const i=ix(d);if(i===null)return null;const l=c[0],g=+c.slice(l==='j'?2:1);const t=IT[g]&&IT[g][i];if(t===undefined)return null;
 if(l==='j')return[t/2,-t/2]; if(ES[l])return[-ES[l][i]||0,(-ES[l][i]||0)-t]; if(EI[l]){const e=(l==='k'&&g>7)?0:EI[l][i];return[e+t,e]} return null}
export function hole(d,c){const i=ix(d);if(i===null)return null;const sp={N7,M7,P7,P9}[c];if(sp)return sp[i].slice();
 const js=c.startsWith('JS'),l=js?'JS':c[0],g=+c.slice(js?2:1);const t=IT[g]&&IT[g][i];if(t===undefined)return null;
 if(js)return[t/2,-t/2]; if(l==='H')return[t,0]; if(l==='N'&&g===9)return[0,-t]; const k=l.toLowerCase(); if('DEFG'.includes(l))return[ES[k][i]+t,ES[k][i]]; return null}
export const HOLES=['H7','H8','H9','H11','G7','F8','E9','D10','M7','N7','P7','N9','P9','JS9'];
export const SHAFTS=['h6','h7','h8','h9','h11','g6','f7','e8','d9','js6','k6','m6','n6','p6'];
export function fit(d,H,s){const h=hole(d,H),a=shaft(d,s);if(!h||!a)return null;const max=h[0]-a[1],min=h[1]-a[0];
 return{h,s:a,max,min,type:min>=0?'خلوص':max<=0?'تداخل':'انتقالي'}}
