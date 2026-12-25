# The map for people who do not run the moving version: NASA's Dhaka straight from above, rivers and roads cut in. usage: still.py site/img
import sys; sys.path.insert(0,'.')
from cut import *
I=sys.argv[1].rstrip('/')+'/'; up=lambda a,H,W: a[(np.arange(H)*a.shape[0]//H)][:,(np.arange(W)*a.shape[1]//W)]
H,W=1306,1024; k=up(rd(I+'real.webp'),H,W); L=up(rd(I+'land.webp'),H,W); q=lambda n: up(rd(I+n+'.webp'),H,W)[...,:1]; s=lambda a,b,x: (lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
k=k*(.35+.65*L[...,2:3]*2); r=1-s(.50,.56,q('road')); k=k*(1-.45*r)+np.array([.74,.70,.64])*.45*r; w=1-s(.46,.54,q('water')); k=k*(1-w)+np.array([.14,.22,.24])*w; wr(I+'map.webp',k,80); print(k.shape)
