import { build } from 'esbuild';
import { readFile,writeFile } from 'node:fs/promises';
const result=await build({
  entryPoints:['viewer.mjs'],bundle:true,write:false,format:'iife',
  target:'es2020',loader:{'.glb':'binary'},minify:true,legalComments:'inline'
});
const js=result.outputFiles[0].text.replace(/<\/script/gi,'<\\/script');
const html=await readFile('index.html','utf8');
const license=await readFile('THREE-LICENSE.txt','utf8');
if(!html.includes('<!--BUNDLE-->'))throw Error('Missing bundle slot');
await writeFile('Lumen.html',html.replace('<!--BUNDLE-->',()=>'<script>'+js+'</script>\n<!--\n'+license+'\n-->'));
