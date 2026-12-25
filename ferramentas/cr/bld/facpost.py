from ntools import *
import sys
R='raw/'; T='tex/'; n=1024
def load(f,sz=(n,n)): return np.asarray(Image.open(f).convert('RGB').resize(sz,Image.LANCZOS)).astype(float)/255
rng=np.random.default_rng(9)
yy,xx=np.mgrid[0:n,0:n]
def brick():
    # 48 x 200 tijolos em 12x14 m -> usar 48x168
    rows=168; cols=40; r=(yy*rows/n); ri=r.astype(int); u=xx*cols/n+(ri%2)*.5; ci=u.astype(int)%cols
    fu=(u%1)*n/cols; fv=(r%1)*n/rows; bw=n/cols; bh=n/rows
    ex=np.minimum(fu,bw-fu); ey=np.minimum(fv,bh-fv); m=np.clip(np.minimum(ex-.3,ey-.05)/1.1,0,1)
    t=rng.random((rows,cols))[ri,ci]; t2=rng.random((rows,cols))[ri,ci]
    c=np.stack([.50+.16*t,.215+.09*t-.03*t2,.155+.05*t],-1); c=np.where((t2<.07)[...,None],c*.62,c)
    mort=np.array([.62,.585,.53]); col=c*m[...,None]+mort*(1-m[...,None])
    return col,m*.8+.25*t*m
def azul():
    # azulejo 15 cm: 80 x 92, motivo 2x2
    q=64; s=np.zeros((q*2,q*2,3)); im=Image.new('RGB',(q*2,q*2),(236,238,240)); d=ImageDraw.Draw(im)
    bl=(38,74,142); lb=(104,142,196); ye=(214,170,70)
    d.ellipse([q-44,q-44,q+44,q+44],outline=bl,width=9); d.ellipse([q-22,q-22,q+22,q+22],fill=lb,outline=bl,width=4)
    for a in range(8):
        t=a*np.pi/4; x,y=q+np.cos(t)*33,q+np.sin(t)*33; d.ellipse([x-8,y-8,x+8,y+8],fill=bl)
    d.ellipse([q-8,q-8,q+8,q+8],fill=ye)
    for (cx,cy) in ((0,0),(2*q,0),(0,2*q),(2*q,2*q)):
        d.polygon([(cx-30,cy),(cx,cy-30),(cx+30,cy),(cx,cy+30)],fill=bl); d.polygon([(cx-16,cy),(cx,cy-16),(cx+16,cy),(cx,cy+16)],fill=(236,238,240)); 
    for (cx,cy) in ((q,0),(0,q),(q,2*q),(2*q,q)): d.ellipse([cx-13,cy-13,cx+13,cy+13],fill=lb,outline=bl,width=3)
    tw=2*n; cols,rows=40,46 # pares de azulejos
    big=np.zeros((tw,tw,3)); a=np.asarray(im).astype(float)/255
    Y,X=np.mgrid[0:tw,0:tw]; big=a[((Y*rows/tw)%1*2*q).astype(int),((X*cols/tw)%1*2*q).astype(int)]
    c=np.asarray(Image.fromarray(u8(big)).resize((n,n),Image.BOX)).astype(float)/255
    u=xx*80/n; v=yy*92/n; t=rng.random((92,80))[v.astype(int),u.astype(int)]
    c=c*(.90+.12*t[...,None]); fu=(u%1)*12.8; fv=(v%1)*11.13; e=np.minimum(np.minimum(fu,12.8-fu),np.minimum(fv,11.13-fv)); g=np.clip((e-.1)/.8,0,1)
    return c*(.80+.20*g[...,None]),g*.5+t*.35
def stone():
    rows=20; r=yy*rows/n; ri=r.astype(int); cols=12; u=xx*cols/n+(ri%2)*.5; ci=u.astype(int)%cols
    fu=(u%1)*n/cols; fv=(r%1)*n/rows; e=np.minimum(np.minimum(fu,n/cols-fu),np.minimum(fv,n/rows-fv)); m=np.clip((e-.3)/1.3,0,1); t=rng.random((rows,cols))[ri,ci]
    b=.80+.07*(t-.5)+.025*pnoise(n,71,2,30,1)+.015*pnoise(n,72,60,400,.2)
    c=np.stack([b,b*.945,b*.835],-1)*(.66+.34*m[...,None]); return c,m*1.0+.04*pnoise(n,73,20,200,.5)
