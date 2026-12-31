import random
def person(x,y,c,m_skin,s=1,parent=None,z=0):
    m=mat(c,.7); b=cyl(.2*s,1.05*s,m,(x,y,z+.525*s),parent,r2=.25*s,bev=.12*s); ball(.17*s,m_skin,(x,y,z+1.3*s),parent); return b

# Work: the McCormick and Bajoria stall as a finished model, turning on a plinth
def scene_turntable():
    world('#ffffff',.55); studio(mat(HALL,.6),26); w=mat(WH,.35,coat=.3); blue=mat('#1c4fa8',.35,coat=.3); o=mat(OR,.35,coat=.3); y=mat('#f2a71b',.4); red=mat('#b51f2c',.4); g=mat('#4a4e51',.95,bump=.4,noise=60); ink=mat(INK,.4); lamp=mat('#ffe3b5',emit=9); glow=mat('#ffd9a0',emit=3)
    T=empty((0,0,0)); cyl(6.6,.7,mat('#ffffff',.25,coat=.5),(0,0,.35),T,seg=160,bev=.06); cyl(6.65,.08,o,(0,0,.1),T,seg=160)
    P=empty((0,0,.7),T); box((8.4,6.4,.16),g,(0,0,.08),P); box((8.5,6.5,.1),w,(0,0,.05),P)
    # canopy ring on four columns
    R=empty((-1.2,-.4,0),P)
    for x in (-1.45,1.45):
        for yy in (-1.3,1.3):
            box((.55,.55,2.9),w,(x,yy,.16),R,origin='b'); 
            for sx,sy,dx,dy in ((.36,.02,0,-.28),(.02,.36,.28,0),(.36,.02,0,.28),(.02,.36,-.28,0)): box((sx,sy,2.3),blue,(x+dx,yy+dy,.45),R,origin='b',bev=0)
    tube(2.35,1.0,.12,w,(0,0,3.05),R); tube(2.37,.1,.16,o,(0,0,3.02),R); tube(2.2,.06,.1,lamp,(0,0,2.98),R)
    for i,(s,sz) in enumerate([('McCormick',.62),('Bajoria Foods',.5),('McCormick',.62),('Bajoria Foods',.5)]): text(s,sz,blue if i%2==0 else o,(0,0,3.58),parent=R,ring=2.36,mid=-math.pi/2+i*math.pi/2)
    # two arches with round windows
    for sx,rz,s in ((3.95,math.pi/2,.98),(-4.0,math.pi/2,.8)):
        h=[(1.22*s,1.45*s)]
        extr(SWEEP,.42,w,P,(sx,-3.0,.16),(math.pi/2,0,rz),[circ(1.22,1.5,.7)],scale=s)
        t=tube(.7*s,.46,.05,o,(sx-.23,-3.0+1.22*s,.16+1.5*s),P); t.rotation_euler=(0,math.pi/2,0)
        tube(.6*s,.05,.03,lamp,(sx-.02,-3.0+1.22*s,.16+1.5*s),P).rotation_euler=(0,math.pi/2,0)
    # back walls
    box((8.2,.18,3.0),w,(0,3.0,.16),P,origin='b'); box((2.5,.05,2.7),red,(2.5,2.88,.3),P,origin='b',bev=0); box((2.3,.05,2.7),y,(-.1,2.88,.3),P,origin='b',bev=0)
    text('McCormick',.36,w,(2.5,2.84,2.5),(math.pi/2,0,0),P); ball(.55,mat('#7fa23a',.5),(2.5,2.86,1.4),P).scale=(1.4,.08,1)
    random.seed(4); pc=[o,red,blue,mat('#7fa23a',.4),w]
    for c in range(3):
        for r in range(3):
            X=-3.6+c*.85; box((.76,.1,.72),glow,(X,2.86,.62+r*.84),P,bev=0); box((.8,.34,.05),w,(X,2.74,.24+r*.84),P)
            for k in range(4): cyl(.07,.26,pc[random.randrange(5)],(X-.25+k*.17,2.68,.4+r*.84),P,seg=20)
    box((8.4,.3,.35),blue,(0,2.95,3.16),P,origin='b')
    box((1.3,.6,1.0),o,(-3.1,-2.5,.16),P,origin='b'); box((1.4,.7,.08),w,(-3.1,-2.5,1.16),P,origin='b'); text('McCormick',.2,w,(-3.1,-2.81,.7),(math.pi/2,0,0),P)
    for k in range(4): box((1.5,.6,.2),w,(2.6,-.2+0,.16+k*.27),P,origin='b'); box((1.4,.5,.07),blue,(2.6,-.2,.36+k*.27),P,origin='b',bev=0)
    cyl(.5,.05,w,(-1.2,-.3,.95),P); cyl(.04,.8,ink,(-1.2,-.3,.55),P)
    for a in (.3,2.4,4.4):
        q=(-1.2+math.cos(a)*.95,-.3+math.sin(a)*.95); cyl(.24,.07,w,(*q,.66),P); cyl(.03,.5,ink,(*q,.4),P); 
    skin=mat('#a9714b',.6); person(-3.0,-1.7,INK,skin,parent=P,z=.16); person(1.0,-1.9,OR,skin,parent=P,z=.16); person(1.6,-2.2,'#dfe2e3',skin,parent=P,z=.16)
    light('AREA',(-9,-12,14),(0,0,2),1500,7); light('AREA',(12,-4,9),(0,0,2),500,5); light('AREA',(3,10,12),(0,0,3),500,5)
    cam((0,-27,11.5),(0,0,2.35),47,(-.21,.0))
    def st(t): T.rotation_euler=(0,0,.05-.62*math.cos(t*tau))
    return st

