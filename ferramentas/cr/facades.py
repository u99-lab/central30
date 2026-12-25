import bpy, sys, math, random
OUT='/tmp/claude-0/s/455906558213/scratchpad/bld/raw/'
FONT=None
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s=bpy.context.scene
    s.render.engine='CYCLES'; s.cycles.device='CPU'; s.cycles.samples=64
    s.cycles.use_denoising=False; s.cycles.max_bounces=3
    s.view_settings.view_transform='Standard'; s.view_settings.look='None'
    s.render.image_settings.file_format='PNG'
    w=bpy.data.worlds.new('w'); s.world=w; w.use_nodes=True
    return s
def srgb(h):
    c=[((h>>16)&255)/255,((h>>8)&255)/255,(h&255)/255]
    return [x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4 for x in c]
MATS={}
# id: (r glass, g wallpattern, b metal/gloss)
def mat(name,hexcol,idc=(0,0,0),emit=0):
    k=name
    if k in MATS: return MATS[k]
    m=bpy.data.materials.new(name); m.use_nodes=True
    m['col']=list(srgb(hexcol)); m['idc']=list(idc); m['emit']=emit
    MATS[k]=m; return m
def setmode(mode):
    for m in MATS.values():
        nt=m.node_tree; nt.nodes.clear()
        o=nt.nodes.new('ShaderNodeOutputMaterial')
        if mode=='col':
            d=nt.nodes.new('ShaderNodeBsdfDiffuse'); d.inputs[0].default_value=(*m['col'],1)
            if m['emit']>0:
                e=nt.nodes.new('ShaderNodeEmission'); e.inputs[0].default_value=(*m['col'],1); e.inputs[1].default_value=m['emit']
                nt.links.new(e.outputs[0],o.inputs[0])
            else: nt.links.new(d.outputs[0],o.inputs[0])
        elif mode=='id':
            e=nt.nodes.new('ShaderNodeEmission'); e.inputs[0].default_value=(*m['idc'],1); nt.links.new(e.outputs[0],o.inputs[0])
        else:
            g=nt.nodes.new('ShaderNodeNewGeometry'); v=nt.nodes.new('ShaderNodeVectorMath'); v.operation='MULTIPLY_ADD'
            v.inputs[1].default_value=(.5,.5,.5); v.inputs[2].default_value=(.5,.5,.5)
            nt.links.new(g.outputs['Normal'],v.inputs[0])
            e=nt.nodes.new('ShaderNodeEmission'); nt.links.new(v.outputs[0],e.inputs[0]); nt.links.new(e.outputs[0],o.inputs[0])
class B:
    """junta caixas por material"""
    def __init__(s): s.d={}
    def box(s,x0,x1,y0,y1,z0,z1,m):
        v,f=s.d.setdefault(m.name,([],[])); n=len(v)
        v+= [(x0,y0,z0),(x1,y0,z0),(x1,y1,z0),(x0,y1,z0),(x0,y0,z1),(x1,y0,z1),(x1,y1,z1),(x0,y1,z1)]
        f+= [(n+4,n+5,n+6,n+7),(n+3,n+2,n+1,n),(n,n+1,n+5,n+4),(n+1,n+2,n+6,n+5),(n+2,n+3,n+7,n+6),(n+3,n,n+4,n+7)]
    def poly(s,pts,m):
        v,f=s.d.setdefault(m.name,([],[])); n=len(v); v+=pts; f.append(tuple(range(n,n+len(pts))))
    # caixa com frente chanfrada
    def cham(s,x0,x1,y0,y1,z0,z1,c,m):
        s.box(x0,x1,y0,y1,z0,z1-c,m)
        a=[(x0,y0,z1-c),(x1,y0,z1-c),(x1,y1,z1-c),(x0,y1,z1-c)]; b=[(x0+c,y0+c,z1),(x1-c,y0+c,z1),(x1-c,y1-c,z1),(x0+c,y1-c,z1)]
        s.poly(b,m)
        for i in range(4): j=(i+1)%4; s.poly([a[i],a[j],b[j],b[i]],m)
    def frame(s,x0,x1,y0,y1,t,z0,z1,m):
        s.box(x0-t,x0,y0-t,y1+t,z0,z1,m); s.box(x1,x1+t,y0-t,y1+t,z0,z1,m); s.box(x0,x1,y0-t,y0,z0,z1,m); s.box(x0,x1,y1,y1+t,z0,z1,m)
    def cyl(s,x,y0,y1,z,r,m,n=8):
        v,f=s.d.setdefault(m.name,([],[])); b=len(v)
        for k in range(n):
            a=k/n*2*math.pi; v.append((x+math.cos(a)*r,y0,z+math.sin(a)*r)); v.append((x+math.cos(a)*r,y1,z+math.sin(a)*r))
        for k in range(n): j=(k+1)%n; f.append((b+2*k,b+2*k+1,b+2*j+1,b+2*j))
    def flush(s):
        for n,(v,f) in s.d.items():
            me=bpy.data.meshes.new(n); me.from_pydata(v,[],f); me.update()
            o=bpy.data.objects.new(n,me); me.materials.append(MATS[n]); bpy.context.collection.objects.link(o)
        s.d={}