def plaster(k,tone):
    b=tone+.018*pnoise(n,80+k,1,7,1.1)+.012*pnoise(n,90+k,80,480,.1); return np.stack([b,b*.992,b*.972],-1),.10*pnoise(n,95+k,20,300,.7)
def panel():
    b=.93+.008*pnoise(n,99,2,60,1); c=np.stack([b,b*.995,b*.985],-1); x3=(xx%(n/8)); j=np.exp(-(np.minimum(x3,n/8-x3)/.8)**2); return c*(1-.22*j[...,None]),-.5*j
def concrete():
    b=.93+.035*pnoise(n,61,1,9,1.1)+.03*pnoise(n,62,40,400,.2); v=yy%(n/28); j=np.exp(-(np.minimum(v,n/28-v)/.7)**2); return np.stack([b]*3,-1)*(1-.10*j[...,None]),-.4*j+.12*pnoise(n,63,30,300,.4)
PAT={'f1':concrete,'f2':brick,'f3':azul,'f4':lambda:plaster(0,.93),'f5':panel,'f6':lambda:plaster(1,.90),'f7':stone}
AVG={}
for k in range(8):
    f='f%d'%k; c=load(R+f+'_col.png'); i=load(R+f+'_id.png'); N=load(R+f+'_nrm.png')*2-1
    wall=np.clip(i[...,1],0,1); gl=i[...,0]; me=i[...,2]
    h=np.zeros((n,n))
    if f in PAT:
        pc,h=PAT[f](); c=c*(1-wall[...,None])+c*pc*wall[...,None]
    # sujidade: escorridos verticais e pé dos pisos
    st=np.repeat(pnoise(n,110+k,6,200,.5,m=n).mean(0,keepdims=True),n,0); st=blur(pnoise(n,120+k,1,160,.25),0); 
    F=np.fft.fft2(np.random.default_rng(130+k).standard_normal((n,n))); fy=np.abs(np.fft.fftfreq(n)[:,None]*n); fx=np.abs(np.fft.fftfreq(n)[None]*n)
    st=np.real(np.fft.ifft2(F*np.exp(-(fy/5)**2)*(fx>3)*(fx<220)*np.maximum(fx,1)**-.5)); st/=st.std()
    dirt=np.clip(1-.045*np.maximum(st,0)-.03*np.maximum(pnoise(n,140+k,1,8,1.2),0),.7,1.03)
    solid=np.clip(1-gl*1.0,0,1); c=c*(1-solid[...,None]*(1-dirt[...,None])*(1. if k else .4))
    gx,gy=nrm(blur(h,.55),.9); nx=N[...,0]+gx*wall; ny=N[...,1]+gy*wall
    lim=np.maximum(1,np.hypot(nx,ny)/.96); nx/=lim; ny/=lim
    # canal B: 0 parede, .25 metal, .6 cortina, 1 vidro
    B=np.where(gl>.8,1,np.where(gl>.35,.6,np.where(me>.45,.25,0))); B=blur(B,.35)
    Image.fromarray(u8(c)).save(T+f+'c.png'); savep(T+f+'n.png',nx,ny,B)
    AVG[f]=c.reshape(-1,3).mean(0).round(2)
print(AVG)
import os
if os.path.exists(R+'shop_nrm.png'):
    sz=(2048,1152); c=load(R+'shop_col.png',sz); i=load(R+'shop_id.png',sz); N=load(R+'shop_nrm.png',sz)*2-1
    B=np.where(i[...,0]>.8,1,np.where(i[...,0]>.35,.6,np.where(i[...,2]>.45,.25,0)))
    Image.fromarray(u8(c)).save(T+'shopc.png'); savep(T+'shopn.png',N[...,0]*.98,N[...,1]*.98,B)