# Services: the materials a stall is made of, fanned like a colour deck
def scene_fan():
    world('#ffffff',1.05); studio(mat(OR,.7),30); 
    ms=[wood(),mat('#f6f6f4',.12,coat=1),mat('#c9ccce',.28,metal=1),mat('#ffffff',.02,trans=1),mat('#23272b',1,bump=.9,noise=140,sheen=.6),mat('#ffb000',.15,coat=1),mat('#0b0c0e',.08,coat=1),wood('#6b4128','#3d2214',2.4),mat('#dfe2e3',1,bump=.8,noise=90,sheen=.5),mat(OR,.1,coat=1)]
    T=empty((0,0,3.1),rot=(math.radians(52),0,0)); piv=[]
    def slab(m,i):
        p=empty((0,-2.7,i*.17),T); w,h,r=1.75,6.0,.3
        pts=[(-w/2,-.45),(w/2,-.45)]+[(w/2-r+r*math.cos(a),h-r+r*math.sin(a)) for a in [k*math.pi/16 for k in range(9)]]+[(-w/2,h)]
        extr(pts,.1,m,p,(0,0,0),holes=[circ(0,0,.16)],bev=.02); return p
    piv=[slab(m,i) for i,m in enumerate(ms)]
    br=mat('#c9ccce',.2,metal=1); cyl(.15,2.0,br,(0,-2.7,.8),T); cyl(.34,.09,br,(0,-2.7,1.78),T,bev=.03); cyl(.34,.09,br,(0,-2.7,-.15),T,bev=.03)
    light('AREA',(-8,-9,13),(0,0,3),1500,6); light('AREA',(9,-6,8),(0,0,3),600,3); light('AREA',(0,8,12),(0,0,3),600,8)
    cam((0,-24,8.5),(0,0,3.3),47,(-.21,0))
    def st(t):
        k=.5-.5*math.cos(t*tau)
        for i,p in enumerate(piv): d=(i-4.5)/4.5; p.rotation_euler=(0,0,-d*math.radians(8+62*k))
    return st

