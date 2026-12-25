import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter
from scipy.spatial import cKDTree
def pnoise(n,seed,lo,hi,beta=1.0,m=None):
    """ruído periódico com frequências entre lo e hi ciclos por mosaico"""
    m=m or n; r=np.random.default_rng(seed); w=r.standard_normal((m,n)); F=np.fft.fft2(w)
    fy=np.fft.fftfreq(m)[:,None]*m; fx=np.fft.fftfreq(n)[None]*n; f=np.hypot(fx,fy); f[0,0]=1
    A=np.where((f>=lo)&(f<=hi),f**(-beta),0); A[0,0]=0
    o=np.real(np.fft.ifft2(F*A)); return o/o.std()
def blur(a,s):
    F=np.fft.fft2(a,axes=(0,1)); fy=np.fft.fftfreq(a.shape[0])[:,None]; fx=np.fft.fftfreq(a.shape[1])[None]
    G=np.exp(-2*(np.pi*s)**2*(fx**2+fy**2)); 
    if a.ndim==3: G=G[...,None]
    return np.real(np.fft.ifft2(F*G,axes=(0,1)))
def nrm(h,k):
    dx=(np.roll(h,-1,1)-np.roll(h,1,1))*k; dy=-(np.roll(h,-1,0)-np.roll(h,1,0))*k
    l=np.sqrt(dx*dx+dy*dy+1); return -dx/l,-dy/l
def vor(n,npts,seed,pts=None,m=None):
    m=m or n; r=np.random.default_rng(seed)
    if pts is None: pts=r.random((npts,2))*[n,m]
    t=cKDTree(np.mod(pts,[n,m]),boxsize=[n,m]); yy,xx=np.mgrid[0:m,0:n]
    d,i=t.query(np.stack([xx.ravel()+.0,yy.ravel()+.0],1),k=2,workers=4)
    return d[:,0].reshape(m,n),d[:,1].reshape(m,n),i[:,0].reshape(m,n)
def u8(a): return np.clip(a*255+.5,0,255).astype(np.uint8)
def savep(p,nx,ny,l): Image.fromarray(np.dstack([u8(nx*.5+.5),u8(ny*.5+.5),u8(l)])).save(p)
