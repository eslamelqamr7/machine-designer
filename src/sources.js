// مصادر القوانين. كل لينك اتفتح واتأكد منه. K = أكتر من مرجع لنفس القانون
export const SRC={
forbo:['Forbo Siegling: حساب السيور (شد، ترخيم، ميل، شداد)','https://forbo.com/media/document/4ebaace0-008f-466a-b319-6313530e12d8'],
din:['DIN 22101: صفحة المواصفة','https://webstore.ansi.org/standards/din/din221012011'],
dinm:['تطبيق طريقة DIN 22101 (University of Mining, Sofia)','https://mgu.bg/wp-content/uploads/2025/02/Journal-3-MEMF-2019-54-59.pdf'],
euler:['احتكاك السير على البكرة، Penn State','https://mechanicsmap.psu.edu/websites/7_friction/7-7_belt_friction/beltfriction.html'],
capst:['Capstan equation, Wolfram MathWorld','https://mathworld.wolfram.com/CapstanEquation.html'],
shaft:['Shigley: تصميم الأعمدة والتعب، Purdue','https://purdue.edu/freeform/me354/wp-content/uploads/sites/28/2022/10/Shigley_7_4.pdf'],
nasa:['NASA: تصميم أعمدة نقل الحركة','https://ntrs.nasa.gov/api/citations/19840018973/downloads/19840018973.pdf'],
life:['NSK: عمر البلي L10','https://www.nsk.com/tools-resources/abc-bearings/dynamic-load-ratings-and-fatigue-life/'],
skf:['SKF: معادلة عمر البلي','https://evolution.skf.com/us/the-skf-formula/'],
key:['حساب الخوابير، University of Florida','https://abe.ufl.edu/faculty/tburks/Presentations/ABE4171/Keys%20and%20couplings.pdf'],
beam:['جدول انحناء الكمرات، Missouri S&T','https://web.mst.edu/jthomas/classes/2210/formulas/mst_beam_table.pdf'],
beam2:['جداول ترخيم الكمرات، MechaniCalc','https://mechanicalc.com/reference/beam-deflection-tables'],
buck:['انبعاج الأعمدة (Euler)، Purdue','https://purdue.edu/freeform/me323/wp-content/uploads/sites/2/2024/06/column_buckling.pdf'],
bolt:['ملخص EN 1993-1-8 للوصلات، Hilti','https://files-ask.hilti.com/original/ld/ldhrjqf0nt.pdf'],
tstub:['مقاومة T-stub والمسامير، University of Liège','https://orbi.uliege.be/bitstream/2268/348742/1/Experimental%20and%20numerical%20investigations%20on%20the%20T-stub%20joint%20component%20made%20of%20S690%20%26%20S960%20steel%20grades_FINAL.pdf'],
flange:['EN 1993-6: فلانشة تحت عجل، مثال محلول SCI','https://newsteelconstruction.com/wp/wp-content/uploads/TechPaper/TechMar15.pdf'],
ltb:['انبعاج جانبي للكابولي، بحث JCSR','https://estudogeral.uc.pt/bitstream/10316/3961/1/fileb6abf4a934344301883f286227427d6f.pdf'],
ltb2:['العزم الحرج Mcr، NCCI SN003','https://www.SteelConstruction.info/images/0/0f/SN003b.pdf'],
en13001:['EN 13001-2: أحمال الأوناش (صفحة المواصفة)','https://standards.iteh.ai/catalog/standards/cen/93e12e51-faaf-4ada-aa1d-2996504e5b05/en-13001-2-2014'],
fat:['التعب في الصلب، EPFL (EN 1993-1-9)','https://infoscience.epfl.ch/record/116049/files/Nussbaumer%20-%20European%20standard%20for%20fatigue%20design%20of%20steel%20stru.pdf'],
cone:['مخروط الخرسانة EN 1992-4، TU Brno','https://www.fce.vutbr.cz/KDK/vild.m/CO069/Anchorage.pdf'],
hertz:['إجهادات التلامس Hertz، Carnegie Mellon','https://www.andrew.cmu.edu/course/24-261/miscel/contactstresses.pdf'],
hertz2:['Shigley: تلامس الأسطوانات، McGraw-Hill','https://highered.mheducation.com/sites/dl/free/0071311130/365764/Ch03_Section19_Hertz_Contact_Stresses.pdf'],
pulley:['أسباب كسر بكر السيور، بحث منشور','https://zenodo.org/records/5509843/files/I93800710921.pdf'],
incl:['ميل السير وانقلاب الكراتين، Allied Technology','https://allied-technology.com/tools/incline-belt-conveyor-and-case-tipping-calculator/'],
back:['مانع الرجوع: كتالوج Tsubaki','https://tsubaki.ca/wp-content/uploads/backstop-clutch-catalogue-tsubaki-canada.pdf'],
ucf:['مقاسات كراسي UCF3، Felstrom','https://content.abf.store/productmedia-abf/93ef04150c119cd322e9310afe654907f088a11f_Felstrom_Datasheet_UCF3_mm_FD9_202005_EN.pdf'],
uct:['مقاسات كراسي UCT3، PTI','https://pti.eu/pdf/staaflange/takeup/UCT3.pdf'],
ka:['جيربوكس KA بفتحة مجوفة','https://www.flkdrive.com/products/ka-series-hollow-bore-helical-bevel-gear-reducer/'],
own:['حساب خاص بالبرنامج، شرحه في "البدايل والحدود"','']};
// كل خطوة: مصدر لكل معادلة بنفس الترتيب
const B={duty:['forbo','forbo'],width:['forbo','own','own'],pull:['forbo','forbo'],power:['forbo','forbo','forbo'],gear:['forbo','own','own','own','own'],sag:['forbo','forbo','forbo'],idler:['forbo','own','beam','shaft','life'],slip:['euler','euler','capst'],belt:['forbo','forbo','forbo'],creep:['forbo','forbo','own'],takeup:['forbo','forbo','own'],load:['forbo','forbo'],bend:['beam2','shaft','shaft'],tors:['shaft','shaft'],comb:['shaft','shaft'],fat:['shaft','shaft'],defl:['beam2','beam2','beam'],key:['key','key'],jam:['own','own','euler','own'],brg:['life','skf'],plate:['own','own','beam2','bolt'],frame:['beam','beam','beam'],leg:['buck','buck','buck'],pul:['own','own','beam','fat','fat'],react:['own','beam','own'],geo:['own','own'],grip:['incl','incl','incl','own'],back:['own','back','shaft','own']};
const BI={...B,pull:['forbo','forbo','dinm'],sag:['forbo','dinm','forbo','forbo']};
const C={duty:['en13001','en13001','en13001'],geo:['own','own'],boom:['beam','beam2'],ltb:['ltb','ltb2','ltb2'],wheel:['flange','flange'],conn:['own','bolt','tstub'],head:['own','own'],brg:['skf','skf'],pin:['beam2','shaft','own'],roll:['hertz','own'],axle:['skf','beam2','shaft','bolt'],ring:['own','own','own'],plates:['own','own','beam2'],col:['beam','buck','buck'],defl:['beam','beam2','own'],slew:['own','own'],anch:['own','bolt'],base:['own','beam2','beam2'],weld:['bolt','bolt'],found:['cone','cone'],stab:['own','own'],rebar:['own','own'],fat:['own','own','fat'],test:['own']};
export const LINKS={belt:B,beltH:B,beltI:BI,beltIH:BI,crane:C};
