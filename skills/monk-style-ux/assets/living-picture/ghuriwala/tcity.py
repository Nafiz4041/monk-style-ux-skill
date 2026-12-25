# the roofs of the climb scene, made to repeat, so the map is the same town and has no made-up trees
import sys; sys.path.insert(0,'.')
exec(open('ground.py').read().split('for n,sat,g')[0])
a=rd(R+'aerial2.png'); print(a.shape); a=even(a[:a.shape[0]//8*8,:a.shape[1]//8*8]); a=loop(loop(a,110,0),150,1); l=a@np.array([.3,.6,.1]); a=l[...,None]+(a-l[...,None])*.8; print(a.shape,a.mean((0,1)))
O='raw/new/'; wr(O+'tcity.webp',a,80)
