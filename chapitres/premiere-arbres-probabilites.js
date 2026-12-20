// Contenu généré depuis contenus/premiere.txt
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "premiere-arbres-probabilites",
  "niveau": "premiere",
  "theme": "Probabilités & Statistiques",
  "titre": "Arbres pondérés et probabilités totales",
  "ordre": 23,
  "prerequis": [
    "premiere-conditionnelles"
  ],
  "ressources": [
    "bo",
    "eduscol",
    "sesamath",
    "bibmath-general"
  ],
  "sections": [
    {
      "type": "cours",
      "titre": "À quoi cela sert-il ?",
      "contenu": "Un test peut être positif ou négatif selon l’état d’une personne. Un arbre distingue les étapes et aide à suivre les groupes."
    },
    {
      "type": "definition",
      "titre": "Probabilité conditionnelle",
      "contenu": "Pour $P(A)>0$, $P_A(B)=\\frac{P(A\\cap B)}{P(A)}$."
    },
    {
      "type": "theoreme",
      "titre": "Formule des probabilités totales",
      "contenu": "Si $0<P(A)<1$, alors $P(B)=P(A)P_A(B)+P(\\overline A)P_{\\overline A}(B)$."
    },
    {
      "type": "demonstration",
      "titre": "Justification",
      "contenu": "Les événements $A\\cap B$ et $\\overline A\\cap B$ sont disjoints et leur réunion est $B$. Additionner leurs probabilités puis utiliser la définition conditionnelle donne la formule."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Identifier la première séparation\n2. Multiplier les probabilités le long de chaque chemin utile\n3. Additionner les chemins disjoints"
    },
    {
      "type": "exemple",
      "titre": "Deux urnes",
      "contenu": "Exemple guidé.",
      "solution": "On choisit une urne avec probabilité $\\frac12$. Les chances de rouge sont $\\frac13$ et $\\frac23$. La probabilité de rouge vaut $\\frac12$."
    },
    {
      "type": "exemple",
      "titre": "Retour conditionnel",
      "contenu": "Exemple guidé.",
      "solution": "Si $P(A)=0{,}2$ et $P_A(B)=0{,}6$, alors $P(A\\cap B)=0{,}12$."
    },
    {
      "type": "piege",
      "titre": "Point de vigilance",
      "contenu": "$P_A(B)$ et $P_B(A)$ ont des dénominateurs différents. Un arbre n’implique pas l’indépendance."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "difficulte": 1,
      "contenu": "$P(A)=0{,}4$, $P_A(B)=0{,}5$. Calculer $P(A\\cap B)$.",
      "solution": "$0{,}4\\times0{,}5=0{,}2$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "difficulte": 1,
      "contenu": "Les branches issues d’un nœud totalisent combien ?",
      "solution": "1."
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "difficulte": 2,
      "contenu": "$P(A)=0{,}3$, $P_A(B)=0{,}8$, $P_{\\bar A}(B)=0{,}2$. Calculer $P(B)$.",
      "solution": "$0{,}3\\times0{,}8+0{,}7\\times0{,}2=0{,}38$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "difficulte": 2,
      "contenu": "$P(B)=0{,}5$, $P(A\\cap B)=0{,}15$. Calculer $P_B(A)$.",
      "solution": "$\\frac{0{,}15}{0{,}5}=0{,}3$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "difficulte": 3,
      "contenu": "Deux machines produisent 60 % et 40 % des pièces, avec 2 % et 5 % de défauts. Calculer la probabilité d’un défaut.",
      "solution": "$0{,}6\\times0{,}02+0{,}4\\times0{,}05=0{,}032$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "difficulte": 3,
      "contenu": "Dans la situation précédente, quelle est la probabilité qu’une pièce défectueuse vienne de la seconde machine ?",
      "solution": "$\\frac{0{,}4\\times0{,}05}{0{,}032}=\\frac58$."
    }
  ]
});
