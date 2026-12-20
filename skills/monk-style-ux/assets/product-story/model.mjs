// A fictional portable lamp. Up is +Y, front is +Z, units are illustrative.
import * as T from 'three';

export function makeLamp() {
  const root = new T.Group();
  root.name = 'Lumen';
  const coat = new T.MeshStandardMaterial({color:0xe35729, metalness:0.16, roughness:0.38});
  coat.name = 'Enamel';
  const soot = new T.MeshStandardMaterial({color:0x232423, metalness:0.3, roughness:0.4});
  const silver = new T.MeshStandardMaterial({color:0xb6b6ac,metalness:0.52,roughness:0.26});
  const warm = new T.MeshStandardMaterial({color:0xffedbf,emissive:0xffd283,emissiveIntensity:0.48,roughness:0.38});
  function group(name){
    const g=new T.Group();g.name=name;root.add(g);return g;
  }
  const foot=group('Base'),core=group('Diffuser'),top=group('Shade');
  function place(parent, geo, material, x=0,y=0,z=0){
    const mesh=new T.Mesh(geo,material);
    mesh.position.set(x,y,z);parent.add(mesh);return mesh;
  }
  const lathe=(g,p,m)=>place(g,new T.LatheGeometry(p.map(([x,y])=>new T.Vector2(x,y)),80),m);
  lathe(foot,[[0,-1.12],[.65,-1.12],[.71,-1.09],[.71,-1.01],[0,-1.01]],soot);
  lathe(foot,[[0,-1.03],[.71,-1.03],[.76,-1],[.79,-.93],[.79,-.84],[.75,-.79],[.5,-.71],[.46,-.64],[.46,-.56],[.42,-.52],[0,-.52]],coat);
  lathe(foot,[[0,-.57],[.437,-.57],[.446,-.55],[.446,-.51],[0,-.51]],soot);
  const dial=place(foot,new T.CylinderGeometry(.117,.117,.128,32),soot,0,-.898,.79);
  dial.rotation.x=Math.PI/2;
  const rim=place(foot,new T.TorusGeometry(.132,.012,8,40),silver,0,-.898,.767);
  place(foot,new T.BoxGeometry(.014,.048,.007),warm,0,-.838,.855);
  for(const x of [-.25,-.20,-.15])place(foot,new T.SphereGeometry(.011,12,8),warm,x,-.895,Math.sqrt(.79*.79-x*x));
  lathe(core,[[0,-.51],[.383,-.51],[.405,-.485],[.405,.35],[.38,.38],[0,.38]],warm);
  const fluteGeo=new T.CylinderGeometry(.014,.014,.813,6);
  for(let i=0;i<48;i++){
    const t=i*Math.PI/24;
    place(core,fluteGeo,warm,.401*Math.cos(t),-.066,.401*Math.sin(t));
  }
  for(const y of [-.48,.334])lathe(core,[[0,y-.027],[.422,y-.027],[.431,y-.016],[.431,y+.015],[.419,y+.027],[0,y+.027]],silver);
  lathe(top,[[0,.34],[1.087,.34],[1.12,.354],[1.135,.382],[1.132,.418],[1.11,.448],[1.06,.487],[.856,.614],[.61,.733],[.43,.797],[.278,.821],[0,.821]],coat);
  lathe(top,[[0,.322],[1.066,.322],[1.08,.34],[0,.34]],warm);
  lathe(top,[[0,.817],[.2,.817],[.199,.868],[.172,.889],[0,.889]],soot);
  const handle=place(top,new T.TorusGeometry(.266,.031,12,52,Math.PI),silver,0,.831,0);
  handle.rotation.y=.28;
  for(const s of [-1,1])place(top,new T.SphereGeometry(.048,20,14),soot,s*.256,.825,-s*.074);
  return root;
}