# About: a flight case opens and the stall comes out of it
def scene_case():
    world('#ffffff',.85); studio(mat('#e9ebec',.6),30); blk=mat(OR,.42,bump=.15,noise=120); al=mat('#c4c8cb',.28,metal=1); foam=mat('#c9ced1',1); w=mat(WH,.4); o=mat(WH,.3,coat=.6); warm=mat('#ffb36b',emit=6); ink=mat(INK,.4); bulb=mat('#ffe6bd',emit=14)
    C=empty((0,0,.45),rot=(0,0,.36)); L,D,H_=7.6,3.8,2.0
    def shell(p,z0,h,flip=0):
        for sx,sy,x,y in ((L,.14,0,-D/2),(L,.14,0,D/2),(.14,D,-L/2,0),(.14,D,L/2,0)): box((sx,sy,h),blk,(x,y,z0),p,origin='b')
        for x in (-L/2,L/2):
            for y in (-D/2,D/2): box((.24,.24,h+.05),al,(x,y,z0),p,origin='b',bev=.05); ball(.2,al,(x,y,z0+(h if flip else 0)),p)
        for z in (z0+.05,z0+h-.05):
            for sx,sy,x,y in ((L,.2,0,-D/2),(L,.2,0,D/2),(.2,D,-L/2,0),(.2,D,L/2,0)): box((sx,sy,.13),al,(x,y,z),p,bev=.03)
    shell(C,0,H_); box((L,D,.12),blk,(0,0,.06),C); box((L-.2,D-.2,.1),foam,(0,0,.5),C)
    for x in (-3,3):
        for y in (-1.4,1.4): cyl(.3,.22,ink,(x,y,-.17),C,(0,math.pi/2,0),bev=.05)
    for x in (-2.4,2.4): box((.55,.08,.55),al,(x,-D/2-.1,1.6),C,bev=.05); box((.2,.12,.3),ink,(x,-D/2-.14,1.6),C)
    text('StallCraft',.85,w,(0,-D/2-.075,.95),(math.pi/2,0,0),C)
    lid=empty((0,D/2,H_),C); LL=empty((0,-D/2,0),lid); shell(LL,.02,.7,1); box((L,D,.12),blk,(0,0,.68),LL); box((L-.3,D-.3,.1),foam,(0,0,.54),LL)
    box((L-.5,.05,.05),warm,(0,-D/2+.15,H_-.1),C); box((L-.5,.05,.05),warm,(0,D/2-.15,H_-.1),C)
    side=mat(OR,.35,coat=.4); S=empty((0,0,0),C); G=[]
    box((6.9,3.0,.2),mat(WH,.35),(0,0,.1),S); 
    for k in range(18): ball(.07,bulb,(-3.3+k*.388,-1.52,.1),S)
    for i,ch in enumerate('SHOW'):
        e=empty((-2.45+i*1.56+(.1 if ch=='W' else 0),-.3,.2),S); t=text(ch,2.35,o,(0,-.27,.86),(math.pi/2,0,0),e,.02); b=text(ch,2.35,side,(0,0,.86),(math.pi/2,0,0),e,.25); G.append(e)
    tr=empty((0,.9,.2),S); 
    def bar(a,b,r=.045):
        a,b=Vector(a),Vector(b); c=cyl(r,(b-a).length,al,(a+b)/2,tr,seg=14,bev=0); c.rotation_euler=(b-a).to_track_quat('Z','Y').to_euler()
    def truss(a,b,n):
        a,b=Vector(a),Vector(b); d=(b-a).normalized(); u=Vector((0,.18,0)); v=d.cross(Vector((0,1,0)))*.18; q=[u+v,u-v,-u-v,-u+v]
        for c in q: bar(a+c,b+c)
        for k in range(n):
            p0=a+(b-a)*k/n; p1=a+(b-a)*(k+1)/n
            for c1,c2 in ((q[0],q[1]),(q[2],q[3]),(q[1],q[2]),(q[3],q[0])): bar(p0+(c1 if k%2 else c2),p1+(c2 if k%2 else c1),.025)
    truss((-3.2,0,0),(-3.2,0,4.1),9); truss((3.2,0,0),(3.2,0,4.1),9); truss((-3.4,0,4.1),(3.4,0,4.1),15); hd=[]
    for x in (-2.2,-.75,.75,2.2):
        h=empty((x,-.1,3.75),tr); cyl(.2,.5,ink,(0,0,-.2),h,r2=.13,bev=.02); cyl(.17,.03,bulb,(0,0,-.46),h,bev=0)
        l=bpy.data.lights.new('l','SPOT'); l.energy=260; l.spot_size=.7; l.color=lin('#ffe0b8')[:3]; l.shadow_soft_size=.1; q=bpy.data.objects.new('l',l); col.objects.link(q); q.parent=h; q.location=(0,0,-.55); hd.append((h,l,x))
    gl=light('POINT',(0,0,0),(0,0,1),0,.8,'#ffc68a'); gl.parent=C; gl.location=(0,-.4,1.6)
    light('AREA',(-6,-14,9),(0,0,2.5),1100,5); light('AREA',(10,3,7),(0,0,2),500,3); light('AREA',(-7,8,10),(0,0,3),500,6)
    cam((0,-27,8),(0,0,3.3),47,(-.21,.0))
    def st(t):
        k=ramp(t,.03,.2)*(1-ramp(t,.84,.98)); lid.rotation_euler=(-math.radians(105)*k,0,0)
        u=ramp(t,.14,.32)*(1-ramp(t,.76,.88)); S.location.z=.6+1.45*u; gl.data.energy=500*k
        tr.scale=(1,1,max(.02,ramp(t,.2,.36)*(1-ramp(t,.72,.84)))); tr.location.z=.2; 
        for i,e in enumerate(G): q=back((t-.28-i*.045)/.12)*(1-ramp(t,.68+i*.015,.76+i*.015)); e.scale=(max(.001,q),)*3; e.location.z=.2
        for h,l,x in hd: h.rotation_euler=(-.35,.3*math.sin(t*tau*2+x),0); l.energy=420*ramp(t,.36,.42)*(1-ramp(t,.68,.73))
        S.scale=(max(.001,ramp(t,.1,.16)*(1-ramp(t,.88,.93))),)*3
    return st

