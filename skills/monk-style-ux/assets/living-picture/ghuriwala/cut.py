import numpy as np, OpenImageIO as oiio
R='raw/'; O='site/img/'
def rd(p): return oiio.ImageBuf(p).get_pixels(oiio.FLOAT)[...,:3]
def wr(p,a,q=86):
    a=np.ascontiguousarray(np.clip(a,0,1).astype(np.float32)); s=oiio.ImageSpec(a.shape[1],a.shape[0],a.shape[2],oiio.UINT8); s.attribute('Compression','webp:%d'%q)
    if a.shape[2]==4: s.attribute('oiio:UnassociatedAlpha',1)
    b=oiio.ImageBuf(s); b.set_pixels(oiio.ROI(),a); b.write(p); 
def pair(n):
    k=np.vstack([rd(R+n+'k-a.png'),rd(R+n+'k-b.png')]); w=np.vstack([rd(R+n+'w-a.png'),rd(R+n+'w-b.png')])
    al=np.clip(1-(w-k).mean(2),0,1); al=np.where(al<.02,0,np.where(al>.985,1,al)); c=k/np.maximum(al,.02)[...,None]
    return np.dstack([np.clip(c,0,1),al])
def green(n):
    a=np.vstack([rd(R+n+'-a.png'),rd(R+n+'-b.png')]); g=a[...,1]-np.maximum(a[...,0],a[...,2]); al=1-np.clip((g-.06)/.62,0,1); al=np.where(al>.97,1,np.where(al<.05,0,al))
    c=(a-(1-al)[...,None]*np.array([0,.985,0]))/np.maximum(al,.05)[...,None]; c[...,1]=np.minimum(c[...,1],np.maximum(c[...,0],c[...,2])*1.0+.0) ; return np.dstack([np.clip(c,0,1),al])
if __name__=='__main__':
    v=pair('v'); f=pair('f'); np.save(R+'van.npy',v); print('van',v.shape,'girl',f.shape,[int(x) for x in (np.where(f[...,3]>.5)[1].min(),np.where(f[...,3]>.5)[1].max(),np.where(f[...,3]>.5)[0].min(),np.where(f[...,3]>.5)[0].max())])
    wr(O+'girl.webp',f)
    for i in (1,2,3):
        k=green('kite%d'%i); y,x=np.where(k[...,3]>.5); print('kite',i,x.min(),x.max(),y.min(),y.max()); wr(O+'kite%d.webp'%i,k)
    for n in ('roof','night','aerial2','shelf'): wr(O+n.replace('2','')+'.webp',np.vstack([rd(R+n+'-a.png'),rd(R+n+'-b.png')]),84)
    for n in ('street','paper'): wr(O+n+'.webp',rd(R+n+'.png')[:755,:1343],86)
