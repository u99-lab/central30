import numpy as np,bpy,pickle,math
from skimage import measure
from mathutils import Vector as V
from mathutils.bvhtree import BVHTree
def smin(a,b,k): h=np.clip(.5+.5*(b-a)/k,0,1); return b*(1-h)+a*h-k*h*(1-h)
def cap(P,a,b,ra,rb,sq=(1,1,1)):
    s=np.array(sq); p=P/s; a=np.array(a)/s; b=np.array(b)/s; d=b-a; h=np.clip(((p-a)@d)/(d@d),0,1); return (np.linalg.norm(p-a-h[...,None]*d,axis=-1)-(ra+(rb-ra)*h))*min(sq)
def ell(P,c,r): r=np.array(r); q=(P-np.array(c))/r; k=np.linalg.norm(q,axis=-1); return (k-1)*r.min()
J=dict(hip=.93,knee=.50,ank=.09,sho=1.44,elb=1.15,wri=.89)
def body(kind):
    h=.0095; X=np.arange(-.42,.421,h); Y=np.arange(-.02,1.86,h); Z=np.arange(-.24,.27,h); P=np.stack(np.meshgrid(X,Y,Z,indexing='ij'),-1); ax=P.copy(); ax[...,0]=np.abs(ax[...,0]); w=kind==1
    parts={}
    # tronco
    ch=.150 if not w else .132
    t=cap(P,(0,1.02,0),(0,1.14,0),.135 if not w else .118,.128 if not w else .108,(1.12,1,.78)); t=smin(t,ell(P,(0,1.31,-.005),(.185 if not w else .160,.17,.118)),.08)
    t=smin(t,cap(ax,(.05,1.455,-.01),(.165 if not w else .14,1.425,-.01),.062,.066 if not w else .055),.06)
    if w: t=smin(t,ell(ax,(.062,1.29,.075),(.062,.065,.06)),.04)
    hem=cap(P,(0,.86,-.010),(0,1.03,0),.172 if not w else .186,.146 if not w else .122,(1.15,1,.84 if not w else .92)); t=smin(t,hem,.05)
    sx=.205 if not w else .178
    arm=cap(ax,(sx-.02,1.42,-.01),(sx+.045,J['elb'],-.015),.058 if not w else .046,.046 if not w else .037); arm=smin(arm,cap(ax,(sx+.045,J['elb'],-.015),(sx+.065,J['wri']+.02,.015),.046 if not w else .036,.036 if not w else .029),.03)
    shirt=smin(t,arm,.045)
    shirt=shirt+.0025*np.sin(P[...,1]*95+P[...,0]*22)*np.clip((1.2-P[...,1])*4,0,1)*np.clip((P[...,1]-.95)*8,0,1)
    # colarinho
    shirt=np.minimum(shirt,np.maximum(np.maximum(cap(P,(0,1.46,-.015),(0,1.525,-.005),.072,.062),-cap(P,(0,1.4,-.012),(0,1.6,0),.054,.054)),P[...,1]-1.522))
    shirt=np.where(ax[...,0]<.215,np.maximum(shirt,.915-P[...,1]),shirt)
    hand=smin(ell(ax,(sx+.068,.835,.022),(.022,.05,.036)),cap(ax,(sx+.068,.82,.03),(sx+.062,.765,.035),.017,.013,(1,1,1.7)),.02); hand=smin(hand,cap(ax,(sx+.060,.85,.045),(sx+.05,.80,.062),.012,.010),.015); hand=np.minimum(hand,cap(ax,(sx+.066,.88,.016),(sx+.068,.84,.02),.026,.026))
    # calças
    lx=.088
    leg=cap(ax,(lx,.90,0),(lx+.005,J['knee'],.005),.092 if not w else .088,.062 if not w else .053,(1,1,1)); leg=smin(leg,cap(ax,(lx+.005,J['knee'],.005),(lx+.01,.11,-.012),.062 if not w else .053,.054 if not w else .040),.03)
    leg=smin(leg,ell(P,(0,.95,-.01),(.158 if not w else .165,.115,.118)),.05)
    if kind==2: leg=np.where(P[...,1]<.47,1,leg); 
    shoe=smin(cap(ax,(lx+.012,.055,-.045),(lx+.02,.042,.10),.050,.040,(.92,1,1)),cap(ax,(lx+.01,.13,-.02),(lx+.012,.07,-.02),.044,.05),.03); shoe=np.maximum(np.maximum(shoe,-P[...,1]+.004),P[...,1]-.115)
    shin=cap(ax,(lx+.005,.50,.005),(lx+.01,.10,-.012),.052,.036)
    # cabeça
    hd=ell(P,(0,1.675,.0),(.079,.108,.095)); hd=smin(hd,ell(P,(0,1.615,.028),(.056,.058,.064)),.05); hd=smin(hd,cap(P,(0,1.655,.092),(0,1.635,.110),.010,.013),.018); hd=smin(hd,ell(ax,(.022,1.59,.075),(.03,.012,.016)),.02)
    hd=smin(hd,cap(ax,(.03,1.697,.084),(.05,1.695,.072),.008,.007),.015); hd=np.minimum(hd,ell(ax,(.082,1.655,-.005),(.011,.030,.020)))
    hd=-smin(-hd,ell(ax,(.033,1.675,.099),(.018,.010,.012)),.012)
    neck=cap(P,(0,1.44,-.015),(0,1.60,-.005),.055 if not w else .044,.05 if not w else .042); hd=smin(hd,neck,.03)
    n3=.004*np.sin(P[...,0]*160+np.sin(P[...,1]*60)*2)
    if kind==0: hair=np.maximum(ell(P,(0,1.698,-.012),(.090,.103,.106))+n3,-(P[...,1]-1.665+.9*np.maximum(P[...,2]-.035,0)*-1.4+np.where(P[...,2]>.03,-.05,.045)))
    elif kind==1:
        hair=np.maximum(ell(P,(0,1.69,-.012),(.093,.112,.108))+n3,-(P[...,1]-1.60+np.where(P[...,2]>.045,-.125,0))); hair=smin(hair,cap(P,(0,1.66,-.055),(0,1.42,-.085),.085,.075,(1.0,1,.62))+n3,.03); hair=np.maximum(hair,-ell(P,(0,1.63,.075),(.068,.092,.07)))
    else: # boné
        hair=np.maximum(ell(P,(0,1.695,-.006),(.091,.100,.104)),-(P[...,1]-1.70)); hair=smin(hair,np.maximum(ell(P,(0,1.705,.115),(.075,.012,.075)),-P[...,2]+.05),.01)
    F=[('shirt',shirt),('skin',np.minimum(np.minimum(hd,hand),shin if kind==2 else np.full_like(hd,9))),('pants',leg),('shoe',shoe),('hair',hair)]
    ALL=np.stack([f for _,f in F],-1); out=[]
    return F,(X[0],Y[0],Z[0]),h
