# OpenStreetMap shapes -> distance pictures the page can cut sharply at any zoom:
#   water.webp (rivers, lakes), road.webp (big roads), lane.webp (smaller roads), park.webp. 1 px = 11.9 m, grey 0.5 = the edge
# usage: city.py <folder with a.json b.json> <output folder>
import sys, json, time, functools; print=functools.partial(print,flush=True); sys.path.insert(0,'.')
import numpy as np, OpenImageIO as oiio
R=sys.argv[1].rstrip('/')+'/'; O=sys.argv[2].rstrip('/')+'/'
W,H=2048,2600; X0,X1,Y0,Y1=90.28,90.52,23.64,23.92; merc=lambda d: np.degrees(np.log(np.tan(np.pi/4+np.radians(d)/2))); M0,M1=merc(Y0),merc(Y1)
H=int(round(W*(M1-M0)/(X1-X0))); MPP=(X1-X0)*111320*np.cos(np.radians(23.78))/W; print('px',W,H,'m per px',round(MPP,2),'merc',M0,M1)
def P(g): a=np.array([[p['lon'],p['lat']] for p in g if p],dtype=float); return np.stack([(a[:,0]-X0)/(X1-X0)*W,(M1-merc(a[:,1]))/(M1-M0)*H],1)
t0=time.time()
def dist(lines,cap,half=None):
    D=np.full((H,W),cap,np.float32)
    for n,L in enumerate(lines):
        h=0 if half is None else half[n]; c=cap+h
        for (ax,ay),(bx,by) in zip(L[:-1],L[1:]):
            x0,x1=int(max(0,min(ax,bx)-c)),int(min(W-1,max(ax,bx)+c))+1; y0,y1=int(max(0,min(ay,by)-c)),int(min(H-1,max(ay,by)+c))+1
            if x0>=x1 or y0>=y1: continue
            dx,dy=bx-ax,by-ay; q=dx*dx+dy*dy
            m=int(max(1,np.sqrt(q)//40))                 # long pieces in short boxes
            for k in range(m):
                sx,sy,ex,ey=ax+dx*k/m,ay+dy*k/m,ax+dx*(k+1)/m,ay+dy*(k+1)/m
                x0,x1=int(max(0,min(sx,ex)-c)),int(min(W-1,max(sx,ex)+c))+1; y0,y1=int(max(0,min(sy,ey)-c)),int(min(H-1,max(sy,ey)+c))+1
                if x0>=x1 or y0>=y1: continue
                X=np.arange(x0,x1,dtype=np.float32)+.5; Y=(np.arange(y0,y1,dtype=np.float32)+.5)[:,None]; ux,uy=ex-sx,ey-sy; l=ux*ux+uy*uy+1e-9
                t=np.clip(((X-sx)*ux+(Y-sy)*uy)/l,0,1); d=np.sqrt((X-sx-t*ux)**2+(Y-sy-t*uy)**2)-h; s=D[y0:y1,x0:x1]; np.minimum(s,d,out=s)
    return D
def fill(rings):
    A=np.zeros((H,W+1),np.int16)
    for r in rings:
        a=r; b=np.roll(r,-1,0)
        for (ax,ay),(bx,by) in zip(a,b):
            if ay==by: continue
            lo,hi=(ay,by) if ay<by else (by,ay); y0,y1=int(max(0,np.ceil(lo-.5))),int(min(H,np.ceil(hi-.5)))
            if y0>=y1: continue
            y=np.arange(y0,y1); x=ax+(y+.5-ay)*(bx-ax)/(by-ay); A[y,np.clip(np.ceil(x-.5),0,W).astype(int)]^=1
    return np.cumsum(A,1)[:,:W]%2==1
def spot(mask,r):                                         # one small shape, only its own box
    x0,x1=int(max(0,r[:,0].min()-1)),int(min(W,r[:,0].max()+2)); y0,y1=int(max(0,r[:,1].min()-1)),int(min(H,r[:,1].max()+2))
    if x1<=x0 or y1<=y0: return
    A=np.zeros((y1-y0,x1-x0+1),np.int16); b=np.roll(r,-1,0)
    for (ax,ay),(bx,by) in zip(r,b):
        if ay==by: continue
        lo,hi=(ay,by) if ay<by else (by,ay); u,v=int(max(y0,np.ceil(lo-.5))),int(min(y1,np.ceil(hi-.5)))
        if u>=v: continue
        y=np.arange(u,v); x=ax+(y+.5-ay)*(bx-ax)/(by-ay); A[y-y0,np.clip(np.ceil(x-.5)-x0,0,x1-x0).astype(int)]^=1
    mask[y0:y1,x0:x1]|=np.cumsum(A,1)[:,:x1-x0]%2==1
def thin(r):                                              # drop points closer than a third of a pixel
    k=[0]
    for i in range(1,len(r)):
        if abs(r[i]-r[k[-1]]).sum()>.35 or i==len(r)-1: k.append(i)
    return r[k]
def stitch(ways):
    ways=[w for w in ways if len(w)>1]; out=[]
    while ways:
        c=ways.pop(0)
        while abs(c[0]-c[-1]).sum()>1e-6:
            for i,w in enumerate(ways):
                if abs(w[0]-c[-1]).sum()<1e-6: c=np.vstack([c,w[1:]]); ways.pop(i); break
                if abs(w[-1]-c[-1]).sum()<1e-6: c=np.vstack([c,w[::-1][1:]]); ways.pop(i); break
            else: break
        out.append(c)
    return out
def wr(n,d,cap): a=np.clip(.5+d/(2*cap),0,1)[...,None].repeat(3,2).astype(np.float32); s=oiio.ImageSpec(W,H,3,oiio.UINT8); s.attribute('Compression','webp:88'); b=oiio.ImageBuf(s); b.set_pixels(oiio.ROI(),np.ascontiguousarray(a)); b.write(O+n+'.webp')
def inside(r): return r[:,0].max()>-40 and r[:,0].min()<W+40 and r[:,1].max()>-40 and r[:,1].min()<H+40
E=json.load(open(R+'a.json',encoding='utf8'))['elements']; wet=np.zeros((H,W),bool); shore=[]; can=[]; ch=[]; parks=[]
for e in E:
    t=e.get('tags',{})
    if e['type']=='relation' and t.get('natural')=='water':
        rs=[thin(r) for r in stitch([P(m['geometry']) for m in e['members'] if m.get('geometry')])]; rs=[r for r in rs if inside(r)]
        if rs: wet|=fill(rs); shore+= [np.vstack([r,r[:1]]) for r in rs]
    elif e['type']=='way' and e.get('geometry'):
        r=thin(P(e['geometry']));
        if len(r)<2 or not inside(r): continue
        if t.get('natural')=='water' or t.get('waterway')=='riverbank':
            a=abs(np.dot(r[:,0],np.roll(r[:,1],1))-np.dot(r[:,1],np.roll(r[:,0],1)))/2
            if a>9: spot(wet,r); shore.append(np.vstack([r,r[:1]]))
        elif t.get('waterway') in('canal','river'): can.append(r); ch.append(.75)
        elif t.get('leisure')=='park' and len(r)>3: parks.append(r)
print('shapes',len(shore),len(can),len(parks),'t',round(time.time()-t0,1))
C=12; d=dist(shore,C); d=np.where(wet,-d,d); d=np.minimum(d,dist(can,C,ch)); wr('water',d,C); print('water share',wet.mean().round(3),'t',round(time.time()-t0,1))
pk=np.zeros((H,W),bool)
for r in parks: spot(pk,r)
p=dist([np.vstack([r,r[:1]]) for r in parks],C); wr('park',np.where(pk,-p,p),C)
B=json.load(open(R+'b.json',encoding='utf8'))['elements']; big=[];bh=[];sm=[];sh=[]
for e in B:
    k=e['tags']['highway']; r=thin(P(e['geometry']))
    if len(r)<2 or not inside(r): continue
    if k in('motorway','trunk','primary'): big.append(r); bh.append({'motorway':1.25,'trunk':1.2,'primary':1.0}[k])
    else: sm.append(r); sh.append({'secondary':.72,'tertiary':.42}[k])
rd=dist(big,C,bh); wr('road',rd,C); wr('lane',dist(sm,C,sh),C); print('roads',len(big),len(sm),'t',round(time.time()-t0,1))
# a flat picture for people who do not run the moving version
w=np.asarray(d); a=np.array([.87,.77,.58]); im=np.where((w<0)[...,None],np.array([.06,.22,.36]),a); im=np.where((p*1.0<0)[...,None]&pk[...,None]&(w>=0)[...,None],np.array([.34,.50,.27]),im)
im=np.where((rd<0)[...,None],np.array([.98,.94,.85]),im); im=im[:2*(H//2),:].reshape(H//2,2,W//2,2,3).mean((1,3)).astype(np.float32); s=oiio.ImageSpec(im.shape[1],im.shape[0],3,oiio.UINT8); s.attribute('Compression','webp:80'); b=oiio.ImageBuf(s); b.set_pixels(oiio.ROI(),np.ascontiguousarray(im)); b.write(O+'map.webp')
