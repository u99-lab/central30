import bpy,bmesh,math,numpy as np,sys
from mathutils import Vector
from mathutils.bvhtree import BVHTree
# materiais: 0 pintura 1 vidro 2 plastico preto 3 cromado 4 farol 5 farolim 6 pisca 7 grelha 8 interior 9 matricula 10 pintura2 11 marcha-atras/branco 12 farol nevoeiro
V=Vector
def ring(s,pz=None,sweep=0,wm=1):
    z,w,yb,ysh,ybl,xr,yr,yt=s
    xb=max(w*.935,xr)
    ym=yb+(ysh-yb)*.50
    P=[(0,yb),(w*.42,yb),(w*.84,yb),(w*.965,yb+.085),(w*1.0,ym),(w*.985,ysh),(xb*1.0,ybl),(xr,yr),(xr*.55,yt-.004),(0,yt)]
    zo=[0,0,0,1,2,3,4,5,5,5]; r=[]
    for k,(x,y) in enumerate(P):
        dz=(pz[zo[k]] if pz else 0)
        r.append(V((x,y,z+dz-sweep*(x/wm)**2)))
    return r
def build_shell(D,lvl):
    me=bpy.data.meshes.new('b'); bm=bmesh.new(); S=D['st']; wm=max(s[1] for s in S); n=len(S); rows=[]
    sf,sr=D.get('sweep',(.16,.10))
    for i,s in enumerate(S):
        pz=None; sw=0
        if i==0: pz=[-q for q in D.get('pr',[-.10,-.02,0,-.02,-.05,-.09])]; 
        if i==n-1: pz=D.get('pf',[-.10,0,0,-.05,-.12,-.18])
        t=s[0]; zf=S[-1][0]; zr=S[0][0]
        if t>zf-.9: sw=sf*((t-zf+.9)/.9)**1.5
        if t<zr+.7: sw=-sr*((zr+.7-t)/.7)**1.5
        h=ring(s,pz,sw,wm); L=[bm.verts.new(p) for p in h]; R=[bm.verts.new((-p.x,p.y,p.z)) if 0<k<9 else L[k] for k,p in enumerate(h)]
        rows.append((L,R))
    for i in range(n-1):
        for side in (0,1):
            A=rows[i][side];B=rows[i+1][side]
            for k in range(9):
                f=(A[k],A[k+1],B[k+1],B[k]) if side==0 else (A[k],B[k],B[k+1],A[k+1]); bm.faces.new(f)
    for e,sg in ((0,-1),(n-1,1)):
        L,R=rows[e]; g=[[R[2],R[1],L[0],L[1],L[2]]]
        for k in (3,4,5,6):
            a,b=R[k],L[k]; bul=.035*sg; cz=(b.co.z); o=sf if sg>0 else sr; xw=b.co.x/wm
            full=cz+sg*o*xw*xw*((1.0) if True else 0)
            m=bm.verts.new((0,b.co.y,full)); q=[bm.verts.new((s2*b.co.x*.52,b.co.y,full-sg*o*(.52*xw)**2)) for s2 in (-1,1)]
            g.append([a,q[0],m,q[1],b])
        g.append([R[7],R[8],L[9],L[8],L[7]])
        for r in range(len(g)-1):
            for c in range(4):
                f=(g[r][c],g[r][c+1],g[r+1][c+1],g[r+1][c]); bm.faces.new(f if sg>0 else f[::-1])
    bm.normal_update(); bmesh.ops.recalc_face_normals(bm,faces=bm.faces)
    cl=bm.edges.layers.float.get('crease_edge') or bm.edges.layers.float.new('crease_edge')
    cr=D.get('crease',{5:.45,6:.55,3:.35})
    for i in range(n-1):
        for side in (0,1):
            for k,c in cr.items():
                e=bm.edges.get((rows[i][side][k],rows[i+1][side][k]))
                if e: e[cl]=c
    bm.to_mesh(me); bm.free()
    ob=bpy.data.objects.new('b',me); bpy.context.collection.objects.link(ob)
    m=ob.modifiers.new('s','SUBSURF'); m.levels=lvl; m.render_levels=lvl
    dg=bpy.context.evaluated_depsgraph_get(); me2=bpy.data.meshes.new_from_object(ob.evaluated_get(dg)); bpy.data.objects.remove(ob)
    # cavas largas
    fl=D.get('flare',.03)
    for v in me2.vertices:
        x,y,z=v.co
        for wz in D['wz']:
            d=math.hypot(z-wz,y-D['r']); R=D['r']+.055
            if abs(x)>.5 and y>D['r']*.6:
                t=max(0,1-abs(d-R-.02)/.17); t=t*t*(3-2*t); v.co.x+=math.copysign(fl*t,x)
            if y>D['r'] and D.get('fend'):
                t=max(0,1-abs(z-wz)/.62); t=t*t*(3-2*t); u=min(1,max(0,(abs(x)-.42)/.30)); u=u*u*(3-2*u); v.co.y+=D['fend'][0 if wz>0 else 1]*t*u*min(1,(y-D['r'])/.25)
    me2.update(); return me2
