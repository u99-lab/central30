# atlas de folhagem 1024x1024 rgba: 4 cachos 512 (platano, jacaranda, pinheiro, palmeira)
import bpy,math,random,numpy as np,sys
bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene; random.seed(4)
def mat(c,t=.35):
    m=bpy.data.materials.new('m'); m.use_nodes=True; nt=m.node_tree; b=nt.nodes['Principled BSDF']; b.inputs['Base Color'].default_value=(*c,1); b.inputs['Roughness'].default_value=.55
    tr=nt.nodes.new('ShaderNodeBsdfTranslucent'); tr.inputs[0].default_value=(c[0]*1.5,c[1]*1.6,c[2]*.7,1); mx=nt.nodes.new('ShaderNodeMixShader'); mx.inputs[0].default_value=t; nt.links.new(b.outputs[0],mx.inputs[1]); nt.links.new(tr.outputs[0],mx.inputs[2]); nt.links.new(mx.outputs[0],nt.nodes['Material Output'].inputs[0]); return m
V=[];F=[];MI=[]
def leaf(p,ax,up,L,W,m,fold=.25,n=4,lob=0):
    ax=np.array(ax,float);ax/=np.linalg.norm(ax); up=np.array(up,float); sd=np.cross(up,ax); sd/=np.linalg.norm(sd)+1e-9; up=np.cross(ax,sd); b=len(V)
    for i in range(n+1):
        t=i/n; w=W*math.sin(math.pi*min(1,t*.93+.05))**.8*(1-.35*t)*(1+lob*(.35 if i%2 else -.3)); c=np.array(p)+ax*L*t+up*(-.25*L*t*t)
        V.append(tuple(c+sd*w+up*w*fold)); V.append(tuple(c)); V.append(tuple(c-sd*w+up*w*fold))
    for i in range(n):
        a=b+i*3
        for k in (0,1): F.append((a+k,a+k+1,a+k+4,a+k+3)); MI.append(m)
def twig(p,q,r,m):
    p=np.array(p,float);q=np.array(q,float); d=q-p; u=np.cross(d,(0,0,1)); u/=np.linalg.norm(u)+1e-9; b=len(V); V.extend([tuple(p+u*r),tuple(p-u*r),tuple(q-u*r*.5),tuple(q+u*r*.5)]); F.append((b,b+1,b+2,b+3)); MI.append(m)
M=[mat(c) for c in [(.060,.135,.022),(.085,.175,.030),(.045,.100,.018),(.115,.190,.035),(.09,.06,.04),(.30,.20,.62),(.42,.30,.75),(.24,.14,.52),(.030,.085,.022),(.045,.110,.030),(.07,.13,.03),(.10,.17,.045)]]
NN={0:95,1:85,2:150,3:1}
def cl(cx,cy,kind):
    for i in range(NN[kind]):
        a=i*2.39996+random.uniform(-.2,.2); r=.90*((i+.5)/NN[kind])**.5; x,y=cx+r*math.cos(a)*.98,cy+r*math.sin(a)*.98; z=random.random()*.5*(1.1-r); y0=0; dr=(math.cos(a)+random.uniform(-.6,.6),math.sin(a)+random.uniform(-.6,.6),random.uniform(-.3,.4))
        if kind==0:
            twig((cx+(x-cx)*.5,cy+(y-cy)*.5,z-.1),(x,y,z),.008,4)
            for k in range(6):
                b=random.random()*6.283; s=random.uniform(.13,.20); q=(x+random.uniform(-.10,.10),y+random.uniform(-.10,.10),z+random.uniform(0,.15))
                if math.hypot(q[0]-cx,q[1]-cy)<.80: leaf(q,(math.cos(b),math.sin(b),random.uniform(-.3,.3)),(random.uniform(-.4,.4),random.uniform(-.4,.4),1),s,s*.42,random.choice([0,0,1,1,2,3]),lob=1,n=6)
        elif kind==1:
            fl=(i*7)%10<7
            for k in range(20 if fl else 9):
                b=random.random()*6.283; q=(x+random.gauss(0,.07),y+random.gauss(0,.07),z+random.uniform(0,.2)); 
                if math.hypot(q[0]-cx,q[1]-cy)<.88: leaf(q,(math.cos(b),math.sin(b),random.uniform(-.3,.6)),(0,0,1),random.uniform(.05,.085) if fl else .13,.022 if fl else .016,random.choice([5,5,6,7]) if fl else random.choice([0,1]),n=2)
        elif kind==2:
            for k in range(46):
                b=random.random()*6.283; L=random.uniform(.13,.22); q=(x+random.gauss(0,.015),y+random.gauss(0,.015),z)
                if math.hypot(q[0]-cx,q[1]-cy)<.76: leaf(q,(math.cos(b),math.sin(b),random.uniform(.1,1.2)),(0,0,1),L,.0075,random.choice([8,8,9,10]),n=1)
        else:  # fronde vertical de palmeira: base em baixo
            N=62
            for k in range(N):
                t=k/N; y0=cy-.95+1.85*t; L=.56*math.sin(math.pi*min(1,.10+t*.86))**.7+.05
                for s in(-1,1): leaf((cx+s*.008,y0,.1),(s*1.0,.55+.7*t,random.uniform(-.25,.1)),(0,0,1),min(L,.93)*1.45,.017,random.choice([9,10,10,11,8]),n=3)
            twig((cx,cy-.97,.12),(cx,cy+.93,.12),.020,11)
for k,(x,y) in enumerate(((-1,1),(1,1),(-1,-1),(1,-1))): cl(x,y,k)
me=bpy.data.meshes.new('l'); me.from_pydata(V,[],F); [me.materials.append(m) for m in M]; me.polygons.foreach_set('material_index',MI); me.polygons.foreach_set('use_smooth',[True]*len(F)); sc.collection.objects.link(bpy.data.objects.new('l',me))
l=bpy.data.lights.new('s','SUN'); l.energy=2.6; l.angle=.6; o=bpy.data.objects.new('s',l); o.rotation_euler=(.35,.2,0); sc.collection.objects.link(o); w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(1,1,1,1); w.node_tree.nodes['Background'].inputs[1].default_value=1.1
cam=bpy.data.cameras.new('c'); co=bpy.data.objects.new('c',cam); sc.collection.objects.link(co); sc.camera=co; cam.type='ORTHO'; cam.ortho_scale=4; co.location=(0,0,5)
sc.render.engine='CYCLES'; sc.cycles.samples=32; sc.render.film_transparent=True; sc.view_settings.view_transform='Standard'; sc.render.resolution_x=sc.render.resolution_y=1024; sc.render.image_settings.color_mode='RGBA'; sc.render.filepath='raw/leaf.png'; bpy.ops.render.render(write_still=True)
