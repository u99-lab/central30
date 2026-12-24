import sys,wave
from base import *
def riff(M,k,notes,bar,g=1.,oct=0,**kw):
    for s,m,*v in notes: M.put(k,cowbell(m+oct,**kw),bar,s,g*(v[0] if v else 1),.12*(1 if int(s)%4 else -1))
def bass(M,bar,notes,g=1.,k='bass',**kw):
    for s,l,m,*to in notes: M.put(k,b808(m,l*M.st*.98,to[0] if to else None,**kw),bar,s,g)
def drums(M,bar,ks,ss,sn=snare,g=1.,kicks=None):
    for s in ks:
        M.put('kick',kick(),bar,s,g)
        if kicks is not None: kicks.append((bar*16+s)*M.st)
    for s in ss: M.put('drum',sn(),bar,s,.62*g)
def hats(M,bar,steps,g=.2):
    for i,s in enumerate(steps): M.put('hat',hat(),bar,s,g*(1. if s%2==0 else .62),.3*(-1)**i)
def roll(M,bar,s,l,n,g=.2):
    for i in range(n): M.put('hat',hat(.014),bar,s+l*i/n,g*(.45+.55*i/n),-.4+.8*i/n)
def build(M,bar,bars,g=.5):
    M.put('fx',riser(bars*M.bar),bar,0,.42)
    n=0
    for b in range(bars):
        div=4 if b<bars-2 else (2 if b<bars-1 else 1)
        for s in range(0,16,div):
            if b==bars-1 and s>=12: break
            M.put('drum',snare(),bar+b,s,g*(.25+.55*n/(bars*8))); n+=1
def drop(M,bar): M.put('fx',impact(),bar,0,.55); M.put('fx',crash(),bar,0,.22,.2)
def hiss(M,a,b):
    d=(b-a)*M.bar; x=noise(d)*.012; k=rng.integers(0,len(x)-50,int(d*9)); x[k]+=rng.uniform(-.25,.25,len(k)); M.put('fx',bp(x,500,7000),a,0,.8)
def soma(M,kicks,sc,**g):
    out=np.zeros((M.n,2)); D=duck(M.n,kicks,*sc)
    for k,x in M.b.items(): out+=x*(D if k in('bass','pad','lead2','sub') else 1)*g.get(k,1.)
    return out

