import bpy,pickle,sys,numpy as np,math
bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene
C=[[(.05,.12,.3),(.03,.035,.05),(.62,.36,.25),(.05,.025,.012),(.5,.5,.5)],[(.55,.08,.1),(.05,.09,.2),(.7,.45,.33),(.18,.08,.03),(.05,.04,.04)],[(.6,.55,.4),(.12,.14,.10),(.28,.14,.08),(.5,.05,.03),(.8,.8,.8)]]
def add(A,I,mats,loc,rot,sc_=1):
    me=bpy.data.meshes.new('x'); me.from_pydata((A[:,[0,2,1]]*sc_).tolist(),[],I[:,::-1].tolist())
    for c,r,m in mats:
        a=bpy.data.materials.new('m'); a.use_nodes=True; b=a.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value=(*c,1); b.inputs['Roughness'].default_value=r; b.inputs['Metallic'].default_value=m; me.materials.append(a)
    me.polygons.foreach_set('material_index',A[I[:,0],6].astype(int)); me.polygons.foreach_set('use_smooth',[True]*len(I)); me.normals_split_custom_set_from_vertices(A[:,[3,5,4]].tolist()); o=bpy.data.objects.new('x',me); o.location=loc; o.rotation_euler=(0,0,rot); sc.collection.objects.link(o)
for k in range(3):
    r=pickle.load(open('raw/person%d.pkl'%k,'rb'))
    for j,(l,a) in enumerate(((0,.4),(0,2.6),(1,.4))): add(r[l][0],r[l][1],[(c,.7,0) for c in C[k]]+[((.8,.8,.8),.3,0),((.01,.01,.01),.2,0),((.35,.10,.09),.5,0)],(k*2.3+j*.7,0,0),a+math.pi)
W=pickle.load(open('raw/wheels.pkl','rb')); G=[((.6,.6,.6),.25,1)]*2+[((.012,.012,.012),.7,0),((.65,.66,.68),.22,1)]+[((.6,.6,.6),.25,1)]*3+[((.05,.05,.05),.5,0),((.35,.35,.35),.3,1)]
for k in range(4): add(W[k][0][0],W[k][0][1],G,(k*1.15,-.6,-.75),-1.2,.5); add(W[k][1][0],W[k][1][1],G,(4.4+k*.6,-.6,-.6),-1.2,.25)
bpy.ops.mesh.primitive_plane_add(size=50,location=(0,8,0),rotation=(1.57,0,0))
l=bpy.data.lights.new('s','SUN'); l.energy=3.5; l.angle=.05; o=bpy.data.objects.new('s',l); o.rotation_euler=(.9,.3,.5); sc.collection.objects.link(o); w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(.55,.65,.8,1); w.node_tree.nodes['Background'].inputs[1].default_value=.8
cam=bpy.data.cameras.new('c'); co=bpy.data.objects.new('c',cam); sc.collection.objects.link(co); sc.camera=co; cam.type='ORTHO'; cam.ortho_scale=6.9; co.location=(2.95,-12,.35); co.rotation_euler=(math.pi/2,0,0)
sc.render.engine='CYCLES'; sc.cycles.samples=24; sc.cycles.use_denoising=True; sc.render.resolution_x=1600; sc.render.resolution_y=760; sc.render.filepath=sys.argv[1]; bpy.ops.render.render(write_still=True)
