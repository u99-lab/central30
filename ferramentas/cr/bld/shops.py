import sys; sys.argv=[sys.argv[0]]
exec(open('facades.py').read().split("if __name__=='__main__':")[0])
import glob
def font(path): return bpy.data.fonts.load(path)
SW,SH=6.,4.5
def text(t,x,y,z,size,m,f=None,ext=.02,align='CENTER',maxw=None):
    c=bpy.data.curves.new('t','FONT'); c.body=t; c.size=size; c.extrude=ext; c.align_x=align; c.align_y='CENTER'
    if f: c.font=f
    o=bpy.data.objects.new('t',c); o.location=(x,y,z); bpy.context.collection.objects.link(o); c.materials.append(m)
    bpy.context.view_layer.update()
    if maxw and o.dimensions.x>maxw: c.size*=maxw/o.dimensions.x
    return o
F1=['/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf']
def shop(b,ox,oy,i,name,col,txt,kind,F,R):
    st=mat('pil%d'%(i%3),[0xb9b1a3,0x8d8a85,0xcfc6b4][i%3],(0,0,0)); fr=mat('sfr%d'%(i%4),[0x1f2326,0x3a2a1c,0xe6e4de,0x203a30][i%4],(0,0,.35))
    sg=mat('sg%d'%i,col,(0,0,.2)); tx=mat('tx%d'%i,txt,(.0,0,.1))
    # pilares de pedra e soco
    b.cham(ox-.0,ox+.28,oy,oy+SH,-.3,.12,.03,st); b.cham(ox+SW-.28,ox+SW,oy,oy+SH,-.3,.12,.03,st)
    b.cham(ox,ox+SW,oy+SH-.3,oy+SH,-.3,.2,.04,st)
    # letreiro
    b.cham(ox+.32,ox+SW-.32,oy+3.35,oy+4.12,-.2,.10,.02,sg)
    b.box(ox+.36,ox+SW-.36,oy+3.39,oy+3.42,.1,.112,tx); b.box(ox+.36,ox+SW-.36,oy+4.05,oy+4.08,.1,.112,tx)
    text(name,ox+SW/2,oy+3.735,.11,.50,tx,F[i%len(F)],.015,maxw=SW-1.3)
    x0,x1,y0,y1=ox+.28,ox+SW-.28,oy+.0,oy+3.35
    dx=ox+SW-1.75 if i%2 else ox+.75 # porta
    zg=-.28
    # interior iluminado (id .55 = emite à noite com a própria cor)
    I=(.55,0,1)
    wl=mat('iw%d'%(i%5),[0xf0dfbe,0xe9efef,0xf3e6cf,0xdfe8d8,0xefd9c8][i%5],I); fl=mat('ifl',0x8a7460,I); ce=mat('ice',0xfff4dc,I)
    D=-2.6
    b.box(x0,x1,oy,oy+3.4,D-.05,D,wl); b.box(x0,x1,oy-.05,oy+.02,D,zg,fl); b.box(x0,x1,oy+3.3,oy+3.4,D,zg,ce)
    b.box(x0-.05,x0,oy,oy+3.4,D,zg,wl); b.box(x1,x1+.05,oy,oy+3.4,D,zg,wl)
    pal={'cafe':[0x6b4226,0xb87333,0xe9d8b4,0x3a2a20,0xc94f3a],'farm':[0xffffff,0x3aa86b,0xdff3e8,0x2a7fb8,0xf2f2f2],'pao':[0xc98a45,0xe2b06a,0xa9642c,0xf0d9a8,0x8a4f24],'livro':[0x9c2f2f,0x2f5a8c,0x3f7a4a,0xd9a53a,0x5a3f7a,0xe9e2d0],'talho':[0xb03a3a,0xd98a7a,0xf2e9e2,0x8a2a2a],'flor':[0xd9466a,0xf2c14e,0x5a8f3a,0xf28ab0,0x7a4fb0,0xffffff,0x3f7a3a],'barb':[0x222222,0xc43a3a,0xf2f2f2,0x2f4f8f],'moda':[0x20242a,0xd9b08a,0xb03a5a,0xe9e2d8,0x3f5a7a],'merc':[0xe07b39,0x7fae3f,0xd9402f,0xf2d04e,0x9a5fb0,0xf5f0e0],'elec':[0x1b1f26,0x2a6fd0,0x8fd0ff,0x30343a]}[kind]
    ms=[mat(kind+'%d'%q,c,I) for q,c in enumerate(pal)]; sh=mat('shelf',0x6e543c,I)
    for r in range(4):
        yy=oy+.95+r*.56; b.box(x0+.2,x1-.2,yy-.04,yy,D,D+.34,sh); a=x0+.24
        while a<x1-.4:
            w=.07+R.random()*.22; h=.14+R.random()*.3; b.box(a,a+w,yy,yy+h,D+.05,D+.28,ms[R.randrange(len(ms))]); a+=w+.02+R.random()*.05
    # montra
    if kind=='moda':
        for q in range(3):
            mx=x0+.7+q*1.05+(0 if i%2 else 1.4); c=ms[R.randrange(len(ms))]
            b.box(mx-.16,mx+.16,oy+1.35,oy+1.95,-1.,-.8,c); b.box(mx-.2,mx+.2,oy+.7,oy+1.38,-1.02,-.78,ms[R.randrange(len(ms))]); b.box(mx-.09,mx+.09,oy+2.03,oy+2.28,-.98,-.82,mat('manq',0xe9dcc8,I)); b.box(mx-.11,mx-.03,oy+.3,oy+.7,-.95,-.85,mat('manq',0xe9dcc8,I)); b.box(mx+.03,mx+.11,oy+.3,oy+.7,-.95,-.85,mat('manq',0xe9dcc8,I))
        b.box(x0,x1,oy,oy+.3,-1.3,-.5,mat('base',0xd8cfc0,I))
    else:
        cx0,cx1=(x0+.15,dx-.2) if i%2 else (dx+1.2,x1-.15)
        b.box(cx0,cx1,oy+.3,oy+.95,-1.2,-.6,sh); a=cx0+.05
        while a<cx1-.25:
            w=.12+R.random()*.2; b.box(a,a+w,oy+.95,oy+1.05+R.random()*.28,-1.1,-.7,ms[R.randrange(len(ms))]); a+=w+.05
        for q in range(3): lx=x0+.8+q*1.7; b.box(lx-.16,lx+.16,oy+2.72,oy+2.9,-1.4,-1.1,mat('lamp',0xfff0c0,I,1.6)); b.box(lx-.01,lx+.01,oy+2.9,oy+3.4,-1.26,-1.24,fr)
    # soco e caixilho
    for (a,c) in ([(x0,dx),(dx+1.,x1)]):
        if c-a<.1: continue
        b.cham(a,c,oy,oy+.42,-.32,-.12,.02,st)
        n=max(1,round((c-a)/1.5))
        for q in range(n+1): xx=a+(c-a)*q/n; b.box(xx-.035,xx+.035,oy+.42,y1,zg,zg+.09,fr)
        b.box(a,c,oy+.42,oy+.49,zg,zg+.084,fr); b.box(a,c,y1-.07,y1,zg,zg+.084,fr); b.box(a,c,oy+2.6,oy+2.65,zg,zg+.08,fr)
    # porta
    b.box(dx,dx+.07,oy,y1,zg,zg+.1,fr); b.box(dx+.93,dx+1.,oy,y1,zg,zg+.1,fr); b.box(dx,dx+1.,oy+2.35,oy+2.43,zg,zg+.095,fr); b.box(dx+.07,dx+.93,oy+.02,oy+.28,zg,zg+.07,fr); b.box(dx+.07,dx+.16,oy,oy+2.35,zg,zg+.07,fr); b.box(dx+.84,dx+.93,oy,oy+2.35,zg,zg+.07,fr); b.box(dx+.16,dx+.84,oy+2.24,oy+2.35,zg,zg+.07,fr)
    b.box(dx+.78,dx+.81,oy+.9,oy+1.35,zg+.07,zg+.13,mat('puxa',0xc9ccd0,(0,0,.9)))