# Clients: show passes swinging on their lanyards
def scene_badges():
    world('#ffffff',.6); studio(mat('#f36823',.7),9,-1.2); random.seed(3); al=mat('#d5d8da',.2,metal=1); clear=mat('#ffffff',.05,trans=1); w=mat('#fbfbfa',.35,coat=.6); ink=mat(INK,.35,coat=.4); o=mat(OR,.35,coat=.4); grey=mat('#8c9397',.5)
    data=[(-5.0,1.2,'Exhibitor',w,ink,o,1.0),(-1.55,-.6,'Visitor',ink,w,o,1.15),(1.7,.4,'Speaker',mat('#fbfbfa',.35,coat=.6),ink,ink,.98),(4.4,-.3,'Crew',mat('#ffb000',.35,coat=.6),ink,ink,1.08)]; P=[]
    for x,y,s,bg,fg,ac,sc_ in data:
        p=empty((x*.8,y,14.6)); z=-9.3-(y*.6); L=[]
        for sx in (-1,1): 
            b=box((.3,.03,-z),ac if ac is not o else ink,(sx*.47,0,z/2+.1),p,(0,sx*.1,0),bev=0)
        cyl(.13,.35,al,(0,-.02,z+.1),p,bev=.04); tube(.2,.06,.06,al,(0,.03,z-.18),p).rotation_euler=(math.pi/2,0,0)
        c=empty((0,0,z-.3),p); box((2.4,.05,3.4),bg,(0,0,-1.85),c,bev=.02); box((2.42,.055,.75),ac,(0,-.004,-.62),c,bev=.01); box((.6,.07,.13),mat(HALL,.4),(0,-.002,-.26),c,bev=.03)
        text('StallCraft',.34,w if ac is not o else ink,(0,-.035,-.68),(math.pi/2,0,0),c,.004)
        text(s,.5 if len(s)<8 else .42,fg,(0,-.03,-2.75),(math.pi/2,0,0),c,.004)
        extr(SWEEP,.02,ac if ac is not ink or bg is w else ink,c,(-.62,-.03,-2.35),(math.pi/2,0,0),scale=.235,bev=.004)
        for k in range(13): box((.05+.05*((k*7)%3==0),.01,.22),fg,(-.72+k*.12,-.03,-3.2),c,bev=0)
        P.append((p,c,sc_))
    light('AREA',(-9,-12,12),(0,2,3),1700,3.2); light('AREA',(9,-9,4),(0,2,3),300,6)
    cam((0,-22,3.6),(0,0,3.55),47,(-.21,.0))
    def st(t):
        for i,(p,c,s) in enumerate(P):
            a=t*tau+i*1.1; p.rotation_euler=(.05*math.sin(a+.8),.055*math.sin(a),.0); c.rotation_euler=(.03*math.sin(a+1.4),0.03*math.sin(a-.7),.42*math.sin(a+i))
    return st

# Contact: a floor plan that folds up into a paper model
def scene_paper():
    world('#ffffff',.7); studio(mat('#dfe2e3',.8),30); pa=mat('#ffffff',.85); blue=mat('#1c57c9',.6); o=mat(OR,.8); gm=mat('#2f5f55',.9); ink=mat(INK,.5)
    T=empty((0,0,0),rot=(0,0,math.radians(38))); box((10.4,8.6,.12),gm,(0,0,.06),T,bev=.05); ln=mat('#7fa79d',.9)
    for i in range(-9,10): box((.012,8.2,.004),ln,(i*.54,0,.123),T,bev=0)
    for i in range(-7,8): box((9.9,.012,.004),ln,(0,i*.54,.123),T,bev=0)
    box((8.2,6.6,.03),pa,(0,0,.14),T,bev=0)
    def ln2(x0,y0,x1,y1,p=T,z=.158,m=blue,wd=.045):
        d=math.hypot(x1-x0,y1-y0); box((d,wd,.006),m,((x0+x1)/2,(y0+y1)/2,z),p,(0,0,math.atan2(y1-y0,x1-x0)),bev=0)
    for a in ((-3,-2.4,3,-2.4),(3,-2.4,3,2.4),(-3,-2.75,3,-2.75),(3.35,-2.4,3.35,2.4),(-3,-2.6,-3,-2.9),(3,-2.6,3,-2.9),(3.2,-2.4,3.5,-2.4),(3.2,2.4,3.5,2.4)): ln2(*a)
    text('6 m',.3,blue,(0,-3.0,.158),(0,0,0),T,.003); text('5 m',.3,blue,(3.62,0,.158),(0,0,math.pi/2),T,.003)
    H=[]
    def flap(loc,rz,w,h,m,wins=(),shape=None):
        r=empty(loc,T,(0,0,rz)); f=empty((0,0,0),r)
        pts=shape or [(-w/2,0),(w/2,0),(w/2,h),(-w/2,h)]
        extr(pts,.03,m,f,(0,0,.02),holes=wins,bev=.003); H.append(f); return f
    f=flap((0,2.4,.16),0,6,2.7,pa,[[( -2.6,.6),(-1.0,.6),(-1.0,2.2),(-2.6,2.2)],[(-.7,.6),(.9,.6),(.9,2.2),(-.7,2.2)]]); text('Your name here',.3,blue,(-.05,2.45,.04),parent=f,depth=.003)
    box((1.5,1.9,.02),o,(1.95,1.4,.045),f,bev=0)
    f=flap((-3,0,.17),math.pi/2,4.8,2.7,pa,[circ(0,1.45,.8)])
    f=flap((-.7,-1.7,.175),0,2.4,.95,o)
    f=flap((2.2,.2,.18),0,1.2,2.1,pa,[[(-.35,.5),(.35,.5),(.35,1.7),(-.35,1.7)]])
    g=empty((-.4,.9,.17),T); sl=[]
    for k in range(9): sl.append((box((.42,3.3,.035),pa if k%2 else o,(-2.3+k*.62,0,0),g,bev=0),k))
    legs=[]
    for k in range(5): q=box((.55,1.1,.24),pa,(-2.3,-1.0+0*k,.17+k*.24),T,origin='b',bev=.004); legs.append((q,k))
    pn=empty((-3.4,-3.7,.33),T,(0,math.pi/2,-.25)); cyl(.13,3.6,o,(0,0,1.8),pn,seg=6,bev=.01); cyl(.13,.4,wood(),(0,0,-.2),pn,(math.pi,0,0),r2=.03,seg=24,bev=0); cyl(.04,.1,blue,(0,0,-.4),pn,(math.pi,0,0),r2=.0,bev=0); cyl(.135,.2,mat('#c9ccce',.2,metal=1),(0,0,3.7),pn)
    light('AREA',(-10,-6,12),(0,0,0),1700,3); light('AREA',(8,-8,10),(0,0,0),350,7)
    cam((0,-23,14),(0,0,.9),50,(-.21,0))
    def st(t):
        for i,f in enumerate(H): 
            k=ramp(t,.06+i*.07,.26+i*.07)*(1-ramp(t,.74-i*.03,.92-i*.02)); f.rotation_euler=(math.radians(90)*k,0,0)
        k=ramp(t,.34,.5)*(1-ramp(t,.66,.8)); g.location.z=.18+2.62*k
        for b,i in sl: b.rotation_euler=(0,math.radians(48)*ramp(t,.44+i*.008,.54+i*.008)*(1-ramp(t,.6+i*.005,.68+i*.005)),0)
        for q,i in legs: m=ramp(t,.36+i*.03,.44+i*.03)*(1-ramp(t,.72-i*.02,.8-i*.02)); q.scale=(1,1,max(.001,m)); q.location=(-2.35+i*.55,-1.35,.17); q.dimensions if 0 else None; q.scale=(1,.8,max(.001,m*(5-i)))
    return st

