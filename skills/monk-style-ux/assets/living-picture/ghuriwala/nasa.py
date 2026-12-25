# The real Dhaka for the map, from NASA GIBS squares (raw/sat/get.mjs fetches them):
#   real.webp = colours seen from space (HLS, Sentinel-2 scenes of December 2026, five days merged), land.webp = height (red), roofs or not (green), sun and shade (blue)
# prints LAND = heights along the string, for app.js.   usage: nasa.py <raw/sat> <img folder>
import sys, json, numpy as np, OpenImageIO as oiio
R=sys.argv[1].rstrip('/')+'/'; O=sys.argv[2].rstrip('/')+'/'
XS,YS=range(3075,3078),range(1767,1772); U0,U1,V0,V1=3075.1857778,3077.9164444,1767.5748448,1771.0561916; W,H=768,979
def rd(n): b=oiio.ImageBuf(R+n); return np.asarray(b.get_pixels(oiio.FLOAT))[...,:3]
def mos(p): return np.vstack([np.hstack([rd(f'{p}-{x}-{y}.png') for x in XS]) for y in YS])
def grid(a,mode=1):
    x=((U0+(np.arange(W)+.5)/W*(U1-U0))-3075)*256-.5; y=((V0+(np.arange(H)+.5)/H*(V1-V0))-1767)*256-.5; i,j=np.floor(y).astype(int),np.floor(x).astype(int); f,e=(y-i)[:,None,None],(x-j)[None,:,None]
    return ((a[i][:,j]*(1-e)+a[i][:,j+1]*e)*(1-f)+(a[i+1][:,j]*(1-e)+a[i+1][:,j+1]*e)*f).astype(np.float32)
def blur(a,s):
    r=int(s*3)+1; k=np.exp(-.5*(np.arange(-r,r+1)/s)**2); k/=k.sum()
    for ax in (0,1):
        p=np.pad(a,[(r,r) if i==ax else (0,0) for i in range(a.ndim)],'edge'); q=np.zeros_like(a)
        for i,w in enumerate(k): q=q+w*(p[i:i+a.shape[0]] if ax==0 else p[:,i:i+a.shape[1]])
        a=q
    return a.astype(np.float32)
def wr(n,a,q): h,w=a.shape[:2]; s=oiio.ImageSpec(w,h,3,oiio.UINT8); s.attribute('Compression',f'webp:{q}'); b=oiio.ImageBuf(s); b.set_pixels(oiio.ROI(),np.ascontiguousarray(np.clip(a,0,1).astype(np.float32))); b.write(n)
D=[mos('c-'+d) for d in ('01','03','06','16','21')]; ref=D[0]; m,s=ref.mean((0,1)),ref.std((0,1)); print('day contrast',[d.std().round(3) for d in D],'holes',[(d.sum(2)==0).mean().round(3) for d in D])
D=[(d-d.mean((0,1)))/d.std((0,1))*s+m for d in D]; c=np.median(np.stack([D[0],D[0],D[1],D[2],D[4]]),0).astype(np.float32); c=c+.9*(c-blur(c,1.3)); c=grid(c)
def hgt(n): 
    a=mos(n); g=np.round(a[...,1]*255); return np.where(a[...,2]*255>150,0,np.clip(g-117,0,30)*5+3).astype(np.float32)      # each shade of green is a step of five metres
S,A=hgt('SRTM'),hgt('ASTE'); print('srtm m',np.percentile(S,[1,25,50,75,99]),'aster m',np.percentile(A,[1,25,50,75,99])); np.save(R+'h.npy',np.stack([S,A]))
wr(R+'look.png',c,90); wr(R+'srtm.png',np.repeat(np.clip(S/40,0,1)[...,None],3,2),90); wr(R+'aster.png',np.repeat(np.clip(A/40,0,1)[...,None],3,2),90)
# ---- heights: five-metre steps from two missions, specks out, steps smoothed; then the real relief, drawn EX times taller
def med(a): p=np.pad(a,1,'edge'); return np.median(np.stack([p[i:i+a.shape[0],j:j+a.shape[1]] for i in range(3) for j in range(3)]),0)
Z=blur(med(S)[...,None]*.7+med(A)[...,None]*.3,4.2); Z=grid(Z)[...,0]; EX=8; TOP=20.; lo=np.percentile(Z,2); print('metres 2/50/98/max',np.percentile(Z,[2,50,98,100]).round(1))
def dst(n):                                            # OpenStreetMap distance picture on this grid, km to the edge
    b=oiio.ImageBuf('site/img/'+n+'.webp'); a=np.asarray(b.get_pixels(oiio.FLOAT))[...,0]; h,w=a.shape; y=((np.arange(H)+.5)/H*h).astype(int); x=((np.arange(W)+.5)/W*w).astype(int); return (blur(a[...,None],1.2)[...,0][y][:,x]-.5)*.2863
wa=dst('water'); KM=24.45/W; z=np.clip(Z-lo,0,TOP); z=blur((z*np.clip(wa/.12,0,1)*1.0)[...,None],1.0)[...,0]; hg=z/TOP; print('relief km',round(TOP*EX/1000,3),'pct',np.percentile(hg,[10,50,90,99]).round(2))
# ---- roofs or not: measured from the picture itself. green leaves: g above r and b
sm=blur(c,1.0); gr=sm[...,1]-(sm[...,0]*.55+sm[...,2]*.45); bu=np.clip((.024-gr)/.045+.5,0,1); print('green',np.percentile(gr,[5,50,95]).round(3),'built share',(bu>.5).mean().round(2))
t=z*EX/1000/KM; gy,gx=np.gradient(t); L=np.array([-.62,-.50,.60]); L/=np.linalg.norm(L); sh=np.clip((-gx*L[0]-gy*L[1]+L[2])/np.sqrt(1+gx*gx+gy*gy),0,None)/L[2]; print('shade',np.percentile(sh,[1,50,99]).round(2))
wr(O+'land.webp',np.dstack([hg,bu,np.clip(sh/2,0,1)]),93)
# ---- colour: haze of the air taken out, a winter afternoon put in
city=c[(bu>.8)&(wa>.1)]; bl=np.percentile(c,.5,axis=(0,1)); g=(c-bl)/(np.median(city,0)-bl)*np.array([.50,.465,.415]); l=g.mean(2,keepdims=True); g=np.clip(l+(g-l)*1.12,0,1); wr(O+'real.webp',g,86); wr(R+'look.png',g,90); print('mean',g.mean((0,1)).round(2))
mer=lambda t: np.degrees(np.log(np.tan(np.pi/4+np.radians(t)/2))); M0,M1=mer(23.64),mer(23.92); P=[((x-90.28)/.24*W,(M1-mer(y))/(M1-M0)*H) for x,y in ((90.4098,23.7092),(90.3772,23.7478),(90.3667,23.8067),(90.4152,23.7926),(90.3985,23.8733))]
at=lambda x,y: float(hg[int(np.clip(y,0,H-1)),int(np.clip(x,0,W-1))]); print('LAND='+json.dumps([[round(at(a[0]+(b[0]-a[0])*t/16,a[1]+(b[1]-a[1])*t/16),3) for t in range(17)] for a,b in zip(P[:-1],P[1:])],separators=(',',':')))