mid={'shirt':0,'pants':1,'skin':2,'hair':3,'shoe':4}
def mesh(kind,target):
    F,o,h=body(kind); Vs=[];Is=[];Ms=[]
    for n,f in F:
        v,t,_,_=measure.marching_cubes(np.pad(f,1,constant_values=1),0); v=(v-1)*h+np.array(o); me=bpy.data.meshes.new('p'); me.from_pydata(v.tolist(),[],t.tolist()); ob=bpy.data.objects.new('p',me); bpy.context.collection.objects.link(ob)
        m=ob.modifiers.new('s','SMOOTH'); m.iterations=3; m.factor=.5
        k={'shirt':.31,'pants':.17,'skin':.31,'hair':.12,'shoe':.09}[n]; m=ob.modifiers.new('d','DECIMATE'); m.ratio=min(1,target*k/len(t)); m.use_symmetry=n!='skin'; m.symmetry_axis='X'
        dg=bpy.context.evaluated_depsgraph_get(); q=bpy.data.meshes.new_from_object(ob.evaluated_get(dg)); q.calc_loop_triangles()
        vv=np.array([x.co for x in q.vertices]); nn=np.array([x.normal for x in q.vertices]); tt=np.array([x.vertices for x in q.loop_triangles]); b=sum(map(len,Vs)); Vs.append(np.hstack([vv,nn,np.full((len(vv),1),mid[n])])); Is.append(tt+b); bpy.data.objects.remove(ob)
    if target>2000:
        def sph(c,r,m,nu=8,nv=5):
            v=[];
            for i in range(nv+1):
                for j in range(nu): a=math.pi*i/nv; b=2*math.pi*j/nu; d=np.array([math.sin(a)*math.cos(b),math.cos(a),math.sin(a)*math.sin(b)]); n=d/np.array(r); n/=np.linalg.norm(n); v.append([*(np.array(c)+d*np.array(r)),*n,m])
            t=[]
            for i in range(nv):
                for j in range(nu): a,b,c_,d=i*nu+j,i*nu+(j+1)%nu,(i+1)*nu+(j+1)%nu,(i+1)*nu+j; t+=[[a,b,c_],[a,c_,d]]
            q=sum(map(len,Vs)); Vs.append(np.array(v)); Is.append(np.array(t)+q)
        for sx in(1,-1): sph((sx*.032,1.676,.0795),(.0125,.0075,.010),5); sph((sx*.0315,1.676,.0885),(.0052,.0062,.0025),6); sph((sx*.034,1.6945,.0865),(.0165,.0032,.006),3)
        sph((0,1.6105,.0905),(.0215,.0055,.006),7)
    A=np.vstack(Vs); I=np.vstack(Is)
    g=A[I[:,0],:3]; fn=np.cross(A[I[:,1],:3]-g,A[I[:,2],:3]-g); 
    if (fn*A[I[:,0],3:6]).sum()<0: I=I[:,::-1]
    # AO
    bv=BVHTree.FromPolygons([V(p) for p in A[:,:3]],[tuple(map(int,t)) for t in I]); K=48; ga=math.pi*(3-5**.5); ao=np.ones(len(A))
    for i in range(len(A)):
        n=V(A[i,3:6]); u=n.orthogonal().normalized(); w=n.cross(u); p=V(A[i,:3])+n*.006; c0=0
        for q in range(K):
            c=math.sqrt(1-(q+.5)/K); r=math.sqrt((q+.5)/K)
            if bv.ray_cast(p,u*(r*math.cos(q*ga))+w*(r*math.sin(q*ga))+n*c,.35)[0] is not None: c0+=1
        ao[i]=1-.8*c0/K
    # ossos: 0 tronco 1/2 braçoE/D 3/4 antebraço 5/6 coxa 7/8 canela 9 cabeça ; peso ao filho
    x,y=A[:,0],A[:,1]; B=np.zeros(len(A)); W=np.zeros(len(A)); ax=np.abs(x); mt=A[:,6]; ss=lambda a,b,t:(lambda q:q*q*(3-2*q))(np.clip((t-a)/(b-a),0,1))
    sx=.205 if kind!=1 else .178
    for i in range(len(A)):
        R=x[i]<0
        if (mt[i]==0 and ax[i]>sx-.05 and y[i]<1.5) or (mt[i]==2 and ax[i]>.15):
            if y[i]<J['elb']+.05: B[i]=3+R; W[i]=ss(J['elb']+.05,J['elb']-.05,y[i])
            else: B[i]=1+R; W[i]=ss(sx-.05,sx-.0,ax[i])
        elif mt[i] in(1,4) or (mt[i]==2 and y[i]<.6):
            if y[i]<J['knee']+.06: B[i]=7+R; W[i]=ss(J['knee']+.06,J['knee']-.06,y[i])
            else: B[i]=5+R; W[i]=ss(1.0,.82,y[i])
        elif mt[i] in (2,3) and y[i]>1.5: B[i]=9; W[i]=ss(1.50,1.58,y[i])
    return A,I,ao,B,W
if __name__=='__main__':
    import sys
    k=int(sys.argv[1]); r=[mesh(k,4200),mesh(k,900)]; pickle.dump(r,open('raw/person%d.pkl'%k,'wb')); print(k,[(len(a[0]),len(a[1])) for a in r])
