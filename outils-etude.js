// Évaluations locales et aide guidée, sans service distant.
(function(root,factory){
  const api=factory();
  if(typeof module==='object'&&module.exports)module.exports=api;else root.AtlasEtude=api;
})(typeof window==='object'?window:globalThis,()=>{
  const niveaux=['seconde','premiere','terminale','licence12','licence3','avance'];
  const moyenne=notes=>{
    const valid=notes.filter(n=>Number.isFinite(n.note)&&n.note>=0&&n.note<=20&&Number.isFinite(n.coefficient)&&n.coefficient>0);
    const poids=valid.reduce((s,n)=>s+n.coefficient,0);
    return poids?valid.reduce((s,n)=>s+n.note*n.coefficient,0)/poids:null;
  };
  function composer(engine,niveau,nombre=8,difficulte=2,random=Math.random){
    if(!niveaux.includes(niveau))return [];
    const pool=engine.families.filter(f=>f.niveau===niveau),result=[];
    const taille=Math.min(12,Math.max(4,Math.trunc(nombre)||8));
    while(pool.length && result.length<taille){
      const bag=[...pool];
      for(let i=bag.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[bag[i],bag[j]]=[bag[j],bag[i]]}
      for(const f of bag){
        if(result.length>=taille)break;
        result.push({...engine.generate(f.id,difficulte,random),titre:f.titre,famille:f.id});
      }
    }
    return result;
  }
  function noter(questions,reponses,correct){
    const details=questions.map((q,i)=>correct(reponses[i],q.reponse,0.0001));
    const justes=details.filter(Boolean).length;
    return {details,justes,note:questions.length?20*justes/questions.length:0};
  }
  function notesValides(raw){
    if(!Array.isArray(raw))return [];
    return raw.filter(n=>n&&typeof n.titre==='string'&&n.titre.length<=120&&
      Number.isFinite(n.note)&&n.note>=0&&n.note<=20&&Number.isFinite(n.coefficient)&&n.coefficient>0&&n.coefficient<=20&&
      Number.isFinite(n.date)&&n.date>0).slice(-200).map(({titre,note,coefficient,date,chapitres})=>({
        titre,note,coefficient,date,chapitres:Array.isArray(chapitres)?[...new Set(chapitres.filter(x=>typeof x==='string'&&/^[a-z0-9-]+$/.test(x)))].slice(0,3):[]
      }));
  }
  function composerControle(chapitres,nombre,random=Math.random){
    if(!Array.isArray(chapitres)||!chapitres.length||chapitres.length>3||![3,6,9].includes(nombre))return [];
    const piles=chapitres.map(c=>{
      const items=c.sections.map((s,i)=>({s,i,chapitre:c.id})).filter(x=>x.s.type==='exercice'&&x.s.solution);
      for(let i=items.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[items[i],items[j]]=[items[j],items[i]]}
      return items;
    });
    const questions=[];
    while(questions.length<nombre&&piles.some(p=>p.length))
      for(const pile of piles){if(questions.length===nombre)break;if(pile.length)questions.push(pile.pop())}
    return questions.length===nombre?questions:[];
  }
  function proposerControles(chapitres,notes,dernier='',compris=[],now=Date.now()){
    const vus=new Set(compris),semaine=7*86400000;
    const dates=new Map();
    for(const n of notes)for(const id of n.chapitres||[])dates.set(id,Math.max(dates.get(id)||0,n.date));
    const disponibles=chapitres.filter(c=>c.sections.filter(s=>s.type==='exercice'&&s.solution).length>=3);
    const score=c=>(c.id===dernier?100:0)+(vus.has(c.id)?30:0)+(dates.has(c.id)?0:20)-
      (dates.has(c.id)&&now-dates.get(c.id)<semaine?150:0);
    const sorted=[...disponibles].sort((a,b)=>score(b)-score(a)||a.ordre-b.ordre);
    const result=[],used=new Set();
    for(const c of sorted){
      if(used.has(c.id))continue;
      const group=[c,...sorted.filter(x=>x.id!==c.id&&!used.has(x.id)&&x.niveau===c.niveau&&x.theme===c.theme&&
        !(dates.has(x.id)&&now-dates.get(x.id)<semaine))].slice(0,3);
      group.forEach(x=>used.add(x.id));
      const recent=dates.has(c.id)&&now-dates.get(c.id)<semaine;
      const raison=recent?'Entraînement libre après un contrôle récent':c.id===dernier?'Dernier chapitre consulté':vus.has(c.id)?'Chapitre marqué comme compris':dates.has(c.id)?'Révision après un précédent contrôle':'Pour découvrir un contrôle';
      result.push({niveau:c.niveau,ids:group.map(x=>x.id),raison});
      if(result.length===3)break;
    }
    return result;
  }
  const noteControle=points=>points.length?20*points.reduce((s,n)=>s+n,0)/points.length:0;
  const normal=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  const mots=s=>(normal(s).match(/[a-z0-9]+/g)||[]).filter(w=>w.length>=3&&!['les','des','une','dans','pour','pas','que','comprends','comprendre','avec','est','sur','mon','mes','quoi','comment'].includes(w));
  function chercherAide(chapitres,texte){
    const termes=[...new Set(mots(texte))];if(!termes.length)return [];
    return chapitres.map(c=>{
      const titre=normal(c.titre+' '+c.theme),sections=c.sections.map((s,i)=>({
        i,score:termes.reduce((v,t)=>v+(normal(s.titre).includes(t)?3:normal(s.contenu).includes(t)?1:0),0)
      })).sort((a,b)=>b.score-a.score);
      return {id:c.id,section:sections[0]?.i??0,score:termes.reduce((v,t)=>v+(titre.includes(t)?6:0),0)+(sections[0]?.score||0)};
    }).filter(x=>x.score>0).sort((a,b)=>b.score-a.score).slice(0,5);
  }
  const reperes=[
    [['impropres'], 'Une intégrale impropre mesure une accumulation lorsque la borne est infinie ou que la fonction devient infinie.',
      'Remplacer la borne problématique par une borne finie, calculer l’intégrale puis prendre une limite. Vérifier chaque côté séparément.',
      'Pour intégrer 1/x² de 1 à l’infini, intégrer jusqu’à b donne 1−1/b. La limite vaut 1.'],
    [['series entieres','rayon de convergence'], 'Une série entière additionne des puissances de x autour d’un centre.',
      'Le rayon indique la zone de convergence absolue. On étudie les extrémités séparément.',
      'Pour la somme des xⁿ, le rayon vaut 1. En x=1 les termes valent 1 et la série diverge.'],
    [['quotient'], 'Dans un quotient, on identifie des éléments dont la différence appartient au sous-espace choisi.',
      'Pour comparer deux classes, soustraire leurs représentants et vérifier l’appartenance au sous-espace.',
      'Modulo la droite horizontale, (2,3) et (8,3) représentent la même classe, car leur différence est (6,0).'],
    [['holomorphie','cauchy'], 'Une fonction holomorphe est dérivable au sens complexe en chaque point d’un ouvert.',
      'Pour utiliser la formule de Cauchy, vérifier que la fonction au numérateur est holomorphe sur un voisinage du disque et que le point est à l’intérieur.',
      'Sur le cercle unité orienté positivement, l’intégrale de 1/z vaut 2πi.'],
    [['foncteurs','transformation naturelle'], 'Un foncteur transporte objets et flèches en conservant identités et compositions.',
      'Pour vérifier une transformation naturelle, écrire les deux chemins du carré pour une flèche et comparer leurs résultats.',
      'Pour la transformation identité, les deux chemins donnent simplement l’image de la flèche.'],
    [['connexions','covariante'], 'Une connexion permet de dériver des champs de vecteurs le long d’autres champs.',
      'En coordonnées, dériver les coefficients du champ et ajouter les termes provenant de la connexion.',
      'Dans le plan usuel, dériver x fois le vecteur vertical selon x donne le vecteur vertical.'],
    [['derivee','derivation'], 'La dérivée mesure la vitesse de variation locale. Imagine la pente d’une route à un endroit précis.',
      'Sur un petit déplacement h, comparer f(a+h) et f(a), puis diviser par h. La limite de ce quotient donne la dérivée en a.',
      'Pour f(x)=x² et a=3, le quotient vaut (9+6h+h²−9)/h=6+h. Quand h tend vers 0, la pente vaut 6.'],
    [['integrale','integration','primitive'], 'Une intégrale représente une accumulation, par exemple une distance obtenue à partir d’une vitesse.',
      'Une primitive F vérifie F′=f. Pour une fonction continue, l’intégrale de a à b vaut F(b)−F(a).',
      'Pour f(x)=2x sur [0,3], choisir F(x)=x². La différence vaut 9−0=9.'],
    [['suite','recurrence'], 'Une suite est une liste de valeurs numérotées. Elle peut décrire une quantité à chaque étape.',
      'Une formule explicite donne directement u_n. Une relation de récurrence donne le terme suivant à partir de termes précédents.',
      'Avec u₀=2 et uₙ₊₁=uₙ+3, on obtient 2, 5, 8 puis 11. La formule est uₙ=2+3n.'],
    [['probabilite','conditionnelle','binomiale'], 'Une probabilité mesure la chance d’un événement. Une information nouvelle peut réduire l’ensemble des cas à considérer.',
      'Pour calculer P(B|A), garder seulement les cas de A puis compter ceux où B se produit. Il faut P(A)>0.',
      'Sur 20 élèves, 8 prennent le bus et 3 de ces 8 lisent pendant le trajet. La probabilité de lire sachant que l’élève prend le bus vaut 3/8.'],
    [['matrice','matrices','lineaire'], 'Une matrice organise les coefficients d’une transformation de vecteurs.',
      'Pour appliquer une matrice à un vecteur colonne, multiplier chaque ligne par les coordonnées puis additionner.',
      'La matrice de lignes (2,1) et (0,3) appliquée à (1,2) donne (2×1+1×2,0×1+3×2)=(4,6).'],
    [['limite','convergence'], 'Une limite décrit la valeur dont on s’approche quand une variable évolue.',
      'Pour montrer que uₙ tend vers L, vérifier que la distance |uₙ−L| devient aussi petite que souhaité pour tout rang assez grand.',
      'Pour uₙ=1/n et L=0, demander 1/n<0,01 revient à prendre n>100.'],
    [['topologie','ouvert','compact'], 'La topologie décrit les voisinages et la proximité, même sans mesurer une distance.',
      'Dans un espace métrique, un ensemble est ouvert si chaque point possède une petite boule entièrement contenue dans cet ensemble.',
      'Dans R, pour x dans ]0,1[, choisir r=min(x,1−x)/2. L’intervalle ]x−r,x+r[ reste dans ]0,1[.'],
    [['lebesgue','mesure'], 'Une mesure attribue une taille à des ensembles. L’intégrale de Lebesgue utilise ces tailles pour accumuler des valeurs.',
      'Pour une fonction simple positive prenant des valeurs distinctes aᵢ sur des ensembles disjoints Aᵢ, sommer aᵢ μ(Aᵢ).',
      'Si f vaut 2 sur [0,1] et 3 sur ]1,3], son intégrale vaut 2×1+3×2=8 pour la mesure de Lebesgue.']
  ];
  function repere(texte){const s=normal(texte);return reperes.find(([keys])=>keys.some(k=>s.includes(k)))?.slice(1)||null}
  return {niveaux,moyenne,composer,noter,notesValides,composerControle,proposerControles,noteControle,chercherAide,repere};
});
