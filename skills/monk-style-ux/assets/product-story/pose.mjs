export const clamp=(v,lo,hi)=>Math.min(hi,Math.max(lo,v));
export function progress(top,track,stage){
  return clamp(-top/Math.max(1,track-stage),0,1);
}
function ease(n){
  const x=clamp(n,0,1);
  return x*x*(3-2*x);
}
// Evaluate the entire pose from current inputs. No accumulation from previous frames.
export function pose(at,offset=0,reduced=false){
  const t=clamp(at,0,1);
  const separation=reduced?0:ease((t-.21)/.26)*(1-ease((t-.56)/.30));
  return {
    yaw:offset+(reduced?-.32:-.32+2.1*ease(t/.45)-2.48*ease((t-.55)/.45)),
    lift:separation*.69,
    pitch:reduced ? .17 : .17+.17*ease(t/.53)-.19*ease((t-.63)/.37),
    scale:1-separation*.22
  };
}
export function applyPose(nodes,input){
  nodes.root.rotation.set(input.pitch,input.yaw,0,'XYZ');
  nodes.root.scale.setScalar(input.scale);
  nodes.shade.position.y=input.lift;
  nodes.base.position.y=-input.lift;
}

