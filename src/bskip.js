// أزواج مسموح لها تتقاطع: عمود جوه بلي، مسمار جوه فتحة، قطع ملحومة في بعض، وتجاويف الكراسي المبسطة في المجسم
const OK=['TB|TB','T1|PT','B1|SH','B2|ST','PT|SH','PT|ST','IT|IS','P5|IS','B2|P4','B2|P8','B2|P1','B1|P1','SG|SP','SP|SC','LL|LF','RG|RC','IB|IE','FL|FC','TC|TR','TB1|TB2','DG|DE','DG|DM','DG|DT','DT|DE','DT|DM','HN|HW','SH|P1','G1|SH','G1|G2','G2|DM','TA|DT','TB|DT','P7|P7L','P7|P7U','TW|TX'];
export const bskip=(a,b)=>OK.some(k=>{const[x,y]=k.split('|');return(a.startsWith(x)&&b.startsWith(y))||(a.startsWith(y)&&b.startsWith(x))});