def nitro():
    M=Mix(150,60);K=[]
    # fá menor; gancho de dois compassos + resposta
    A=[(0,72),(3,72,.8),(4,75),(6,72,.8),(8,71),(10,72,.8),(12,68),(14,67,.9)]
    B=[(0,72),(3,72,.8),(4,75),(6,77,.9),(8,75),(10,72,.8),(11,75,.7),(12,71),(14,68,.9)]
    C=[(0,77),(2,75,.8),(4,72),(6,75,.8),(8,72),(11,71,.8),(12,72),(14,67,.9)]
    BS=[[(0,5,29),(6,2,29),(8,3,29),(12,4,32,29)],[(0,5,29),(6,4,29),(11,2,27),(13,3,28,29)],[(0,5,25),(6,2,25),(8,4,25),(13,3,27)],[(0,5,24),(6,4,24),(11,5,36,24)]]
    seq=[A,B,A,C]
    hiss(M,0,8)
    for b in range(8): riff(M,'intro',seq[b%4],b,.8)
    for b in range(4,8): hats(M,b,range(0,16,4),.13)
    M.put('fx',riser(2*M.bar),6,0,.35)
    def corpo(a,n,v):
        for b in range(a,a+n):
            i=b-a; riff(M,'bell',seq[i%4],b,.8)
            if v: riff(M,'bell',[(s,m,.35) for s,m,*_ in seq[i%4] if s%4==0],b,.8,12)
            bass(M,b,BS[(i//2)%4 if v else i%4],.95)
            ks=[0,6,11] if i%2==0 else [0,3,6,10]
            if v and i%4==3: ks=ks+[14,15]
            drums(M,b,ks,[8],kicks=K); M.put('drum',clap(),b,8,.4)
            hats(M,b,range(0,16) if v else range(0,16,2))
            if i%2: roll(M,b,12,4,12 if i%4==3 else 8)
            elif v: roll(M,b,6,2,6)
            if i%4==3: M.put('hat',hat(.12),b,14,.2,.3)
        for j in range(a,a+n,8): drop(M,j)
    corpo(8,16,0)
    for b in range(24,32):                       # respiração: sino ao longe e baixo só a marcar
        riff(M,'intro',seq[b%4],b,.75,-12); M.put('pad',strings([53,56,60],M.bar),b,0,.35)
        if b>=28: bass(M,b,[(0,8,29 if b%2 else 25)],.55)
        M.put('drum',clap(),b,8,.25)
    build(M,30,2); corpo(32,20,1)
    for b in range(52,60):
        riff(M,'intro',seq[b%4],b,.8)
        if b<56: drums(M,b,[0,6],[8],g=.8,kicks=K); bass(M,b,BS[b%4],.6)
    M.b['intro']=lp(M.b['intro'],1900)
    M.b['bell']+=.2*delay(M.b['bell'],3*M.st)+.16*reverb(M.b['bell'],1.2); M.b['intro']+=.5*reverb(M.b['intro'],2.4)+.3*delay(M.b['intro'],3*M.st)
    M.b['drum']+=.12*reverb(M.b['drum'],.9)
    return soma(M,K,(.75,.17),bell=.5,bass=.62,kick=.92,intro=.4,drum=1.9,hat=2.5,fx=1.2),M

def noite():
    M=Mix(150,60);K=[]
    # dó sustenido menor frígio, mais escuro e arrastado, com o baixo a deslizar
    A=[(0,73),(2,73,.7),(3,74),(6,73),(9,69,.9),(12,68),(14,66,.8)]
    B=[(0,73),(2,73,.7),(3,74),(6,76),(9,74,.9),(12,73),(14,71,.8),(15,69,.7)]
    C=[(0,68),(3,69),(6,73),(8,74,.9),(9,73,.8),(12,69),(14,68,.8)]
    seq=[A,A,B,C]
    BS=[[(0,6,25),(6,6,25,26),(13,3,25)],[(0,6,25),(8,8,37,25)],[(0,6,21),(6,4,21),(11,5,21,23)],[(0,6,26),(8,4,26),(12,4,32,25)]]
    hiss(M,0,8)
    for b in range(8): riff(M,'intro',seq[b%4],b,.8,0,dec=.2); 
    for b in (0,4): M.put('pad',strings([37,49,56],4*M.bar,1.5,1.5),b,0,.5)
    M.put('fx',riser(2*M.bar,300,5000),6,0,.35)
    def corpo(a,n,v):
        for b in range(a,a+n):
            i=b-a; riff(M,'bell',seq[i%4],b,.8,0,drive=3.4 if v else 2.6)
            if v: riff(M,'bell2',seq[i%4],b,.45,-12,drive=4.)
            bass(M,b,BS[i%4],.95,drive=3.6 if v else 2.8)
            drums(M,b,([0,3,10] if i%2==0 else [0,6,10,13]) if v else ([0,10] if i%2==0 else [0,7,10]),[8],kicks=K)
            hats(M,b,range(0,16,2))
            if i%4==1: roll(M,b,4,2,6)
            if i%4==3: roll(M,b,10,6,18)
            if v and i%2: M.put('hat',hat(.12),b,6,.18,-.3)
        for j in range(a,a+n,8): drop(M,j)
    corpo(8,16,0)
    for b in range(24,34):
        riff(M,'intro',[x for x in C if x[0]%3==0],b,.7,0,dec=.24)
        if b<32: bass(M,b,[(0,14,25 if b%4<2 else 21)],.7,k='sub')
        if b%2==0: M.put('pad',strings([[49,56,61],[45,52,61],[50,57,62],[49,56,61],[49,56,61]][(b-24)//2],2*M.bar),b,0,.55)
    M.b['sub']=sweep(M.b['sub'],160,900)
    build(M,30,4); corpo(34,18,1)
    for b in range(52,60):
        riff(M,'intro',seq[b%4],b,.8,0,dec=.2)
        if b<56: bass(M,b,BS[b%4],.6); drums(M,b,[0,10],[8],g=.75,kicks=K)
    M.b['intro']=lp(M.b['intro'],1600)
    M.b['bell2']=lp(M.b['bell2'],3500)
    M.b['bell']+=.25*reverb(M.b['bell'],1.8)+.18*delay(M.b['bell'],3*M.st); M.b['intro']+=.7*reverb(M.b['intro'],3)+.3*delay(M.b['intro'],6*M.st)
    M.b['drum']+=.16*reverb(M.b['drum'],1.2)
    return soma(M,K,(.8,.2),bell=.48,bell2=.5,bass=.6,sub=.6,kick=.95,intro=.3,pad=.8,drum=2.1,hat=2.6,fx=1.2),M

def sinal():
    M=Mix(128,56);K=[]
    # lá menor: Lám – Fá – Dó – Sol
    CH=[[57,60,64,69],[53,57,60,69],[55,60,64,67],[55,59,62,67]]; R=[33,29,36,31]
    H=[[(0,76),(3,76),(6,74),(8,72),(11,74),(14,76)],[(0,77),(3,76),(6,72),(8,69),(12,72),(14,74)],[(0,76),(3,79),(6,76),(8,74),(11,72),(14,74)],[(0,74),(3,74),(6,71),(8,74),(12,79),(14,77)]]
    def lead(k,b,i,g,cut=None,o=0):
        nt=H[i%4]
        for j,(s,m) in enumerate(nt):
            l=((nt[j+1][0] if j+1<len(nt) else 16)-s)*M.st*.92; x=supersaw([m+o],l,.09,5,.004,.03)+.35*supersaw([m+o+12],l,.07,3,.004,.03); M.put(k,x,b,s,g)
    def baixo(b,i,g=1.):
        r=R[i%4]
        for s in range(0,16,2):
            d=1.8*M.st; m=r+(12 if s%8==6 else 0); x=lp(saw(hz(m),d)+saw(hz(m)*1.006,d,.4),900 if s%4 else 1500)*env(d,.003,.03,.25)+.9*sine(hz(m if m>30 else m),d)*env(d,.003,.03); M.put('bass',np.tanh(x*1.4),b,s,.6*g)
    def quatro(b,i,hs=True,g=1.):
        drums(M,b,[0,4,8,12],[4,12],clap,g,K)
        if hs:
            for s in (2,6,10,14): M.put('hat',hat(.06),b,s,.22,.15)
            hats(M,b,[s for s in range(16) if s%4!=2],.1)
        if i%8==7: 
            for j,s in enumerate((13,14,15)): M.put('drum',snare(),b,s,.25+.1*j)
    def arp(b,i,g=1.):
        c=CH[i%4]+[CH[i%4][1]+12]
        for s in range(16): M.put('arp',sq(hz(c[(s*3)%5]+12),1.4*M.st,0,.3)*env(1.4*M.st,.002,.02,.07),b,s,.2*g,.5*np.sin(s))
    # introdução de cinema
    for b in range(0,8):
        M.put('pad',strings([m-12 for m in CH[b%4][:3]]+CH[b%4],M.bar,.35,.3),b,0,.5+.05*b)
        if b%4==0: M.put('fx',impact(),b,0,.6)
        if b>=2: arp(b,b,.5+.07*b)
    M.put('fx',riser(2*M.bar),6,0,.35)
    for b in range(8,16): arp(b,b); quatro(b,b-8,b>=10,.9); baixo(b,b,.85); M.put('pad',strings(CH[b%4],M.bar,.05,.1),b,0,.35)
    build(M,14,2,.4)
    def refrao(a,n,v):
        for b in range(a,a+n):
            i=b-a; quatro(b,i); baixo(b,i); lead('lead',b,i,.5); 
            M.put('pad',supersaw(CH[i%4],M.bar*.99,.13),b,0,.42)
            if v: arp(b,i,.8); M.put('pad',strings([m+12 for m in CH[i%4][1:]],M.bar,.05,.1),b,0,.3); lead('lead',b,i,.16,None,12)
        for j in range(a,a+n,8): drop(M,j)
    refrao(16,12,0)
    for b in range(28,36):                       # ponte: cordas e o tema devagar
        M.put('pad',strings([m-12 for m in CH[b%4][:2]]+CH[b%4],M.bar,.25,.3),b,0,.75)
        for s,m in H[b%4][::2]: M.put('pluck',sq(hz(m),.5)*env(.5,.003,.05,.16),b,s,.28)
        if b>=32: arp(b,b,.4+.15*(b-32))
    build(M,32,4,.45); refrao(36,16,1)
    for b in range(52,56): M.put('pad',strings(CH[b%4],M.bar,.05,.4),b,0,.6); arp(b,b,.8-.18*(b-52)); 
    M.put('fx',impact(),52,0,.6)
    M.b['pad']=hp(M.b['pad'],170); M.b['lead']=hp(lp(M.b['lead'],8500),300)
    M.b['lead2']=.28*delay(M.b['lead'],3*M.st)+.3*reverb(M.b['lead'],2.)
    M.b['pluck']+=.6*reverb(M.b['pluck'],2.6)+.4*delay(M.b['pluck'],3*M.st); M.b['arp']+=.3*delay(M.b['arp'],3*M.st)+.2*reverb(M.b['arp'],1.8); M.b['pad']+=.25*reverb(M.b['pad'],2.5); M.b['drum']+=.14*reverb(M.b['drum'],1.)
    return soma(M,K,(.82,.3),lead=.72,lead2=.9,pad=.5,bass=.68,kick=.9,arp=1.3,pluck=1.4,drum=1.9,hat=2.7,fx=1.1),M

def treme():
    M=Mix(150,60);K=[]
    # sol frígio: figura de três notas, tamborzão e gritos cortados
    A=[(0,67),(3,68),(6,67),(8,67,.7),(11,65),(14,67,.8)]
    B=[(0,67),(3,68),(6,70),(8,68,.8),(11,67),(14,65,.8)]
    seq=[A,A,A,B]
    def tambor(b,i,g=1.,cheio=True):             # bum – tchá-tchá – bum – tchá
        drums(M,b,[0,8,11] if i%2==0 else [0,7,8,11],[],g=g,kicks=K)
        for s in (3,6,12): M.put('drum',clap(),b,s,.5*g)
        for s,m,p in ((4,55,-.4),(7,50,.4),(10,55,-.4),(14,50,.35),(15,47,.4)): M.put('tom',tom(m),b,s,.5*g,p)
        if cheio: 
            hats(M,b,range(0,16,2),.15)
            if i%4==3: 
                for j,s in enumerate((12,13,14,15)): M.put('tom',tom(59-3*j),b,s,.55*g,-.5+.33*j)
    def baixo(b,i,g=1.): bass(M,b,[[(0,3,31),(3,3,31),(8,3,31),(11,4,32,31)],[(0,3,31),(3,3,31),(8,2,34),(11,5,29,31)]][i%2],g,drive=4.5)
    vai=[voz(m,'ai',.26) for m in (43,43,46,41)]; e_=voz(55,'e',.12); o_=voz(43,'ou',.3)
    def gritos(b,i,g=1.):
        if i%4 in(0,2): M.put('voz',vai[0],b,0,g); M.put('voz',vai[1],b,3,g*.8)
        if i%4==1: 
            for s in (8,10,11,14): M.put('voz',e_,b,s,g*.6,.3*(-1)**s)
        if i%4==3: M.put('voz',o_,b,8,g); M.put('voz',vai[2],b,12,g)
    hiss(M,0,6)
    for b in range(8):
        riff(M,'intro',seq[b%4],b,.8); gritos(b,b,.5)
        if b>=4: tambor(b,b,.55,False)
    M.put('fx',riser(2*M.bar),6,0,.4)
    def corpo(a,n,v):
        for b in range(a,a+n):
            i=b-a; corte=i%8==7
            riff(M,'bell',seq[i%4],b,.85,0,drive=4.,dec=.1)
            if v: riff(M,'bell',[(s+1,m,.4) for s,m,*_ in seq[i%4]],b,.8,12,drive=4.,dec=.06)
            gritos(b,i,.8)
            if corte: drums(M,b,[0],[],kicks=K); M.put('voz',vai[3],b,8,1.); roll(M,b,12,4,12); continue   # paragem seca
            tambor(b,i); baixo(b,i)
        for j in range(a,a+n,8): drop(M,j)
    corpo(8,16,0)
    for b in range(24,32):
        gritos(b,b,.7); M.put('pad',strings([43,50,56 if b%4>1 else 55],M.bar),b,0,.45)
        for s,m,p in ((0,43,0),(3,55,-.4),(6,50,.4),(8,43,0),(11,55,-.4),(14,50,.4)): M.put('tom',tom(m),b,s,.5,p)
    build(M,28,4); corpo(32,24,1)
    for b in range(56,60): tambor(b,b,.8-.1*(b-56),False); riff(M,'intro',seq[b%4],b,.8)
    M.b['intro']=lp(M.b['intro'],1700)
    M.b['voz']+=.35*delay(M.b['voz'],3*M.st,.4,3)+.18*reverb(M.b['voz'],1.); M.b['bell']+=.12*reverb(M.b['bell'],.9); M.b['intro']+=.5*reverb(M.b['intro'],2.2); M.b['drum']+=.1*reverb(M.b['drum'],.7)
    return soma(M,K,(.7,.14),bell=.46,bass=.56,kick=.95,tom=.6,voz=1.,intro=.4,drum=2.1,hat=3.4,fx=1.2),M

for nome,f,dr in (('nitro-drift',nitro,1.),('corre-o-sinal',sinal,1.),('drift-da-noite',noite,1.),('treme-a-cidade',treme,1.05)):
    if len(sys.argv)>1 and nome not in sys.argv[1:]: continue
    x,M=f(); y=master(x,M.bars*M.bar,dr)
    with wave.open(nome+'.wav','wb') as w: w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(y,-1,1)*32767).astype('<i2').tobytes())
    np.savez(nome+'.npz',**{k:np.sqrt(np.add.reduceat((v**2).mean(1),np.arange(0,int(M.bars*M.bar*SR),int(M.bar*SR)))/(M.bar*SR)) for k,v in M.b.items()})
    print(nome,round(len(y)/SR,1),'s')
