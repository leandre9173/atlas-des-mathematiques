// Harmonise les pages de lecture statiques avec les exemples guidés du site.
const fs=require('node:fs');
const path=require('node:path');
const root=path.resolve(__dirname,'..','cours');
for(const dir of fs.readdirSync(root,{withFileTypes:true})){
  if(!dir.isDirectory())continue;
  const file=path.join(root,dir.name,'index.html');
  if(!fs.existsSync(file))continue;
  const original=fs.readFileSync(file,'utf8');
  const updated=original.replace(/(<section\b[^>]*class="block )exercice("[^>]*>)(<h2>)([^<]*)/g,
    (_,a,b,h,title)=>a+'exemple'+b+h+title.replace(/^Exercice\b/i,'Application guidée'))
    .replace(/(<a href="#section-\d+">)Exercice\b/g,'$1Application guidée')
    .replace(/Voir la solution/g,'Voir la résolution expliquée');
  if(updated!==original)fs.writeFileSync(file,updated,'utf8');
}