# One service: a wall of turning panels that draws the logo's sweep
def scene_tiles():
    world('#ffffff',.6); studio(mat('#dfe2e3',.7),30); w=mat('#fafafa',.3,coat=.6); o=mat(OR,.3,coat=.6); ink=mat(INK,.3,coat=.6); N=17; M=13; s=.62; P=[]
    F=empty((0,0,.5),rot=(0,0,math.radians(-30))); box((N*s+.5,.5,M*s+.5),ink,(0,.4,M*s/2),F,bev=.08)
    def inside(x,y):
        px=(x+4.7)/1.82; pz=y/1.68; c=False; r=SWEEP; j=len(r)-1
        for i in range(len(r)):
            if (r[i][1]>pz)!=(r[j][1]>pz) and px<(r[j][0]-r[i][0])*(pz-r[i][1])/(r[j][1]-r[i][1])+r[i][0]: c=not c
            j=i
        return c
    for i in range(N):
        for j in range(M):
            x=(i-(N-1)/2)*s; z=(j+.5)*s; p=empty((x,0,z),F); box((s*.93,.05,s*.93),w,(0,-.03,0),p,bev=.018); box((s*.93,.05,s*.93),o if inside(x,z) else ink if (i+j)%2 and False else w,(0,.03,0),p,bev=.018); P.append((p,i,j))
    light('AREA',(-12,-9,12),(0,0,4),2300,3); light('AREA',(8,-14,4),(0,0,4),500,6)
    cam((0,-26,6.5),(0,0,4.0),43,(-.2,.0))
    def st(t):
        for p,i,j in P:
            d=(i+ (M-j)*.7)/(N+M*.7)*.28; k=ramp(t,.04+d,.2+d)+ramp(t,.54+d,.7+d); p.rotation_euler=(0,0,math.pi*k)
    return st

