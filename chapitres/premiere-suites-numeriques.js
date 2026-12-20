// Première générale, spécialité mathématiques.
// Programme : https://www.education.gouv.fr/bo/2026/Hebdo14/MENE2602917A
// Ressources complémentaires consultables depuis le chapitre.
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  id: "premiere-suites-numeriques",
  niveau: "premiere",
  theme: "Algèbre",
  titre: "Les suites numériques",
  ordre: 1,
  prerequis: ["seconde-fonctions-reference"],
  atelier: "suites",
  ressources: ["bo", "eduscol", "exo7", "bibmath", "proofwiki", "wolfram", "mit", "lean"],
  sections: [
    {
      type: "cours",
      titre: "À quoi servent les suites ?",
      contenu: "Tu économises une somme fixe chaque mois. Pour prévoir ton épargne dans un an, tu peux suivre les montants mois après mois. Si une quantité augmente de 5 % chaque année, le mécanisme est différent. Les suites permettent de décrire ces évolutions par étapes, de calculer des valeurs futures et de comparer des modèles."
    },
    {
      type: "definition",
      titre: "Suite numérique",
      contenu: "Une suite réelle associe un réel $u_n$ à chaque entier $n$ à partir d'un indice initial, souvent 0 ou 1. Le nombre $n$ est l'indice, et $u_n$ le terme d'indice $n$. On représente la suite par les points de coordonnées $(n;u_n)$."
    },
    {
      type: "definition",
      titre: "Formule explicite et récurrence",
      contenu: "Une formule explicite donne directement $u_n$ en fonction de $n$, par exemple $u_n=3n+2$. Une définition par récurrence donne un terme initial et une règle pour obtenir les suivants, par exemple $v_0=2$ et $v_{n+1}=3v_n+1$."
    },
    {
      type: "exemple",
      titre: "Calculer les premiers termes",
      contenu: "Pour $u_n=3n+2$, on remplace successivement $n$ par 0, 1 et 2. On obtient $u_0=2$, $u_1=5$ et $u_2=8$.\nPour $v_0=2$ et $v_{n+1}=3v_n+1$, on calcule $v_1=3\\times 2+1=7$, puis $v_2=3\\times 7+1=22$."
    },
    {
      type: "definition",
      titre: "Suite arithmétique",
      contenu: "Une suite est arithmétique de raison $r$ si, pour chaque indice admissible, $u_{n+1}=u_n+r$. La différence $u_{n+1}-u_n$ est constante."
    },
    {
      type: "theoreme",
      titre: "Terme général arithmétique",
      contenu: "Pour une suite arithmétique de raison $r$, on a $u_n=u_p+(n-p)r$ lorsque $n\\geq p$. En particulier, si l'indice initial est 0, $u_n=u_0+nr$."
    },
    {
      type: "demonstration",
      titre: "Pourquoi cette formule ?",
      contenu: "Idée. Entre les indices $p$ et $n$, on ajoute $n-p$ fois la raison.\nOn peut aussi raisonner par récurrence sur $n$ à partir de $p$. Pour $n=p$, la formule donne $u_p$. Si elle est vraie à l'indice $n$, alors $u_{n+1}=u_n+r=u_p+(n+1-p)r$. La formule est donc vraie pour tous les indices $n\\geq p$."
    },
    {
      type: "methode",
      titre: "Reconnaître une suite arithmétique",
      contenu: "Étape 1. Calculer $u_{n+1}$ à partir de l'expression de $u_n$.\nÉtape 2. Former $u_{n+1}-u_n$ et simplifier.\nÉtape 3. Si la différence est constante pour tout indice, identifier la raison $r$.\nÉtape 4. Utiliser le terme initial pour écrire le terme général."
    },
    {
      type: "exemple",
      titre: "Une épargne mensuelle",
      contenu: "Une épargne contient 120 euros au départ. On ajoute 25 euros chaque mois, sans intérêts. Après $n$ mois, $u_n=120+25n$. Après 8 mois, $u_8=120+25\\times 8=320$ euros."
    },
    {
      type: "definition",
      titre: "Suite géométrique",
      contenu: "Une suite est géométrique de raison $q$ si $u_{n+1}=qu_n$ pour chaque indice admissible. Lorsque $u_n\\neq 0$, on peut aussi calculer $q=\\frac{u_{n+1}}{u_n}$."
    },
    {
      type: "theoreme",
      titre: "Terme général géométrique",
      contenu: "Pour une suite géométrique, $u_n=u_pq^{n-p}$ si $n>p$. Pour $n=p$, on retrouve $u_p$. En particulier, pour $n\\geq 1$, $u_n=u_0q^n$."
    },
    {
      type: "demonstration",
      titre: "Justification du terme général géométrique",
      contenu: "Idée. Chaque pas multiplie le terme par $q$.\nPour $n=p+1$, on a $u_{p+1}=u_pq$. Si $u_n=u_pq^{n-p}$, alors $u_{n+1}=qu_n=u_pq^{n+1-p}$. La récurrence établit la formule pour $n>p$, y compris lorsque $q=0$."
    },
    {
      type: "methode",
      titre: "Modéliser une évolution en pourcentage",
      contenu: "Étape 1. Définir la quantité $u_n$ et son unité.\nÉtape 2. Repérer le terme initial.\nÉtape 3. Convertir le taux signé $t$ en coefficient $q=1+\\frac{t}{100}$.\nÉtape 4. Écrire $u_{n+1}=qu_n$ puis le terme général.\nÉtape 5. Vérifier le premier changement et interpréter le résultat."
    },
    {
      type: "exemple",
      titre: "Une baisse de 10 %",
      contenu: "Une quantité vaut 200 au départ et baisse de 10 % à chaque étape. Le coefficient est $q=0{,}9$. Après 3 étapes, $u_3=200\\times 0{,}9^3=145{,}8$."
    },
    {
      type: "definition",
      titre: "Variations",
      contenu: "Une suite est croissante si $u_{n+1}\\geq u_n$ pour tout indice admissible. Elle est décroissante si $u_{n+1}\\leq u_n$. Les variations sont strictes lorsque les inégalités correspondantes sont strictes."
    },
    {
      type: "theoreme",
      titre: "Variations des suites usuelles",
      contenu: "Une suite arithmétique est strictement croissante si $r>0$, strictement décroissante si $r<0$ et constante si $r=0$.\nPour une suite géométrique avec $u_0>0$ et $q>0$, elle est strictement croissante si $q>1$, strictement décroissante si $0<q<1$ et constante si $q=1$."
    },
    {
      type: "demonstration",
      titre: "Signe de la différence",
      contenu: "Dans le cas arithmétique, $u_{n+1}-u_n=r$. Dans le cas géométrique, $u_{n+1}-u_n=(q-1)u_n$. Si $u_0>0$ et $q>0$, tous les termes sont positifs. Le signe de la différence est donc celui de $q-1$."
    },
    {
      type: "methode",
      titre: "Étudier les variations",
      contenu: "Étape 1. Calculer $u_{n+1}-u_n$.\nÉtape 2. Simplifier puis étudier le signe pour tous les indices concernés.\nÉtape 3. Conclure avec la définition des variations.\nÉtape 4. Si le signe change, préciser les indices où le sens de variation change."
    },
    {
      type: "exemple",
      titre: "Une suite qui change de sens",
      contenu: "Pour $u_n=n^2-4n+7$, on trouve $u_{n+1}-u_n=2n-3$. Cette différence est négative pour $n=0$ et $n=1$, puis positive pour $n\\geq 2$. La suite décroît jusqu'à $u_2=3$, puis croît."
    },
    {
      type: "theoreme",
      titre: "Somme arithmétique",
      contenu: "Pour une suite arithmétique et $n\\geq p$, $$\\sum_{k=p}^{n}u_k=(n-p+1)\\frac{u_p+u_n}{2}.$$ En particulier, $1+2+\\cdots+n=\\frac{n(n+1)}{2}$ pour $n\\geq 1$."
    },
    {
      type: "demonstration",
      titre: "Sommer dans les deux sens",
      contenu: "Idée. Les termes placés à égale distance des extrémités ont une somme constante.\nÉcrivons $S=u_p+\\cdots+u_n$ puis la même somme dans l'ordre inverse. En additionnant les deux écritures, chaque colonne vaut $u_p+u_n$. Il y a $n-p+1$ colonnes. Ainsi $2S=(n-p+1)(u_p+u_n)$."
    },
    {
      type: "theoreme",
      titre: "Somme géométrique",
      contenu: "Pour une suite géométrique de raison $q\\neq 1$ et $n\\geq p$, $$\\sum_{k=p}^{n}u_k=u_p\\frac{1-q^{n-p+1}}{1-q}.$$ Si $q=1$, la somme vaut $(n-p+1)u_p$."
    },
    {
      type: "demonstration",
      titre: "Multiplier puis soustraire",
      contenu: "Idée. Multiplier la somme par $q$ décale les termes.\nPour $S=u_p+\\cdots+u_n$, on a $qS=u_{p+1}+\\cdots+u_n+qu_n$ si $n>p$. En soustrayant, $S-qS=u_p-qu_n=u_p(1-q^{n-p+1})$. On divise par $1-q$ si $q\\neq 1$. Pour $n=p$, la formule donne directement $u_p$."
    },
    {
      type: "methode",
      titre: "Calculer une somme",
      contenu: "Étape 1. Identifier les indices extrêmes $p$ et $n$.\nÉtape 2. Compter les $n-p+1$ termes.\nÉtape 3. Identifier la nature et la raison de la suite.\nÉtape 4. Appliquer la formule correspondante, en séparant le cas $q=1$."
    },
    {
      type: "exemple",
      titre: "Additionner des productions",
      contenu: "Une machine produit 10 objets le premier jour et sa production double chaque jour pendant 5 jours. Les productions sont 10, 20, 40, 80 et 160. Le total est $10\\frac{1-2^5}{1-2}=310$ objets."
    },
    {
      type: "cours",
      titre: "Observer une limite",
      contenu: "Pour $u_n=\\frac{1}{n+1}$, les termes se rapprochent de zéro quand l'indice augmente. On dit que la suite tend vers zéro. Pour $v_n=2n$, les termes grandissent sans borne. La suite $w_n=(-1)^n$ alterne entre 1 et −1 et n'a pas de limite. En Première, on explore ces comportements à partir d'exemples."
    },
    {
      type: "methode",
      titre: "Chercher un seuil par un algorithme",
      contenu: "Étape 1. Initialiser l'indice et le terme courant.\nÉtape 2. Comparer le terme au seuil recherché.\nÉtape 3. Tant que le seuil n'est pas dépassé, calculer le terme suivant et augmenter l'indice.\nÉtape 4. Afficher l'indice. Vérifier qu'un dépassement existe ou fixer une limite au nombre d'itérations."
    },
    {
      type: "exemple",
      titre: "Premier dépassement",
      contenu: "Pour $u_0=100$ et $u_{n+1}=1{,}1u_n$, cherchons le premier terme supérieur à 150. Les termes de $u_0$ à $u_5$ valent environ 100, 110, 121, 133,10, 146,41 et 161,05. Le premier dépassement est à l'indice 5."
    },
    {
      type: "piege",
      titre: "Pièges classiques",
      contenu: "Si le premier terme est $u_1$, alors $u_n=u_1+(n-1)r$ dans le cas arithmétique. Le nombre de termes de $u_0$ à $u_n$ est $n+1$. Une hausse de 5 % correspond à un facteur $1{,}05$. Un quotient de termes n'est utilisable que si le dénominateur est non nul. Quelques valeurs ne suffisent pas à prouver une variation pour tous les indices."
    },
    {
      type: "exercice",
      titre: "1. Calcul direct",
      difficulte: 1,
      contenu: "Soit $u_n=4n-1$. Calculer $u_0$, $u_3$ et déterminer la raison.",
      solution: "On obtient $u_0=-1$ et $u_3=11$. Puis $u_{n+1}-u_n=4(n+1)-1-(4n-1)=4$. La suite est arithmétique de raison 4."
    },
    {
      type: "exercice",
      titre: "2. Récurrence géométrique",
      difficulte: 1,
      contenu: "On donne $v_0=3$ et $v_{n+1}=2v_n$. Calculer $v_1$, $v_2$ et $v_n$.",
      solution: "On multiplie chaque terme par 2. Ainsi $v_1=6$ et $v_2=12$. La raison est 2 et $v_n=3\\times 2^n$."
    },
    {
      type: "exercice",
      titre: "3. Rangées de sièges",
      difficulte: 2,
      contenu: "Une salle comporte 15 rangées. La première compte 10 sièges et chaque rangée suivante en compte 4 de plus. Calculer le nombre de sièges de la dernière rangée et le total.",
      solution: "On pose $u_1=10$ et $r=4$. Alors $u_{15}=10+14\\times 4=66$. Le total est $15\\frac{10+66}{2}=570$ sièges."
    },
    {
      type: "exercice",
      titre: "4. Baisse régulière",
      difficulte: 2,
      contenu: "Une quantité vaut 80 au départ et baisse de 15 % à chaque étape. Donner son terme général, calculer sa valeur après 4 étapes et étudier ses variations.",
      solution: "Le coefficient vaut $q=1-0{,}15=0{,}85$. Donc $u_n=80\\times 0{,}85^n$ et $u_4=41{,}7605$. Comme les termes sont positifs et $0<q<1$, la suite est strictement décroissante."
    },
    {
      type: "exercice",
      titre: "5. Comparer deux modèles",
      difficulte: 3,
      contenu: "Deux quantités commencent à 100. La première augmente de 25 par étape, la seconde de 10 % par étape. Écrire les deux termes généraux et chercher le premier indice strictement positif où la seconde dépasse la première.",
      solution: "On a $a_n=100+25n$ et $b_n=100\\times 1{,}1^n$. On compare les valeurs pour chaque entier à partir de 1. À l'indice 17, $a_{17}=525$ et $b_{17}\\approx 505{,}45$. À l'indice 18, $a_{18}=550$ et $b_{18}\\approx 555{,}99$. Pour vérifier le premier dépassement, on parcourt tous les indices de 1 à 18. Le premier indice obtenu est 18."
    },
    {
      type: "exercice",
      titre: "6. Transformer une récurrence",
      difficulte: 3,
      contenu: "On donne $u_0=2$ et $u_{n+1}=\\frac{u_n+6}{2}$. Calculer les deux termes suivants. Montrer que $v_n=6-u_n$ est géométrique, en déduire une expression de $u_n$ et son comportement.",
      solution: "On obtient $u_1=4$ et $u_2=5$. Puis $v_{n+1}=6-\\frac{u_n+6}{2}=\\frac{6-u_n}{2}=\\frac{v_n}{2}$. Comme $v_0=4$, on a $v_n=4\\left(\\frac12\\right)^n$, puis $u_n=6-4\\left(\\frac12\\right)^n$. Les termes augmentent et se rapprochent de 6."
    }
  ]
});
