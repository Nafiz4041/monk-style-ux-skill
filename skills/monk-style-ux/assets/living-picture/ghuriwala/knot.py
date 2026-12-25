# the close-up of the kite's own knot, its red matched to the red of the kite so one can become the other
import sys; sys.path.insert(0,'.')
from cut import *
a=np.vstack([rd(R+'knot-a.png'),rd(R+'knot-b.png')]); k=np.asarray(oiio.ImageBuf(O+'kite1.webp').get_pixels(oiio.FLOAT))[176:324,400:624,:3]
red=lambda c: (c[...,0]>c[...,1]*2.2)&(c[...,0]>.3); mk,ma=k[red(k)].mean(0),a[red(a)].mean(0); print('kite red',mk.round(3),'photo red',ma.round(3)); w=np.clip((a[...,0]/np.maximum(a[...,1],.02)-1.9)/1.2,0,1)[...,None]
b=a*(1-w)+(mk+(a-ma)*.92)*w; g=k[~red(k)].mean(0); h=a[~red(a)].mean(0); print('stick',g.round(3),h.round(3)); b=np.clip(b,0,1); wr(O+'knot.webp',b,84); print(b.shape)
