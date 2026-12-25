import bpy,pickle,sys,math,numpy as np
names=sys.argv[2:]; out=sys.argv[1]; lod='hi'
if names[0]=='lo': lod='lo'; names=names[1:]
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene
C=[((.55,.02,.02),.25,.3),((.01,.012,.015),.02,.0),((.015,.015,.015),.5,0),((.75,.75,.75),.12,1),((1,1,.95),.1,0),((.45,.005,.005),.1,0),((.8,.3,0),.1,0),((.008,.008,.008),.4,0),((.03,.03,.03),.8,0),((.7,.7,.7),.5,0),((.8,.8,.8),.3,0),((1,1,1),.2,0),((.9,.9,.85),.1,0)]
M=[]
for i,(c,r,m) in enumerate(C):
    a=bpy.data.materials.new('m%d'%i); a.use_nodes=True; b=a.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value=(*c,1); b.inputs['Roughness'].default_value=r; b.inputs['Metallic'].default_value=m
    if i==0: b.inputs['Coat Weight'].default_value=1; b.inputs['Coat Roughness'].default_value=.03
    if i in(4,11): b.inputs['Emission Strength'].default_value=1; b.inputs['Emission Color'].default_value=(1,1,.95,1)
    M.append(a)
k=0
for n in names:
    d=pickle.load(open('raw/car_%s.pkl'%n,'rb')); A,I,ao=d[lod]
    for view in (0,1):
        col=bpy.data.collections.new('c'); 
        for sx in (1,-1):
            me=bpy.data.meshes.new(n); P=A[:,:3]*[sx,1,1]; T=I if sx>0 else I[:,::-1]
            me.from_pydata(P[:,[0,2,1]].tolist(),[],T[:,::-1].tolist()); 
            for m in M: me.materials.append(m)
            me.polygons.foreach_set('material_index',A[I[:,0],6].astype(int)); me.polygons.foreach_set('use_smooth',[True]*len(I))
            N=A[:,3:6]*[sx,1,1]; me.normals_split_custom_set_from_vertices(N[:,[0,2,1]].tolist())
            o=bpy.data.objects.new(n,me); sc.collection.objects.link(o)
            wh=[]
            for wz in d['wz']:
                bpy.ops.mesh.primitive_cylinder_add(radius=d['r'],depth=.22,vertices=40,location=(sx*(d['wm']-.12),wz,d['r']),rotation=(0,math.pi/2,0)); w=bpy.context.object; w.data.materials.append(M[2]); wh.append(w)
                bpy.ops.mesh.primitive_cylinder_add(radius=d['r']*.68,depth=.225,vertices=40,location=(sx*(d['wm']-.12),wz,d['r']),rotation=(0,math.pi/2,0)); w=bpy.context.object; w.data.materials.append(M[3]); wh.append(w)
            for q in [o]+wh:
                import mathutils
                R=mathutils.Matrix.Translation((view*6.0,-k*3.6,0))@mathutils.Matrix.Rotation(math.radians(-62 if view==0 else 128),4,'Z')
                q.matrix_world=R@q.matrix_basis
    k+=1
bpy.ops.mesh.primitive_plane_add(size=200); g=bpy.data.materials.new('g'); g.use_nodes=True; g.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value=(.18,.18,.19,1); bpy.context.object.data.materials.append(g)
w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; nt=w.node_tree; s=nt.nodes.new('ShaderNodeTexSky'); s.sun_elevation=.6; s.sun_rotation=2.4; s.sun_intensity=.35; nt.links.new(s.outputs[0],nt.nodes['Background'].inputs[0]); nt.nodes['Background'].inputs[1].default_value=.13
cam=bpy.data.cameras.new('c'); co=bpy.data.objects.new('c',cam); sc.collection.objects.link(co); sc.camera=co; cam.type='ORTHO'; cam.ortho_scale=12.4; H=3.05*len(names)
co.location=(3.0,-(k-1)*1.8-16,9.5); co.rotation_euler=(math.radians(61),0,0)
sc.render.engine='CYCLES'; sc.cycles.samples=20; sc.cycles.use_denoising=True; sc.view_settings.view_transform='AgX'
sc.render.resolution_x=1500; sc.render.resolution_y=int(1500*(1.75*k+1.0)/12.4*1.0); sc.render.filepath=out; bpy.ops.render.render(write_still=True)
