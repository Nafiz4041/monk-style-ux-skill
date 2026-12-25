// one file to send: node build.mjs [output.html]
import fs from 'fs'; import path from 'path'; const d=import.meta.dirname, used=new Set();
const pic=n=>{ used.add(n); return 'data:image/webp;base64,'+fs.readFileSync(path.join(d,'img',n+'.webp')).toString('base64'); };
let h=fs.readFileSync(path.join(d,'index.html'),'utf8'); const all=Object.fromEntries(fs.readdirSync(path.join(d,'img')).map(f=>f.replace('.webp','')).map(n=>[n,pic(n)]));
h=h.replace(/url\(img\/(\w+)\.webp\)/g,(m,n)=>`url(${all[n]})`).replace("const I = n => `img/${n}.webp`",()=>`const PICS = ${JSON.stringify(all)}, I = n => PICS[n]`);
const out=process.argv[2]||path.join(d,'Choose.html'); fs.writeFileSync(out,h); console.log(out,(h.length/1e6).toFixed(2)+' MB',used.size+' pictures');
