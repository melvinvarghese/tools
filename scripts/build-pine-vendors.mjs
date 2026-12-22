import { mkdirSync, existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { resolve, dirname, basename } from 'node:path';
import { createRequire } from 'node:module';

// npm install --prefix ./tmp/pine-review --no-save juice@12.2.9 highlight.js@11.13.0 esbuild@0.27.0
// node scripts/build-pine-vendors.mjs
const root = resolve(import.meta.dirname, '..');
const dependencies = resolve(root, 'tmp/pine-review');
const { build } = createRequire(resolve(dependencies,'package.json'))('esbuild');
const out = resolve(root, 'assets/vendor');
mkdirSync(out,{recursive:true});
const langs = ['javascript','typescript','python','json','xml','css','sql','bash'];
const notices = new Map();
const prepare = async (name, contents) => {
  const built=await build({absWorkingDir:dependencies,stdin:{contents,resolveDir:dependencies},
    outfile:resolve(out,name+'.js'),format:'esm',platform:'browser',bundle:true,minify:true,legalComments:'eof',metafile:true,
    banner:{js:'// Bundled dependencies and licensing are documented in pine-licenses.txt.'}});
  for(const input of Object.keys(built.metafile.inputs)){
    let folder=dirname(resolve(dependencies,input));
    while(folder!==dependencies && folder.includes('node_modules')){
      const pkg=resolve(folder,'package.json');
      if(existsSync(pkg)){
        const data=JSON.parse(readFileSync(pkg,'utf8'));
        if(data.name&&data.version){
          const id=data.name+'@'+data.version;
          if(!notices.has(id)){
            const files=readdirSync(folder).filter(f=>/^(licen[sc]e|notice|copying)([.-]|$)/i.test(f));
            notices.set(id,files.length?files.map(f=>basename(f)+'\n'+readFileSync(resolve(folder,f),'utf8')).join('\n\n'):String(data.license||''));
          }
          break;
        }
      }
      folder=dirname(folder);
    }
  }
};
await prepare('juice-client','export { default } from "juice/client";');
await prepare('highlight-languages',
  'import hljs from "highlight.js/lib/core";\n'+
  langs.map((x,i)=>'import l'+i+' from "highlight.js/lib/languages/'+x+'"; hljs.registerLanguage('+JSON.stringify(x)+',l'+i+');').join('\n')+
  '\nexport default hljs;');
writeFileSync(resolve(out,'pine-licenses.txt'),[...notices].sort(([a],[b])=>a.localeCompare(b)).map(([id,notice])=>id+'\n'+notice.trim()).join('\n\n---\n\n')+'\n');
