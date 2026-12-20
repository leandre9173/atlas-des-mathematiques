// Générateurs de questions numériques. Le générateur aléatoire est injectable pour les tests.
(function(root,factory){
  const api=factory();
  if(typeof module==='object'&&module.exports)module.exports=api;else root.AtlasEntrainement=api;
})(typeof window==='object'?window:globalThis,()=>{
  const m=s=>'$'+s+'$';
  const families=[
    ['fraction','seconde','Arithmétique','Addition de fractions',(n,d)=>{
      const a=n(1,3*d+2),b=n(2,3*d+3),c=n(1,3*d+2),e=n(2,3*d+3);
      return ['Calculer '+m('\\frac{'+a+'}{'+b+'}+\\frac{'+c+'}{'+e+'}')+'.',a/b+c/e,'Le dénominateur commun '+m(b+'\\times '+e)+' convient.',m('\\frac{'+a+'\\times '+e+'}{'+b+'\\times '+e+'}+\\frac{'+c+'\\times '+b+'}{'+e+'\\times '+b+'}=\\frac{'+(a*e+c*b)+'}{'+(b*e)+'}')];
    }],
    ['lineaire','seconde','Algèbre','Équation affine',(n,d)=>{
      const a=n(1,3*d+2),x=n(-4*d,4*d),b=n(-8,8),c=a*x+b;
      return ['Résoudre '+m(a+'x+('+b+')='+c)+'.',x,'Soustraire '+b+' puis diviser par '+a+'.',m(a+'x='+c+'-('+b+')='+(c-b))+', donc '+m('x=\\frac{'+(c-b)+'}{'+a+'}='+x)+'. Vérifier en remplaçant x dans l’équation initiale.'];
    }],
    ['pourcentage','seconde','Algèbre','Évolutions',(n,d)=>{
      const a=n(10,30*d)*10,t=n(1,5*d)*5,sign=n(0,1)?1:-1,r=a*(1+sign*t/100);
      return ['Une valeur de '+a+' subit '+(sign>0?'une hausse':'une baisse')+' de '+t+' %. Quelle est sa valeur finale ?',r,'Le coefficient multiplicateur est '+(1+sign*t/100).toLocaleString('fr-FR')+'.',m(a+'\\times \\frac{'+(100+sign*t)+'}{100}='+String(r.toFixed(8)).replace(/\.?0+$/,''))];
    }],
    ['distance','seconde','Géométrie','Distance dans le plan',(n,d)=>{
      const a=n(1,3*d),b=n(1,3*d);
      return ['Distance entre '+m('(0;0)')+' et '+m('('+a+';'+b+')')+' ?',Math.hypot(a,b),'Les différences de coordonnées sont '+a+' et '+b+'.',m('d=\\sqrt{'+a+'^2+'+b+'^2}=\\sqrt{'+(a*a+b*b)+'}')];
    }],
    ['derivee','premiere','Analyse','Dérivée d’un monôme',(n,d)=>{
      const a=n(1,4),p=n(2,d+3),x=n(1,4);
      return ['Pour '+m('f(x)='+a+'x^{'+p+'}')+', calculer '+m("f'("+x+")")+'.',a*p*x**(p-1),'La dérivée est '+m("f'(x)="+a*p+'x^{'+(p-1)+'}')+'. Substituer l’abscisse.',m("f'("+x+")="+a*p+'\\times '+x+'^{'+(p-1)+'}='+a*p*x**(p-1))];
    }],
    ['suite','premiere','Algèbre','Suite arithmétique',(n,d)=>{
      const u=n(-5*d,5*d),r=n(-4,4),k=n(2,4*d+4);
      return ['Avec '+m('u_0='+u)+' et raison '+m(String(r))+', calculer '+m('u_{'+k+'}')+'.',u+k*r,'Utiliser '+m('u_n=u_0+nr')+'.',m('u_{'+k+'}='+u+'+'+k+'\\times ('+r+')='+(u+k*r))];
    }],
    ['condition','premiere','Probabilités & Statistiques','Probabilité conditionnelle',(n,d)=>{
      const total=n(10,30*d),group=n(2,total),both=n(1,group);
      return ['Sur '+total+' personnes, '+group+' appartiennent à B et '+both+' à A et B. Calculer '+m('P_B(A)')+'.',both/group,'Parmi les '+group+' personnes de B, '+both+' appartiennent aussi à A.',m('P_B(A)=\\frac{'+both+'}{'+group+'}')];
    }],
    ['second-degre','premiere','Algèbre','Valeur au sommet',(n,d)=>{
      const a=n(1,3),h=n(-3*d,3*d),k=n(-5*d,5*d);
      return ['Quel est le minimum de '+m(a+'(x-('+h+'))^2+('+k+')')+' ?',k,'Le carré est positif ou nul et s’annule en '+h+'.',m(a+'(x-('+h+'))^2+('+k+')\\geq '+k)+', avec égalité pour '+m('x='+h)+'.'];
    }],
    ['integrale','terminale','Analyse','Intégrale d’une puissance',(n,d)=>{
      const p=n(1,d+3),b=n(1,4);
      return ['Calculer '+m('\\int_0^{'+b+'}x^{'+p+'}dx')+'.',b**(p+1)/(p+1),'Une primitive est '+m('\\frac{x^{'+(p+1)+'}}{'+(p+1)+'}')+'.',m('\\left[\\frac{x^{'+(p+1)+'}}{'+(p+1)+'}\\right]_0^{'+b+'}=\\frac{'+b**(p+1)+'}{'+(p+1)+'}')];
    }],
    ['binomiale','terminale','Probabilités & Statistiques','Loi binomiale équitable',(n,d)=>{
      const N=n(2,3+d),k=n(0,N);let c=1;for(let i=1;i<=k;i++)c=c*(N-i+1)/i;
      return ['Pour '+m('X\\sim\\mathcal B('+N+',1/2)')+', calculer '+m('P(X='+k+')')+'.',c/2**N,'Il existe '+Math.round(c)+' placements des succès. Chaque suite a une probabilité '+m('1/2^{'+N+'}')+'.',m('P(X='+k+')=\\binom{'+N+'}{'+k+'}\\frac{1}{2^{'+N+'}}=\\frac{'+Math.round(c)+'}{'+2**N+'}')];
    }],
    ['complexe','terminale','Algèbre','Module complexe',(n,d)=>{
      const a=n(-4*d,4*d),b=n(1,4*d);
      return ['Calculer le module de '+m('('+a+')+('+b+')i')+'.',Math.hypot(a,b),'Le module de '+m('a+bi')+' vaut '+m('\\sqrt{a^2+b^2}')+'.',m('\\sqrt{('+a+')^2+('+b+')^2}=\\sqrt{'+(a*a+b*b)+'}')];
    }],
    ['modulo','terminale','Arithmétique','Reste d’une puissance',(n,d)=>{
      const a=n(2,5*d+2),p=n(2,4*d+3),q=n(2,8*d+5);
      let r=1;for(let i=0;i<p;i++)r=r*a%q;
      return ['Quel est le reste de '+m(a+'^{'+p+'}')+' modulo '+q+' ?',r,'Réduire après chaque multiplication par '+a+'.', 'Le reste final après '+p+' multiplications est '+m(String(r))+'.'];
    }],
    ['projection','licence12','Géométrie','Projection sur une direction',(n,d)=>{
      const a=n(1,3*d),b=n(1,3*d),x=n(-4*d,4*d),y=n(-4*d,4*d);
      return ['Pour '+m('u=('+a+','+b+')')+' et '+m('v=('+x+','+y+')')+', calculer le coefficient de '+m('u')+' dans la projection de '+m('v')+'.',(a*x+b*y)/(a*a+b*b),'Le coefficient est '+m('\\frac{v\\cdot u}{u\\cdot u}')+'.',m('\\frac{('+x+')\\times '+a+'+('+y+')\\times '+b+'}{'+a+'^2+'+b+'^2}=\\frac{'+(a*x+b*y)+'}{'+(a*a+b*b)+'}')];
    }],
    ['variance','licence12','Probabilités & Statistiques','Variance de deux valeurs',(n,d)=>{
      const a=n(-3*d,3*d),b=n(-3*d,3*d),mu=(a+b)/2;
      return ['X vaut '+a+' ou '+b+' avec probabilités égales. Calculer sa variance.',(a*a+b*b)/2-mu*mu,'Calculer '+m('E(X^2)-E(X)^2')+'.',m('\\operatorname{Var}(X)=\\frac{('+a+')^2+('+b+')^2}{2}-\\left(\\frac{'+a+'+('+b+')}{2}\\right)^2')];
    }],
    ['determinant','licence12','Algèbre','Déterminant 2 × 2',(n,d)=>{
      const a=n(-3*d,3*d),b=n(-3*d,3*d),c=n(-3*d,3*d),e=n(-3*d,3*d);
      return ['Déterminant de '+m('\\begin{pmatrix}'+a+'&'+b+'\\\\'+c+'&'+e+'\\end{pmatrix}')+' ?',a*e-b*c,'Calculer '+m('ad-bc')+' avec les quatre coefficients.',m('('+a+')('+e+')-('+b+')('+c+')='+(a*e)+'-('+b*c+')='+(a*e-b*c))];
    }],
    ['serie','licence12','Analyse','Somme géométrique finie',(n,d)=>{
      const q=n(2,4),N=n(1,2*d+3);
      return ['Calculer '+m('\\sum_{k=0}^{'+N+'}'+q+'^k')+'.',(q**(N+1)-1)/(q-1),'Utiliser '+m('\\frac{q^{N+1}-1}{q-1}')+'.',m('\\frac{'+q+'^{'+(N+1)+'}-1}{'+q+'-1}='+((q**(N+1)-1)/(q-1)))];
    }],
    ['valuation','licence3','Arithmétique','Valuation d’une puissance',(n,d)=>{
      const p=[2,3,5][n(0,2)],a=n(1,3),k=n(1,3*d);
      return ['Calculer '+m('v_'+p+'(('+p+'^{'+a+'})^{'+k+'})')+'.',a*k,'Les exposants se multiplient : '+a+' × '+k+'.'];
    }],
    ['norme-uniforme','licence3','Analyse','Norme uniforme',(n,d)=>{
      const a=n(1,4*d),p=n(1,5);
      return ['Norme uniforme de '+m('f(x)='+a+'x^{'+p+'}')+' sur '+m('[0;1]')+' ?',a,'La fonction croît sur le segment et atteint '+a+' en 1.'];
    }],
    ['extension','licence3','Algèbre','Degré d’une tour',(n,d)=>{
      const a=n(2,4),b=n(2,3*d+2);
      return ['Une tour d’extensions finies a des degrés '+a+' et '+b+'. Quel est le degré total ?',a*b,'La formule de la tour donne le produit des degrés.'];
    }],
    ['fourier','licence3','Analyse','Énergie d’un polynôme trigonométrique',(n,d)=>{
      const a=n(1,3*d),b=n(1,3*d);
      return ['Pour '+m('f(x)='+a+'\\cos x+'+b+'\\sin x')+', calculer '+m('\\frac1{2\\pi}\\int_{-\\pi}^{\\pi}|f(x)|^2dx')+'.',(a*a+b*b)/2,'Les termes croisés ont une intégrale nulle. Chaque carré trigonométrique a pour moyenne 1/2.'];
    }],
    ['dirac','avance','Analyse','Action d’une distribution',(n,d)=>{
      const a=n(-3*d,3*d),k=n(1,3*d),b=n(-4,4);
      return ['Une fonction test vaut '+m('\\varphi(x)=x^2+('+b+')')+' près de '+a+'. Calculer '+m('\\langle '+k+'\\delta_{'+a+'},\\varphi\\rangle')+'.',k*(a*a+b),'Par définition, l’action vaut '+k+' fois la valeur de la fonction test au point indiqué.'];
    }],
    ['legendre','avance','Arithmétique','Valuation d’une factorielle',(n,d)=>{
      const p=[2,3,5][n(0,2)],N=n(4,8*d+8);let r=0,t=N;while(t>=p){t=Math.floor(t/p);r+=t}
      return ['Calculer '+m('v_'+p+'('+N+'!)')+'.',r,'Additionner les nombres de multiples de '+p+', de ses carrés et des puissances suivantes dans le produit.'];
    }],
    ['bord','avance','Géométrie','Caractéristique d’Euler d’un graphe',(n,d)=>{
      const v=n(3,4*d+3),e=v-1+n(0,Math.min(v,v*(v-1)/2-v+1));
      return ['Un graphe connexe a '+v+' sommets et '+e+' arêtes. Quelle est la dimension de son premier groupe d’homologie sur un corps ?',e-v+1,'Un arbre couvrant utilise '+(v-1)+' arêtes. Les autres engendrent les cycles indépendants.'];
    }],
    ['composition','avance','Logique','Composition et itération',(n,d)=>{
      const a=n(1,3*d),b=n(-4,4),x=n(-4,4);
      return ['Pour '+m('f(t)='+a+'t+('+b+')')+', calculer '+m('f(f('+x+'))')+'.',a*(a*x+b)+b,'Appliquer deux fois la même application.'];
    }]
    ,['rang-application','licence12','Algèbre','Rang d’une application',(n,d)=>{
      const a=n(1,3*d),b=n(1,3*d);
      return ['Quel est le rang de '+m('\\begin{pmatrix}'+a+'&0\\\\0&'+b+'\\end{pmatrix}')+' ?',2,'Les deux coefficients diagonaux sont non nuls.']
    }]
    ,['integrale-impropre','licence12','Analyse','Intégrale impropre',(n,d)=>{
      const p=n(2,3*d+2);
      return ['Calculer '+m('\\int_1^{+\\infty}x^{-'+p+'}dx')+'.',1/(p-1),'Une primitive est '+m('x^{1-'+p+'}/(1-'+p+')')+'. La limite donne '+m('1/'+(p-1))+'.']
    }]
    ,['rayon','licence12','Analyse','Rayon d’une série',(n,d)=>{
      const q=n(2,4*d);
      return ['Quel est le rayon de '+m('\\sum_{n\\geq0}'+q+'^n x^n')+' ?',1/q,'La série géométrique converge pour '+m('|'+q+'x|<1')+'.']
    }]
    ,['quotient','licence3','Algèbre','Dimension d’un quotient',(n,d)=>{
      const a=n(3,5*d),b=n(1,a-1);
      return ['Si '+m('\\dim E='+a)+' et '+m('\\dim F='+b)+' avec '+m('F\\subset E')+', calculer '+m('\\dim(E/F)')+'.',a-b,'Soustraire la dimension du sous-espace.']
    }]
    ,['mesure-intervalle','licence3','Analyse','Mesure de Lebesgue',(n,d)=>{
      const a=n(-4*d,4*d),b=n(1,4*d);
      return ['Quelle est la mesure de Lebesgue de '+m('['+a+','+(a+b)+']')+' ?',b,'La longueur est la différence des bornes.']
    }]
    ,['cauchy-polynome','licence3','Analyse','Valeur au centre',(n,d)=>{
      const a=n(1,4*d),b=n(-4*d,4*d);
      return ['Calculer '+m('f(0)')+' pour '+m('f(z)='+a+'z^2+('+b+')')+'.',b,'Au point zéro, le terme quadratique s’annule.']
    }]
    ,['cycle-groupe','avance','Arithmétique','Ordre dans un groupe cyclique',(n,d)=>{
      const q=n(2,5*d+2),k=n(1,q-1);
      let a=q,b=k;while(b){[a,b]=[b,a%b]}
      return ['Dans '+m('\\mathbb Z/'+q+'\\mathbb Z')+', quel est l’ordre de '+m(String(k))+' ?',q/a,'L’ordre vaut '+m(q+'/\\operatorname{pgcd}('+q+','+k+')')+'.']
    }]
    ,['connexion-plane','avance','Géométrie','Dérivation covariante plane',(n,d)=>{
      const a=n(1,4*d),p=n(2,5);
      return ['Dans le plan euclidien, calculer le coefficient de '+m('\\partial_x')+' dans '+m('\\nabla_{\\partial_x}('+a+'x^{'+p+'}\\partial_x)')+' en '+m('x=1')+'.',a*p,'La connexion usuelle dérive le coefficient, soit '+m(a*p+'x^{'+(p-1)+'}')+'.']
    }]
    ,['valuation-factorielle','avance','Arithmétique','Exposant dans une factorielle',(n,d)=>{
      const N=n(3,10*d);let t=N,r=0;while(t>=2){t=Math.floor(t/2);r+=t}
      return ['Calculer '+m('v_2('+N+'!)')+'.',r,'Additionner les parties entières de '+m(N+'/2^j')+' pour '+m('j\\ge1')+'.']
    }]
    ,['affine-image','seconde','Analyse','Image par une fonction affine',(n,d)=>{
      const a=n(-4*d,4*d),b=n(-8,8),x=n(-5*d,5*d),r=a*x+b;
      return ['Pour '+m('f(x)=('+a+')x+('+b+')')+', calculer '+m('f('+x+')')+'.',r,'Remplacer x par '+x+'.',m('f('+x+')=('+a+')\\times ('+x+')+('+b+')='+r)];
    }]
    ,['trigonometrie','seconde','Géométrie','Hypoténuse d’un triangle rectangle',(n,d)=>{
      const a=3*n(1,d+2),b=4*a/3,r=5*a/3;
      return ['Les côtés de l’angle droit mesurent '+a+' et '+b+' cm. Quelle est la longueur de l’hypoténuse en cm ?',r,'Le théorème de Pythagore donne le carré de l’hypoténuse.',m('c=\\sqrt{'+a+'^2+'+b+'^2}=\\sqrt{'+(a*a+b*b)+'}='+r)];
    }]
    ,['prob-union','seconde','Probabilités & Statistiques','Réunion de deux événements',(n,d)=>{
      const N=20*d,a=n(5,10*d),b=n(5,10*d),c=n(Math.max(0,a+b-N),Math.min(a,b));
      return ['Sur '+N+' issues équiprobables, '+a+' réalisent A, '+b+' réalisent B et '+c+' réalisent les deux. Calculer '+m('P(A\\cup B)')+'.', (a+b-c)/N,'Additionner les effectifs de A et B puis retirer leur intersection comptée deux fois.',m('P(A\\cup B)=\\frac{'+a+'+'+b+'-'+c+'}{'+N+'}=\\frac{'+(a+b-c)+'}{'+N+'}')];
    }]
    ,['geometrique','premiere','Analyse','Suite géométrique',(n,d)=>{
      const u=n(1,5),r=n(2,3),k=n(2,2*d+2),v=u*r**k;
      return ['Avec '+m('u_0='+u)+' et une raison '+m(String(r))+', calculer '+m('u_{'+k+'}')+'.',v,'Chaque pas multiplie le terme par la raison. Utiliser '+m('u_n=u_0q^n')+'.',m('u_{'+k+'}='+u+'\\times '+r+'^{'+k+'}='+v)];
    }]
    ,['racine-second-degre','premiere','Algèbre','Racine d’un trinôme',(n,d)=>{
      const a=n(1,4*d),b=n(1,4*d);
      return ['Résoudre '+m('(x-'+a+')(x+'+b+')=0')+' et donner la plus grande solution.',a,'Un produit est nul si au moins un facteur est nul.',m('x-'+a+'=0\\Rightarrow x='+a+',\\quad x+'+b+'=0\\Rightarrow x=-'+b)];
    }]
    ,['logarithme','terminale','Analyse','Logarithme népérien',(n,d)=>{
      const a=n(1,2*d+2),k=n(1,3*d),v=k*a;
      return ['Calculer '+m('\\ln(e^{'+k+'}\\times e^{'+a+'})')+'.',k+a,'Le produit de puissances de même base additionne les exposants.',m('\\ln(e^{'+(k+a)+'})='+(k+a))];
    }]
    ,['primitive','terminale','Analyse','Primitive avec condition initiale',(n,d)=>{
      const a=n(1,4*d),b=n(-5,5),x=n(1,4),v=a*x*x/2+b;
      return ['Une primitive F de '+m('f(x)='+a+'x')+' vérifie '+m('F(0)='+b)+'. Calculer '+m('F('+x+')')+'.',v,'Une primitive de ax est ax²/2 + C. La condition en zéro fixe C.',m('F('+x+')=\\frac{'+a+'\\times '+x+'^2}{2}+('+b+')='+v)];
    }]
    ,['esperance','premiere','Probabilités & Statistiques','Espérance à deux valeurs',(n,d)=>{
      const a=n(-4*d,4*d),b=n(-4*d,4*d),k=n(1,9),v=(a*k+b*(10-k))/10;
      return ['X vaut '+a+' avec probabilité '+m(k+'/10')+' et '+b+' avec probabilité '+m((10-k)+'/10')+'. Calculer son espérance.',v,'Multiplier chaque valeur par sa probabilité puis additionner.',m('E(X)=('+a+')\\frac{'+k+'}{10}+('+b+')\\frac{'+(10-k)+'}{10}='+v)];
    }]
    ,['valeur-propre','licence12','Algèbre','Valeurs propres diagonales',(n,d)=>{
      const a=n(-4*d,4*d),b=n(-4*d,4*d);
      return ['Quelle est la plus grande valeur propre de '+m('\\begin{pmatrix}'+a+'&0\\\\0&'+b+'\\end{pmatrix}')+' ?',Math.max(a,b),'Pour une matrice diagonale, les coefficients diagonaux sont les valeurs propres.',m('\\max('+a+','+b+')='+Math.max(a,b))];
    }]
  ];
  // Liens pédagogiques vers les chapitres correspondants du catalogue.
  const cours={
    fraction:'seconde-calcul-litteral',lineaire:'seconde-equations',pourcentage:'seconde-proportions',distance:'seconde-repere',
    derivee:'premiere-derivation',suite:'premiere-suites-numeriques',condition:'premiere-conditionnelles','second-degre':'premiere-second-degre',
    integrale:'terminale-integrales',binomiale:'terminale-loi-binomiale',complexe:'terminale-complexes',modulo:'terminale-congruences',
    projection:'licence12-espaces-euclidiens',variance:'licence12-probabilites',determinant:'licence12-applications-lineaires',
    serie:'licence12-suites-series',valuation:'arith-valuations','norme-uniforme':'analyse-uniforme',extension:'licence3-corps-extensions',
    fourier:'licence12-fourier',dirac:'avance-distributions',legendre:'arith-valuations',bord:'avance-homologie',
    composition:'logique-quantificateurs','rang-application':'algebre-rang','integrale-impropre':'licence12-integrales-impropres',
    rayon:'licence12-series-entieres',quotient:'licence3-espaces-quotients','mesure-intervalle':'licence3-mesure',
    'cauchy-polynome':'licence3-holomorphie','cycle-groupe':'licence3-groupes','connexion-plane':'avance-connexions',
    'valuation-factorielle':'arith-valuations','affine-image':'seconde-fonctions-affines','trigonometrie':'seconde-triangles',
    'prob-union':'seconde-probabilites',geometrique:'premiere-suites-numeriques','racine-second-degre':'premiere-second-degre',
    logarithme:'terminale-logarithme',primitive:'terminale-primitives',esperance:'premiere-variables','valeur-propre':'licence12-valeurs-propres'
  };
  const conseils={
    fraction:'Pour additionner deux fractions, écrire chacune avec un dénominateur commun non nul. Additionner les numérateurs puis simplifier si possible.',
    lineaire:'Isoler le terme contenant x en soustrayant la même constante aux deux membres. Diviser ensuite par le coefficient non nul de x.',
    pourcentage:'Transformer le pourcentage en nombre décimal. Une hausse correspond au coefficient 1 + t/100 et une baisse à 1 − t/100.',
    distance:'Dans un repère orthonormé, le carré de la distance vaut la somme des carrés des différences de coordonnées. Prendre la racine positive.',
    derivee:'Appliquer la règle de dérivation d’une puissance, puis remplacer x par la valeur demandée. La dérivée donne la pente locale.',
    suite:'Une suite arithmétique ajoute la même raison à chaque étape. Multiplier la raison par le nombre de pas depuis le terme initial.',
    condition:'Le conditionnement restreint les cas possibles à B. Diviser l’effectif commun à A et B par celui de B, qui est non nul.',
    'second-degre':'Dans la forme a(x − h)² + k avec a positif, le terme carré est positif ou nul. Il s’annule en h, où le minimum vaut k.',
    integrale:'Chercher une primitive de x à la puissance p. Évaluer cette primitive à la borne supérieure puis soustraire sa valeur à la borne inférieure.',
    binomiale:'Compter les choix des positions des succès avec un coefficient binomial. Multiplier ce nombre par la probabilité d’une suite donnée.',
    complexe:'Pour z = a + bi, le module est la distance du point (a,b) à l’origine. Calculer a² + b² puis prendre la racine positive.',
    modulo:'Commencer avec le reste 1. Multiplier par la base et réduire modulo le diviseur à chaque étape. Le dernier reste est compris entre 0 et le diviseur moins 1.',
    projection:'Écrire la projection sous la forme λu. Le résidu v − λu est orthogonal à u, ce qui donne λ = (v·u)/(u·u).',
    variance:'Calculer la moyenne des deux valeurs, puis celle de leurs carrés. Soustraire le carré de la moyenne à la moyenne des carrés.',
    determinant:'Pour une matrice de lignes (a,b) et (c,d), calculer ad puis bc. Le déterminant vaut ad − bc.',
    serie:'Multiplier la somme par la raison q et soustraire la somme initiale. Les termes intermédiaires se simplifient et donnent la formule géométrique.',
    valuation:'La valuation compte le nombre de facteurs p. Dans une puissance de p, l’exposant donne ce nombre et les exposants se multiplient lors d’une puissance de puissance.',
    'norme-uniforme':'La norme uniforme est le supremum de la valeur absolue sur le domaine. Ici la fonction est croissante et positive sur [0,1] : examiner le point 1.',
    extension:'Pour des extensions finies K ⊂ L ⊂ M, multiplier [M:L] par [L:K] pour obtenir [M:K].',
    fourier:'Développer le carré. Sur une période, la moyenne de cos² et de sin² vaut 1/2, et celle de sin cos vaut 0.',
    dirac:'La distribution de Dirac en a évalue la fonction test en a. Multiplier cette valeur par le coefficient de la distribution.',
    legendre:'Compter les multiples de p, puis de p², de p³, et ainsi de suite jusqu’à dépasser N. Additionner ces nombres.',
    bord:'Un arbre couvrant d’un graphe connexe possède V − 1 arêtes. Chaque arête restante ajoute un cycle indépendant. Leur nombre donne la dimension du premier groupe d’homologie.',
    composition:'Calculer d’abord la valeur intérieure f(x). Utiliser ce résultat comme nouvelle entrée de la même fonction.',
    'rang-application':'Les colonnes non nulles de cette matrice diagonale sont indépendantes. Le rang est leur nombre.',
    'integrale-impropre':'Intégrer sur [1,b] avec b fini. Faire ensuite tendre b vers +∞. La condition p > 1 assure la convergence.',
    rayon:'Reconnaître une série géométrique de raison qx. Elle converge lorsque |qx| < 1, ce qui donne le rayon 1/q ici où q est positif.',
    quotient:'Une base du sous-espace peut être complétée en une base de l’espace. Les vecteurs ajoutés donnent une base du quotient, de dimension dim E − dim F.',
    'mesure-intervalle':'La mesure de Lebesgue d’un intervalle est sa longueur. Soustraire la borne inférieure de la borne supérieure.',
    'cauchy-polynome':'Remplacer z par 0 dans le polynôme. Le terme en z² s’annule et il reste le terme constant.',
    'cycle-groupe':'Dans le groupe additif modulo q, l’ordre de k est le plus petit m positif tel que q divise mk. Il vaut q/pgcd(q,k).',
    'connexion-plane':'Dans les coordonnées cartésiennes du plan euclidien, dériver les coefficients du champ. Évaluer ensuite la dérivée en x = 1.',
    'valuation-factorielle':'Compter les facteurs 2 dans chaque entier de 1 à N. La formule de Legendre additionne les parties entières de N/2, N/4, N/8, etc.',
    'affine-image':'Une image se calcule en remplaçant la variable par la valeur donnée, puis en effectuant les opérations.',
    trigonometrie:'Dans un triangle rectangle, le carré de l’hypoténuse est la somme des carrés des deux autres côtés. La longueur est la racine positive.',
    'prob-union':'Additionner les probabilités des deux événements puis retirer celle de leur intersection pour éviter de compter deux fois les mêmes issues.',
    geometrique:'Une suite géométrique multiplie chaque terme par la raison q. Depuis u₀, le terme de rang n vaut u₀qⁿ.',
    'racine-second-degre':'Annuler séparément chaque facteur. Comparer les deux solutions pour sélectionner la plus grande.',
    logarithme:'Additionner les exposants dans le produit des exponentielles. Le logarithme népérien de eᵗ vaut t.',
    primitive:'Intégrer le monôme en augmentant son exposant de 1 et en divisant par ce nouvel exposant. Utiliser la condition initiale pour déterminer la constante.',
    esperance:'L’espérance est la somme des valeurs possibles multipliées par leurs probabilités.',
    'valeur-propre':'Une matrice diagonale multiplie chaque vecteur de la base par le coefficient diagonal correspondant. Comparer ces coefficients.'
  };
  function generate(id,difficulty=1,random=Math.random){
    const f=families.find(x=>x[0]===id);if(!f)throw Error('Famille inconnue');
    const d=Math.min(3,Math.max(1,Math.trunc(difficulty)||1));
    const n=(a,b)=>a+Math.floor(random()*(b-a+1));
    const [question,reponse,solution,calcul]=f[4](n,d);
    return {question,reponse,solution,calcul,conseil:conseils[id],cours:cours[id]};
  }
  return {families:families.map(([id,niveau,theme,titre])=>({id,niveau,theme,titre,cours:cours[id]})),generate};
});
