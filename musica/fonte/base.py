import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve
SR=44100
rng=np.random.default_rng(30)
def t_(d): return np.arange(int(d*SR))/SR
def hz(m): return 440*2**((m-69)/12)
def filt(x,kind,f,o=2):
    f=np.clip(np.array(f,float)/(SR/2),1e-4,.98)
    return sosfilt(butter(o,f,kind,output='sos'),x,axis=0)
lp=lambda x,f,o=2:filt(x,'low',f,o); hp=lambda x,f,o=2:filt(x,'high',f,o); bp=lambda x,a,b,o=2:filt(x,'band',(a,b),o)
def sweep(x,f0,f1,o=2,n=1024):
    """passa-baixo cuja frequência vai de f0 a f1 (cruza blocos filtrados)"""
    ks=np.geomspace(f0,f1,9); ys=np.array([lp(x,k,o) for k in ks]); pos=np.linspace(0,8,len(x)); i=np.minimum(pos.astype(int),7); w=pos-i
    idx=np.arange(len(x)); 
    if x.ndim==2: w=w[:,None]
    return ys[i,idx]*(1-w)+ys[i+1,idx]*w
def blsaw(ph,dt):
    p=ph%1; y=2*p-1
    a=p<dt; b=p>1-dt
    u=np.where(a,p/dt,0); y=y-np.where(a,u+u-u*u-1,0)
    u=np.where(b,(p-1)/dt,0); y=y-np.where(b,u*u+u+u+1,0)
    return y
def saw(f,d,ph=0.): 
    f=np.broadcast_to(np.asarray(f,float),(int(d*SR),)); dt=f/SR; return blsaw(np.cumsum(dt)+ph,dt)
def sq(f,d,ph=0.,w=.5):
    f=np.broadcast_to(np.asarray(f,float),(int(d*SR),)); dt=f/SR; p=np.cumsum(dt)+ph; return (blsaw(p,dt)-blsaw(p+w,dt))*.7
def sine(f,d): f=np.broadcast_to(np.asarray(f,float),(int(d*SR),)); return np.sin(2*np.pi*np.cumsum(f)/SR)
def env(d,a=.002,r=.01,dec=None):
    n=int(d*SR); e=np.ones(n); na=max(1,int(a*SR)); nr=min(n,max(1,int(r*SR)))
    if dec: e*=np.exp(-np.arange(n)/SR/dec)
    e[:na]*=np.linspace(0,1,na)[:n]; e[-nr:]*=np.linspace(1,0,nr); return e
def noise(d): return rng.uniform(-1,1,int(d*SR))
def pan(x,p): return np.stack([x*np.cos((p+1)*np.pi/4),x*np.sin((p+1)*np.pi/4)],1)*1.2
class Mix:
    def __init__(s,bpm,bars): s.st=60/bpm/4; s.bar=s.st*16; s.n=int(bars*s.bar*SR)+SR*3; s.bars=bars; s.b={}
    def bus(s,k):
        if k not in s.b: s.b[k]=np.zeros((s.n,2))
        return s.b[k]
    def put(s,k,x,bar,step=0.,g=1.,p=0.):
        i=int(round((bar*16+step)*s.st*SR)); y=pan(x,p) if x.ndim==1 else x; b=s.bus(k); e=min(s.n,i+len(y))
        if i<s.n: b[i:e]+=y[:e-i]*g
def reverb(x,secs=1.6,bright=6000,pre=.015):
    n=int(secs*SR); ir=rng.normal(size=(n,2))*np.exp(-np.arange(n)/SR/(secs/5))[:,None]; ir=hp(lp(ir,bright),250); ir=np.concatenate([np.zeros((int(pre*SR),2)),ir]); ir/=np.sqrt((ir**2).sum(0))
    return np.stack([fftconvolve(x[:,c],ir[:,c])[:len(x)] for c in (0,1)],1)
def delay(x,d,fb=.45,n=5,f=3500):
    y=np.zeros_like(x); s=int(d*SR); z=x
    for k in range(1,n+1):
        z=lp(z,f,1)*fb; z=z[:,::-1]
        y[s*k:]+=z[:-s*k]
    return y
def duck(n,times,depth=.8,rel=.22):
    g=np.ones(n); m=int(rel*SR); c=1-depth*(1-np.linspace(0,1,m)**1.6)
    for t in times:
        i=int(t*SR); e=min(n,i+m); 
        if i<n: g[i:e]=np.minimum(g[i:e],c[:e-i])
    k=np.hanning(133); return np.convolve(g,k/k.sum(),'same')[:,None]
# --- bateria
def kick(hard=1.): 
    d=.34; t=t_(d); f=47+190*np.exp(-t/.018)+70*np.exp(-t/.06); x=np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t/.13); x=np.tanh(x*3.2*hard)
    c=hp(noise(d),2500)*np.exp(-t/.004)*.5; return (x+c)*env(d,.0005,.03)
def snare():
    d=.3;t=t_(d); b=np.sin(2*np.pi*(195*t+3*(1-np.exp(-t/.012))))*np.exp(-t/.055); n=bp(noise(d),1100,9500)*np.exp(-t/.085); return np.tanh((b*.9+n*1.5)*1.9)*env(d,.0005,.05)