def wallholes(b,W,H,holes,z,m):
    """parede plana (z) com buracos retangulares: grelha de coordenadas"""
    xs=sorted(set([-3,W+3]+[h[0] for h in holes]+[h[1] for h in holes])); ys=sorted(set([-3.5,H+3.5]+[h[2] for h in holes]+[h[3] for h in holes]))
    for i in range(len(xs)-1):
        for j in range(len(ys)-1):
            cx=(xs[i]+xs[i+1])/2; cy=(ys[j]+ys[j+1])/2
            if any(h[0]<cx<h[1] and h[2]<cy<h[3] for h in holes): continue
            b.poly([(xs[i],ys[j],z),(xs[i+1],ys[j],z),(xs[i+1],ys[j+1],z),(xs[i],ys[j+1],z)],m)
    for h in holes:
        d=h[4]
        x0,x1,y0,y1=h[:4]
        b.poly([(x0,y0,z),(x0,y1,z),(x0,y1,z-d),(x0,y0,z-d)],m); b.poly([(x1,y0,z-d),(x1,y1,z-d),(x1,y1,z),(x1,y0,z)],m)
        b.poly([(x0,y0,z-d),(x1,y0,z-d),(x1,y0,z),(x0,y0,z)],m); b.poly([(x0,y1,z),(x1,y1,z),(x1,y1,z-d),(x0,y1,z-d)],m)
def glasspane(b,x0,x1,y0,y1,z,R,pc=.45):
    """vidro com cortinas/estores: id R=1 vidro limpo, .5 cortina"""
    G=mat('glass',0x26323c,(1,0,1)); b.box(x0,x1,y0,y1,z-.02,z,G)
    r=R.random()
    if r<pc:
        k=R.random(); w=x1-x0;h=y1-y0
        if k<.4: # cortinados aos lados
            c=mat('cort%d'%R.randrange(4),[0xe8e0d0,0xcdb9a0,0xb8c4c8,0xefe8de][R.randrange(4)],(.5,0,1))
            f=.16+R.random()*.18; n=5
            for sd in (0,1):
                for q in range(n):
                    a=x0+(q*w*f/n) if sd==0 else x1-((q+1)*w*f/n)
                    b.box(a,a+w*f/n*.94,y0,y1,z,z+.006+.004*(q%2),c)
        elif k<.8: # estore
            c=mat('est%d'%R.randrange(3),[0xe9e6df,0xc9c2b4,0xa9a49a][R.randrange(3)],(.5,0,1)); f=.2+R.random()*.65; n=max(3,int(h*f/.09))
            for q in range(n):
                yb=y1-(q+1)*h*f/n; b.box(x0,x1,yb,yb+h*f/n*.86,z,z+.008,c)
        else:
            c=mat('cortfull',0xdad3c6,(.5,0,1)); n=9
            for q in range(n): b.box(x0+q*w/n,x0+(q+.93)*w/n,y0,y1,z,z+.006+.006*(q%2),c)
def winframe(b,x0,x1,y0,y1,z,m,cols=2,rows=1,t=.06,d=.07):
    b.box(x0,x0+t,y0,y1,z,z+d,m); b.box(x1-t,x1,y0,y1,z,z+d,m); b.box(x0,x1,y0,y0+t,z,z+d-.004,m); b.box(x0,x1,y1-t,y1,z,z+d-.004,m)
    for c in range(1,cols): x=x0+(x1-x0)*c/cols; b.box(x-t*.55,x+t*.55,y0,y1,z,z+d-.008,m)
    for r in range(1,rows): y=y0+(y1-y0)*r/rows; b.box(x0,x1,y-t*.35,y+t*.35,z,z+d*.8,m)
