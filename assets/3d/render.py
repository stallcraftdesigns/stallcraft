import bpy, bmesh, math, sys, os
from mathutils import Vector, Matrix
A=sys.argv; NAME=A[1]; FR=[int(x) for x in A[2].split(',')]; TOTAL=int(A[3]); SPP=int(A[4]); W=int(A[5]); H=int(A[6]); OUT=A[7]
HERE=os.path.dirname(os.path.abspath(__file__))
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene; col=sc.collection; tau=math.tau
def lin(h): 
    c=[int(h[i:i+2],16)/255 for i in (1,3,5)]
    return [x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4 for x in c]+[1]
OR,INK,WH,HALL,CARP='#f36823','#07080a','#f4f5f5','#dfe2e3','#3c4043'
def mat(c,rough=.5,metal=0,emit=0,trans=0,coat=0,noise=0,bump=0,sheen=0):
    m=bpy.data.materials.new('m'); m.use_nodes=True; n=m.node_tree; b=n.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value=lin(c); b.inputs['Roughness'].default_value=rough; b.inputs['Metallic'].default_value=metal
    b.inputs['Transmission Weight'].default_value=trans; b.inputs['Coat Weight'].default_value=coat
    if emit: b.inputs['Base Color'].default_value=(0,0,0,1); b.inputs['Emission Color'].default_value=lin(c); b.inputs['Emission Strength'].default_value=emit
    if sheen: b.inputs['Sheen Weight'].default_value=sheen
    if bump:
        t=n.nodes.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value=noise; q=n.nodes.new('ShaderNodeBump'); q.inputs['Strength'].default_value=bump; q.inputs['Distance'].default_value=.02
        n.links.new(t.outputs[0],q.inputs['Height']); n.links.new(q.outputs[0],b.inputs['Normal'])
    return m
def wood(a='#d9b382',b_='#a97a48',scale=3,stretch=(1,12,12)):
    m=mat(a,.45); n=m.node_tree; b=n.nodes['Principled BSDF']
    co=n.nodes.new('ShaderNodeTexCoord'); mp=n.nodes.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=stretch
    t=n.nodes.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value=scale; t.inputs['Detail'].default_value=8; t.inputs['Distortion'].default_value=.6
    r=n.nodes.new('ShaderNodeValToRGB'); r.color_ramp.elements[0].color=lin(b_); r.color_ramp.elements[1].color=lin(a); r.color_ramp.elements[0].position=.35; r.color_ramp.elements[1].position=.62
    n.links.new(co.outputs['Object'],mp.inputs[0]); n.links.new(mp.outputs[0],t.inputs[0]); n.links.new(t.outputs[0],r.inputs[0]); n.links.new(r.outputs[0],b.inputs['Base Color']); return m
def obj(me,m,parent=None,loc=(0,0,0),rot=(0,0,0),bev=0,seg=3,smooth=False):
    o=bpy.data.objects.new('o',me); col.objects.link(o); o.location=loc; o.rotation_euler=rot
    if m: me.materials.append(m)
    if parent: o.parent=parent
    if smooth: me.shade_smooth()
    if bev:
        d=o.modifiers.new('b','BEVEL'); d.width=bev; d.segments=seg; d.limit_method='ANGLE'; d.harden_normals=True; me.shade_smooth()
    return o
def box(size,m,loc=(0,0,0),parent=None,rot=(0,0,0),bev=.02,origin='c'):
    bm=bmesh.new(); bmesh.ops.create_cube(bm,size=1); 
    oz={'c':0,'b':.5,'t':-.5}[origin]
    for v in bm.verts: v.co=Vector((v.co.x*size[0],v.co.y*size[1],(v.co.z+oz)*size[2]))
    me=bpy.data.meshes.new('x'); bm.to_mesh(me); bm.free(); return obj(me,m,parent,loc,rot,bev)
