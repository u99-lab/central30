import sys,wave
from base2 import *
SW=.10                                       # atraso dos tempos fracos (balanço)
def pos(s): return s+(SW if int(s)%2 and s==int(s) else 0)
class P:
    """um phonk completo a partir de poucos dados"""
    def __init__(s,c): s.c=c; s.M=Mix(c.get('bpm',150),84); s.K=[]
    def melodia(s,b,ns,k='bell',g=1.,oct=0,dec=.13,drive=None):
        ant=None
        for q,m,*v in ns:
            v=(v[0] if v else 1)*rng.uniform(.93,1.04); s.M.put(k,sino(m+oct,min(1,v),dec,drive or s.c['drive'],ant if q%2 else None),b,pos(q),g); ant=m+oct
    def bat(s,b,i,ks,g=1.,denso=0,tar=(8,)):
        M=s.M
        for q in ks: M.put('kick',bumbo(),b,q,g*(1 if q in(0,8) else .88)); s.K.append((b*16+q)*M.st)
        for q in tar: M.put('drum',tarola(),b,q,.62*g)
        if denso and i%2: 
            for q in (7,13): M.put('drum',tarola(),b,pos(q),.1*g,.2)     # notas fantasma
        for q in range(0,16,1 if denso else 2):
            if rng.random()<.06: continue
            M.put('hat',hat(rng.uniform(.016,.028)),b,pos(q),.2*g*(1 if q%4==0 else .72 if q%2==0 else .42)*rng.uniform(.85,1.1),.25*np.sin(q*1.7))
        if i%2: M.put('hat',aberto(),b,6 if i%4==1 else 14,.17*g,-.25)
        r=[(12,4,8),(12,4,12),(4,2,6),(10,6,18)][(i//2)%4]
        if i%2:
            for j in range(r[2]): M.put('hat',hat(.013),b,r[0]+r[1]*j/r[2],.17*g*(.35+.65*j/r[2]),-.5+j/r[2])
        if i%8==7: 
            for j,q in enumerate((12,13,14,14.5,15,15.5)): M.put('drum',tarola(),b,q,.22+.07*j)
    def baixo(s,b,ns,g=1.,k='bass'):
        for q,l,m,*to in ns: s.M.put(k,b808(m,l*s.M.st*.98,to[0] if to else None,drive=s.c['bd']),b,q,g)
    def contra(s,b,i,g=1.):
        ac=s.c['ac'][(i//2)%4]
        for q,j in ((2,0),(5,1),(7,2),(10,1),(13,2),(15,0)): s.M.put('contra',dedilhado(ac[j%len(ac)]+12),b,pos(q),.34*g,.55*(-1)**q)
    def escuro(s,b,i,g=1.):
        if i%2==0: s.M.put('coro',coro(s.c['ac'][(i//2)%4],2*s.M.bar,'o' if i%4 else 'a'),b,0,g)
    def tensao(s,a,n):
        M=s.M; M.put('fx',riser(n*M.bar-4*M.st),a,0,.45); T=n*16-4; q=0.
        while q<T:
            M.put('drum',tarola(),a,q,.08+.27*(q/T)**1.4); q+=4 if q<T*.4 else 2 if q<T*.7 else 1 if q<T*.9 else .5
    def entrada(s,b): s.M.put('fx',impact(),b,0,.6); s.M.put('fx',crash(),b,0,.24,.2); s.M.put('fx',queda(),b,0,.2); s.M.put('fx',invertido(),b-1,16-1.2/s.M.st,.3,-.2)
    def extra(s,b,i,g=1.): pass
    def faz(s):
        M,c=s.M,s.c; A,B,R=c['A'],c['B'],c['bs']
        d=8*M.bar; x=noise(d)*.012; k=rng.integers(0,len(x)-50,70); x[k]+=rng.uniform(-.25,.25,70); M.put('fx',bp(x,500,7000),0,0,.8)
        for b in range(8):
            s.melodia(b,A[b%4],'intro',.8); s.escuro(b,b,.55+.05*b); s.extra(b,b,.5)
            if b>=4: 
                for q in (0,4,8,12): M.put('hat',hat(),b,q,.14)
        s.tensao(6,2)
        for a,n,modo in ((8,16,0),(36,16,1),(60,16,2)):
            for j in range(a,a+n,8): s.entrada(j)
            for b in range(a,a+n):
                i=b-a; seq=(A if modo!=1 else B)[i%4]
                s.melodia(b,seq); s.baixo(b,R[modo%2][i%4],.95)
                if modo==1 or (modo==2 and i>=8): s.melodia(b,[(q,m+c['h'],(v[0] if v else 1)*.55) for q,m,*v in seq if q%2==0],'bell',.55)
                if modo==2: s.melodia(b,[(q,m,.5) for q,m,*v in seq if q%4 in(0,2)],'bell',.4,12,.07)
                if i>=8 or modo==2: s.contra(b,i,.9 if modo else .7)
                if modo: s.escuro(b,i,.45)
                s.bat(b,i,c['ks'][modo][i%4],1.,modo>0 or i>=8,c.get('tar',(8,))); s.extra(b,i)
        for b in range(24,36):                               # respiração com a segunda melodia
            i=b-24; s.escuro(b,i,1.); s.melodia(b,[x for x in B[i%4] if x[0]%2==0],'intro',.75,0,.2); s.contra(b,i,1.1)
            if 4<=i<11: s.baixo(b,[(0,13,R[0][i%4][0][2])],.55,'sub')
            if i>=4: M.put('drum',clap(),b,8,.22)
        s.tensao(32,4)
        for b in range(52,60):                               # só sino, bumbo e palmas: volta a apertar
            i=b-52; s.melodia(b,A[i%4],'intro' if i<4 else 'bell',.8); s.bat(b,i*2,[0,10] if i<6 else [0],.8,0); s.extra(b,i,.7); s.escuro(b,i,.6)
        s.tensao(56,4)
        for b in range(76,84):
            i=b-76; s.melodia(b,A[i%4],'intro',.8); s.escuro(b,i,.8)
            if i<4: s.bat(b,i*2,[0,10],.75); s.baixo(b,R[0][i%4],.5)
        s.entrada(76)
        B_=M.b; st=M.st
        B_['intro']=lp(B_['intro'],c.get('ic',1900)); B_['sub']=sweep(B_['sub'],150,900); B_['contra']=hp(B_['contra'],350); B_['coro']=hp(B_['coro'],140)
        cauda=.15*reverb(B_['bell'],1.6)+.12*delay(B_['bell'],3*st)+.26*reverb(B_['intro'],2.6)+.14*delay(B_['intro'],3*st)+.45*reverb(B_['contra'],2.)+.5*delay(B_['contra'],3*st)+.2*reverb(B_['coro'],3.)+.1*reverb(B_['drum'],.9)
        D=duck(M.n,s.K,.8,.18); D2=duck(M.n,s.K,.55,.24); G=dict(bell=.34,intro=.33,bass=.66,sub=.42,contra=.75,coro=.26,kick=.92,drum=1.75,hat=2.3,fx=1.1,tom=.62,voz=.9); G.update(c.get('g',{}))
        seco=sum(x*G[k]*(D if k in('bass','sub') else D2 if k in('coro','contra') else 1) for k,x in B_.items() if k!='fx')
        bt=B_['drum']*G['drum']+B_['kick']*G['kick']; seco=seco+.16*np.tanh(hp(bt,120)*4)       # bateria em paralelo, mais cheia
        seco=corte(M,seco,(8,36,60)); return seco+cauda*D2*.55+B_['fx']*G['fx'],M
def nitro():
    return P(dict(drive=2.8,bd=2.8,h=-5,ac=[[53,56,60],[53,56,60],[49,53,56],[48,52,55]],
     A=[[(0,72),(3,72,.7),(4,75),(6,72,.7),(8,71),(10,72,.7),(12,68),(14,67,.85)],[(0,72),(3,72,.7),(4,75),(6,77,.95),(8,75),(10,72,.7),(11,75,.6),(12,71),(14,68,.85)],[(0,72),(3,72,.7),(4,75),(6,72,.7),(8,71),(10,72,.7),(12,68),(14,67,.85)],[(0,77),(2,75,.8),(4,72),(6,75,.7),(8,72),(11,71,.7),(12,72),(14,67,.85)]],
     B=[[(0,77),(2,77,.6),(3,79,.8),(6,80),(8,79),(10,77,.7),(12,75),(14,72,.8)],[(0,77),(2,77,.6),(3,79,.8),(6,75),(8,72),(11,75,.7),(12,77),(15,75,.6)],[(0,73),(2,73,.6),(3,75,.8),(6,77),(8,75),(10,73,.7),(12,72),(14,68,.8)],[(0,72),(3,71,.7),(4,72),(6,76),(8,79),(10,76,.7),(12,72),(14,71,.8)]],
     bs=[[[(0,5,29),(6,2,29),(8,3,29),(12,4,32,29)],[(0,5,29),(6,4,29),(11,2,27),(13,3,28,29)],[(0,5,25),(6,2,25),(8,4,25),(13,3,27)],[(0,5,24),(6,4,24),(11,5,36,24)]],[[(0,3,29),(3,3,29),(6,4,29),(11,5,41,29)],[(0,3,29),(3,3,29),(6,4,32),(12,4,31,29)],[(0,3,25),(3,3,25),(6,4,25),(11,5,37,25)],[(0,3,24),(3,3,24),(6,4,28),(12,4,31,24)]]],
     ks=[[[0,6,11],[0,3,6,10],[0,6,11],[0,3,10,14]],[[0,3,6,11],[0,3,6,12],[0,3,6,11],[0,3,6,12,14]],[[0,3,6,10],[0,3,6,11,14],[0,3,6,10],[0,3,6,11,13]]])).faz()
def noite():
    return P(dict(drive=3.2,bd=3.2,h=-12,ic=1700,ac=[[49,52,56],[50,54,57],[45,49,52],[44,48,54]],g=dict(coro=.32,bell=.36),
     A=[[(0,73),(2,73,.6),(3,74),(6,73),(9,69,.8),(12,68),(14,66,.75)],[(0,73),(2,73,.6),(3,74),(6,73),(9,69,.8),(12,68),(14,66,.75)],[(0,73),(2,73,.6),(3,74),(6,76),(9,74,.8),(12,73),(14,71,.75),(15,69,.6)],[(0,68),(3,69,.9),(6,73),(8,74,.85),(9,73,.7),(12,69),(14,68,.75)]],
     B=[[(0,76),(4,74,.8),(6,73),(10,69,.7),(12,73,.9),(14,74,.7)],[(0,78),(4,76,.8),(6,74),(10,73,.7),(12,74,.9),(14,69,.7)],[(0,76),(3,76,.6),(4,81),(8,80,.9),(10,76,.7),(12,73),(14,76,.7)],[(0,72),(4,73,.8),(6,74),(8,72),(12,68,.9),(14,66,.7)]],
     bs=[[[(0,6,25),(6,6,25,26),(13,3,25)],[(0,6,26),(8,8,38,26)],[(0,6,33),(6,4,33),(11,5,33,35)],[(0,6,32),(8,4,32),(12,4,26,25)]],[[(0,4,25),(4,4,25),(9,7,37,25)],[(0,4,26),(4,4,26),(10,6,33,26)],[(0,4,33),(4,4,33),(9,7,28,33)],[(0,4,32),(4,4,32),(10,6,36,32)]]],
     ks=[[[0,10],[0,7,10],[0,10],[0,3,10,13]],[[0,3,10],[0,6,10,13],[0,3,10],[0,6,10,13,15]],[[0,3,10,14],[0,6,10,13],[0,3,10,14],[0,3,6,10,13]]])).faz()
class Treme(P):
    vai=[]
    def bat(s,b,i,ks,g=1.,denso=0,tar=()):
        M=s.M
        for q in ks: M.put('kick',bumbo(),b,q,g); s.K.append((b*16+q)*M.st)
        for q in (3,6,12): M.put('drum',clap(),b,q,.55*g*rng.uniform(.9,1.05),.05); M.put('drum',tarola(),b,q,.17*g)
        for q,m,p in ((4,55,-.45),(7,50,.4),(10,55,-.45),(14,50,.35),(15,47,.4)): M.put('tom',tom(m),b,pos(q),.5*g*rng.uniform(.85,1.05),p)
        for q in range(0,16,1 if denso else 2): M.put('hat',hat(.018),b,pos(q),.17*g*(1 if q%4==2 else .55),.2*np.sin(q))
        if i%4==3:
            for j,q in enumerate((12,13,14,15)): M.put('tom',tom(60-3*j),b,q,.55*g,-.5+.33*j)
    def extra(s,b,i,g=1.):
        if not s.vai:
            def grito(m,v,d): 
                a=voz(m,v,d); k=int(.011*SR); z=voz(m+.12,v,d); return np.stack([a+.5*z,np.concatenate([np.zeros(k),a])[:len(a)]*.8+.7*z],1)*.7
            s.vai=[grito(43,'ai',.26),grito(46,'ai',.26),grito(41,'ai',.32),grito(55,'e',.11),grito(43,'ou',.34),grito(50,'eu',.2)]
        V=s.vai; e=lambda n,q,h=1.: s.M.put('voz',V[n],b,pos(q),g*h)
        if i%4==0: e(0,0); e(0,3,.8); e(5,11,.6)
        if i%4==1: [e(3,q,.55) for q in (8,10,11,14)]
        if i%4==2: e(0,0); e(1,3,.8); e(3,14,.5); e(3,15,.5)
        if i%4==3: e(4,0); e(1,6,.8); e(2,8)
def treme():
    r=31
    return Treme(dict(drive=3.8,bd=4.2,h=12,ic=1800,ac=[[43,50,55],[44,51,56],[43,50,58],[41,48,56]],g=dict(tom=.62,voz=1.5,coro=.24,contra=.7,bell=.34),
     A=[[(0,67),(3,68,.9),(6,67),(8,67,.55),(11,65,.9),(14,67,.75)]]*3+[[(0,67),(3,68,.9),(6,70),(8,68,.7),(11,67,.9),(14,65,.75)]],
     B=[[(0,74),(3,72,.9),(6,70),(8,72,.6),(11,68,.9),(14,67,.75)],[(0,74),(3,72,.9),(6,75),(8,74,.6),(11,72,.9),(14,70,.75)],[(0,74),(3,72,.9),(6,70),(8,72,.6),(11,68,.9),(14,67,.75)],[(0,65),(3,67,.9),(6,68),(8,70,.8),(11,72,.9),(14,74,.85)]],
     bs=[[[(0,3,r),(3,4,r),(8,3,r),(11,5,r+1,r)],[(0,3,r),(3,4,r),(8,2,r+3),(11,5,r-2,r)],[(0,3,r),(3,4,r),(8,3,r),(11,5,r+1,r)],[(0,3,r-2),(3,4,r-2),(8,3,r+1),(11,5,r+12,r)]]]*2,
     ks=[[[0,8,11],[0,7,8,11],[0,8,11],[0,7,8]],[[0,3,8,11],[0,7,8,11],[0,3,8,11],[0,3,7,8]],[[0,3,8,11],[0,7,8,11,14],[0,3,8,11],[0,3,7,8]]])).faz()
def sinal():
    M=Mix(128,72);K=[];st=M.st
    CH=[[57,64,69,72],[53,60,69,72],[55,60,64,76],[55,59,67,74]]; R=[33,29,36,31]      # Lám – Fá – Dó – Sol
    CB=[[53,60,69,72],[55,62,67,71],[57,64,69,72],[52,59,68,71]]; RB=[29,31,33,28]        # ponte: Fá – Sol – Lám – Mi
    H=[[(0,76),(3,76,.8),(6,74),(8,72),(11,74,.9),(14,76)],[(0,77),(3,76,.8),(6,72),(8,69),(12,72,.9),(14,74)],[(0,76),(3,79),(6,76),(8,74),(11,72,.9),(14,74)],[(0,74),(3,74,.8),(6,71),(8,74),(12,79),(14,77)]]
    H2=[[(0,81),(3,79,.9),(6,76),(8,79),(11,76,.9),(14,74)],[(0,77),(3,76,.9),(6,77),(8,81),(12,79),(14,77)],[(0,79),(3,76,.9),(6,79),(8,84),(11,83,.9),(14,79)],[(0,83),(4,81),(6,79),(8,78,.01),(8,79),(12,74),(14,76)]]
    def lead(b,ns,g=.5,o=0,k='lead'):
        ant=None
        for j,(q,m,*v) in enumerate(ns):
            l=((ns[j+1][0] if j+1<len(ns) else 16)-q)*st*.94
            if l<=0: continue
            n=int(l*SR); t=np.arange(n)/SR; mm=m+o+((ant-m)*np.exp(-t/.014) if ant is not None else 0)+.05*np.sin(2*np.pi*5.4*t)*np.clip((t-.18)/.2,0,1); L=np.zeros(n);Rr=np.zeros(n)
            for i in range(7):
                u=i/3-1; x=saw(hz(mm+.11*u),l,rng.random())+.3*saw(hz(mm+12+.08*u),l,rng.random()); L+=x*(1-.5*u); Rr+=x*(1+.5*u)
            M.put(k,np.stack([L,Rr],1)/4.4*env(l,.004,.03)[:,None],b,q,g*(v[0] if v else 1)); ant=m
    def baixo(b,r,g=1.):
        for q in range(16):
            if q%4==0: continue
            d=.95*st; m=r+(12 if q%4==2 else 0); c=700+1500*(q%4==2); x=lp(saw(hz(m),d)+saw(hz(m)*1.006,d,.4)+.5*sq(hz(m)*.997,d),c)*env(d,.003,.02,.2); M.put('bass',np.tanh(x*1.7),b,q,.5*g)
        M.put('bass',sine(hz(r if r>30 else r+12),M.bar*.98)*env(M.bar*.98,.004,.03),b,0,.42*g)
    def bat(b,i,g=1.,pr=1):
        for q in (0,4,8,12): M.put('kick',bumbo(),b,q,g); K.append((b*16+q)*st)
        for q in (4,12): M.put('drum',tarola(),b,q,.5*g); M.put('drum',clap(),b,q,.4*g)
        if pr:
            for q in (2,6,10,14): M.put('hat',aberto(),b,q,.16*g,.15)
            for q in range(16): M.put('hat',hat(.017),b,q+.06*(q%2),.13*g*(.9 if q%4==0 else .55)*rng.uniform(.85,1.1),.4*np.sin(q*2.1))
            for q in (3,11): M.put('hat',tom(76),b,q,.03,-.5)
        if i%8==7:
            for j,q in enumerate((13,14,14.5,15,15.5)): M.put('drum',tarola(),b,q,.22+.08*j)
    def arp(b,c,g=1.):
        c=c+[c[1]+12]
        for q in range(16): m=c[(q*3)%5]+12; M.put('arp',(sq(hz(m),1.6*st,0,.3)+.4*saw(hz(m)*1.004,1.6*st))*env(1.6*st,.002,.02,.08),b,q+.06*(q%2),.17*g*(1 if q%4==0 else .7),.6*np.sin(q*1.3))
    def cama(b,c,g,oct=0): M.put('pad',supersaw([m+oct for m in c],M.bar*.99,.13,7,.01,.05),b,0,g)
    def tensao(a,n):
        M.put('fx',riser(n*M.bar-4*st),a,0,.42); T=n*16-4;q=0.
        while q<T: M.put('drum',tarola(),a,q,.07+.27*(q/T)**1.5); q+=4 if q<T*.35 else 2 if q<T*.65 else 1 if q<T*.88 else .5
    def entrada(b): M.put('fx',impact(),b,0,.55); M.put('fx',crash(),b,0,.24,.2); M.put('fx',queda(),b,0,.18); M.put('fx',invertido(),b-1,16-1.2/st,.3,-.2)
    for b in range(8):
        c=CH[b%4]; M.put('cordas',strings([m-12 for m in c[:2]]+c,M.bar*1.05,.3,.3),b,0,.7+.06*b)
        if b%4==0: M.put('fx',impact(),b,0,.55)
        if b>=2: arp(b,c,.5+.08*b)
        if b>=4: [M.put('pluck',dedilhado(m,.6,.2),b,q,.3) for q,m,*_ in H[b%4][::2]]
    for b in range(8,16):
        i=b-8; arp(b,CH[b%4]); bat(b,i,.9,i>=4) if i<7 else None; baixo(b,R[b%4],.85); [M.put('pluck',dedilhado(m,.5,.16),b,q,.34) for q,m,*_ in H[b%4]]
    tensao(12,4)
    def refrao(a,n,mel,modo):
        for j in range(a,a+n,8): entrada(j)
        for b in range(a,a+n):
            i=b-a; c=CH[i%4]; bat(b,i); baixo(b,R[i%4]); cama(b,c,.44); lead(b,(mel if modo<2 or i<8 else H2)[i%4]); arp(b,c,.55 if modo==0 else .85)
            if modo: M.put('cordas',strings([m+12 for m in c[1:]],M.bar*1.02,.06,.1),b,0,.55)
            if modo==2: lead(b,H[i%4],.17,-12 if i>=8 else 12)
    refrao(16,16,H,0)
    for b in range(32,44):
        i=b-32; c=CB[i%4]; M.put('cordas',strings([m-12 for m in c[:2]]+c,M.bar*1.05,.25,.3),b,0,1.); M.put('coro',coro(c[:3],M.bar*1.02,'a',.2,.3),b,0,.5)
        [M.put('pluck',dedilhado(c[k%4]+12,.8,.28),b,q,.34,.3*(-1)**q) for k,q in enumerate((0,3,6,8,11,14))]
        if i>=4: M.put('bass',sine(hz(RB[i%4]+12),M.bar*.98)*env(M.bar*.98,.05,.1),b,0,.35); arp(b,c,.3+.07*i)
        if i>=8: [ (M.put('kick',bumbo(),b,q,.7),K.append((b*16+q)*st)) for q in ((0,4,8,12) if i<11 else (0,4,8)) ]
    tensao(40,4); refrao(44,20,H2,2)
    entrada(64)
    for b in range(64,72):
        i=b-64; c=CH[i%4]; M.put('cordas',strings(c,M.bar*1.05,.05,.4),b,0,.9); arp(b,c,1-.1*i); [M.put('pluck',dedilhado(m,.6,.2),b,q,.32) for q,m,*_ in H[i%4][::2]]
        if i<4: bat(b,i,.75,0); baixo(b,R[i%4],.6)
    B=M.b; B['pad']=hp(B['pad'],190); B['lead']=hp(lp(B['lead'],9500),320); B['cordas']=hp(B['cordas'],130); B['arp']=hp(B['arp'],300)
    cauda=.3*delay(B['lead'],3*st)*.7+.26*reverb(B['lead'],2.2)*.7+(.45*reverb(B['pluck'],2.6)+.4*delay(B['pluck'],3*st))*1.2+(.3*delay(B['arp'],3*st)+.2*reverb(B['arp'],1.8))*1.1+.22*reverb(B['pad'],2.2)*.5+.35*reverb(B['cordas'],3.)*.4+.4*reverb(B['coro'],3.)*.3+.16*reverb(B['drum'],1.)
    D=duck(M.n,K,.88,.32); D2=duck(M.n,K,.6,.3); D3=duck(M.n,K,.3,.2); G=dict(lead=.8,pad=.46,cordas=.4,coro=.32,pluck=1.1,arp=1.5,bass=.72,kick=.92,drum=1.7,hat=2.4)
    seco=sum(x*G[k]*(D if k=='bass' else D2 if k in('pad','cordas','arp','coro') else D3 if k=='lead' else 1) for k,x in B.items() if k!='fx'); bt=B['drum']*1.7+B['kick']*.9; seco=seco+.15*np.tanh(hp(bt,120)*4)
    return corte(M,seco,(16,44))+cauda*D2+B['fx'],M
for nome,f in (('nitro-drift',nitro),('corre-o-sinal',sinal),('drift-da-noite',noite),('treme-a-cidade',treme)):
    if len(sys.argv)>1 and nome not in sys.argv[1:]: continue
    x,M=f(); y=final(x,M.bars*M.bar)
    with wave.open(nome+'.wav','wb') as w: w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(y,-1,1)*32767).astype('<i2').tobytes())
    np.savez(nome+'.npz',**{k:np.sqrt(np.add.reduceat((v**2).mean(1),np.arange(0,int(M.bars*M.bar*SR),int(M.bar*SR)))/(M.bar*SR)) for k,v in M.b.items()})
    print(nome,round(len(y)/SR,1),'s')