def railing(b,x0,x1,y,z,h,m,n=None,t=.018):
    b.box(x0,x1,y+h-.04,y+h,z-.03,z+.03,m); b.box(x0,x1,y+.05,y+.08,z-.015,z+.015,m); b.box(x0,x1,y+h*.8,y+h*.8+.02,z-.012,z+.012,m)
    n=n or int((x1-x0)/.12)
    for i in range(n+1): x=x0+(x1-x0)*i/n; b.box(x-t/2,x+t/2,y,y+h,z-t/2,z+t/2,m)
def ac(b,x,y,z):
    w=mat('acw',0xdfe0de,(0,0,.4)); g=mat('acg',0x4a4d50,(0,0,.3))
    b.cham(x,x+.8,y,y+.55,z,z+.32,.03,w)
    for q in range(9): b.box(x+.08,x+.55,y+.07+q*.047,y+.09+q*.047,z+.32,z+.335,g)
    b.box(x+.04,x+.09,y-.12,y,z,z+.3,g); b.box(x+.7,x+.75,y-.12,y,z,z+.3,g)
W,H=12.,14.
def cells(R0):
    for i in range(-1,5):
        for j in range(-1,5):
            yield i,j,random.Random(R0*1000+(i%4)*17+(j%4)*131)
def st_glass(b):
    mu=mat('mull',0x39424a,(0,0,.8)); sp=mat('span',0x50606c,(.15,0,1)); sl=mat('slab',0x20262b,(0,0,.5))
    for i,j,R in cells(1):
        x=i*3; y=j*3.5
        for h in range(2):
            a=x+h*1.5
            glasspane(b,a,a+1.5,y+.85,y+3.5,-.05,R,.28)
            b.box(a,a+1.5,y,y+.85,-.06,-.03,sp)
            b.box(a-.035,a+.035,y,y+3.5,-.05,.13,mu)
            b.box(a+.05,a+1.45,y+2.72,y+2.755,-.05,.0,mu)
        b.box(x,x+3,y+.82,y+.88,-.05,.05,mu); b.box(x,x+3,y-.05,y+.05,-.05,.07,mu)
def st_concrete(b):
    c=mat('conc',0xb9b3a8,(0,1,0)); c2=mat('conc2',0xa39d92,(0,1,0)); f=mat('alud',0x2c3034,(0,0,.7))
    for i,j,R in cells(2):
        x=i*3; y=j*3.5
        # moldura chanfrada funda
        o=(x+.06,x+2.94,y+.10,y+3.40); n=(x+.42,x+2.58,y+.95,y+3.05); zf=.10; zb=-.45
        A=[(o[0],o[2],zf),(o[1],o[2],zf),(o[1],o[3],zf),(o[0],o[3],zf)]; C=[(n[0],n[2],zb),(n[1],n[2],zb),(n[1],n[3],zb),(n[0],n[3],zb)]
        for k in range(4): q=(k+1)%4; b.poly([A[k],A[q],C[q],C[k]],c if k%2==0 else c2)
        glasspane(b,n[0],n[1],n[2],n[3],zb-.04,R,.5); winframe(b,n[0],n[1],n[2],n[3],zb-.04,f,2,1,.05)
        b.box(x-.06,x+.06,y,y+3.5,-.5,zf+.012,c); b.box(x,x+3,y-.10,y+.10,-.5,zf+.006,c)
        b.box(x-.012,x+.012,y,y+3.5,zf-.05,zf+.014,mat('junta',0x5a564f,(0,0,0)))
