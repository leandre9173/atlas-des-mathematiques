const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const bank=require('../entrainement.js');
const format=require('../format.js');
const katex=require('../vendor/katex/katex.min.js');
const root=path.resolve(__dirname,'..'),window={};
for(const name of fs.readdirSync(path.join(root,'chapitres'))){
  if(name.endsWith('.js'))vm.runInNewContext(fs.readFileSync(path.join(root,'chapitres',name),'utf8'),{window});
}
test('Chaque notion générée possède un cours et une correction exploitable',()=>{
  const ids=new Set(window.CHAPITRES.map(c=>c.id));
  assert.equal(bank.families.length,42);
  for(const f of bank.families){
    assert.ok(ids.has(f.cours),f.id);
    for(let d=1;d<=3;d++)for(let seed=1;seed<=12;seed++){
      let state=seed;const random=()=>{state=(state*16807)%2147483647;return (state-1)/2147483646};
      const q=bank.generate(f.id,d,random);
      assert.ok(Number.isFinite(q.reponse),f.id);assert.ok(q.conseil&&q.solution&&q.question,f.id);assert.equal(q.cours,f.cours);
      for(const value of [q.question,q.solution,q.calcul,q.conseil].filter(Boolean)){
        for(const block of format.blocks(value))for(const token of block.children||[]){
          if(token.type==='math')assert.doesNotThrow(()=>katex.renderToString(token.text,{throwOnError:true}),f.id);
        }
      }
    }
  }
});
test('Les paramètres et les résultats varient',()=>{
  const a=bank.generate('lineaire',1,()=>0),b=bank.generate('lineaire',1,()=>0.9);
  assert.notEqual(a.question,b.question);assert.ok(a.calcul&&b.calcul);
  assert.throws(()=>bank.generate('inconnue'));
});
