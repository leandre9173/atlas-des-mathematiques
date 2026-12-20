const test=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const parent=path.resolve(__dirname,'..');
const root=fs.existsSync(path.join(parent,'app.js'))?parent:path.join(parent,'Atlas-publication-github');
const read=f=>fs.readFileSync(path.join(root,f),'utf8');
const html=read('index.html'),ctx=vm.createContext({window:{}});
const files=[...html.matchAll(/<script\b[^>]*\bsrc="(chapitres\/[^"]+)"/g)].map(m=>m[1]);
for(const file of files)vm.runInContext(read(file),ctx,{filename:file});
const chapters=ctx.window.CHAPITRES;
const nouveaux=chapters.filter(c=>c.id.startsWith('analyse-')||[
  'algebre-dualite','algebre-quotients','algebre-reduction','algebre-rang','algebre-spectrale','anneaux-ideaux',
  'arith-valuations','arithmetique-groupes','categories-universelles','complexe-cauchy','fonctionnelle-banach',
  'geo-formes-exterieures','geo-varietes-cartes','groupes-actions','logique-quantificateurs','mesure-mesurabilite',
  'prob-conditionnement','prob-convergences','prob-martingales-discretes','topologie-compacite'
].includes(c.id));
test('Catalogue complet, prérequis et exercices progressifs',()=>{
  assert.equal(nouveaux.length,27);
  assert.deepEqual(require(path.join(root,'tools/valider-catalogue.cjs')).validate(chapters),[]);
  for(const c of nouveaux){
    assert.ok(fs.existsSync(path.join(root,'cours',c.id,'index.html')),c.id);
    assert.equal(c.sections.filter(s=>s.type==='exercice').length,6,c.id);
    for(const d of [1,2,3])assert.equal(c.sections.filter(s=>s.difficulte===d).length,2,c.id);
    for(const type of ['cours','definition','theoreme','demonstration','methode','exemple'])
      assert.ok(c.sections.some(s=>s.type===type),c.id+' '+type);
  }
});
test('Toutes les nouvelles formules sont compilables par KaTeX',()=>{
  const katex=require(path.join(root,'vendor/katex/katex.min.js'));
  const format=require(path.join(root,'format.js'));
  let count=0;const errors=[];
  function tokens(list,id){
    for(const t of list||[]){
      if(t.type==='math'){count++;try{katex.renderToString(t.text,{throwOnError:true,strict:'error'})}catch(e){errors.push(id+' : '+t.text+' : '+e.message)}}
      if(t.children)tokens(t.children,id);
    }
  }
  for(const c of nouveaux)for(const s of c.sections)for(const value of [s.contenu,s.solution].filter(Boolean))
    for(const b of format.blocks(value)){tokens(b.children,c.id);if(b.items)b.items.forEach(i=>tokens(i,c.id))}
  assert.ok(count>200);
  assert.deepEqual(errors,[]);
});
test('Les nouveaux liens des pages statiques et du catalogue existent',()=>{
  for(const c of nouveaux){
    assert.ok(html.includes('href="cours/'+c.id+'/index.html"'),c.id);
    const level=read('niveaux/'+c.niveau+'/index.html');
    assert.ok(level.includes('cours/'+c.id+'/index.html'),c.id);
    const page=read('cours/'+c.id+'/index.html');
    assert.ok(page.includes('Voir la résolution expliquée'),c.id);
    assert.ok(!page.includes('class="block exercice"'),c.id);
  }
});
function boot(saved={}){
  class Element{
    constructor(tag,text=''){this.tag=tag;this.nodes=[];this._text=text;this.dataset={};this.attributes={};this.style={setProperty(k,v){this[k]=v}}}
    append(...n){this.nodes.push(...n)}
    replaceChildren(...n){this.nodes=n;this._text=''}
    setAttribute(k,v){this.attributes[k]=String(v)}
    get textContent(){return this._text+this.nodes.map(n=>n instanceof Element?n.textContent:String(n)).join('')}
    set textContent(v){this._text=String(v??'');this.nodes=[]}
    querySelector(tag){return walk(this).find(n=>n.tag===tag)||null}
    querySelectorAll(tag){return walk(this).filter(n=>n.tag===tag)}
    focus(){this.focused=true}
    scrollIntoView(){}
  }
  function walk(n){return n instanceof Element?[n,...n.nodes.flatMap(walk)]:[]}
  const fixed=Object.fromEntries(['app','themeButton','searchInput','searchForm','skipLink','storageNotice','routeStatus'].map(k=>[k,new Element(k)]));
  const document={documentElement:new Element('html'),getElementById:id=>fixed[id]||walk(fixed.app).find(n=>n.id===id)||null,
    querySelector:()=>new Element('meta'),createElement:t=>new Element(t),createElementNS:(_,t)=>new Element(t),
    createTextNode:t=>new Element('#text',t),addEventListener(){}};
  const events={},location={hash:'#/'},history={state:null,replaceState(s){this.state=s}};
  const window={document,history,matchMedia:()=>({matches:false}),addEventListener:(k,f)=>events[k]=f,scrollTo(){},confirm:()=>true};
  const localStorage={getItem:k=>saved[k]??null,setItem:(k,v)=>saved[k]=v};
  const context=vm.createContext({window,document,location,history,localStorage,console,URL,Blob});
  for(const m of html.matchAll(/<script\b[^>]*\bsrc="([^"]+)"[^>]*>/g)){
    if(m[1].startsWith('vendor/'))continue;
    vm.runInContext(read(m[1]),context,{filename:m[1]});
  }
  return {saved,location,document,nodes:()=>walk(fixed.app),go:hash=>{location.hash=hash;history.state=null;events.hashchange()}};
}
test('Première visite : choix, passage et mémorisation',()=>{
  const a=boot(),find=(state,tag,text)=>state.nodes().find(n=>n.tag===tag&&n.textContent===text);
  assert.ok(find(a,'h2','Quel est votre niveau ?'));
  const select=a.nodes().find(n=>n.tag==='select'&&n.attributes['aria-label']==='Choisir un niveau');
  select.value='licence3';find(a,'button','Enregistrer mon niveau').onclick();
  assert.equal(JSON.parse(a.saved['atlas-profil']),'licence3');
  assert.ok(!find(boot(a.saved),'h2','Quel est votre niveau ?'));
  const b=boot();find(b,'button','Passer cette étape').onclick();
  assert.ok(!find(boot(b.saved),'h2','Quel est votre niveau ?'));
  assert.equal(b.saved['atlas-profil'],undefined);
});
test('Navigation interactive et solutions des nouveaux chapitres',()=>{
  const a=boot();
  for(const c of nouveaux){
    a.go('#/chapitre/'+c.id);
    assert.ok(a.nodes().some(n=>n.tag==='h1'&&n.textContent===c.titre),c.id);
    const summaries=a.nodes().filter(n=>n.tag==='summary'&&n.textContent==='Voir la résolution expliquée');
    assert.ok(summaries.length>=6,c.id);
    assert.ok(!a.nodes().some(n=>n.tag==='button'&&n.textContent==='Voir la solution'),c.id);
    a.go('#/niveau/'+c.niveau);
    assert.ok(a.nodes().some(n=>n.href==='#/chapitre/'+c.id),c.id);
  }
});
test('Recherche depuis l’accueil, suggestions et filtres de résultats',()=>{
  const a=boot(),field=a.nodes().find(n=>n.tag==='input'&&n.placeholder?.includes('dérivée'));
  assert.ok(field);field.value='dérivée';field.oninput();
  assert.ok(a.nodes().some(n=>n.href==='#/chapitre/premiere-derivation'));
  const form=a.nodes().find(n=>n.tag==='form'&&n.className.includes('notion-search-home'));
  form.onsubmit({preventDefault(){}});
  assert.equal(a.location.hash,'#/recherche/d%C3%A9riv%C3%A9e');
  a.go('#/recherche/d%C3%A9riv%C3%A9e');
  const type=a.nodes().find(n=>n.tag==='select'&&n.attributes['aria-label']==='Filtrer par type');
  assert.ok(type);type.value='definition';type.onchange();
  assert.ok(a.nodes().some(n=>n.href?.startsWith('#/chapitre/')&&/Définition/.test(n.textContent)));
});

test('Générateur : choix de niveau, correction et lien vers le cours',()=>{
  const a=boot();a.go('#/entrainement/premiere/derivee');
  const level=a.nodes().find(n=>n.tag==='select'&&n.attributes['aria-label']==='Niveau');
  const family=a.nodes().find(n=>n.tag==='select'&&n.attributes['aria-label']==='Famille de problèmes');
  assert.equal(level.value,'premiere');assert.equal(family.value,'derivee');
  const reveal=a.nodes().find(n=>n.tag==='button'&&n.textContent==='Voir la correction');
  assert.ok(reveal);reveal.onclick();assert.equal(reveal.textContent,'Masquer la correction');
  assert.ok(a.nodes().some(n=>n.href==='#/chapitre/premiere-derivation'));
  const next=a.nodes().find(n=>n.tag==='button'&&n.textContent==='Question suivante');assert.ok(next);next.onclick();
  level.value='licence3';level.onchange();assert.notEqual(family.value,'derivee');
});