def cyl(bm,c,ax,r,h,n,mat=2,r2=None,caps=True):
    r2=r if r2 is None else r2; ax=V(ax).normalized(); u=ax.orthogonal().normalized(); w=ax.cross(u); A=[];B=[]
    for i in range(n):
        a=2*math.pi*i/n; d=u*math.cos(a)+w*math.sin(a); A.append(bm.verts.new(V(c)+d*r-ax*h/2)); B.append(bm.verts.new(V(c)+d*r2+ax*h/2))
    fs=[bm.faces.new((A[i],A[(i+1)%n],B[(i+1)%n],B[i])) for i in range(n)]
    if caps: fs+=[bm.faces.new(A[::-1]),bm.faces.new(B)]
    for f in fs: f.material_index=mat
    return fs
class Car:
    def __init__(s,D,hi=True):
        s.D=D; s.hi=hi; me=build_shell(D,2 if hi else 1); s.src=me
        ob=bpy.data.objects.new('c',me.copy()); bpy.context.collection.objects.link(ob)
        cb=bmesh.new()
        for wz in D['wz']:
            for sx in (-1,1):
                cyl(cb,(sx*(D['wm']-.12+.3),D['r']+.01,wz),(1,0,0),D['r']+.055,.88,36 if hi else 14,1)
        cm=bpy.data.meshes.new('k'); bmesh.ops.recalc_face_normals(cb,faces=cb.faces); cb.to_mesh(cm); cb.free()
        ko=bpy.data.objects.new('k',cm); bpy.context.collection.objects.link(ko)
        for k in range(3): 
            ob.data.materials.append(bpy.data.materials.new('m')); cm.materials.append(bpy.data.materials.new('m'))
        m=ob.modifiers.new('x','BOOLEAN'); m.object=ko; m.solver='EXACT'; m.operation='DIFFERENCE'
        dg=bpy.context.evaluated_depsgraph_get(); r=bpy.data.meshes.new_from_object(ob.evaluated_get(dg)); bpy.data.objects.remove(ob); bpy.data.objects.remove(ko)
        bm=s.bm=bmesh.new(); bm.from_mesh(r)
        s.F=bm.faces.layers.int.new('flat'); 
        for f in bm.faces:
            w=f.material_index==1 
            f.material_index=2 if w else 0; f[s.F]=1 if w else 0
        bmesh.ops.bisect_plane(bm,geom=bm.verts[:]+bm.edges[:]+bm.faces[:],plane_co=(0,0,0),plane_no=(1,0,0),clear_inner=True)
        s.O=bm.verts.layers.float_vector.new('org')
        for v in bm.verts: v[s.O]=v.co
        bm.normal_update(); s.ref()
    def ref(s): s.nb=bmesh.new(); s.nb.from_mesh(s.src); s.nb.normal_update(); s.bvh=BVHTree.FromBMesh(s.nb); s.nb.faces.ensure_lookup_table()
    PR={'s':(lambda p:(p.z,p.y),lambda a,b:V((0,b,a)),lambda n:n.x>.25),
        'f':(lambda p:(p.x,p.y),lambda a,b:V((a,b,0)),lambda n:n.z>.12),
        'r':(lambda p:(p.x,p.y),lambda a,b:V((a,b,0)),lambda n:n.z<-.12),
        't':(lambda p:(p.x,p.z),lambda a,b:V((a,0,b)),lambda n:n.y>.35)}
    def cut(s,poly,ax,mats=(0,),flt=None):
        bm=s.bm; pj,up,nf=s.PR[ax]; P=[V(p) for p in poly]; n=len(P)
        if sum(P[i].x*P[(i+1)%n].y-P[(i+1)%n].x*P[i].y for i in range(n))<0: P=P[::-1]
        lo=[min(p[k] for p in P) for k in (0,1)]; hi=[max(p[k] for p in P) for k in (0,1)]
        c=[]
        for f in bm.faces:
            if f[s.F] or f.material_index not in mats or not nf(f.normal): continue
            if flt and not flt(f.calc_center_median()): continue
            q=[pj(v.co) for v in f.verts]
            if max(a for a,b in q)<lo[0] or min(a for a,b in q)>hi[0] or max(b for a,b in q)<lo[1] or min(b for a,b in q)>hi[1]: continue
            c.append(f)
        for i in range(n):
            a,b=P[i],P[(i+1)%n]; d=b-a; nn=up(d.y,-d.x).normalized(); co=up(a.x,a.y)
            es=list({e for f in c for e in f.edges}); vs=list({v for f in c for v in f.verts})
            g=bmesh.ops.bisect_plane(bm,geom=vs+es+c,dist=2e-4,plane_co=co,plane_no=nn)
            fs={f for f in g['geom'] if isinstance(f,bmesh.types.BMFace)}|{f for f in c if f.is_valid}
            c=[f for f in fs if (f.calc_center_median()-co).dot(nn)<0]
        for f in c:
            f.normal_update()
            for v in f.verts:
                if v[s.O].length<1e-9: v[s.O]=v.co
        return c
    def fixorg(s):
        for v in s.bm.verts:
            if v[s.O].length<1e-9: v[s.O]=v.co
    def sink(s,fs,d,mat,wall=2):
        fs=[f for f in fs if f.is_valid]
        if not fs: return []
        bm=s.bm; nv={}
        g=bmesh.ops.extrude_face_region(bm,geom=fs); nf=[f for f in g['geom'] if isinstance(f,bmesh.types.BMFace)]; vs={v for f in nf for v in f.verts}
        ex=[f for f in fs if f.is_valid]
        if ex: bmesh.ops.delete(bm,geom=ex,context='FACES')
        top=set(nf)
        for v in vs:
            n=s.nor(v[s.O] if v[s.O].length>1e-9 else v.co); q=n*-d
            if abs(v.co.x)<1e-4: q.x=0
            v.co+=q
            for f in v.link_faces:
                if f not in top: f.material_index=wall; f[s.F]=2
        for f in nf: f.material_index=mat
        return nf
    def nor(s,p):
        c,nn,i,d=s.bvh.find_nearest(p); f=s.nb.faces[i]; vs=f.verts; w=[1/max((v.co-c).length_squared,1e-9) for v in vs]; n=V((0,0,0))
        # bilinear aproximado por baricentricas dos dois triangulos
        from mathutils.interpolate import poly_3d_calc
        ww=poly_3d_calc([v.co for v in vs],c)
        for v,k in zip(vs,ww): n+=v.normal*k
        return n.normalized()
    def gap(s,line,ax,w=.0085,d=.012,mats=(0,),closed=False,mat=2,flt=None):
        if not s.hi: return
        fs=[]; L=list(line)+([line[0]] if closed else [])
        for a,b in zip(L,L[1:]):
            a=V(a);b=V(b);t=(b-a).normalized()*w/2; n=V((-t.y,t.x)); a=a-t*.8;b=b+t*.8
            fs+=s.cut([a+n,b+n,b-n,a-n],ax,mats,flt)
        s.sink(list({f for f in fs if f.is_valid}),d,mat)
    def panel(s,poly,ax,mat,d=.006,mats=(0,),flt=None,wall=2):
        return s.sink(s.cut(poly,ax,mats,flt),d,mat,wall)
    def box(s,c,sz,mat,rot=None,bev=.0,taper=None):
        bm=s.bm; r=bmesh.ops.create_cube(bm,size=1); vs=r['verts']; 
        for v in vs:
            v.co=V((v.co.x*sz[0],v.co.y*sz[1],v.co.z*sz[2]))
            if taper: v.co.x*=1 if v.co.y<0 else taper[0]; v.co.z*=1 if v.co.y<0 else taper[1]
        fs=list({f for v in vs for f in v.link_faces})
        if bev and s.hi:
            g=bmesh.ops.bevel(bm,geom=list({e for v in vs for e in v.link_edges}),offset=bev,segments=2,affect='EDGES',profile=.5); vs=list({v for f in g['faces'] for v in f.verts}|{v for v in vs if v.is_valid}); fs=list({f for v in vs for f in v.link_faces})
        from mathutils import Euler
        M=Euler(rot or (0,0,0)).to_matrix()
        for v in vs: v.co=M@v.co+V(c); v[s.O]=v.co
        for f in fs: f.material_index=mat; f[s.F]=3
        return vs
    def tube(s,c,ax,r,h,n,mat,r2=None,caps=True):
        fs=cyl(s.bm,c,ax,r,h,n,mat,r2,caps)
        for f in fs: f[s.F]=1
    def surf(s,ax,a,b):  # ponto da superfície por raio
        o,d={'s':(V((3,b,a)),V((-1,0,0))),'f':(V((a,b,5)),V((0,0,-1))),'r':(V((a,b,-5)),V((0,0,1))),'t':(V((a,5,b)),V((0,-1,0)))}[ax]
        return s.bvh.ray_cast(o,d)[0]
    def finish(s,ao=True):
        bm=s.bm; bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=1e-5)
        bmesh.ops.triangulate(bm,faces=bm.faces); bm.normal_update(); bm.verts.index_update()
        # suavizar grupo 3 (caixas) por angulo; 0 usa superficie original
        cache={}; out={}; VV=[];II=[]
        for f in bm.faces:
            t=[]
            for v in f.verts:
                if f[s.F]==0:
                    n=cache.get(v.index)
                    if n is None: n=cache[v.index]=s.nor(v[s.O] if v[s.O].length>1e-9 else v.co)
                    if n.dot(f.normal)<.35: n=f.normal
                elif f[s.F]==2: n=f.normal
                else:
                    n=V((0,0,0))
                    for g in v.link_faces:
                        if g[s.F]==f[s.F] and g.normal.dot(f.normal)>.55: n+=g.normal*g.calc_area()
                    n=n.normalized() if n.length>1e-9 else f.normal
                k=(v.index,f.material_index,round(n.x*40),round(n.y*40),round(n.z*40))
                j=out.get(k)
                if j is None: j=out[k]=len(VV); VV.append((*v.co,*n,f.material_index))
                t.append(j)
            if len(set(t))==3: II.append(t)
        A=np.array(VV); I=np.array(II)
        # AO
        P=A[:,:3]; full=[V(p) for p in P]+[V((-p[0],p[1],p[2])) for p in P]; m=len(P)
        base=len(full); full+=[V((-9,0,-9)),V((9,0,-9)),V((9,0,9)),V((-9,0,9))]
        tr=[tuple(map(int,t)) for t in I]+[(int(t[0])+m,int(t[2])+m,int(t[1])+m) for t in I]+[(base,base+2,base+1),(base,base+3,base+2)]
        bv=BVHTree.FromPolygons(full,tr); K=40 if s.hi else 20; ga=math.pi*(3-5**.5); ao=np.ones(m)
        dirs=[]
        for i in range(K):
            c=math.sqrt(1-(i+.5)/K); r=math.sqrt((i+.5)/K); dirs.append((r*math.cos(i*ga),r*math.sin(i*ga),c))
        pc={}
        for i in range(m):
            n=V(A[i,3:6]); key=(round(P[i,0],3),round(P[i,1],3),round(P[i,2],3),round(n.x,1),round(n.y,1),round(n.z,1))
            if key in pc: ao[i]=pc[key]; continue
            u=n.orthogonal().normalized(); w=n.cross(u); o=V(P[i])+n*.006; h=0
            for a,b,c in dirs:
                hit=bv.ray_cast(o,u*a+w*b+n*c,1.6)
                if hit[0] is not None: h+=1-.45*hit[3]/1.6 if hit[2]<len(tr)-2 else .35
            ao[i]=pc[key]=1-h/K
        return A,I,ao
