// Run in Node 20+ with the exact Three dependency in package.json.
import {writeFile} from 'node:fs/promises';
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js';
import {makeLamp} from './model.mjs';

if(typeof globalThis.FileReader==='undefined'){
  globalThis.FileReader=class {
    readAsArrayBuffer(blob){
      blob.arrayBuffer().then(result=>{this.result=result;this.onloadend?.()});
    }
  };
}
const bytes=await new GLTFExporter().parseAsync(makeLamp(),{binary:true,trs:true});
await writeFile(new URL('lumen.glb',import.meta.url),new Uint8Array(bytes));
