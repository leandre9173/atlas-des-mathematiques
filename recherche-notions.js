// Recherche locale dans les notions et les sections des cours.
(function(root,factory){
  const api=factory();
  if(typeof module==='object'&&module.exports)module.exports=api;else root.AtlasNotions=api;
})(typeof window==='object'?window:globalThis,()=>{
  const groupes=[
    ['derivee','derivees','derive','derivation','differentiation'],['integrale','integrales','integration'],
    ['probabilite','probabilites','proba','probas'],['discriminant','delta'],
    ['exponentielle','expo'],['logarithme','ln'],['pgcd','bezout'],['trigonometrie','trigo'],
    ['geometrique','geometriques'],['arithmetique','arithmetiques'],['matrice','matrices'],
    ['inverse','inverses','inversible','inversibles','inversion']
  ];
  const normaliser=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  function mots(s){return normaliser(s).replace(/\\[a-z]+/g,' ').match(/[a-z0-9]+/g)||[]}
  const inutiles=new Set(['de','des','du','d','la','le','les','un','une','et','en','sur','a','l','au','aux','the','pour']);
  function termes(s){return [...new Set(mots(s).filter(w=>!inutiles.has(w)))]}
  function proche(a,b){
    if(a===b||b.startsWith(a))return true;
    if(a.length<4||b.length<4||Math.abs(a.length-b.length)>1)return false;
    let i=0,j=0,errors=0;
    while(i<a.length&&j<b.length){
      if(a[i]===b[j]){i++;j++;continue}
      if(++errors>1)return false;
      if(a.length>=b.length)i++;
      if(b.length>=a.length)j++;
    }
    return errors+(a.length-i)+(b.length-j)<=1;
  }
  function extrait(value){
    const s=String(value||'').trim();if(s.length<=240)return s;
    let math=false,cut=0;
    for(let i=0;i<Math.min(s.length,300);i++){
      if(s[i]==='$'&&s[i-1]!=='\\')math=!math;
      if(!math&&/\s/.test(s[i])&&i<=240)cut=i;
    }
    return cut?s.slice(0,cut)+'…':s;
  }
  function indexer(chapters){
    const docs=[];
    for(const c of chapters){
      docs.push({id:c.id,niveau:c.niveau,theme:c.theme,chapitre:c.titre,titre:c.titre,type:'chapitre',
        section:null,corps:c.sections.find(s=>s.type==='cours')?.contenu||c.sections.map(s=>s.titre).join(' '),
        recherche:c.sections.map(s=>[s.titre,s.contenu,s.solution||''].join(' ')).join(' ')});
      c.sections.forEach((s,i)=>{
        if(!['cours','definition','theoreme','methode','exemple'].includes(s.type))return;
        docs.push({id:c.id,niveau:c.niveau,theme:c.theme,chapitre:c.titre,titre:s.titre,type:s.type,
          section:i,corps:s.contenu});
      });
    }
    return docs.map(d=>{
      const nomMots=termes(d.titre),chapMots=termes([d.chapitre,d.id,d.theme].join(' ')),corpsMots=termes(d.recherche||d.corps);
      const racines=words=>new Set(words.filter(w=>w.length>=6).map(w=>w.slice(0,6)));
      return {...d,nomMots,chapMots,nomRacines:racines(nomMots),chapRacines:racines(chapMots),
        corpsRacines:racines(corpsMots),corpsMots:new Set(corpsMots),extrait:extrait(d.corps)};
    });
  }
  function chercher(index,query,filters={}){
    let words=termes(query);if(!words.length)return [];
    const intents={theoreme:'theoreme',definition:'definition',methode:'methode',exemple:'exemple',cours:'cours'};
    const requested=words.find(w=>Object.hasOwn(intents,w));
    if(words.length>1)words=words.filter(w=>!Object.hasOwn(intents,w)&&!['apprendre','comprendre','notion'].includes(w));
    if((!words.length||(words.length===1&&words[0]===requested))&&requested)return index.filter(d=>d.type===intents[requested]&&
      (!filters.niveau||d.niveau===filters.niveau)&&(!filters.theme||d.theme===filters.theme)&&(!filters.type||d.type===filters.type));
    const phrase=normaliser(query).trim();
    return index.filter(d=>(!filters.niveau||d.niveau===filters.niveau)&&
      (!filters.theme||d.theme===filters.theme)&&(!filters.type||d.type===filters.type)).map(d=>{
      let score=0;
      for(const word of words){
        const group=groupes.find(g=>g.includes(word)),alts=group||[word];
        let best=0;
        for(const a of alts){
          const penalty=a===word?0:1;
          if(d.nomMots.includes(a))best=Math.max(best,12-penalty);
          else if(d.chapMots.includes(a))best=Math.max(best,8-penalty);
          else if(d.nomMots.some(w=>proche(a,w)))best=Math.max(best,7-penalty);
          else if(d.chapMots.some(w=>proche(a,w)))best=Math.max(best,5-penalty);
          else if(d.corpsMots.has(a))best=Math.max(best,2-penalty);
          else if(a.length>=6){
            const root=a.slice(0,6);
            if(d.nomRacines.has(root))best=Math.max(best,6-penalty);
            else if(d.chapRacines.has(root))best=Math.max(best,4-penalty);
            else if(d.corpsRacines.has(root))best=Math.max(best,1);
          }
        }
        if(!best)return null;
        score+=best;
      }
      if(normaliser(d.titre)===phrase)score+=16;
      if(requested&&d.type===intents[requested])score+=4;
      if(d.type==='chapitre')score+=2;
      return {doc:d,score};
    }).filter(Boolean).sort((a,b)=>b.score-a.score||a.doc.titre.length-b.doc.titre.length).map(x=>x.doc);
  }
  return {normaliser,indexer,chercher};
});