def st_brick(b):
    w=mat('wall_br',0xffffff,(0,1,0)); s=mat('stone',0xd8d0bf,(0,0,0)); f=mat('wfr',0xe9e6de,(0,0,.2)); ir=mat('iron',0x16181a,(0,0,.6))
    hs=[]
    for i,j,R in cells(3):
        x=i*3; y=j*3.5; hs.append((x+.8,x+2.2,y+.85,y+2.85,.24))
        b.cham(x+.62,x+2.38,y+2.85,y+3.17,-.02,.07,.02,s); b.cham(x+1.38,x+1.62,y+2.83,y+3.25,-.02,.11,.02,s)
        b.cham(x+.66,x+2.34,y+.72,y+.85,-.02,.14,.02,s)
        glasspane(b,x+.8,x+2.2,y+.85,y+2.85,-.2,R,.5); winframe(b,x+.8,x+2.2,y+.85,y+2.85,-.2,f,2,2,.07)
        for q in (.35,.68): b.box(x+.8,x+2.2,y+.85+2*q-.012,y+.85+2*q+.012,-.19,-.14,f)
        if R.random()<.25: ac(b,x+2.35,y+.35,.0)
        if i%4==1 and j%2==0:
            b.cham(x+.5,x+2.5,y+.52,y+.66,-.02,.75,.03,s); railing(b,x+.52,x+2.48,y+.66,.72,.95,ir)
    wallholes(b,W,H,hs,0,w)
    for j in range(-1,5): b.box(-3,15,j*3.5-.06,j*3.5+.06,-.02,.05,s)
def lisboa(b,seed,wall,shut,bal):
    w=mat('wall_l',0xffffff,(0,1,0)); s=mat('stone',0xe4ddce,(0,0,0)); f=mat('wfr',0xf0eee8,(0,0,.2)); ir=mat('iron',0x15171a,(0,0,.6))
    shc=[mat('sh%d'%k,c,(0,0,.15)) for k,c in enumerate(shut)]
    hs=[]
    for i,j,R in cells(seed):
        x=i*3; y=j*3.5; y0=y+.22 if bal else y+.8; y1=y+2.85; x0=x+.95; x1=x+2.05
        hs.append((x0,x1,y0,y1,.22))
        t=.17
        b.cham(x0-t,x0,y0-.02,y1+t,-.02,.06,.02,s); b.cham(x1,x1+t,y0-.02,y1+t,-.02,.06,.02,s); b.cham(x0-t-.05,x1+t+.05,y1,y1+.24,-.02,.12,.03,s)
        if not bal: b.cham(x0-t-.05,x1+t+.05,y0-.14,y0,-.02,.14,.03,s)
        glasspane(b,x0,x1,y0,y1,-.18,R,.55); winframe(b,x0,x1,y0,y1,-.18,f,2,1,.07)
        b.box(x0,x1,y1-.62,y1-.55,-.18,-.10,f)
        if bal: 
            b.box(x0,x1,y0,y0+.45,-.17,-.1,f)
            b.cham(x0-.42,x1+.42,y0-.16,y0-.02,-.02,.55,.03,s)
            for q in (x0-.2,x1+.1): b.box(q,q+.1,y0-.42,y0-.16,0,.35,s)
            railing(b,x0-.38,x1+.38,y0-.02,.5,.98,ir)
            if R.random()<.35:
                for q in range(3): 
                    px=x0-.2+q*.55; b.box(px,px+.3,y0+.02,y0+.2,.22,.42,mat('vaso',0xa5532f,(0,0,0)))
                    for z in range(14):
                        qx=px+R.random()*.34-.04; qy=y0+.2+R.random()*.35; b.box(qx,qx+.09,qy,qy+.09,.2+R.random()*.25,.3+R.random()*.25,mat('folha%d'%(z%3),[0x3f6b2a,0x55852f,0xc23a50 if R.random()<.4 else 0x4b7a35][z%3],(0,0,0)))
        elif R.random()<.75:
            m=shc[R.randrange(len(shc))]
            for a in (x0-t-.62,x1+t+.02):
                b.box(a,a+.6,y0-.02,y1+.02,.03,.07,m); 
                for q in range(26):
                    yy=y0+.06+q*(y1-y0-.1)/26; b.poly([(a+.06,yy,.075),(a+.54,yy,.075),(a+.54,yy+.05,.105),(a+.06,yy+.05,.105)],m)
        if R.random()<.18: ac(b,x+2.35 if not bal else x+2.5,y+2.2 if bal else y+.15,.0)
    wallholes(b,W,H,hs,0,w)
    for j in range(0,5): b.cham(-3,15,j*3.5-.1,j*3.5+.06,-.02,.10,.03,s)
