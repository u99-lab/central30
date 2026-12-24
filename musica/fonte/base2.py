"""Peças novas da segunda versão: sino em camadas, coro, contracanto, cortes, compressor."""
from base import *
from scipy.ndimage import maximum_filter1d, uniform_filter1d
def sino(m,vel=1.,dec=.13,drive=2.8,prev=None):
    """sino 808 em três camadas; mais força = mais brilho e mais distorção; pode escorregar da nota anterior"""
    d=max(.3,dec*3); n=int(d*SR); t=t_(d); mm=np.full(n,float(m))
    if prev is not None: mm=m+(prev-m)*np.exp(-t/.012)
    f=hz(mm); a=sq(f,d)+.62*sq(f*1.504,d,.3)+.22*sq(f*2.01,d,.1); b=sq(f*1.006,d,.5)+.5*sq(f*.5,d,.2)
    x=bp(a+.35*b,260,5200+3600*vel,1); e=.7*np.exp(-t/.025)+.6*np.exp(-t/(dec*(.75+.35*vel)))
    y=np.tanh(x*e*drive*(.55+.5*vel)); c=np.sin(2*np.pi*3300*t+3*np.sin(2*np.pi*4710*t))*np.exp(-t/.006)*.3*vel
    y=lp(y,9500,1)+c; l=y; r=np.concatenate([np.zeros(int(.0065*SR)),y])[:n]     # ligeiro atraso à direita: mais largo
    return np.stack([l+.25*r,.6*l+.65*r],1)*env(d,.0008,.03)[:,None]*(.45+.6*vel)
def coro(ms,d,v='o',a=.35,r=.5):
    F={'a':(700,1150,2600),'o':(450,820,2500),'u':(320,700,2300)}[v]; t=t_(d); vib=1+.004*np.sin(2*np.pi*4.8*t+rng.random()*6)
    L=np.zeros(int(d*SR));R=L.copy()
    for m in ms:
        for k in range(4):
            s=saw(hz(m+rng.uniform(-.09,.09))*vib,d,rng.random()); L+=s*(k%2*.6+.4); R+=s*((k+1)%2*.6+.4)
    x=np.stack([L,R],1)+.05*rng.normal(size=(len(L),2)); y=sum(g*bp(x,q*.86,q*1.16,1) for q,g in zip(F,(1,.6,.25)))
    return y/len(ms)**.5*env(d,a,min(r,d/2))[:,None]*1.3
def dedilhado(m,d=.5,dec=.16):
    t=t_(d); f=hz(m); x=np.sin(2*np.pi*f*t+2.4*np.exp(-t/.05)*np.sin(2*np.pi*f*2*t))+.4*np.sin(2*np.pi*f*2*t)*np.exp(-t/.06); return x*env(d,.002,.05,dec)
def bumbo(): 
    k=kick(1.15); t=np.arange(len(k))/SR; return k+.35*np.tanh(4*np.sin(2*np.pi*np.cumsum(90+900*np.exp(-t/.007))/SR))*np.exp(-t/.02)
def tarola():
    s=snare(); c=clap()[:len(s)]; k=np.zeros(max(len(s),len(c))); k[:len(s)]+=s; k[:len(c)]+=.45*c; return k
def aberto(): d=.24; return hp(noise(d)+.5*sq(5200,d)*sq(7411,d),6500)*env(d,.001,.05,.09)
def invertido(d=1.2): return (hp(noise(d),3000)*env(d,.001,.3,.35))[::-1]
def queda(d=1.6): t=t_(d); return (hp(sweep(noise(d),9000,300),200)*np.exp(-t/.5)*.5+.5*np.sin(2*np.pi*np.cumsum(700*np.exp(-t/.25)+40)/SR)*np.exp(-t/.4))
def corte(M,out,barras,passos=4):
    g=np.ones(M.n); q=int(.004*SR)
    for b in barras:
        a=int((b*16-passos)*M.st*SR); e=int(b*16*M.st*SR); g[a:e]=0
    return out*uniform_filter1d(g,q)[:,None]
def cola(x,lim=-13.,ratio=1.6,at=.012,rel=.14):
    """compressor de grupo: junta os instrumentos"""
    e=uniform_filter1d(hp(x,90).mean(1)**2,int(at*SR)); db=10*np.log10(e+1e-9); red=np.maximum(0,db-lim)*(1-1/ratio); red=uniform_filter1d(maximum_filter1d(red,int(.02*SR)),int(rel*SR)); return x*(10**(-red/20))[:,None]
def final(x,seg,fade=3.,alvo=-13.5):
    n=int(seg*SR); x=hp(x[:n+int(1.2*SR)],28); m=x.mean(1,keepdims=True); s=x-m; x=m+1.25*hp(s,160)
    x=x/np.sqrt((x**2).mean())*.13; x=cola(x); x=x+.3*hp(x,2800,1)+.12*hp(x,7500,1)-.2*lp(x,70,1)-.12*bp(x,240,480,1)
    x=x/np.percentile(np.abs(x),99.95)*.95; x=np.tanh(x*.9)/np.tanh(.9)*.9
    pk=np.abs(x).max(1); g=uniform_filter1d(np.minimum(1,.82/np.maximum(maximum_filter1d(pk,441),1e-6)),441); x=np.clip(x*g[:,None],-.89,.89)
    k=int(fade*SR); x[-k:]*=np.linspace(1,0,k)[:,None]**1.5; return x
