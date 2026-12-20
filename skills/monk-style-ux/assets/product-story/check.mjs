import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { Box3, Vector3 } from 'three';
import { progress, pose, applyPose } from './pose.mjs';
const b=await readFile('lumen.glb');
assert.equal(b.toString('ascii',0,4),'glTF');
assert.equal(b.readUInt32LE(8),b.length);
const {scene}=await new GLTFLoader().parseAsync(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),'');
const find=n=>scene.getObjectByName(n);
const nodes={root:find('Lumen'),base:find('Base'),shade:find('Shade')};
assert.ok(find('Diffuser')&&Object.values(nodes).every(Boolean));
let count=0;
const paints=new Set();
scene.traverse(o=>{if(o.isMesh){count++;if(o.material.name==='Enamel')paints.add(o.material);}});
assert.ok(paints.size&&count>50);
for(const m of paints){
  assert.equal(m.color.getHex(),0xe35729);
  m.color.set('#38558b'); assert.equal(m.color.getHex(),0x38558b);
}
assert.deepEqual([30,0,-300,-600,-750].map(t=>progress(t,1000,400)),[0,0,.5,1,1]);
assert.equal(progress(-8,300,300),1);
assert.deepEqual(pose(0,.4,true),pose(.88,.4,true));
assert.equal(pose(.5).lift,.69);
assert.equal(pose(1).lift,0);
assert.equal(pose(.4,1).yaw,pose(.4).yaw+1);
let max=0;
const box=new Box3();
for(let i=0;i<=40;i++){
  const p=i/40;
  for(let turn=0;turn<8;turn++){
    const input=pose(p,turn*Math.PI/4);
    applyPose(nodes,input);
    scene.updateMatrixWorld(true);
    box.setFromObject(nodes.root,true);
    for(const k of ['x','y'])max=Math.max(max,Math.abs(box.min[k]),Math.abs(box.max[k]));
    const at=nodes.shade.getWorldPosition(new Vector3());
    applyPose(nodes,pose(1-p));
    applyPose(nodes,input);
    assert.ok(at.distanceTo(nodes.shade.getWorldPosition(new Vector3()))<1e-6);
  }
}
assert.ok(max<1.79,'outside camera bounds: '+max);
console.log('PASS',count,'meshes, 328 poses, peak extent',max.toFixed(3),'scroll boundaries, reverse, reduced motion and material change');
