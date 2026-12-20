// Outils pédagogiques sans dépendance. Les dates de révision sont exprimées en millisecondes.
(function(root,factory){
  const api=factory();
  if(typeof module==='object'&&module.exports)module.exports=api;else root.AtlasApprentissage=api;
})(typeof window==='object'?window:globalThis,()=>{
  const jour=86400000,delais=[1,3,7,16,35],competences=['Chercher','Modéliser','Représenter','Raisonner','Calculer','Communiquer'];
  function nombre(input){
    let s=String(input??'').trim().replace(/−/g,'-').replace(/\s/g,'').replace(/,/g,'.');
    if(!s)return null;
    const percent=s.endsWith('%');if(percent)s=s.slice(0,-1);
    const decimal=/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/;
    const parts=s.split('/');
    if(parts.length>2||parts.some(p=>!decimal.test(p)))return null;
    const a=Number(parts[0]),b=parts.length===2?Number(parts[1]):1;
    const value=a/b/(percent?100:1);
    return b!==0&&Number.isFinite(value)?value:null;
  }
  function correct(input,expected,tolerance=1e-8){
    const value=nombre(input);
    return value!==null&&Number.isFinite(expected)&&Math.abs(value-expected)<=Math.max(tolerance,tolerance*Math.abs(expected));
  }
  function planifier(previous,result,indices=0,now=Date.now(),competence=''){
    const old=previous&&Number.isInteger(previous.boite)?Math.min(4,Math.max(0,previous.boite)):0;
    const boite=result==='seul'?Math.min(old+1,4):result==='indices'?old:0;
    const wait=result==='difficile'?1:delais[boite];
    return {boite,prochaine:now+wait*jour,essais:Math.max(0,Number(previous?.essais)||0)+1,
      indices:Math.max(0,Number(previous?.indices)||0)+Math.max(0,Number(indices)||0),resultat:result,
      competence:competences.includes(competence)?competence:competences.includes(previous?.competence)?previous.competence:''};
  }
  function records(raw,validKeys){
    const out={};
    if(!raw||typeof raw!=='object'||Array.isArray(raw))return out;
    for(const [key,r] of Object.entries(raw)){
      if(!validKeys.has(key)||!r||!Number.isInteger(r.boite)||r.boite<0||r.boite>4||
        !Number.isFinite(r.prochaine)||r.prochaine<0)continue;
      out[key]={boite:r.boite,prochaine:r.prochaine,essais:Math.max(0,Number(r.essais)||0),
        indices:Math.max(0,Number(r.indices)||0),resultat:['seul','indices','difficile'].includes(r.resultat)?r.resultat:'difficile',
        competence:competences.includes(r.competence)?r.competence:''};
    }
    return out;
  }
  const normaliser=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  const synonymes={
    'delta':['discriminant','second degre'],'proba':['probabilites','probabilite'],
    'conditionnelle':['conditionnelles','conditionnelle'],'derivee':['derivation','derivee'],
    'geo':['geometrique','geometrie'],'variation':['variations'],'variations':['variation'],
    'expo':['exponentielle'],'ln':['logarithme'],'pgcd':['divisibilite','euclide','bezout'],
    'suite':['suites'],'probas':['probabilites'],'trigo':['trigonometrie'],'integrale':['integration','integrales'],
    'integrales':['integrale','integration']
  };
  function proche(a,b){
    if(a===b||b.includes(a))return true;
    if(a.length<4||b.length<4||Math.abs(a.length-b.length)>1)return false;
    let previous=Array.from({length:b.length+1},(_,i)=>i);
    for(let i=1;i<=a.length;i++){
      const row=[i];
      for(let j=1;j<=b.length;j++)row[j]=Math.min(row[j-1]+1,previous[j]+1,previous[j-1]+(a[i-1]===b[j-1]?0:1));
      previous=row;
    }
    return previous[b.length]<=1;
  }
  const mots=s=>normaliser(s).match(/[a-z0-9]+/g)||[];
  function indexer(chapters,levelNames={}){
    return chapters.map(c=>({id:c.id,niveau:c.niveau,titre:c.titre,theme:c.theme,
      title:mots([c.titre,c.theme,levelNames[c.niveau]||''].join(' ')),
      body:mots(c.sections.map(s=>s.titre+' '+s.contenu+' '+(s.solution||'')).join(' '))}));
  }
  function chercher(index,query,level=''){
    const terms=mots(query);if(!terms.length)return [];
    return index.filter(c=>!level||c.niveau===level).map(c=>{
      let score=0,matched=0;
      for(const term of terms){
        const alternatives=[term,...(synonymes[term]||[])];
        let best=0;
        for(const a of alternatives){
          if(c.title.includes(a)||c.title.join(' ').includes(a))best=Math.max(best,8);
          else if(c.title.some(w=>proche(a,w)))best=Math.max(best,4);
          else if(c.body.includes(a))best=Math.max(best,2);
        }
        if(best){matched++;score+=best}
      }
      return {id:c.id,score,matched,precision:mots(c.titre).length};
    }).filter(x=>x.matched===terms.length).sort((a,b)=>b.score-a.score||a.precision-b.precision).map(x=>x.id);
  }
  const familles=[
    ['somme-fractions','seconde','Fractions',(n)=>{const a=n(1,5),b=n(2,9),c=n(1,5),d=n(2,9);return ['Calculer $\\frac{'+a+'}{'+b+'}+\\frac{'+c+'}{'+d+'}$.',a/b+c/d,'Mettre les fractions au même dénominateur.'] }],
    ['puissances','seconde','Puissances',(n)=>{const a=n(2,5),b=n(1,4),c=n(1,3);return ['Calculer $'+a+'^{'+b+'}\\times '+a+'^{'+c+'}$.',a**(b+c),'Additionner les exposants.'] }],
    ['evolution','seconde','Pourcentages',(n)=>{const a=n(2,20)*20,t=n(1,8)*5,sign=n(0,1)?1:-1;return ['Une valeur de '+a+' '+(sign===1?'augmente':'diminue')+' de '+t+' %. Quelle est sa valeur finale ?',a*(1+sign*t/100),'Multiplier par le coefficient '+(1+sign*t/100).toLocaleString('fr-FR')+'.'] }],
    ['equation','seconde','Équations',(n)=>{const a=n(2,8),x=n(-6,6),b=n(-8,8);return ['Résoudre $'+a+'x+('+b+')='+(a*x+b)+'$.',x,'Isoler le terme en $x$, puis diviser par son coefficient.'] }],
    ['image','seconde','Images de fonctions',(n)=>{const a=n(-4,4),x=n(-5,5),b=n(-6,6);return ['Pour $f(x)=('+a+')x+('+b+')$, calculer $f('+x+')$.',a*x+b,'Remplacer $x$ par la valeur demandée.'] }],
    ['derivee','premiere','Dérivées',(n)=>{const a=n(1,5),p=n(2,5),x=n(-3,3);return ['Pour $f(x)='+a+'x^{'+p+'}$, calculer $f\'('+x+')$.',a*p*x**(p-1),'Dériver le monôme, puis remplacer $x$.'] }],
    ['suite-arith','premiere','Suites arithmétiques',(n)=>{const u=n(-5,9),r=n(-4,4),k=n(2,12);return ['Avec $u_0='+u+'$ et $r='+r+'$, calculer $u_{'+k+'}$.',u+k*r,'Utiliser $u_n=u_0+nr$.'] }],
    ['suite-geo','premiere','Suites géométriques',(n)=>{const u=n(1,5),q=n(2,4),k=n(2,5);return ['Avec $u_0='+u+'$ et $q='+q+'$, calculer $u_{'+k+'}$.',u*q**k,'Multiplier le terme initial par $q^n$.'] }],
    ['second-degre','premiere','Second degré',(n)=>{const a=n(1,5),h=n(-4,4),k=n(-6,6);return ['Quel est le minimum de $'+a+'(x-('+h+'))^2+('+k+')$ sur $\\mathbb R$ ?',k,'Le carré est positif ou nul et s’annule en $x='+h+'$.'] }],
    ['condition','premiere','Probabilités conditionnelles',(n)=>{const a=n(1,9),b=n(a,12);return ['On sait que $P(A)='+a+'/12$ et $P(A\\cap B)='+a+'/'+(b*12)+'$. Calculer $P_A(B)$.',1/b,'Diviser $P(A\\cap B)$ par $P(A)$.'] }],
    ['integrale','terminale','Intégrales',(n)=>{const p=n(1,4),b=n(1,4);return ['Calculer $\\int_0^{'+b+'}x^{'+p+'}\\,dx$.',b**(p+1)/(p+1),'Une primitive est $x^{'+(p+1)+'}/'+(p+1)+'$.'] }],
    ['binomiale','terminale','Loi binomiale',(n)=>{const m=n(2,8),k=n(0,m);let c=1;for(let i=1;i<=k;i++)c=c*(m-i+1)/i;return ['Pour $X\\sim\\mathcal B('+m+',1/2)$, calculer $P(X='+k+')$.',c/2**m,'Compter les placements des succès et multiplier par $1/2^{'+m+'}$.'] }],
    ['logarithme','terminale','Logarithme',(n)=>{const a=n(1,5);return ['Calculer $\\ln(e^{'+a+'})$.',a,'Le logarithme est la fonction réciproque de l’exponentielle.'] }],
    ['complexe','terminale','Complexes · option',(n)=>{const a=n(1,8),b=n(1,8);return ['Calculer le carré du module de $('+a+')+('+b+')i$.',a*a+b*b,'Additionner les carrés des parties réelle et imaginaire.'] }],
    ['valeur-absolue','seconde','Valeur absolue',(n)=>{const x=n(-8,8),a=n(-5,5);return ['Calculer $('+'|'+x+'-('+a+')|$.',Math.abs(x-a),'Calculer la distance entre les deux nombres.'] }],
    ['distance','seconde','Distance',(n)=>{const a=n(1,6),b=n(1,6);return ['Dans un repère orthonormé, calculer le carré de la distance de $(0;0)$ à $('+a+';'+b+')$.',a*a+b*b,'Additionner les carrés des coordonnées.'] }],
    ['affine','seconde','Coefficient directeur',(n)=>{const a=n(-5,5),b=n(-8,8);return ['Quel est le coefficient directeur de $y=('+a+')x+('+b+')$ ?',a,'Dans $y=mx+p$, le coefficient directeur est $m$.'] }],
    ['moyenne','seconde','Moyenne',(n)=>{const a=n(2,12),b=n(2,12),c=n(2,12);return ['Calculer la moyenne de '+a+', '+b+' et '+c+'.',(a+b+c)/3,'Additionner les trois valeurs et diviser par trois.'] }],
    ['proba','seconde','Probabilité simple',(n)=>{const a=n(1,8),b=n(1,8);return ['Une urne contient '+a+' boules rouges et '+b+' bleues. Quelle est la probabilité de tirer une rouge ?',a/(a+b),'Diviser le nombre de boules rouges par le nombre total.'] }],
    ['reste','seconde','Division euclidienne',(n)=>{const a=n(10,99),b=n(2,9);return ['Quel est le reste de la division de '+a+' par '+b+' ?',a%b,'Écrire la division euclidienne avec un reste inférieur au diviseur.'] }],
    ['intervalle','seconde','Milieu d’un intervalle',(n)=>{const a=n(-8,2),b=a+n(2,12);return ['Quel est le milieu de l’intervalle $['+a+';'+b+']$ ?', (a+b)/2,'Additionner les bornes puis diviser par deux.'] }],
    ['discriminant','premiere','Discriminant',(n)=>{const a=n(1,4),b=n(-5,5),c=n(-4,4);return ['Calculer le discriminant de $('+a+')x^2+('+b+')x+('+c+')$.',b*b-4*a*c,'Utiliser $\\Delta=b^2-4ac$.'] }],
    ['suite-geo','premiere','Suite géométrique',(n)=>{const u=n(1,5),q=n(2,4),k=n(2,5);return ['Avec $u_0='+u+'$ et $q='+q+'$, calculer $u_{'+k+'}$.',u*q**k,'Utiliser $u_n=u_0q^n$.'] }],
    ['scalaire','premiere','Produit scalaire',(n)=>{const a=n(-4,4),b=n(-4,4),c=n(-4,4),d=n(-4,4);return ['Dans un repère orthonormé, calculer le produit scalaire de $('+a+';'+b+')$ et $('+c+';'+d+')$.',a*c+b*d,'Multiplier les coordonnées correspondantes puis additionner.'] }],
    ['derivee','premiere','Dérivée en un point',(n)=>{const a=n(1,5),x=n(-4,4);return ['Pour $f(x)=('+a+')x^2$, calculer $f\\prime('+x+')$.',2*a*x,'La dérivée vaut $f\\prime(x)=2ax$.'] }],
    ['condition','premiere','Probabilité conditionnelle',(n)=>{const a=n(1,8),b=n(a,10);return ['Si $P(A)='+b+'/10$ et $P(A\\cap B)='+a+'/10$, calculer $P_A(B)$.',a/b,'Diviser $P(A\\cap B)$ par $P(A)$.'] }],
    ['expo','premiere','Exponentielle',(n)=>{const a=n(-4,4),b=n(-4,4);return ['Résoudre $e^x=e^{'+a+'}e^{'+b+'}$ pour $x$.',a+b,'Le produit vaut $e^{a+b}$ et l’exponentielle est injective.'] }],
    ['primitive','terminale','Primitive et intégrale',(n)=>{const a=n(1,5),b=n(1,4);return ['Calculer $\\int_0^{'+b+'} '+(2*a)+'x\\,dx$.',a*b*b,'Une primitive est $'+a+'x^2$.'] }],
    ['ln','terminale','Logarithme',(n)=>{const a=n(1,6);return ['Calculer $\\ln(e^{'+a+'})$.',a,'Le logarithme et l’exponentielle sont réciproques.'] }],
    ['binom','terminale','Loi binomiale',(n)=>{const p=n(2,5);return ['Si $X\\sim\\mathcal B(2,1/'+p+')$, calculer $P(X=0)$.',(1-1/p)**2,'Calculer la probabilité de deux échecs indépendants.'] }],
    ['limite','terminale','Limite de suite',(n)=>{const a=n(1,8),b=n(-5,5);return ['Calculer $\\lim_{n\\to+\\infty}('+a+'+('+b+')/n)$.',a,'Le terme constant sur $n$ tend vers zéro.'] }],
    ['espace','terminale','Norme dans l’espace',(n)=>{const a=n(1,4),b=n(1,4),c=n(1,4);return ['Dans un repère orthonormé, calculer le carré de la norme de $('+a+';'+b+';'+c+')$.',a*a+b*b+c*c,'Additionner les carrés des trois coordonnées.'] }],
    ['convexite','terminale','Dérivée seconde',(n)=>{const a=n(1,5),x=n(-3,3);return ['Pour $f(x)=('+a+')x^3$, calculer $f\\prime\\prime('+x+')$.',6*a*x,'Dériver deux fois donne $f\\prime\\prime(x)=6ax$.'] }]
  ];
  function tirer(level,count=10,random=Math.random){
    const pool=familles.filter(f=>f[1]===level&&!f[0].includes('complexe'));
    if(!pool.length)return [];
    const result=[];
    while(result.length<count){
      const bag=[...pool];
      for(let i=bag.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[bag[i],bag[j]]=[bag[j],bag[i]]}
      for(const [id,niveau,titre,make] of bag){
        if(result.length>=count)break;
        const n=(a,b)=>a+Math.floor(random()*(b-a+1));
        const [question,reponse,solution]=make(n);
        result.push({id,niveau,titre,question,reponse,solution});
      }
    }
    return result;
  }
  function aleatoire(seed){
    let state=Number(seed)>>>0;
    return ()=>{state=(1664525*state+1013904223)>>>0;return state/4294967296};
  }
  const themes={
    'somme-fractions':['Algèbre','seconde-calcul-litteral'],'puissances':['Arithmétique','seconde-divisibilite'],
    'evolution':['Algèbre','seconde-proportions'],'equation':['Algèbre','seconde-equations'],
    'image':['Analyse','seconde-fonctions-reference'],'affine':['Analyse','seconde-fonctions-affines'],
    'valeur-absolue':['Analyse','seconde-reels-intervalles'],'intervalle':['Analyse','seconde-reels-intervalles'],
    'distance':['Géométrie','seconde-repere'],'moyenne':['Probabilités & Statistiques','seconde-statistiques'],
    'proba':['Probabilités & Statistiques','seconde-probabilites'],'reste':['Arithmétique','seconde-divisibilite'],
    'derivee':['Analyse','premiere-derivation'],'expo':['Analyse','premiere-exponentielle'],
    'suite-arith':['Algèbre','premiere-suites-numeriques'],'suite-geo':['Algèbre','premiere-suites-numeriques'],
    'second-degre':['Algèbre','premiere-second-degre'],'discriminant':['Algèbre','premiere-second-degre'],
    'scalaire':['Géométrie','premiere-produit-scalaire'],'condition':['Probabilités & Statistiques','premiere-conditionnelles'],
    'integrale':['Analyse','terminale-integrales'],'primitive':['Analyse','terminale-primitives'],
    'ln':['Analyse','terminale-logarithme'],'logarithme':['Analyse','terminale-logarithme'],'limite':['Analyse','terminale-suites-limites'],
    'convexite':['Analyse','terminale-convexite'],'binom':['Probabilités & Statistiques','terminale-loi-binomiale'],
    'binomiale':['Probabilités & Statistiques','terminale-loi-binomiale'],'espace':['Géométrie','terminale-espace'],
    'complexe':['Option maths expertes','terminale-complexes']
  };
  function themesNiveau(level){
    return [...new Set(familles.filter(f=>f[1]===level).map(f=>themes[f[0]]?.[0]).filter(Boolean))];
  }
  function tirerTheme(level,theme,count=6,random=Math.random){
    const pool=familles.filter(f=>f[1]===level&&themes[f[0]]?.[0]===theme),out=[];
    if(!pool.length)return out;
    for(let i=0;i<count;i++){
      const [id,niveau,titre,make]=pool[i%pool.length],n=(a,b)=>a+Math.floor(random()*(b-a+1));
      const [question,reponse,solution]=make(n);
      out.push({id,niveau,titre,question,reponse,solution,chapitre:themes[id][1]});
    }
    return out;
  }
  return {jour,delais,competences,nombre,correct,planifier,records,normaliser,indexer,chercher,familles,tirer,aleatoire,themes,themesNiveau,tirerTheme};
});