def cyl(r,h,m,loc=(0,0,0),parent=None,rot=(0,0,0),r2=None,seg=72,bev=.01):
    bm=bmesh.new(); bmesh.ops.create_cone(bm,cap_ends=True,segments=seg,radius1=r,radius2=r if r2 is None else r2,depth=h)
    me=bpy.data.meshes.new('x'); bm.to_mesh(me); bm.free(); return obj(me,m,parent,loc,rot,bev)
def ball(r,m,loc,parent=None):
    bm=bmesh.new(); bmesh.ops.create_uvsphere(bm,u_segments=40,v_segments=24,radius=r); me=bpy.data.meshes.new('x'); bm.to_mesh(me); bm.free(); return obj(me,m,parent,loc,smooth=True)
def tube(r,h,th,m,loc=(0,0,0),parent=None,seg=96):
    bm=bmesh.new(); prof=[(r,0),(r,h),(r-th,h),(r-th,0)]
    vs=[[bm.verts.new((math.cos(tau*i/seg)*a,math.sin(tau*i/seg)*a,z)) for a,z in prof] for i in range(seg)]
    for i in range(seg):
        for k in range(4): bm.faces.new([vs[i][k],vs[(i+1)%seg][k],vs[(i+1)%seg][(k+1)%4],vs[i][(k+1)%4]])
    bmesh.ops.recalc_face_normals(bm,faces=bm.faces); me=bpy.data.meshes.new('x'); bm.to_mesh(me); bm.free(); return obj(me,m,parent,loc,bev=.012)
def bez(p,n=24): return [tuple(sum(c*q[k] for c,q in zip(((1-t)**3,3*(1-t)**2*t,3*(1-t)*t*t,t**3),p)) for k in (0,1)) for t in [i/n for i in range(n+1)]]
SWEEP=bez([(0,0),(-.2,2.6),(1.5,4.5),(5.2,4.7)])+bez([(5.2,4.3),(3.5,3.9),(2.5,2.4),(2.4,0)])
def extr(outline,depth,m,parent=None,loc=(0,0,0),rot=(0,0,0),holes=(),bev=.02,scale=1):
    cu=bpy.data.curves.new('c','CURVE'); cu.dimensions='2D'; cu.fill_mode='BOTH'; cu.extrude=depth/2; cu.bevel_depth=bev; cu.bevel_resolution=2
    for ring in [outline,*holes]:
        s=cu.splines.new('POLY'); s.points.add(len(ring)-1); s.use_cyclic_u=True
        for p,q in zip(s.points,ring): p.co=(q[0]*scale,q[1]*scale,0,1)
    o=bpy.data.objects.new('c',cu); col.objects.link(o); cu.materials.append(m); o.location=loc; o.rotation_euler=rot
    if parent: o.parent=parent
    return o
def circ(x,y,r,n=48): return [(x+math.cos(tau*i/n)*r,y+math.sin(tau*i/n)*r) for i in range(n)]
FONT=bpy.data.fonts.load(HERE+'/archivo.ttf')
def text(s,size,m,loc=(0,0,0),rot=(0,0,0),parent=None,depth=.01,ring=None,align='CENTER',mid=0):
    cu=bpy.data.curves.new('t','FONT'); cu.body=s; cu.font=FONT; cu.size=size; cu.extrude=depth; cu.align_x=align; cu.align_y='CENTER'; cu.resolution_u=6; cu.space_character=.96
    o=bpy.data.objects.new('t',cu); col.objects.link(o); cu.materials.append(m)
    if ring:
        bpy.context.view_layer.update(); me=bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get())); bpy.data.objects.remove(o)
        bm=bmesh.new(); bm.from_mesh(me); bmesh.ops.triangulate(bm,faces=bm.faces)
        for v in bm.verts:
            a=mid+v.co.x/ring; r=ring+v.co.z; v.co=Vector((math.cos(a)*r,math.sin(a)*r,v.co.y))
        bm.to_mesh(me); bm.free(); o=bpy.data.objects.new('t',me); col.objects.link(o)
    o.location=loc; o.rotation_euler=rot
    if parent: o.parent=parent
    return o
