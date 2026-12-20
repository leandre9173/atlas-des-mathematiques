// Contenu généré depuis contenus/premiere.txt
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "premiere-variations-composees",
  "niveau": "premiere",
  "theme": "Analyse",
  "titre": "Variations d’une fonction composée",
  "ordre": 21,
  "prerequis": [
    "premiere-derivation",
    "premiere-second-degre"
  ],
  "ressources": [
    "bo",
    "eduscol",
    "sesamath",
    "geogebra",
    "bibmath-general"
  ],
  "sections": [
    {
      "type": "cours",
      "titre": "À quoi cela sert-il ?",
      "contenu": "Une température exprimée en fonction d’une autre mesure peut varier dans le sens opposé si la conversion inverse l’ordre."
    },
    {
      "type": "definition",
      "titre": "Composition",
      "contenu": "Si $u$ prend ses valeurs dans le domaine de $f$, la composée $f\\circ u$ associe à $x$ le nombre $f(u(x))$."
    },
    {
      "type": "theoreme",
      "titre": "Sens de variation",
      "contenu": "Si $u$ est croissante et $f$ décroissante sur l’ensemble des valeurs de $u$, alors $f\\circ u$ est décroissante."
    },
    {
      "type": "demonstration",
      "titre": "Justification",
      "contenu": "Pour $x\\leq y$, on a $u(x)\\leq u(y)$. La décroissance de $f$ donne $f(u(x))\\geq f(u(y))$."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Déterminer le domaine\n2. Étudier les variations de la fonction intérieure\n3. Appliquer le sens de variation extérieur sur les valeurs atteintes"
    },
    {
      "type": "exemple",
      "titre": "Carré d’une expression positive",
      "contenu": "Exemple guidé.",
      "solution": "Sur $[0;2]$, $u(x)=x+1$ croît de 1 à 3. Le carré croît sur les réels positifs, donc $(x+1)^2$ croît."
    },
    {
      "type": "exemple",
      "titre": "Inverse",
      "contenu": "Exemple guidé.",
      "solution": "Sur $]0;+\\infty[$, $u(x)=x+2$ croît et reste positif. Ainsi $\\frac1{x+2}$ décroît."
    },
    {
      "type": "piege",
      "titre": "Point de vigilance",
      "contenu": "Le carré décroît sur les réels négatifs et croît sur les positifs. Repérer le changement de signe avant de conclure."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "difficulte": 1,
      "contenu": "Variations de $1/x$ sur $]0;+\\infty[$ ?",
      "solution": "Décroissante."
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "difficulte": 1,
      "contenu": "Domaine de $\\sqrt{x+2}$ ?",
      "solution": "Il faut $x+2\\geq0$, donc $[-2;+\\infty[$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "difficulte": 2,
      "contenu": "Variations de $(2x+1)^2$ sur $[0;2]$ ?",
      "solution": "L’expression intérieure croît et reste positive. Son carré croît."
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "difficulte": 2,
      "contenu": "Variations de $\\sqrt{4-x}$ sur $[0;4]$ ?",
      "solution": "$4-x$ décroît et la racine croît, donc la composée décroît."
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "difficulte": 3,
      "contenu": "Variations de $(x-3)^2$ sur $\\mathbb R$ ?",
      "solution": "Décroissante jusqu’à 3 puis croissante, selon le signe de $x-3$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "difficulte": 3,
      "contenu": "Variations de $1/(x^2+1)$ sur $[0;+\\infty[$ ?",
      "solution": "Le dénominateur croît et reste positif, donc l’inverse décroît."
    }
  ]
});
