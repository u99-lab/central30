from carlib import *
import pickle
class W(Car):
    def __init__(s): s.bm=bmesh.new(); s.F=s.bm.faces.layers.int.new('flat'); s.O=s.bm.verts.layers.float_vector.new('org'); s.hi=True
    def lathe(s,pr,n,mat,smooth=1):
        rs=[[s.bm.verts.new((x,r*math.cos(a*2*math.pi/n),r*math.sin(a*2*math.pi/n))) for a in range(n)] for x,r in pr]
        for i in range(len(pr)-1):
            for a in range(n):
                f=s.bm.faces.new((rs[i][a],rs[i][(a+1)%n],rs[i+1][(a+1)%n],rs[i+1][a])); f.material_index=mat; f[s.F]=1
    def fan(s,pts,ang,mat,t):  # prisma (r,w,x) ao longo do raio
        rows=[]
        ca,sa=math.cos(ang),math.sin(ang)
        for r,w,x,o in pts:
            q=[(x-t,-w/2-.012),(x,-w/2),(x,w/2),(x-t,w/2+.012)]; rows.append([s.bm.verts.new((qx,r*ca-(qy+o)*sa,r*sa+(qy+o)*ca)) for qx,qy in q])
        for a,b in zip(rows,rows[1:]):
            for k in range(3): f=s.bm.faces.new((a[k],b[k],b[k+1],a[k+1])); f.material_index=mat; f[s.F]=1
def mk(st,hi):
    w=W(); w.hi=hi; n=40 if hi else 14; h=.30
    ty=[(-h,.70),(-h-.02,.80),(-h+.02,.94),(-h+.07,.985),(-.10,1.0),(-.095,.975),(-.075,.975),(-.07,1.0),(.07,1.0),(.075,.975),(.095,.975),(.10,1.0),(h-.07,.985),(h-.02,.94),(h+.02,.80),(h,.725),(h-.03,.70)]
    if not hi: ty=[(-h,.70),(-h+.03,.96),(h-.03,.96),(h,.70)]
    w.lathe(ty,n,2)
    w.lathe([(h-.03,.71),(h+.0,.70),(h-.02,.665),(h-.10,.64),(-h+.05,.62)] if hi else [(h-.01,.71),(h-.12,.62),(-h,.62)],n,3)
    w.lathe([(-.02,.56),(-.02,.12)],n,7); 
    if hi: w.lathe([(.0,.52),(.0,.20)],n,8); w.lathe([(-.03,.52),(.0,.52)],n,8)
    f=h-.05
    if st==0:
        for i in range(5):
            a=i*2*math.pi/5
            for o in (-1,1): w.fan([(.10,.07,f-.05,o*.045),(.35,.055,f-.02,o*.07),(.665,.06,f-.03,o*.115)],a,3,.07)
    elif st==1:
        for i in range(10): w.fan([(.10,.055,f-.06,0),(.4,.04,f-.02,0),(.665,.05,f-.03,0)],i*2*math.pi/10,3,.06)
    elif st==2:
        for i in range(5): w.fan([(.10,.16,f-.08,0),(.36,.15,f-.03,0),(.55,.19,f-.02,0),(.665,.27,f-.04,0)],i*2*math.pi/5,3,.09)
    else:
        w.lathe([(f-.05,.60),(f-.0,.50),(f-.03,.36),(f+.03,.24),(f+.05,.12),(f+.05,.0001)],n,3)
        for i in range(8): 
            a=i*math.pi/4; w.tube((f-.012,.44*math.cos(a),.44*math.sin(a)),(1,0,0),.045,.05,10,7)
    if st<3: w.lathe([(f-.10,.17),(f-.04,.15),(f-.02,.10),(f-.02,.0001)],max(12,n//2),3); w.lathe([(f-.018,.06),(f-.016,.0001)],12,2)
    if hi:
        for i in range(5): a=(i+.5)*2*math.pi/5; w.tube((f-.03,.115*math.cos(a),.115*math.sin(a)),(1,0,0),.018,.04,6,7)
    # finish sem espelho
    fin=Car.finish
    P=pickle
    s=w; bm=s.bm; 
    r=w.fin2(); return r
def fin2(s):
    bm=s.bm; bmesh.ops.triangulate(bm,faces=bm.faces); bm.normal_update(); bm.verts.index_update(); out={};VV=[];II=[]
    for f in bm.faces:
        t=[]
        for v in f.verts:
            n=V((0,0,0))
            for g in v.link_faces:
                if g.material_index==f.material_index and g.normal.dot(f.normal)>.6: n+=g.normal*g.calc_area()
            n=n.normalized() if n.length>1e-12 else f.normal
            k=(v.index,f.material_index,round(n.x*30),round(n.y*30),round(n.z*30)); j=out.get(k)
            if j is None: j=out[k]=len(VV); VV.append((*v.co,*n,f.material_index))
            t.append(j)
        # orientar para fora
        II.append(t)
    A=np.array(VV); I=np.array(II); bv=BVHTree.FromPolygons([V(p) for p in A[:,:3]],[tuple(map(int,t)) for t in I]); ao=np.ones(len(A)); K=32; ga=math.pi*(3-5**.5)
    for i in range(len(A)):
        n=V(A[i,3:6]); u=n.orthogonal().normalized(); w=n.cross(u); o=V(A[i,:3])+n*.012; h=0
        for q in range(K):
            c=math.sqrt(1-(q+.5)/K); r=math.sqrt((q+.5)/K); 
            if bv.ray_cast(o,u*(r*math.cos(q*ga))+w*(r*math.sin(q*ga))+n*c,.6)[0] is not None: h+=1
        ao[i]=1-h/K
    return A,I,ao
W.fin2=fin2
R=[]
for st in range(4):
    w=[mk(st,h) for h in (True,False)]
    R.append(w)
# corrigir orientação: normais de lathe
for w in R:
    for A,I,ao in w: pass
pickle.dump(R,open('raw/wheels.pkl','wb')); print([(len(a[0][0]),len(a[0][1]),len(a[1][1])) for a in R])