def st_modern(b):
    w=mat('wall_m',0xf1f0ec,(0,1,0)); wd=mat('wood',0x9a6a3e,(0,0,0)); wd2=mat('wood2',0x87592f,(0,0,0)); f=mat('alud',0x24282b,(0,0,.7)); bg=mat('glassrail',0x8fa7a6,(.0,0,1)); sl=mat('soffit',0xdedbd4,(0,0,0)); fl=mat('floor',0xb7ada0,(0,0,0))
    hs=[]
    for i,j,R in cells(5):
        x=i*3; y=j*3.5; k=(i+j)%2
        if k==0:
            x0,x1,y0,y1=x+.12,x+2.88,y+.18,y+3.2; hs.append((x0,x1,y0,y1,1.3))
            glasspane(b,x0,x1,y0,y1,-1.28,R,.35); winframe(b,x0,x1,y0,y1,-1.28,f,3,1,.06)
            b.box(x0,x1,y0,y0+.03,-1.3,0,fl)
            b.box(x0,x1,y0+.06,y0+1.05,-.06,-.04,bg); b.box(x0,x1,y0+1.05,y0+1.1,-.08,-.02,f)
            if R.random()<.5:
                b.box(x0+.4,x0+.95,y0,y0+.45,-.9,-.5,mat('cad',0x33383c,(0,0,0))); b.box(x0+.4,x0+.95,y0+.45,y0+.95,-.92,-.86,mat('cad',0x33383c))
        else:
            x0,x1,y0,y1=x+.55,x+2.0,y+.9,y+2.9; hs.append((x0,x1,y0,y1,.3))
            glasspane(b,x0,x1,y0,y1,-.26,R,.45); winframe(b,x0,x1,y0,y1,-.26,f,2,1,.05)
            for q in range(9): b.box(x+2.06+q*.09,x+2.115+q*.09,y+.18,y+3.2,-.02,.05,wd if q%2 else wd2)
            b.box(x+2.02,x+2.92,y+.18,y+3.2,-.03,-.01,mat('slatb',0x2f2a26,(0,0,0)))
    wallholes(b,W,H,hs,0,w)
    for j in range(0,5): b.box(-3,15,j*3.5-.015,j*3.5+.015,-.001,.001,mat('junta',0x8b8a85,(0,0,0)))
