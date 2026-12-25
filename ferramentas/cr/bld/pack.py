import numpy as np,pickle,zlib,json,struct,io,base64,sys
from PIL import Image
QN=100
def octn(n):
    n=n/np.maximum(np.abs(n).sum(1,keepdims=True),1e-9); x,y,z=n.T; m=z<0; x2=np.where(m,(1-abs(y))*np.where(x>=0,1,-1),x); y2=np.where(m,(1-abs(x))*np.where(y>=0,1,-1),y); return (np.round(np.stack([x2,y2],1)*QN).astype(int)&255).astype(np.uint8)
def opt(I,nv):  # ordena por primeira utilização
    I=I.copy(); o=-np.ones(nv,int); k=0; L=[]
    for v in I.ravel():
        if o[v]<0: o[v]=k; k+=1; L.append(v)
    return o[I],np.array(L)
def greedy(I,nv):
    from collections import deque
    adj=[[] for _ in range(nv)]
    for t,(a,b,c) in enumerate(I): adj[a].append(t);adj[b].append(t);adj[c].append(t)
    done=np.zeros(len(I),bool); out=[]; hw=0; rec=deque(maxlen=20); I=I.tolist(); p=0; seen=set()
    while len(out)<len(I):
        best=None;bs=-1; R=list(rec)[::-1]
        for i,v in enumerate(R):
            for t in adj[v]:
                if not done[t]:
                    q=I[t]; s=sum((40-R.index(x)) if x in R else (12 if x in seen else 0) for x in q)
                    if s>bs: bs=s;best=t
        if best is None:
            while done[p]: p+=1
            best=p
        done[best]=True; q=I[best]
        # rodar: vértice novo no fim
        for r in range(3):
            if q[2] not in seen: break
            q=[q[1],q[2],q[0]]
        out.append(q)
        for x in q:
            if x in rec: rec.remove(x)
            rec.append(x); seen.add(x)
    return np.array(out)
def hwm(I):
    h=0; o=[]
    for v in I.ravel(): o.append(h-v); h=max(h,v+1)
    a=np.array(o); return (a>>8).astype(np.uint8).tobytes()+(a&255).astype(np.uint8).tobytes()
def d8(a): a=a.astype(int); return (np.diff(a,prepend=0)&255).astype(np.uint8).tobytes()
def d16(a): d=(np.diff(a.astype(int),prepend=0)&65535); return (d>>8).astype(np.uint8).tobytes()+(d&255).astype(np.uint8).tobytes()
blob=b''; idx={}
def mesh(name,A,I,ao,B=None,W=None):
    global blob
    c=A[I].mean(1); I=I[np.lexsort((c[:,2].round(1),A[I[:,0],6]))]  # coerencia
    I=greedy(I,len(A)); I,L=opt(I,len(A)); A=A[L]; ao=ao[L]; lo=A[:,:3].min(0); hi=A[:,:3].max(0); q=np.round((A[:,:3]-lo)/np.maximum(hi-lo,1e-6)*4095).astype(int); n=octn(A[:,3:6])
    b=b''.join(d16(q[:,k]) for k in range(3))+d8(n[:,0])+d8(n[:,1])+d8((ao*63).clip(0,63).round())+A[:,6].astype(np.uint8).tobytes()
    if B is not None: b+=B[L].astype(np.uint8).tobytes()+(W[L]*255).round().astype(np.uint8).tobytes()
    b+=hwm(I); idx[name]=[len(blob),len(A),len(I),1 if B is not None else 0]+[round(float(v),5) for v in (*lo,*(hi-lo))]; blob+=b
for n in ('hatch','gt','muscle','super','sedan','suv','pickup','van','bus'):
    d=pickle.load(open('raw/car_%s.pkl'%n,'rb')); mesh(n,*d['hi']); mesh(n+'_',*d['lo']); idx[n].append([d['r'],*d['wz'],d['wm']])
for i,w in enumerate(pickle.load(open('raw/wheels.pkl','rb'))): mesh('w%d'%i,*w[0]); mesh('w%d_'%i,*w[1])
for i in range(3): r=pickle.load(open('raw/person%d.pkl'%i,'rb')); mesh('p%d'%i,*r[0]); mesh('p%d_'%i,*r[1])
c=zlib.compressobj(9,zlib.DEFLATED,-15); z=c.compress(blob)+c.flush(); print('meshes',len(blob),len(z))
T={}
def wp(name,im,q,**k):
    f=io.BytesIO(); im.save(f,'WEBP',quality=q,method=6,**k); T[name]=f.getvalue(); print(name,im.size,len(T[name])//1024,'KB',end='; ')
Q=json.load(open('q.json'))
for k in range(8): wp('f%dc'%k,Image.open('tex/f%dc.png'%k).convert('RGB'),Q['fc'][k]); wp('f%dn'%k,Image.open('tex/f%dn.png'%k).convert('RGB').resize((Q['fns'],)*2,Image.LANCZOS),Q['fn'])
wp('shc',Image.open('tex/shopc.png').convert('RGB').resize(Q['shs'],Image.LANCZOS),Q['shc']); wp('shn',Image.open('tex/shopn.png').convert('RGB').resize((1024,576),Image.LANCZOS),Q['shn'])
for n,s,q in Q['g']: wp(n,Image.open('tex/%s.png'%n).convert('RGB').resize((s,s),Image.LANCZOS),q)
wp('leaf',Image.open('raw/leaf.png'),Q['leaf'],alpha_quality=70); wp('decal',Image.open('tex/decal.png'),Q['decal'],alpha_quality=60)
tot=len(z)+sum(map(len,T.values())); print('\nTOTAL',tot,'b64',tot*4//3)
pickle.dump((idx,z,T),open('assets.pkl','wb'))