# Not found: a searchlight looking for a stall that is not there
def scene_empty():
    world('#ffffff',.8); f=studio(mat('#e4e7e8',.6),34); o=mat(OR,.6); w=mat(WH,.5); tape=mat(OR,.7); ink=mat('#0c0d0f',.4)
    T=empty((0,0,0),rot=(0,0,math.radians(32))); a=3.1
    for r in range(4):
        q=empty((0,0,0),T,(0,0,r*math.pi/2))
        for k in range(6): box((.72,.17,.012),tape,(-a+.5+k*1.03,-a,.008),q,(0,0,random.uniform(-.02,.02)),bev=0)
    c=empty((1.0,-1.0,0),T); box((1.15,1.15,.1),o,(0,0,.05),c,bev=.03); cyl(.42,1.6,o,(0,0,.88),c,r2=.09,bev=.01); cyl(.315,.34,w,(0,0,.85),c,r2=.245,bev=0); cyl(.205,.24,w,(0,0,1.3),c,r2=.155,bev=0)
    s=empty((-1.0,.9,0),T,(0,0,-.4)); cyl(.05,2.3,mat('#c9ccce',.25,metal=1),(0,0,1.15),s); cyl(.42,.06,ink,(0,0,.03),s); box((2.5,.09,1.3),w,(0,-.07,2.35),s,bev=.03); text('Moved?',.55,mat(INK,.4),(0,-.125,2.35),(math.pi/2,0,0),s,.004)
    sp=light('AREA',(-9,-6,9),(0,0,0),1500,1.0)
    cam((0,-23,9),(0,0,1.2),50,(-.21,0))
    def st(t):
        a=math.radians(215)+math.radians(65)*math.sin(t*tau); sp.location=(11*math.cos(a),11*math.sin(a),8.5); aim(sp,(0,0,0))
    return st

# Closing: the hall doors open and the show light spills out
def scene_doors():
    world('#ffffff',.62); fl=mat('#d9dddf',.28); studio(fl,60); wall=mat('#f1f3f3',.7); fr=mat(OR,.4,coat=.3); dm=mat('#ffffff',.35,coat=.4); br=mat('#c9ccce',.2,metal=1); W_,HH=3.4,7.0
    box((60,.8,16),wall,(-30-W_-.3,0,0),origin='b',bev=0); box((60,.8,16),wall,(30+W_+.3,0,0),origin='b',bev=0); box((2*W_+.7,.8,9),wall,(0,0,HH+.3),origin='b',bev=0)
    for x in (-W_-.2,W_+.2): box((.4,1.1,HH+.4),fr,(x,0,0),origin='b')
    box((2*W_+.8,1.1,.4),fr,(0,0,HH),origin='b'); D=[]
    for s in (-1,1):
        h=empty((s*W_,-.3,0)); box((W_-.04,.18,HH-.06),dm,(-s*W_/2,0,.03),h,origin='b'); 
        for z,hh in ((.5,2.5),(3.5,3.0)): box((W_-.9,.05,hh),mat('#dfe3e5',.4),(-s*W_/2,-.1,z),h,origin='b',bev=.02)
        box((.09,.12,1.8),br,(-s*(W_-.32),-.24,2.6),h,origin='b',bev=.03); D.append((h,s))
    # inside: a glowing hall with stalls
    glow=mat('#e04a08',emit=.62); box((26,.2,14),glow,(0,17,0),origin='b',bev=0); w=mat(WH,.5); o=mat(OR,.5); lamp=mat('#ffe2bd',emit=14)
    for i in range(5): box((13,.12,.12),lamp,(0,3+i*3,8.6),bev=0)
    extr(SWEEP,.5,w,None,(-2.4,9,0),(math.pi/2,0,0),[circ(1.22,1.5,.7)],scale=1.15); tube(1.6,.9,.1,w,(2.2,10,4.6)); 
    for a in range(4): cyl(.1,4.6,w,(2.2+math.cos(a*1.57+.7)*1.4,10+math.sin(a*1.57+.7)*1.4,2.3))
    box((1.8,.8,1.1),mat(INK,.4),(1.9,8,0),origin='b'); 
    sun=light('AREA',(0,13,7.5),(0,-8,0),0,5,'#ff7a30'); 
    skin=mat('#8a5a3b',.6); inner=light('AREA',(-1,2,7.6),(0,10,2),900,3,'#ffe2c4')
    for x,y,c,s in ((-3.6,-4.2,'#3c4043',1.15),(-2.8,-4.6,'#ffffff',1.05),(-.9,-3.4,'#3c4043',1.12),(-.2,-3.7,OR,1.02),(1.9,-4.4,'#ffffff',1.15),(2.7,-4.1,'#3c4043',1.08),(4.6,-5.6,'#3c4043',1.12)): person(x,y,c,skin,s)
    light('AREA',(-9,-14,12),(0,0,3),900,7,WH); light('SPOT',(0,-7,12),(0,0,7.5),500,.4,WH,spot_size=1.0)
    cam((0,-30,5.4),(0,0,3.3),50,(-.2,.0))
    def st(t):
        k=ramp(t,.08,.8)
        for h,s in D: h.rotation_euler=(0,0,s*math.radians(112)*k)
        sun.data.energy=6000*ramp(t,.05,.7)
    return st