def clap():
    d=.32;t=t_(d); e=sum(np.where(t>=o,np.exp(-(t-o)/.008),0) for o in(0,.011,.023))+np.where(t>=.034,np.exp(-(t-.034)/.07),0); return np.tanh(bp(noise(d),900,6500)*e*1.8)*env(d,.0005,.05)
def hat(dec=.022): d=min(.4,dec*7); return hp(noise(d)+.5*sq(5200,d)*sq(7411,d),7200)*env(d,.0005,.004,dec)
def crash(): d=2.4; return hp(noise(d),3800)*env(d,.001,.4,.55)
def tom(m): 
    d=.24;t=t_(d);f=hz(m)*(1+.55*np.exp(-t/.022)); return np.tanh((np.sin(2*np.pi*np.cumsum(f)/SR)+.25*bp(noise(d),500,3000)*np.exp(-t/.02))*np.exp(-t/.075)*2.4)*env(d,.0005,.03)
def cowbell(m,d=.34,drive=2.6,dec=.13):
    f=hz(m); x=sq(f,d)+.62*sq(f*1.504,d,.3)+.2*sq(f*2.01,d); x=bp(x,max(250,f*.75),7800,1); t=t_(d); e=.62*np.exp(-t/.03)+.6*np.exp(-t/dec)
    y=np.tanh(x*e*drive); return lp(y+.5*np.exp(-t/.004)*hp(noise(d),4000),9000,1)*env(d,.0008,.03)
def b808(m,d,to=None,drive=2.6,slide=.1):
    n=int(d*SR); t=t_(d); mm=np.full(n,float(m))
    if to is not None:
        k=int(slide*SR); a=max(0,int(n*.55)); w=np.clip((np.arange(n)-a)/k,0,1); mm=m+(to-m)*w*w*(3-2*w)
    f=hz(mm)*(1+1.2*np.exp(-t/.012)); x=np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t/max(.35,d*.9)); y=np.tanh(x*drive+.12)-np.tanh(.12)
    y=.75*y+.35*bp(np.tanh(x*7),180,2600,1); return y*env(d,.002,.02)
def riser(d,f0=400,f1=9000): x=hp(noise(d),300)*np.linspace(0,1,int(d*SR))**2; return sweep(x,f0,f1)
def impact(): d=2.2;t=t_(d);return (np.sin(2*np.pi*np.cumsum(34+50*np.exp(-t/.09))/SR)*np.exp(-t/.5)+.35*lp(noise(d),900)*np.exp(-t/.25))*env(d,.001,.3)
def voz(m,seq,d,r=.05):
    """grito curto feito com formantes (não é uma voz gravada)"""
    F={'a':(780,1250,2600),'i':(300,2250,3000),'e':(480,1900,2600),'o':(480,850,2500),'u':(320,750,2300)}
    n=int(d*SR);t=t_(d);f=hz(m)*(1+.03*np.exp(-t/.05)+.006*np.sin(2*np.pi*5.5*t)); s=saw(f,d)+.08*noise(d); out=np.zeros(n); k=len(seq)
    for i,v in enumerate(seq):
        w=np.interp(np.linspace(0,max(1,k-1),n),np.arange(k),np.eye(k)[i]) if k>1 else np.ones(n)
        out+=w*sum(g*bp(s,q*.91,q*1.1,1) for q,g in zip(F[v],(1,.7,.35)))
    return np.tanh(out*2.6)*env(d,.012,r)
def supersaw(ms,d,det=.11,n=7,a=.01,r=.08):
    L=np.zeros(int(d*SR));R=L.copy()
    for m in ms:
        for i in range(n):
            o=(i/(n-1)*2-1); x=saw(hz(m+det*o*abs(o)**.3),d,rng.random()); L+=x*(1-.45*o); R+=x*(1+.45*o)
    return np.stack([L,R],1)/(len(ms)*n)**.6*env(d,a,r)[:,None]
def strings(ms,d,a=.5,r=.6): return lp(supersaw(ms,d,.16,6,a,min(r,d/2)),2400)
def master(x,bars_s,lufs_drive=1.,fade=2.5):
    n=int(bars_s*SR); x=x[:n+int(1.2*SR)].copy(); x=hp(x,28)
    m=x.mean(1,keepdims=True); s=(x-m); s=hp(s,140); x=m+s            # graves em mono
    x=x+.35*hp(x,2600,1)+.12*hp(x,7000,1)-.25*lp(x,75,1)              # mais brilho, menos subgrave
    x/=np.percentile(np.abs(x),99.7); x=x*lufs_drive
    from scipy.ndimage import maximum_filter1d,uniform_filter1d
    pk=np.abs(x).max(1); g=np.minimum(1,.8/np.maximum(maximum_filter1d(pk,441),1e-6)); g=uniform_filter1d(g,441); x=np.clip(x*g[:,None],-.88,.88)
    k=int(fade*SR); x[-k:]*=np.linspace(1,0,k)[:,None]**1.5; return x
