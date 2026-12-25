# atlas 1024: 4x4 celas 256. branco/preto + alfa
from ntools import *
from PIL import ImageFilter
import random; random.seed(3); rng=np.random.default_rng(3)
S=4; C=256; big=Image.new('RGBA',(C*4*2,C*4*2),(0,0,0,0)); z=C*2
def cell(i,fn,wear=0,blurr=0):
    im=Image.new('RGBA',(z,z),(0,0,0,0)); d=ImageDraw.Draw(im); fn(im,d)
    a=np.asarray(im).astype(float)
    if wear: 
        n=pnoise(512,200+i,8,250,.7); a[...,3]*=np.clip(1.25-wear*np.maximum(n+.4,0),.05,1)
    im=Image.fromarray(a.clip(0,255).astype(np.uint8)); 
    if blurr: im=im.filter(ImageFilter.GaussianBlur(blurr))
    big.paste(im,((i%4)*z,(i//4)*z))
W=(226,226,220,255)
def arrow(k):
    def f(im,d):
        d.rectangle([236,220,276,490],fill=W) if k!='l' and k!='r' else d.rectangle([236,250,276,490],fill=W)
        if k in('s','sr'): d.polygon([(256,20),(200,220),(312,220)],fill=W)
        if k in('l',): d.polygon([(236,250),(276,250),(276,290),(180,290),(180,330),(90,250),(180,170),(180,210),(236,210)],fill=W)
        if k in('r','sr'): d.polygon([(276,300),(340,300),(340,250),(430,325),(340,400),(340,345),(276,345)],fill=W)
    return f
cell(0,arrow('s'),.7); cell(1,arrow('l'),.7); cell(2,arrow('sr'),.7)
def man(im,d):
    d.ellipse([20,20,492,492],fill=(52,52,54,255)); d.ellipse([44,44,468,468],fill=(92,90,88,255)); d.ellipse([60,60,452,452],fill=(66,65,64,255))
    for y in range(70,450,34):
        for x in range(70,450,34):
            if (x-256)**2+(y-256)**2<178**2: d.rounded_rectangle([x-12+(y//34%2)*8,y-7,x+12+(y//34%2)*8,y+7],4,fill=(108,106,102,255))
    d.rectangle([236,80,276,92],fill=(20,20,20,255)); d.rectangle([236,420,276,432],fill=(20,20,20,255))
cell(3,man)
def grate(im,d):
    d.rectangle([30,100,482,412],fill=(70,70,72,255))
    for x in range(56,460,34): d.rectangle([x,124,x+18,388],fill=(12,12,13,255))
cell(4,grate)
def crack(seed,w):
    def f(im,d):
        r=random.Random(seed)
        def go(x,y,a,n,w):
            for _ in range(n):
                a+=r.gauss(0,.45); q=(x+math.cos(a)*15,y+math.sin(a)*15)
                if not(20<q[0]<492 and 20<q[1]<492): return
                d.line([(x,y),q],fill=(18,18,19,235),width=int(w)); x,y=q
                if r.random()<.10 and w>2: go(x,y,a+r.choice([-1,1]),n//2,w*.7)
        for k in range(w): go(256+r.uniform(-60,60),256+r.uniform(-60,60),r.random()*6.28,34,5)
    return f
import math
cell(5,crack(1,5)); cell(6,crack(8,9))
def blob(i,col,al,thr,sx=1):
    n=pnoise(z,300+i,2,60,1.5); yy,xx=np.mgrid[0:z,0:z]; r=np.hypot((xx-256)/220*sx,(yy-256)/220); m=np.clip((1-r)*2.2+n*.28-thr,0,1); a=np.zeros((z,z,4)); a[...,:3]=col; a[...,3]=m*al*255; big.paste(Image.fromarray(a.clip(0,255).astype(np.uint8)),((i%4)*z,(i//4)*z))
blob(7,(14,13,13),.72,.35); blob(8,(16,15,15),.5,.2,1.6)
def patch(im,d):
    d.polygon([(40,60),(470,48),(476,440),(300,452),(296,470),(44,462)],fill=(44,44,46,215)); d.line([(40,60),(470,48),(476,440),(300,452),(296,470),(44,462),(40,60)],fill=(16,16,17,240),width=9,joint='curve')
cell(9,patch,.25)
def bus(im,d):
    f=ImageFont.truetype(FB,190); d.text((256,256),'BUS',font=f,fill=(236,188,40,255),anchor='mm')
def stop(im,d): f=ImageFont.truetype(FB,150); d.text((256,256),'STOP',font=f,fill=W,anchor='mm')
from PIL import ImageFont
import glob; FB='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
cell(10,bus,.6); cell(11,stop,.6)
def ch(im,d):
    for y in range(4):
        for x in range(4): d.rectangle([x*128,y*128,x*128+127,y*128+127],fill=(235,235,235,255) if (x+y)%2 else (16,16,18,255))
cell(12,ch)
def P(im,d): d.rounded_rectangle([60,60,452,452],50,outline=W,width=26); d.text((256,262),'P',font=ImageFont.truetype(FB,330),fill=W,anchor='mm')
cell(13,P,.5)
def leaves(im,d):
    for k in range(75):
        x,y=random.gauss(256,95),random.gauss(256,95); a=random.random()*6.28; L=random.uniform(12,20); c=random.choice([(122,78,30),(150,104,42),(96,66,28),(110,104,44)]); u=(math.cos(a)*L,math.sin(a)*L); v=(-math.sin(a)*L*.5,math.cos(a)*L*.5); d.polygon([(x-u[0],y-u[1]),(x+v[0],y+v[1]),(x+u[0],y+u[1]),(x-v[0],y-v[1])],fill=c+(255,))
cell(14,leaves)
yy,xx=np.mgrid[0:z,0:z]; r=np.hypot(xx-256,yy-256)/250; a=np.zeros((z,z,4)); a[...,:3]=255; a[...,3]=np.clip(1-r,0,1)**1.7*255; big.paste(Image.fromarray(a.astype(np.uint8)),(3*z,3*z))
big=big.resize((1024,1024),Image.LANCZOS); big.save('tex/decal.png'); bg=Image.new('RGBA',big.size,(96,96,100,255)); bg.alpha_composite(big); bg.save('../shots/dec.png')