# Page backgrounds: sculpted relief built from the logo's sweep
# One service: a lit ring sign, hoisted and turning
def scene_ring():
    world('#ffffff',.85); studio(mat(OR,.75),12,-6); w=mat(WH,.4,coat=.3); o=mat(OR,.35,coat=.4); ink=mat(INK,.4); al=mat('#c4c8cb',.25,metal=1); lamp=mat('#ffe3b5',emit=10)
    C=empty((0,0,2.6),rot=(math.radians(9),math.radians(-5),0)); T=empty((0,0,0),C); R=3.55
    tube(R,1.7,.12,w,(0,0,0),T,160); tube(R+.03,.16,.2,o,(0,0,-.05),T,160); tube(R+.03,.1,.2,ink,(0,0,1.68),T,160); tube(R-.16,.07,.1,lamp,(0,0,.08),T,160); tube(R-.16,.07,.1,lamp,(0,0,1.55),T,160)
    for i,x in enumerate(('Drawn','Built','Installed')): text(x,1.35,ink if i%2==0 else o,(0,0,.86),parent=T,ring=R+.01,mid=i*tau/3,depth=.02) if i<2 else text(x,1.25,o,(0,0,.86),parent=T,ring=R+.01,mid=i*tau/3,depth=.02)
    I=empty((0,0,-1.15),C); tube(1.9,.75,.1,w,(0,0,0),I,120); tube(1.76,.06,.09,lamp,(0,0,.05),I,120)
    for k in range(6): text('StallCraft',.42,ink,(0,0,.38),parent=I,ring=1.905,mid=k*tau/6,depth=.01)
    H=empty((0,0,7.2),C); 
    for k in range(4):
        a=k*tau/4+.4; p=Vector((math.cos(a)*(R-.1),math.sin(a)*(R-.1),1.7)); d=Vector((0,0,8))-p; c=cyl(.022,d.length,al,(p+Vector((0,0,8)))/2,C,seg=10,bev=0); c.rotation_euler=d.to_track_quat('Z','Y').to_euler()
        p=Vector((math.cos(a)*1.8,math.sin(a)*1.8,-.4)); d=Vector((0,0,8))-p; c=cyl(.016,d.length,al,(p+Vector((0,0,8)))/2,C,seg=10,bev=0); c.rotation_euler=d.to_track_quat('Z','Y').to_euler()
    light('AREA',(-10,-12,9),(0,0,3),1300,4); light('AREA',(9,-8,1),(0,0,3),250,5); light('AREA',(0,0,12),(0,0,3),500,3)
    cam((0,-24,-.6),(0,0,3.1),50,(-.21,0))
    def st(t): T.rotation_euler=(0,0,-math.pi/2-t*tau); I.rotation_euler=(0,0,t*tau/3)
    return st

def relief(base,wc,ws,rough=.5,coat=.2):
    world(wc,ws); studio(mat(base,rough),300); m=mat(base,rough,coat=coat)
    for k in range(7):
        a=(k-1)*3.1; big=bez([(-13+a,-9),(-13.4+a,-1),(-8+a*1.02,6.2),(6+a*1.05,8.2)],64)+[(60,8.6),(60,-30),(-13+a,-30)]
        extr(big,.5,m,None,(0,0,.25+k*.42),bev=.05)
def bgcam():
    c=cam((0,0,40),(0,0,0),50,(0,0)); c.rotation_euler=(0,0,0); c.data.type='ORTHO'; c.data.ortho_scale=22
def scene_bgwhite(): relief('#fbfbfb','#ffffff',.72); light('AREA',(-22,14,13),(0,0,1),5200,2); bgcam()
def scene_bggrey(): relief('#dfe2e3','#ffffff',.6); light('AREA',(-22,14,12),(0,0,1),6000,2); bgcam()
def scene_bgorange(): relief('#f36823','#ffffff',.62); light('AREA',(-22,14,12),(0,0,1),5200,2); bgcam()
def scene_bgink(): relief('#1a1d20','#ffffff',.2,.4,.5); light('AREA',(-22,14,10),(0,0,1),7500,2); light('AREA',(20,-12,5),(4,0,1),1500,2,'#ff6a1c'); bgcam()