def entrada(b,ox,oy,i,R):
    s=mat('pil2',0xcfc6b4,(0,0,0)); s2=mat('pil1',0x8d8a85,(0,0,0)); wd=mat('porta%d'%(i%2),[0x2f4a3a,0x5a2f1c][i%2],(0,0,.25)); wdd=mat('portad%d'%(i%2),[0x243a2d,0x472414][i%2],(0,0,.25)); lt=mat('latao',0xc9a24a,(0,0,.9)); al=mat('port',0x9aa0a2,(0,0,.5))
    b.box(ox,ox+SW,oy,oy+SH,-.34,-.30,s)
    # blocos de cantaria
    for r in range(9):
        for q in range(-1,5):
            a=ox+q*1.5+(r%2)*.75; x0=max(ox,a+.015); x1=min(ox+SW,a+1.485); 
            for (u,v) in ([(x0,min(x1,ox+.75)),(max(x0,ox+2.35),min(x1,ox+3.0)),(max(x0,ox+5.65),x1)] if r<7 else [(x0,x1)]):
                if v-u>.05: b.cham(u,v,oy+r*.5+.012,oy+r*.5+.488,-.32,0,.02,s)
    # porta do prédio
    x=ox+.75; b.box(x,x+1.6,oy,oy+3.5,-.3,-.28,mat('esc',0x15181a,(1,0,1)))
    b.box(x,x+.12,oy,oy+3.5,-.3,-.05,s2); b.box(x+1.48,x+1.6,oy,oy+3.5,-.3,-.05,s2); b.box(x,x+1.6,oy+3.3,oy+3.5,-.3,-.04,s2)
    for k in range(2):
        a=x+.14+k*.67; b.box(a,a+.65,oy+.02,oy+2.5,-.26,-.2,wd)
        for (u,v) in ((.15,.8),(.95,1.5),(1.62,2.35)): b.cham(a+.1,a+.55,oy+u,oy+v,-.2,-.16,.02,wdd)
        b.box(a+(.57 if k==0 else .04),a+(.61 if k==0 else .08),oy+1.1,oy+1.4,-.2,-.12,lt)
    b.box(x+.12,x+1.48,oy+2.5,oy+2.6,-.28,-.18,wd)
    for q in range(8): b.box(x+.2+q*.17,x+.22+q*.17,oy+2.6,oy+3.3,-.27,-.24,wd)
    b.box(x+1.68,x+1.86,oy+1.35,oy+1.75,-.02,.03,lt)
    # garagem
    gx=ox+3.0; b.box(gx,gx+2.65,oy,oy+3.5,-.33,-.31,s2)
    for r in range(17): b.poly([(gx,oy+.02+r*.17,-.2),(gx+2.65,oy+.02+r*.17,-.2),(gx+2.65,oy+.17+r*.17,-.17),(gx,oy+.17+r*.17,-.17)],al)
    b.cham(gx,gx+2.65,oy+2.95,oy+3.5,-.3,-.02,.02,s2)
    b.cham(gx+.95,gx+1.7,oy+3.05,oy+3.4,-.02,.03,.01,mat('placa',0x1e4fa3,(0,0,.3))); text('GARAGEM',gx+1.32,oy+3.225,.035,.17,mat('txg',0xffffff,(0,0,0)),None,.004)
    b.cham(ox,ox+SW,oy+SH-.28,oy+SH,-.3,.2,.04,s)
