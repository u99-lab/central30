import pickle,base64,json,re,sys
exec(open('patch.py').read().replace("if __name__=='__main__'","if 0"))
D=pickle.load(open('../bld/assets.pkl','rb'))
idx,z,T=(D if isinstance(D,(tuple,list)) else (D['idx'],D['z'],D['T']))
idx=dict(idx);idx['_size']=1976422
def rd(f):return open(f).read()
js='\n'.join(rd('crx%s.js'%k) for k in ['1','2','2b','2c','6','3','4','5']+[x for x in ['8'] if __import__('os').path.exists('crx%s.js'%x)])
def mini(t): # tira comentários de linha inteira
    return '\n'.join(l for l in t.split('\n') if not l.strip().startswith('//') and l.strip())
b=lambda x:base64.b64encode(x).decode()
A='<script type="text/plain" id="crx-idx">'+json.dumps(idx,separators=(',',':'))+'</script>\n<script type="text/plain" id="crx-mesh">'+b(z)+'</script>\n'+''.join('<script type="text/plain" id="crx-%s">%s</script>\n'%(k,b(v)) for k,v in T.items())
m="<script>\n// ═══════════════════════════════════════════════════════\n// RENDERER"
assert s.count(m)==1
s=s.replace(m,A+'<script>\n'+js+'\n</script>\n\n'+m)
s=s.replace('/*CRX7*/',rd('crx7.js'))
out=sys.argv[1] if len(sys.argv)>1 else '/home/user/central30/jogos/cr.html'
open(out,'w').write(s);print(out,len(s.encode())/1e6,'MB')