def st_apart(b):
    w=mat('wall_a',0xffffff,(0,1,0)); al=mat('alum',0xb9bdbe,(0,0,.6)); al2=mat('alumb',0x5a4636,(0,0,.5)); sl=mat('slabw',0xd9d4c8,(0,0,0)); pn=[mat('pan%d'%k,c,(0,0,.1)) for k,c in enumerate([0xc9a24a,0x7ea3ad,0xc4c0b4,0xa8553c])]
    hs=[]
    for i,j,R in cells(6):
        x=i*3; y=j*3.5; fm=al if R.random()<.7 else al2
        if i%2==0: # marquise fechada, ligeiramente saliente
            b.box(x+.1,x+2.9,y+.12,y+3.36,-.3,.35,sl) if False else None
            b.cham(x+.05,x+2.95,y+.02,y+.24,-.05,.6,.02,sl)
            b.box(x+.12,x+2.88,y+.24,y+1.15,.45,.52,pn[(j+i//2)%4])
            for q in range(1,4): b.box(x+.12+q*.69-.02,x+.12+q*.69+.02,y+.24,y+1.15,.52,.54,al)
            if R.random()<.72:
                glasspane(b,x+.12,x+2.88,y+1.15,y+2.95,.46,R,.6); winframe(b,x+.12,x+2.88,y+1.15,y+2.95,.46,fm,4,1,.05,.05)
                b.box(x+.05,x+2.95,y+2.95,y+3.3,-.05,.55,sl)
            else:
                b.box(x+.12,x+2.88,y+1.15,y+3.3,-.62,-.6,mat('fundo',0xbdb4a4,(0,0,0))); glasspane(b,x+.7,x+2.3,y+.6,y+2.7,-.58,R,.5)
                b.box(x+.12,x+2.88,y+1.1,y+1.16,.42,.55,al)
                # estendal
                cols=[0xffffff,0x3b6ea8,0xc94a3a,0xe8c94a,0x7a9a5a,0xd8a0b0]
                b.box(x+.2,x+2.8,y+1.0,y+1.01,.7,.71,al)
                a=x+.25
                while a<x+2.55: ww=.25+R.random()*.35; hh=.35+R.random()*.4; b.box(a,a+ww,y+1.0-hh,y+1.0,.69,.7,mat('rp%d'%R.randrange(6),0)) if 0 else b.box(a,a+ww,y+1.0-hh,y+1.0,.69,.7,mat('roupa%d'%(int(a*7)%6),cols[int(a*7)%6],(0,0,0))); a+=ww+.06
                hs.append((x+.12,x+2.88,y+.24,y+3.3,.62))
        else:
            x0,x1,y0,y1=x+.55,x+2.45,y+1.0,y+2.75; hs.append((x0,x1,y0,y1,.2))
            glasspane(b,x0,x1,y0,y1,-.17,R,.4); winframe(b,x0,x1,y0,y1,-.17,fm,2,1,.06)
            b.cham(x0-.08,x1+.08,y0-.08,y0,-.02,.1,.02,sl)
            # caixa e estore exterior de lâminas
            if R.random()<.6:
                fr=.2+R.random()*.6; hh=(y1-y0)*fr; n=int(hh/.055)
                for q in range(n): b.box(x0+.03,x1-.03,y1-(q+1)*.055,y1-(q+1)*.055+.046,-.10,-.08,mat('esto',0xd9d5c8,(0,0,0)))
            if R.random()<.45: ac(b,x+1.0,y+.22,.0)
    wallholes(b,W,H,hs,0,w)
    for j in range(0,5): b.box(-3,15,j*3.5-.08,j*3.5+.02,-.02,.04,sl)
def st_deco(b):
    w=mat('wall_s',0xffffff,(0,1,0)); s=mat('stone',0xd9cfb9,(0,0,0)); f=mat('bronze',0x3b2f22,(0,0,.7)); br=mat('bronze2',0x6a5334,(0,0,.6))
    hs=[]
    for i,j,R in cells(7):
        x=i*3; y=j*3.5
        x0,x1=x+.6,x+2.4; y0,y1=y+.95,y+3.3; hs.append((x0,x1,y-.0,y+3.5,.32))
        glasspane(b,x0,x1,y0,y1,-.28,R,.45); winframe(b,x0,x1,y0,y1,-.28,f,3,1,.05); b.box(x0,x1,y0+1.65,y0+1.71,-.28,-.2,f)
        b.box(x0,x1,y-.25,y+.95,-.31,-.24,br); 
        for q in range(9):
            a=x0+.1+q*.2; hgt=.75-abs(q-4)*.12; b.cham(a-.05,a+.05,y+.05,y+.05+hgt,-.24,-.16,.03,f)
        b.box(x0,x1,y+.88,y+.98,-.31,-.12,f)
        for a in (x-.42,x-.1,x+.22): b.box(a,a+.2,y,y+3.5,-.02,.12,w); b.box(a+.04,a+.16,y,y+3.5,.12,.17,w)
    wallholes(b,W,H,hs,0,w)
def cam(s,w,h,rx,ry):
    c=bpy.data.cameras.new('c'); c.type='ORTHO'; c.ortho_scale=max(w,h); o=bpy.data.objects.new('c',c); bpy.context.collection.objects.link(o)
    o.location=(w/2,h/2,20); s.camera=o; s.render.resolution_x=rx; s.render.resolution_y=ry
    s.render.pixel_aspect_x=1; s.render.pixel_aspect_y=1
    return o
def render(s,name,modes=('col','id','nrm'),samples=96):
    w=s.world.node_tree; bg=w.nodes.get('Background') or w.nodes.new('ShaderNodeBackground')
    for md in modes:
        setmode(md)
        s.cycles.samples=samples if md=='col' else 16
        bg.inputs[0].default_value=(1,1,1,1) if md=='col' else (0,0,0,1); bg.inputs[1].default_value=1.0
        s.view_settings.view_transform='Standard' if md=='col' else 'Raw'
        s.render.filepath=OUT+name+'_'+md+'.png'; bpy.ops.render.render(write_still=True)
STY={'f0':st_glass,'f1':st_concrete,'f2':st_brick,'f3':lambda b:lisboa(b,4,0,[0x2f5d43],True),'f4':lambda b:lisboa(b,8,0,[0x2f6b45,0x24507a,0x6b3a2a,0xe8e4da],False),'f5':st_modern,'f6':st_apart,'f7':st_deco}
if __name__=='__main__':
    for n in (sys.argv[1:] or STY):
        s=reset(); MATS.clear(); b=B(); STY[n](b); b.flush()
        # 12x14 m -> quadrado: escala vertical na câmara via pixel não quadrado
        o=cam(s,W,H,1024,1195); o.data.ortho_scale=H; o.data.sensor_fit='VERTICAL'
        render(s,n)
        print('OK',n,flush=True)
