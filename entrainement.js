// Générateurs de questions numériques. Le générateur aléatoire est injectable pour les tests.
(function(root,factory){
  const api=factory();
  if(typeof module==='object'&&module.exports)module.exports=api;else root.AtlasEntrainement=api;
})(typeof window==='object'?window:globalThis,()=>{
  const m=s=>'$'+s+'$';
  const families=[
    ['fraction','seconde','Arithmétique','Addition de fractions',(n,d)=>{
      const a=n(1,3*d+2),b=n(2,3*d+3),c=n(1,3*d+2),e=n(2,3*d+3);
      return ['Calculer '+m('\\frac{'+a+'}{'+b+'}+\\frac{'+c+'}{'+e+'}')+'.',a/b+c/e,'Mettre au même dénominateur donne '+m('\\frac{'+(a*e+c*b)+'}{'+(b*e)+'}')+'.'];
    }],
    ['lineaire','seconde','Algèbre','Équation affine',(n,d)=>{
      const a=n(1,3*d+2),x=n(-4*d,4*d),b=n(-8,8),c=a*x+b;
      return ['Résoudre '+m(a+'x+('+b+')='+c)+'.',x,'Soustraire '+b+' puis diviser par '+a+'.'];
    }],
    ['pourcentage','seconde','Algèbre','Évolutions',(n,d)=>{
      const a=n(10,30*d)*10,t=n(1,5*d)*5,sign=n(0,1)?1:-1,r=a*(1+sign*t/100);
      return ['Une valeur de '+a+' subit '+(sign>0?'une hausse':'une baisse')+' de '+t+' %. Quelle est sa valeur finale ?',r,'Multiplier par '+(1+sign*t/100).toLocaleString('fr-FR')+'.'];
    }],
    ['distance','seconde','Géométrie','Distance dans le plan',(n,d)=>{
      const a=n(1,3*d),b=n(1,3*d);
      return ['Distance entre '+m('(0;0)')+' et '+m('('+a+';'+b+')')+' ?',Math.hypot(a,b),'Appliquer Pythagore : '+m('\\sqrt{'+(a*a+b*b)+'}')+'.'];
    }],
    ['derivee','premiere','Analyse','Dérivée d’un monôme',(n,d)=>{
      const a=n(1,4),p=n(2,d+3),x=n(1,4);
      return ['Pour '+m('f(x)='+a+'x^{'+p+'}')+', calculer '+m("f'("+x+")")+'.',a*p*x**(p-1),'La dérivée est '+m(a*p+'x^{'+(p-1)+'}')+'. Substituer l’abscisse.'];
    }],
    ['suite','premiere','Algèbre','Suite arithmétique',(n,d)=>{
      const u=n(-5*d,5*d),r=n(-4,4),k=n(2,4*d+4);
      return ['Avec '+m('u_0='+u)+' et raison '+m(String(r))+', calculer '+m('u_{'+k+'}')+'.',u+k*r,'Utiliser '+m('u_n=u_0+nr')+'.'];
    }],
    ['condition','premiere','Probabilités & Statistiques','Probabilité conditionnelle',(n,d)=>{
      const total=n(10,30*d),group=n(2,total),both=n(1,group);
      return ['Sur '+total+' personnes, '+group+' appartiennent à B et '+both+' à A et B. Calculer '+m('P_B(A)')+'.',both/group,'Diviser le nombre commun par l’effectif de B : '+m(both+'/'+group)+'.'];
    }],
    ['second-degre','premiere','Algèbre','Valeur au sommet',(n,d)=>{
      const a=n(1,3),h=n(-3*d,3*d),k=n(-5*d,5*d);
      return ['Quel est le minimum de '+m(a+'(x-('+h+'))^2+('+k+')')+' ?',k,'Le carré est positif ou nul et s’annule en '+h+'.'];
    }],
    ['integrale','terminale','Analyse','Intégrale d’une puissance',(n,d)=>{
      const p=n(1,d+3),b=n(1,4);
      return ['Calculer '+m('\\int_0^{'+b+'}x^{'+p+'}dx')+'.',b**(p+1)/(p+1),'Une primitive est '+m('\\frac{x^{'+(p+1)+'}}{'+(p+1)+'}')+'.'];
    }],
    ['binomiale','terminale','Probabilités & Statistiques','Loi binomiale équitable',(n,d)=>{
      const N=n(2,3+d),k=n(0,N);let c=1;for(let i=1;i<=k;i++)c=c*(N-i+1)/i;
      return ['Pour '+m('X\\sim\\mathcal B('+N+',1/2)')+', calculer '+m('P(X='+k+')')+'.',c/2**N,'Il existe '+Math.round(c)+' placements des succès. Chaque suite a une probabilité '+m('1/2^{'+N+'}')+'.'];
    }],
    ['complexe','terminale','Algèbre','Module complexe',(n,d)=>{
      const a=n(-4*d,4*d),b=n(1,4*d);
      return ['Calculer le module de '+m('('+a+')+('+b+')i')+'.',Math.hypot(a,b),'Le module vaut '+m('\\sqrt{'+(a*a)+'+'+(b*b)+'}')+'.'];
    }],
    ['modulo','terminale','Arithmétique','Reste d’une puissance',(n,d)=>{
      const a=n(2,5*d+2),p=n(2,4*d+3),q=n(2,8*d+5);
      let r=1;for(let i=0;i<p;i++)r=r*a%q;
      return ['Quel est le reste de '+m(a+'^{'+p+'}')+' modulo '+q+' ?',r,'Réduire après chaque multiplication par '+a+'.'];
    }],
    ['projection','licence12','Géométrie','Projection sur une direction',(n,d)=>{
      const a=n(1,3*d),b=n(1,3*d),x=n(-4*d,4*d),y=n(-4*d,4*d);
      return ['Pour '+m('u=('+a+','+b+')')+' et '+m('v=('+x+','+y+')')+', calculer le coefficient de '+m('u')+' dans la projection de '+m('v')+'.',(a*x+b*y)/(a*a+b*b),'Le coefficient est '+m('\\frac{v\\cdot u}{u\\cdot u}')+'.'];
    }],
    ['variance','licence12','Probabilités & Statistiques','Variance de deux valeurs',(n,d)=>{
      const a=n(-3*d,3*d),b=n(-3*d,3*d),mu=(a+b)/2;
      return ['X vaut '+a+' ou '+b+' avec probabilités égales. Calculer sa variance.',(a*a+b*b)/2-mu*mu,'Calculer '+m('E(X^2)-E(X)^2')+'.'];
    }],
    ['determinant','licence12','Algèbre','Déterminant 2 × 2',(n,d)=>{
      const a=n(-3*d,3*d),b=n(-3*d,3*d),c=n(-3*d,3*d),e=n(-3*d,3*d);
      return ['Déterminant de '+m('\\begin{pmatrix}'+a+'&'+b+'\\\\'+c+'&'+e+'\\end{pmatrix}')+' ?',a*e-b*c,'Calculer '+m('ad-bc')+' avec les quatre coefficients.'];
    }],
    ['serie','licence12','Analyse','Somme géométrique finie',(n,d)=>{
      const q=n(2,4),N=n(1,2*d+3);
      return ['Calculer '+m('\\sum_{k=0}^{'+N+'}'+q+'^k')+'.',(q**(N+1)-1)/(q-1),'Utiliser '+m('\\frac{q^{N+1}-1}{q-1}')+'.'];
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
  ];
  function generate(id,difficulty=1,random=Math.random){
    const f=families.find(x=>x[0]===id);if(!f)throw Error('Famille inconnue');
    const d=Math.min(3,Math.max(1,Math.trunc(difficulty)||1));
    const n=(a,b)=>a+Math.floor(random()*(b-a+1));
    const [question,reponse,solution]=f[4](n,d);
    return {question,reponse,solution};
  }
  return {families:families.map(([id,niveau,theme,titre])=>({id,niveau,theme,titre})),generate};
});
