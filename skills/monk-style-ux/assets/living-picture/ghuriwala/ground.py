# Two photographs from straight above -> ground that repeats without a seam. usage: ground.py
import sys; sys.path.insert(0,'.')
from cut import *
def even(a,s=170):                                   # take out slow light changes so the repeat does not show
    h,w=a.shape[:2]; l=a.mean(2)[::8,::8]; k=np.exp(-.5*(np.arange(-60,61)/(s/8))**2); k/=k.sum()
    for ax in (0,1): l=np.apply_along_axis(lambda v:np.convolve(np.pad(v,60,'wrap'),k,'valid'),ax,l)
    l=l.repeat(8,0)[:h].repeat(8,1)[:,:w]; return a*(1-.7*(1-l.mean()/l))[...,None]
def loop(a,m,ax):                                    # fade the far edge into what comes before the near edge
    a=np.moveaxis(a,ax,0); n=a.shape[0]-m; t=np.linspace(0,1,m)[:,None,None]; t=t*t*(3-2*t); o=a[:n].copy(); o[:m]=a[:m]*t+a[n:]*(1-t); return np.moveaxis(o,0,ax)
for n,sat,g in (('tcity',.92,1.0),('tfield',.70,.90)):
    a=np.vstack([rd(R+n+'-a.png'),rd(R+n+'-b.png')]); a=even(a); a=loop(loop(a,96,0),144,1); l=a@np.array([.3,.6,.1]); a=(l[...,None]+(a-l[...,None])*sat)*g; print(n,a.shape); wr(O+n+'.webp',a,80)
