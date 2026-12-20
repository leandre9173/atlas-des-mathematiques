const test=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const ctx=vm.createContext({window:{}});
for(const m of html.matchAll(/<script\b[^>]*\bsrc="(chapitres\/[^"]+)"/g))
  vm.runInContext(fs.readFileSync(path.join(root,m[1]),'utf8'),ctx,{filename:m[1]});
const search=require('../recherche-notions.js'),index=search.indexer(ctx.window.CHAPITRES);
test('Les notions usuelles apparaissent parmi les premiers résultats',()=>{
  const cases=[
    ['dérivée','premiere-derivation'],['derivee','premiere-derivation'],['derivve','premiere-derivation'],
    ['delta','premiere-second-degre'],['probabilités conditionnelles','premiere-conditionnelles'],
    ['intégration de Lebesgue','licence3-lebesgue'],['matrice','licence12-applications-lineaires'],
    ['topologie','licence3-topologie'],['Cauchy','analyse-cauchy'],['Bézout','licence12-euclide'],
    ['suites géométriques','premiere-suites-numeriques'],['Pythagore','seconde-triangles'],
    ['valeurs propres','licence12-valeurs-propres'],['logarithme','terminale-logarithme'],
    ['convergence uniforme','analyse-uniforme'],['groupe','licence3-groupes'],
    ['équation différentielle','terminale-equations-differentielles'],['loi binomiale','terminale-loi-binomiale'],
    ['orthogonalité','terminale-espace'],['dénombrement','terminale-denombrement'],
    ['continuité','terminale-continuite-tvi'],['théorème de Pythagore','seconde-triangles'],
    ['théorème de Bayes','prob-conditionnement'],['matrice inverse','licence12-applications-lineaires']
  ];
  for(const [query,id] of cases){
    const first=search.chercher(index,query).slice(0,5);
    assert.ok(first.some(d=>d.id===id),query+' : '+first.map(d=>d.id).join(', '));
  }
});
test('Filtres, sections et recherches vides',()=>{
  const found=search.chercher(index,'matrice',{niveau:'licence12',theme:'Algèbre',type:'definition'});
  assert.ok(found.length);
  for(const d of found){assert.equal(d.niveau,'licence12');assert.equal(d.theme,'Algèbre');assert.equal(d.type,'definition');assert.ok(Number.isInteger(d.section))}
  assert.deepEqual(search.chercher(index,'   '),[]);
  assert.deepEqual(search.chercher(index,'zzzzzzzzzz'),[]);
  assert.ok(index.every(d=>d.section===null||Number.isInteger(d.section)));
});
