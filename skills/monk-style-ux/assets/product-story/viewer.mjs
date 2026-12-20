import * as T from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import bytes from './lumen.glb';
import { progress, pose, applyPose } from './pose.mjs';

const byId=id=>document.getElementById(id);
const track=byId('story'), stage=byId('stage'), well=byId('well'), canvas=byId('view');
const motion=matchMedia('(prefers-reduced-motion: reduce)');
const compact=matchMedia('(max-height: 610px), (max-width: 350px)');
const events=new AbortController();
const listen=(target,event,func,passive=false)=>target.addEventListener(event,func,{signal:events.signal,passive});
let renderer, scene, ro, io, frame=0, visible=true, ended=false;
function dispose(){
  if(ended)return;
  ended=true;
  events.abort();ro?.disconnect();io?.disconnect();cancelAnimationFrame(frame);
  const owned=new Set();
  scene?.traverse(n=>{if(n.isMesh){owned.add(n.geometry);owned.add(n.material);}});
  owned.forEach(item=>item.dispose());
  renderer?.dispose();
  track.classList.remove('ready','story');
}
async function start(){
  scene=new T.Scene();
  const gltf=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'');
  scene.add(gltf.scene);
  const named=name=>scene.getObjectByName(name);
  const parts={root:named('Lumen'),base:named('Base'),shade:named('Shade')};
  const enamel=new Set();
  scene.traverse(n=>{if(n.material?.name==='Enamel')enamel.add(n.material);});
  if(!parts.root||!parts.shade||!parts.base||!enamel.size)throw Error('Check the model node and material names');
  const gl=canvas.getContext('webgl2',{alpha:true,antialias:true});
  if(!gl)throw Error('WebGL 2 unavailable');
  renderer=new T.WebGLRenderer({canvas,context:gl,alpha:true,antialias:true});
  const camera=new T.OrthographicCamera(-2,2,2,-2,.1,30);
  camera.position.z=7;
  const key=new T.DirectionalLight(0xfff3e5,2.35), rim=new T.DirectionalLight(0xe2edff,2.8);
  key.position.set(-4,5,3);rim.position.set(2,4,-3);
  scene.add(new T.HemisphereLight(0xfffaff,0xc4b5a3,1.6),key,rim);

  let offset=0, manual=null, drag=null, sizeKey='', previous=-1;
  const toggle=byId('parts');
  const words=['Portable light','Three pieces','Assembled'];
  function draw(){
    frame=0;
    if(ended||!visible||document.hidden)return;
    if(track.classList.contains('story')&&stage.scrollHeight>stage.clientHeight+1){
      track.classList.remove('story');
    }
    const quiet=!track.classList.contains('story');
    const w=well.clientWidth,h=well.clientHeight;
    if(w<1||h<1)return;
    const ratio=Math.min(devicePixelRatio||1,1.65,Math.sqrt(2600000/(w*h)));
    const dims=[w,h,ratio].join('/');
    if(dims!==sizeKey){
      sizeKey=dims;
      renderer.setPixelRatio(ratio);renderer.setSize(w,h,false);
      const half=1.79*Math.max(1,h/w),x=half*w/h;
      Object.assign(camera,{left:-x,right:x,top:half,bottom:-half});
      camera.updateProjectionMatrix();
    }
    const at=quiet?0:progress(track.getBoundingClientRect().top,track.offsetHeight,stage.offsetHeight);
    const p=manual===null?pose(at,offset,quiet):pose(manual ? .5 : 0,offset,false);
    const chapter=manual===null?(at<.34?0:at<.72?1:2):manual?1:0;
    applyPose(parts,p);
    renderer.render(scene,camera);
    if(chapter!==previous){
      previous=chapter;
      byId('chapter').textContent=words[chapter];
      toggle.textContent=chapter===1?'Assemble':'Separate';
    }
    well.style.setProperty('--shadow',String(1-p.lift*.8));
  }
  function update(){if(!ended&&!frame&&visible)frame=requestAnimationFrame(draw);}
  function mode(){
    previous=-1;
    track.classList.toggle('story',!motion.matches&&!compact.matches);
    update();
  }
  function turn(dir){offset+=dir*Math.PI/4;update();}
  listen(byId('left'),'click',()=>turn(-1));
  listen(byId('right'),'click',()=>turn(1));
  listen(toggle,'click',()=>{manual=previous!==1;update();});
  listen(byId('reset'),'click',()=>{manual=null;offset=0;update();});
  for(const b of document.querySelectorAll('[data-color]')){
    listen(b,'click',()=>{
      enamel.forEach(m=>m.color.set(b.dataset.color));
      document.querySelectorAll('[data-color]').forEach(el=>el.setAttribute('aria-pressed',String(el===b)));
      update();
    });
  }
  listen(canvas,'pointerdown',e=>{
    if(!e.isPrimary||e.button!==0)return;
    canvas.setPointerCapture(e.pointerId);
    drag={x:e.clientX,start:offset,id:e.pointerId};
  });
  listen(canvas,'pointermove',e=>{
    if(drag?.id!==e.pointerId)return;
    offset=drag.start+(e.clientX-drag.x)*Math.PI*2/well.clientWidth;
    update();
  });
  for(const ev of ['pointerup','pointercancel','lostpointercapture'])listen(canvas,ev,e=>{if(e.pointerId===drag?.id)drag=null;});
  listen(canvas,'webglcontextlost',()=>{
    const moveFocus=track.contains(document.activeElement);
    dispose();byId('fallbackNote').textContent='3D interrupted. Reload to try again.';
    if(moveFocus)byId('details-link').focus({preventScroll:true});
  });
  listen(window,'pagehide',e=>{if(!e.persisted)dispose();});
  listen(window,'pageshow',update);
  listen(motion,'change',()=>{manual=null;mode();}); listen(compact,'change',mode);
  listen(document,'visibilitychange',update);
  listen(window,'scroll',update,true);listen(window,'resize',mode,true);
  ro=new ResizeObserver(update);ro.observe(well);ro.observe(stage);
  io=new IntersectionObserver(([item])=>{visible=item.isIntersecting;if(visible)update();});
  io.observe(track);
  mode();
  track.classList.add('ready');
  cancelAnimationFrame(frame);draw();
}
start().catch(error=>{
  console.warn('Showing static product study',error);
  dispose();
});