SHOPS=[[('CAFÉ CENTRAL',0x4a2a18,0xf2d9a0,'cafe'),('FARMÁCIA',0x1f8a4c,0xffffff,'farm'),('PADARIA AURORA',0xd9a441,0x4a2410,'pao'),('LIVRARIA',0x1d3557,0xf1e3c4,'livro')],
 [('TALHO DO BAIRRO',0x9c1f1f,0xffffff,'talho'),('FLORISTA',0xe9e4d6,0x3f7a3a,'flor'),('BARBEARIA',0x16181c,0xe9e9e9,'barb'),('MODA & CO.',0x111111,0xd9b08a,'moda')],
 [('MERCEARIA',0xe07b39,0xffffff,'merc'),None,('PASTELARIA',0xf2c9d0,0x7a2f45,'pao'),None]]
s=reset(); MATS.clear(); b=B()
F=[]
for p in F1+['/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf','/usr/share/fonts/truetype/liberation/LiberationSerif-Bold.ttf']:
    try: F.append(font(p))
    except Exception as e: print('font',e)
F=F or [None]
for r,row in enumerate(SHOPS):
    for q,sp in enumerate(row):
        R=random.Random(r*10+q+5); ox=q*SW; oy=(2-r)*SH
        if sp: shop(b,ox,oy,r*4+q,sp[0],sp[1],sp[2],sp[3],F,R)
        else: entrada(b,ox,oy,q//2,R)
b.flush()
o=cam(s,24,13.5,2048,1152); o.data.ortho_scale=24
render(s,'shop',samples=128)