def empty(loc=(0,0,0),parent=None,rot=(0,0,0)):
    o=bpy.data.objects.new('e',None); col.objects.link(o); o.location=loc; o.rotation_euler=rot
    if parent: o.parent=parent
    return o
def aim(o,t): o.rotation_euler=(Vector(t)-o.location).to_track_quat('-Z','Y').to_euler()
def light(kind,loc,to,energy,size=3,color=WH,**k):
    l=bpy.data.lights.new('l',kind); l.energy=energy; l.color=lin(color)[:3]
    if kind=='AREA': l.size=size
    else: l.shadow_soft_size=size
    for a,b in k.items(): setattr(l,a,b)
    o=bpy.data.objects.new('l',l); col.objects.link(o); o.location=loc; aim(o,to); return o
def cam(loc,to,lens=50,shift=(-.22,0),fstop=0,focus=None):
    c=bpy.data.cameras.new('c'); c.lens=lens; c.shift_x,c.shift_y=shift; o=bpy.data.objects.new('c',c); col.objects.link(o); o.location=loc; aim(o,to); sc.camera=o
    if fstop: c.dof.use_dof=True; c.dof.aperture_fstop=fstop; c.dof.focus_distance=focus or (Vector(to)-Vector(loc)).length
    return o
def world(c,s):
    w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; b=w.node_tree.nodes['Background']; b.inputs[0].default_value=lin(c); b.inputs[1].default_value=s
def studio(m,back=30,z=0):  # floor that curves up into a backdrop
    pts=[(-40,z)]+[(back-8,z)]+[(back-8+8*math.sin(a),z+8-8*math.cos(a)) for a in [i*math.pi/24 for i in range(1,13)]]+[(back,60)]
    bm=bmesh.new(); r=[[bm.verts.new((x,y,h)) for y,h in pts] for x in (-90,90)]
    for i in range(len(pts)-1): bm.faces.new([r[0][i],r[1][i],r[1][i+1],r[0][i+1]])
    me=bpy.data.meshes.new('f'); bm.to_mesh(me); bm.free(); return obj(me,m,smooth=True)
def ease(t): t=max(0,min(1,t)); return t*t*(3-2*t)
def ramp(t,a,b): return ease((t-a)/(b-a))
def back(t): t=max(0,min(1,t)); c=1.4; return 1+(c+1)*(t-1)**3+c*(t-1)**2
exec(open(HERE+'/scenes.py').read())
step=globals()['scene_'+NAME]()
sc.render.engine='CYCLES'; cy=sc.cycles; cy.device='CPU'; cy.samples=SPP; cy.use_adaptive_sampling=True; cy.adaptive_threshold=.03; cy.use_denoising=True; cy.denoiser='OPENIMAGEDENOISE'; cy.denoising_quality='BALANCED'; cy.denoising_prefilter='FAST'
cy.max_bounces=5; cy.diffuse_bounces=2; cy.glossy_bounces=2; cy.transmission_bounces=6; cy.caustics_reflective=cy.caustics_refractive=False; cy.sample_clamp_indirect=4
sc.view_settings.view_transform='Khronos PBR Neutral'; sc.render.resolution_x=W; sc.render.resolution_y=H; sc.render.image_settings.file_format='PNG'; sc.render.use_persistent_data=True
os.makedirs(OUT,exist_ok=True)
import hashlib,shutil
seen={}
def key():
    bpy.context.view_layer.update(); return hashlib.md5(repr([[round(x,4) for r in o.matrix_world for x in r] for o in sc.objects]+[round(l.energy,1) for l in bpy.data.lights]).encode()).hexdigest()
if len(A)>8: FR=range(int(A[8]),TOTAL,int(A[9])) if len(A)>9 else range(TOTAL)
for f in FR:
    p=f'{OUT}/{f:04d}.png'
    if step: step(f/TOTAL)
    k=key(); q=seen.get(k)
    if q: shutil.copy(q,p) if not os.path.exists(p) else None; continue
    seen[k]=p
    if os.path.exists(p): continue
    sc.render.filepath=p; bpy.ops.render.render(write_still=True)
