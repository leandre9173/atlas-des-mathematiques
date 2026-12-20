// Repères de lecture du programme français. Les liens sont des suggestions de parcours.
(function(root){
  const niveaux = [
    {id:'seconde', nom:'Seconde', version:'Programme applicable à la rentrée 2026', sources:[
      ['Bulletin officiel · Seconde','https://www.education.gouv.fr/bo/2026/Hebdo14/MENE2602914A']]},
    {id:'premiere', nom:'Première spécialité', version:'Programme applicable à la rentrée 2026', sources:[
      ['Bulletin officiel · Première','https://www.education.gouv.fr/bo/2026/Hebdo14/MENE2602917A']]},
    {id:'terminale', nom:'Terminale spécialité et option', version:'Programme de spécialité de 2019 jusqu’à la rentrée 2027, puis nouveau programme à partir de la rentrée 2027', sources:[
      ['Bulletin officiel · spécialité 2019','https://www.education.gouv.fr/bo/19/Special8/MENE1921246A.htm'],
      ['Bulletin officiel · spécialité 2026','https://www.education.gouv.fr/bo/2026/Hebdo14/MENE2602919A'],
      ['Bulletin officiel · maths expertes','https://www.education.gouv.fr/bo/19/Special8/MENE1921264A.htm']]}
  ];
  niveaux[2].version='Spécialité de 2019 jusqu’à l’année 2026-2027, nouveau programme à partir de la rentrée 2027';
  const parcours = [
    ['seconde','Calcul et nombres réels','seconde-calcul-litteral','seconde-equations','seconde-reels-intervalles','seconde-proportions'],
    ['seconde','Fonctions et variations','seconde-fonctions-reference','seconde-fonctions-variations','seconde-fonctions-affines'],
    ['seconde','Géométrie repérée et vecteurs','seconde-repere','seconde-vecteurs','seconde-droites-coordonnees'],
    ['seconde','Géométrie et trigonométrie','seconde-triangles','seconde-homotheties'],
    ['seconde','Statistiques et probabilités','seconde-statistiques','seconde-donnees-croisees','seconde-probabilites'],
    ['seconde','Arithmétique et raisonnement','seconde-divisibilite','seconde-logique'],
    ['seconde','Algorithmique et programmation','seconde-programmation-boucles'],
    ['premiere','Second degré','premiere-second-degre','premiere-polynomes-variations'],
    ['premiere','Suites numériques','premiere-suites-numeriques','premiere-suites-recursives'],
    ['premiere','Dérivation et variations','premiere-derivation','premiere-variations-composees','premiere-variations-derivee'],
    ['premiere','Exponentielle et trigonométrie','premiere-exponentielle','premiere-trigonometrie'],
    ['premiere','Produit scalaire','premiere-produit-scalaire'],
    ['premiere','Probabilités et statistiques','premiere-conditionnelles','premiere-arbres-probabilites','premiere-variables','premiere-statistique-variables'],
    ['premiere','Algorithmique et raisonnement','premiere-algorithmique'],
    ['terminale','Limites et continuité','terminale-limites','terminale-continuite-tvi','terminale-exponentielle-limites','terminale-dichotomie'],
    ['terminale','Suites et récurrence','terminale-suites-limites','terminale-recurrence'],
    ['terminale','Logarithme, dérivation et convexité','terminale-logarithme','terminale-convexite'],
    ['terminale','Primitives, intégrales et équations différentielles','terminale-primitives','terminale-integrales','terminale-equations-differentielles'],
    ['terminale','Géométrie dans l’espace','terminale-espace','terminale-projections-espace'],
    ['terminale','Dénombrement et probabilités','terminale-denombrement','terminale-bernoulli','terminale-loi-binomiale','terminale-concentration'],
    ['terminale','Logique et démonstration','terminale-logique'],
    ['terminale','Option maths expertes · nombres complexes','terminale-complexes'],
    ['terminale','Option maths expertes · arithmétique','terminale-congruences'],
    ['terminale','Option maths expertes · matrices et graphes','terminale-matrices']
  ];
  // Chaque choix correct est désigné par son indice, à partir de zéro.
  const diagnostics={
    seconde:[
      ['Résoudre $3x-5=7$.',['$x=4$','$x=2$','$x=12$'],0,'Ajouter 5 puis diviser par 3 donne $x=4$.','seconde-equations'],
      ['Quelle est l’image de $-3$ par $f(x)=x^2$ ?',['$-9$','$9$','$-6$'],1,'Le carré de $-3$ vaut 9.','seconde-fonctions-reference'],
      ['Quel vecteur relie $A(1;2)$ à $B(4;-1)$ ?',['$(3;-3)$','$(5;1)$','$(-3;3)$'],0,'Soustraire les coordonnées de $A$ à celles de $B$.','seconde-vecteurs'],
      ['Une quantité de 80 augmente de 25 %. Quelle valeur obtient-on ?',['85','100','105'],1,'Le coefficient multiplicateur est $1{,}25$, donc $80\\times1{,}25=100$.','seconde-proportions'],
      ['Une urne contient 3 boules rouges et 7 bleues. Quelle est la probabilité de tirer une rouge au hasard ?',['$3/7$','$3/10$','$7/10$'],1,'Il y a 3 issues favorables sur 10 équiprobables.','seconde-probabilites'],
      ['Résoudre $|x-2|\\leq1$.',['$[1;3]$','$[-1;1]$','$]1;3[$'],0,'La distance à 2 est au plus 1, donc $1\\leq x\\leq3$.','seconde-reels-intervalles']
    ],
    premiere:[
      ['Les racines de $x^2-5x+6$ sont-elles 2 et 3 ?',['Oui','Non'],0,'La factorisation est $(x-2)(x-3)$.','premiere-second-degre'],
      ['Quelle est la dérivée de $x^3$ ?',['$3x^2$','$x^2$','$3x$'],0,'La dérivée de $x^n$ vaut $nx^{n-1}$ pour $n$ entier positif.','premiere-derivation'],
      ['Une suite géométrique vérifie $u_0=2$ et $q=3$. Que vaut $u_2$ ?',['6','18','12'],1,'On multiplie deux fois par 3, donc $u_2=2\\times3^2=18$.','premiere-suites-numeriques'],
      ['Quelle égalité est vraie ?',['$e^{a+b}=e^a e^b$','$e^{a+b}=e^a+e^b$','$e^0=0$'],0,'Une somme dans l’exposant correspond à un produit.','premiere-exponentielle'],
      ['Si $P(A)=0{,}4$ et $P_A(B)=0{,}5$, que vaut $P(A\\cap B)$ ?',['0,9','0,2','0,1'],1,'On multiplie $P(A)$ par $P_A(B)$.','premiere-conditionnelles'],
      ['Le produit scalaire de $(1;2)$ et $(2;-1)$ dans un repère orthonormé vaut…',['0','4','3'],0,'Le calcul donne $1\\times2+2\\times(-1)=0$.','premiere-produit-scalaire']
    ],
    terminale:[
      ['Quelle est la limite de $1/x$ quand $x$ tend vers $+\infty$ ?',['1','0','$+\infty$'],1,'La valeur devient arbitrairement proche de zéro.','terminale-limites'],
      ['Pour $x>0$, quelle est la dérivée de $\\ln x$ ?',['$1/x$','$x$','$e^x$'],0,'La dérivée du logarithme népérien vaut $1/x$.','terminale-logarithme'],
      ['Quelle est la valeur de $\\int_0^1 2x\\,dx$ ?',['2','1','$1/2$'],1,'Une primitive est $x^2$. La différence vaut $1-0=1$.','terminale-integrales'],
      ['Si $X$ suit une loi binomiale de paramètres 2 et $1/2$, quelle est $P(X=1)$ ?',['$1/4$','$1/2$','$3/4$'],1,'Deux chemins ont un seul succès, chacun de probabilité $1/4$.','terminale-loi-binomiale'],
      ['Le plan $x+2y-z=0$ admet quelle normale ?',['$(1;2;-1)$','$(0;2;1)$','$(1;0;0)$'],0,'Les coefficients de $x,y,z$ donnent une normale.','terminale-espace'],
      ['Si $f$ est continue sur $[0;2]$, $f(0)=-1$ et $f(2)=3$, que garantit le théorème des valeurs intermédiaires ?',['Un unique zéro','Au moins un zéro','Deux zéros'],1,'La valeur zéro est comprise entre les valeurs aux bornes.','terminale-continuite-tvi']
    ]
  };
  // Identifiants internes stables des repères. Les libellés synthétisent les thèmes du BO.
  const codes={
    'Calcul et nombres réels':'S-CAL','Fonctions et variations':'S-FON',
    'Géométrie repérée et vecteurs':'S-VEC','Géométrie et trigonométrie':'S-GEO',
    'Statistiques et probabilités':'S-PRO','Arithmétique et raisonnement':'S-ARI',
    'Algorithmique et programmation':'S-ALGOP',
    'Second degré':'P-SEG','Suites numériques':'P-SUI','Dérivation et variations':'P-DER',
    'Exponentielle et trigonométrie':'P-EXP','Produit scalaire':'P-PS',
    'Probabilités et statistiques':'P-PRO','Algorithmique et raisonnement':'P-ALGOP',
    'Limites et continuité':'T-LIM','Suites et récurrence':'T-SUI',
    'Logarithme, dérivation et convexité':'T-DER','Primitives, intégrales et équations différentielles':'T-INT',
    'Géométrie dans l’espace':'T-GEO','Dénombrement et probabilités':'T-PRO',
    'Logique et démonstration':'T-LOG','Option maths expertes · nombres complexes':'TE-CPL',
    'Option maths expertes · arithmétique':'TE-ARI','Option maths expertes · matrices et graphes':'TE-MAT'
  };
  const reperes=parcours.map(([niveau,libelle,...chapitres])=>({
    id:codes[libelle],niveau,libelle,chapitres,option:libelle.startsWith('Option')
  }));
  // Pistes de lecture facultatives, regroupées par thème.
  const approfondissements={
    'Algèbre':['licence12-gauss','licence3-groupes','avance-modules'],
    'Analyse':['licence12-suites-series','licence12-integration','licence3-lebesgue'],
    'Géométrie':['licence12-espaces-euclidiens','licence3-formes-quadratiques','avance-varietes'],
    'Probabilités & Statistiques':['licence12-probabilites','licence3-probabilites','avance-martingales'],
    'Arithmétique':['licence12-euclide','licence3-arithmetique','avance-nombres'],
    'Logique':['licence12-recurrence','licence3-logique','avance-categories']
  };
  const api={niveaux,parcours,diagnostics,reperes,approfondissements};
  if(typeof module==='object' && module.exports)module.exports=api;else root.AtlasProgramme=api;
})(typeof window==='object'?window:globalThis);
