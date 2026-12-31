# مراجعة مستقلة: نفس الأرقام بكود تاني وعناصر محددة. node tests/dump.mjs | python3 tests/independent.py
import json,sys,math
import numpy as np
g=9.81;pi=math.pi;E=207000.;D=json.load(sys.stdin);W={}
def beam(L,I,loads,n=400):
    xs=sorted(set([L*k/n for k in range(n+1)]+[x for x,_ in loads]));N=len(xs);K=np.zeros((2*N,2*N));F=np.zeros(2*N)
    for e in range(N-1):
        l=xs[e+1]-xs[e];k=E*I/l**3*np.array([[12,6*l,-12,6*l],[6*l,4*l*l,-6*l,2*l*l],[-12,-6*l,12,-6*l],[6*l,2*l*l,-6*l,4*l*l]]);s=slice(2*e,2*e+4);K[s,s]+=k
    for x,p in loads:F[2*xs.index(x)]+=p
    fr=[q for q in range(2*N) if q not in(0,2*N-2)];u=np.zeros(2*N);u[fr]=np.linalg.solve(K[np.ix_(fr,fr)],F[fr]);return xs,u
def cmp(k,a,b,tol=.02):
    r=abs(a-b)/max(abs(b),1e-9);W.setdefault(k,[0,0,0]);W[k][0]+=1;W[k][1]=max(W[k][1],r);W[k][2]+=r>tol
for d in D:
    i,c=d['i'],d['c'];be=c.get('be') or 0;Lm=i['L']/1000;q=i['mUnit']/((i['lUnit']+i['gap'])/1000);ql=i['mUnit']/(i['lUnit']/1000)
    H=Lm*math.sin(be);FH=i['f']*g*Lm*((c['nT']+c['nR'])*i['mR']/Lm+(2*i['qB']+q)*math.cos(be))
    FN=max(i['FN'],.1*FH) if be else i['FN'];F=(FH+FN+q*H*g)*i['kF'];cmp('belt pull',c['F'],F)
    P=F*c['T1']*0+F*i['v']/i['eta'];cmp('motor power',c['P'],P);n=i['nm']/c['i'];T=c['Pm']*i['eta']/(2*pi*n/60);cmp('output torque',c['To'],T)
    T1=i['T2']+F;cmp('slip T2min',c['T2s'],F/(math.exp(i['mu']*math.radians(i['wrap']))-1))
    Ph=(T1+i['T2'])/2;I=pi*c['d']**4/64;l=c['bc'];a=i['arm'];xs,u=beam(l,I,[(a,-Ph),(l-a,-Ph)])
    mid=min(range(len(xs)),key=lambda k:abs(xs[k]-l/2));cmp('shaft deflection (FE)',c['dl'],-u[2*mid]);cmp('slope at bearing (FE)',c['sl'],abs(math.degrees(u[1])));cmp('slope at hub (FE)',c['th0'],abs(u[2*xs.index(a)+1]),.03)
    M=Ph*a;cmp('bending stress',c['sb'],M*c['d']/2/I);J=2*I;tau=T*1e3*c['d']/2/J;cmp('von Mises',c['se'],math.hypot(M*c['d']/2/I,math.sqrt(3)*tau))
    Se=min(1,4.51*i['Su']**-.265)*(1.24*c['d']**-.107 if c['d']<=51 else 1.51*c['d']**-.157)*.814*.5*i['Su'];cmp('fatigue n',c['nf'],1/((i['Kf']*c['sb'])/Se+math.sqrt(3)*i['Kfs']*tau/i['Su']))
    rg=str(i['rig'])=='1';wl=((.25*ql if rg else ql)+i['qB'])*math.cos(be)*g;Tt=i['T2']-(i['qB']*g*H if be else 0);cmp('sag',c['sag'],wl*(i['a']/1000)**2/8/Tt*1000)
    wl=(ql+i['qB'])*math.cos(be)*g;w=max(wl*i['a']/1000,(i['mUnit']*g*math.cos(be)/(3 if i['_hv'] or i['mUnit']>100 else 2)+i['qB']*g*math.cos(be)*i['a']/1000) if rg else 0)*i['kd'];cmp('roller load',c['Wi'],w)
    # رد فعل ذراع العزم
    cmp('jam torque',c['Tj'],max(i['kj']*T,i['Tgb']))
    if d['bad']:W.setdefault('bad cases',[0,0,0]);W['bad cases'][0]+=1
bad=0
for k,v in W.items():print(f'{k:26s} {v[0]:4d} حالة، أكبر فرق {v[1]*100:.2f}%'+('  ✗' if v[2] else ''));bad+=v[2]
sys.exit(1 if bad else 0)