# Privacy policy: a key turns and the padlock closes
def scene_lock():
    world('#ffffff',.65); studio(mat('#dfe2e3',.7),30); o=mat(OR,.32,coat=.6); st_=mat('#d5d8da',.18,metal=1); ink=mat(INK,.4); w=mat('#fafafa',.4,coat=.3)
    T=empty((0,0,0),rot=(0,0,math.radians(24))); cyl(3.6,.45,w,(0,0,.225),T,bev=.06); cyl(3.62,.06,o,(0,0,.47),T)
    B=empty((0,0,.5),T); box((4.4,1.7,3.7),o,(0,0,1.85),B,bev=.32); box((4.44,1.74,.16),st_,(0,0,.75),B,bev=.05); box((4.44,1.74,.16),st_,(0,0,3.0),B,bev=.05)
    cyl(.62,.14,st_,(0,-.9,1.95),B,(math.pi/2,0,0)); cyl(.17,.18,ink,(0,-.93,2.05),B,(math.pi/2,0,0)); box((.13,.18,.5),ink,(0,-.93,1.8),B,bev=.01)
    S=empty((-1.3,0,3.6),B); cu=bpy.data.curves.new('s','CURVE'); cu.dimensions='3D'; cu.bevel_depth=.3; cu.bevel_resolution=10; pts=[(0,0,-1.2),(0,0,1.2)]+[(1.3-1.3*math.cos(a),0,1.2+1.3*math.sin(a)) for a in [math.pi*i/28 for i in range(1,28)]]+[(2.6,0,1.2),(2.6,0,-.1)]
    s=cu.splines.new('POLY'); s.points.add(len(pts)-1); cu.use_fill_caps=True
    for p,q in zip(s.points,pts): p.co=(*q,1)
    q=bpy.data.objects.new('s',cu); col.objects.link(q); cu.materials.append(st_); q.parent=S; s.use_smooth=True
    for x in (-1.3,1.3): cyl(.42,.1,ink,(x,0,3.7),B)
    K=empty((0,-1.0,1.95),B); cyl(.11,1.5,st_,(0,-.7,0),K,(math.pi/2,0,0)); r=tube(.62,.2,.24,st_,(0,-1.45,0),K); r.rotation_euler=(0,math.pi/2,0); r.location=(-.1,-1.95,0)
    light('AREA',(-9,-10,11),(0,0,3),1900,3); light('AREA',(9,-9,6),(0,0,3),500,6); light('AREA',(2,10,9),(0,0,4),700,4)
    cam((0,-28,9),(0,0,3.7),51,(-.23,0))
    def st(t):
        c=ramp(t,.18,.34)*(1-ramp(t,.72,.88)); S.location.z=3.6+.95*(1-c); S.rotation_euler=(0,0,math.radians(-52)*(1-ramp(t,.08,.22)*(1-ramp(t,.82,.97))))
        K.rotation_euler=(0,math.pi/2*(ramp(t,.4,.52)-ramp(t,.58,.7)),0); T.rotation_euler=(0,0,math.radians(24+5*math.sin(tau*t)))
    return st

# Terms: a rubber stamp presses "Agreed" onto one sheet after another
def scene_stamp():
    world('#ffffff',.65); studio(mat(OR,.7),30); pa=mat('#ffffff',.85); o=mat('#e2520c',.8); ink=mat(INK,.4); g=mat('#cfd3d5',.9); wd=wood(stretch=(9,9,1)); w=mat('#f4f5f5',.6); met=mat('#d5d8da',.2,metal=1)
    T=empty((0,0,0),rot=(0,0,math.radians(20))); box((7.2,8.6,.3),w,(0,0,.15),T,bev=.06); box((2.2,.5,.3),met,(0,4.0,.45),T,bev=.1)
    P=[]
    for k in range(2):
        p=empty((0,0,.33+k*.02),T); box((6.2,7.6,.02),pa,(0,0,0),p,bev=0)
        for i,l in enumerate((3.2,5,4.7,5,4.2,0,5,4.8,3.6)):
            if l: box((l,.13 if i else .3,.006),ink if i==0 else g,(-2.5+l/2,3.0-i*.42,.013),p,bev=0)
        m=empty((.9,-2.05,.014),p,(0,0,math.radians(9))); text('Agreed',.86,o,(0,0,0),parent=m,depth=.004)
        for a,b,c,d in ((0,.72,3.9,.09),(0,-.72,3.9,.09),(1.95,0,.09,1.53),(-1.95,0,.09,1.53)): box((c,d,.008),o,(a,b,0),m,bev=0)
        P.append((p,m))
    S=empty((0,0,0),T); box((4.2,1.8,.16),ink,(0,0,.08),S,bev=.03); box((4.3,1.9,.42),wd,(0,0,.37),S,bev=.08); cyl(.34,1.3,wd,(0,0,1.15),S,r2=.26); ball(.72,mat(WH,.25,coat=.8),(0,0,2.2),S)
    light('AREA',(-9,-8,12),(0,0,0),1900,3); light('AREA',(9,-8,8),(0,0,0),450,7)
    cam((0,-24,15.5),(0,0,1.3),49,(-.22,0))
    def st(t):
        d=ramp(t,.12,.26)*(1-ramp(t,.32,.5)); S.location=(.9+1.6*(1-d),-2.05+1.9*(1-d),.36+3.3*(1-d)); S.rotation_euler=(math.radians(-10)*(1-d),0,math.radians(9+16*(1-d)))
        a,m=P[1]; m.scale=(1,1,1) if .29<t else (.001,)*3; k=ramp(t,.66,.86); a.location=(-11*k*0,16*k,.35+1.2*k); a.scale=(1,1,1) if k<.99 else (.001,)*3
        P[0][1].scale=(.001,)*3
        if k>=.99: a.location=(0,0,.35); a.scale=(1,1,1); m.scale=(.001,)*3
    return st
