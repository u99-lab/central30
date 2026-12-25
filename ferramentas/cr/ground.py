from ntools import *
rng=np.random.default_rng(4)
T='tex/'
# asfalto 1024 / 6 m
n=1024
d1,d2,i=vor(n,26000,1); st=np.clip((d2-d1)/2.2,0,1)**.6
tone=rng.random(26000)[i]; keep=(rng.random(26000)<.72)[i]
h=st*(.35+.65*tone)*keep+.10*pnoise(n,5,60,300,.3)
lum=.36+.10*(tone-.45)*keep*st*1.6-.10*(1-st)+.035*pnoise(n,7,2,14,1.2)+.02*pnoise(n,8,100,500,0)
bright=(rng.random(26000)<.05)[i]; lum+=bright*st*.16
# fissuras finas
c1,c2,_=vor(n,16,11); wob=pnoise(n,12,4,40,1)*5; e=np.abs((c2-c1)+wob); cr=np.exp(-(e/1.3)**2)*(pnoise(n,13,1,4,1)>.75); cr=blur(cr,.6)
lum-=cr*.22; h-=cr*.8
nx,ny=nrm(blur(h,.7),1.25); savep(T+'asph.png',nx,ny,np.clip(lum,0,1))
# calçada portuguesa 1024 / 3 m (pedras de ~10 cm)
G=30; s=n/G
gx,gy=np.meshgrid(np.arange(G),np.arange(G)); 
pts=np.stack([(gx+.5+(gy%2)*.5).ravel()*s,(gy+.5).ravel()*s],1)+rng.normal(0,s*.115,(G*G,2))
d1,d2,i=vor(n,0,0,pts); e=np.clip((d2-d1)/3.6-.25,0,1); e=e*e*(3-2*e)
t=rng.random(G*G)[i]; cen=np.mod(pts,n)/n
def calc(black,name):
    b=black[i]; stone=np.where(b,.17+.07*t,.70+.17*t); grain=.03*pnoise(n,21,60,400,.2)
    l=stone*(.42+.58*e)+grain*e+.03*pnoise(n,22,1,6,1); h=e*(1+.35*(t-.5))+.05*pnoise(n,23,20,120,.6)*e
    nx,ny=nrm(blur(h,1.),2.2); savep(T+name,nx,ny,np.clip(l,0,1))
calc(np.zeros(G*G,bool),'calc.png')
X,Y=cen[:,0],cen[:,1]
w1=np.abs(((Y*2+.30*np.sin(X*2*np.pi))%1)-.5)<.25
calc(w1,'calcw.png')
# betão / laje 512 / 4 m
n=512
l=.60+.05*pnoise(n,31,1,8,1.1)+.03*pnoise(n,32,20,250,.4); 
p1,p2,pi_=vor(n,900,33); pore=np.exp(-(p1/1.3)**2)*(rng.random(900)<.5)[pi_]; l-=pore*.25; h=-pore+.25*pnoise(n,34,10,200,.7)
yy,xx=np.mgrid[0:n,0:n]; j=np.minimum(np.minimum(xx%256,256-xx%256),np.minimum(yy%256,256-yy%256)); jo=np.exp(-(j/1.6)**2); l-=jo*.22; h-=jo*2.2
nx,ny=nrm(blur(h,.6),.9); savep(T+'conc.png',nx,ny,np.clip(l,0,1))
# água: normais 512
h=pnoise(n,41,3,60,2.3); g=pnoise(n,42,2,20,1.5); 
nx,ny=nrm(h,11); savep(T+'water.png',nx,ny,np.clip(.5+.18*g,0,1))
# ruído macro 256: 3 escalas
n=256; Image.fromarray(np.dstack([u8(.5+.17*pnoise(n,51,1,6,1.2)),u8(.5+.17*pnoise(n,52,4,60,1.1)),u8(.5+.17*pnoise(n,53,1,120,1.35))])).save(T+'noise.png')
# relva 1024 / 4 m: lâminas desenhadas uma a uma
S=2048; base=Image.new('RGB',(S,S),(46,62,26)); 
gn=pnoise(256,61,1,8,1.1); d=ImageDraw.Draw(base)
N=95000; P=rng.random((N,2))*S; ang=rng.normal(-np.pi/2,.75,N); L=rng.gamma(4,7,N)+9; sh=np.linspace(0,1,N)
for k in range(N):
    x,y=P[k]; v=gn[int(y/8)%256,int(x/8)%256]; b=.40+.60*sh[k]; q=rng.random()
    c=(int((92+30*q+10*v)*b),int((128+34*q+8*v)*b),int((48+16*q)*b)) if q<.93 else (int(178*b),int(164*b),int(92*b))
    dx=np.cos(ang[k])*L[k]; dy=np.sin(ang[k])*L[k]; w=2 if q<.5 else 3
    for ox in ((0,S) if x+dx<0 else (0,-S) if x+dx>S else (0,)):
        for oy in ((0,S) if y+dy<0 else (0,-S) if y+dy>S else (0,)): d.line([(x+ox,y+oy),(x+dx+ox,y+dy+oy)],fill=c,width=w)
for k in range(26): 
    x,y=rng.random(2)*S; r=5; c=[(245,245,235),(250,225,90),(240,240,250)][k%3]
    for a in range(5): u=a*1.256; d.ellipse([x+np.cos(u)*r-4,y+np.sin(u)*r-4,x+np.cos(u)*r+4,y+np.sin(u)*r+4],fill=c)
    d.ellipse([x-3,y-3,x+3,y+3],fill=(230,170,40))
base.resize((1024,1024),Image.LANCZOS).save(T+'grass.png')
print('ok')
