s=open('pack.py').read()
s=s.replace("def d8(a)","""def greedy(I,nv):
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
def d8(a)""")
s=s.replace("    I,L=opt(I,len(A));","    I=greedy(I,len(A)); I,L=opt(I,len(A));").replace("*65535).astype(int); n=octn","*4095).astype(int); n=octn").replace("b+=d16(I.ravel())","b+=hwm(I)")
s=s.replace("*127).astype(int)&255","*QN).astype(int)&255").replace("def octn(n):","QN=100\ndef octn(n):").replace("(ao*255).clip(0,255).round()","(ao*63).clip(0,63).round()")
s=s.replace("mesh('p%d'%i","mesh('p%d'%i")
open('pack.py','w').write(s)
