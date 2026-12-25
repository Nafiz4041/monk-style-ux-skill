// one file you can double-click: node build.mjs  ->  Ghuriwala.html
import fs from 'fs'; const d='site/', r=f=>fs.readFileSync(d+f,'utf8'), js=r('app.js'), keys=[...js.match(/const LOAD = (\[.*?\]);/s)[1].matchAll(/\['(\w+)'/g)].map(m=>m[1]);
const page=r('index.html'), pics=Object.fromEntries(keys.filter(k=>!page.includes(`data-k="${k}"`)).map(k=>[k,'data:image/webp;base64,'+fs.readFileSync(d+`img/${k}.webp`).toString('base64')]));
let h=page.replace(/src="img\/(\w+)\.webp" data-copy/g,'data-copy').replace(/src="img\/(\w+)\.webp"/g,(m,k)=>`src="data:image/webp;base64,${fs.readFileSync(d+`img/${k}.webp`).toString('base64')}"`).replace('<link rel="stylesheet" href="style.css">',()=>`<style>\n${r('style.css')}</style>`).replace('<script src="app.js"></script>',()=>`<script>window.PICS=${JSON.stringify(pics)}</script>\n<script>\n${js}</script>`);
fs.writeFileSync('Ghuriwala.html',h); console.log((h.length/1e6).toFixed(2)+' MB',keys.length+' pictures');
