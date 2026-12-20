// Contenu généré depuis contenus/licence12.txt
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "licence12-edo",
  "niveau": "licence12",
  "theme": "Analyse",
  "titre": "Équations différentielles et facteur intégrant",
  "ordre": 19,
  "prerequis": [
    "terminale-equations-differentielles"
  ],
  "ressources": [
    "exo7-deux",
    "proofwiki",
    "lean",
    "mit-analyse",
    "bibmath-general"
  ],
  "sections": [
    {
      "type": "cours",
      "titre": "À quoi cela sert-il ?",
      "contenu": "Un modèle de température ou de population peut inclure une force extérieure dépendant du temps."
    },
    {
      "type": "definition",
      "titre": "Équation linéaire",
      "contenu": "L’équation $y'+a(x)y=b(x)$ est linéaire en $y$."
    },
    {
      "type": "theoreme",
      "titre": "Facteur intégrant",
      "contenu": "Si $A'=a$, alors $(e^Ay)'=e^A(y'+ay)$."
    },
    {
      "type": "demonstration",
      "titre": "Justification",
      "contenu": "La règle du produit donne $(e^A)'=a e^A$, puis l’identité."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Trouver une primitive $A$\n2. Multiplier par $e^A$\n3. Intégrer\n4. Isoler $y$"
    },
    {
      "type": "exemple",
      "titre": "$y'+y=0$",
      "contenu": "Exemple guidé.",
      "solution": "Multiplier par $e^x$ donne $(e^xy)'=0$, donc $y=Ce^{-x}$."
    },
    {
      "type": "exemple",
      "titre": "$y'+y=1$",
      "contenu": "Exemple guidé.",
      "solution": "Une solution particulière vaut 1. La solution générale est $1+Ce^{-x}$."
    },
    {
      "type": "piege",
      "titre": "Point de vigilance",
      "contenu": "La constante d’intégration se détermine avec la condition initiale."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "difficulte": 1,
      "contenu": "Solution constante de $y'+y=2$ ?",
      "solution": "$y=2$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "difficulte": 1,
      "contenu": "Dérivée de $e^{2x}$ ?",
      "solution": "$2e^{2x}$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "difficulte": 2,
      "contenu": "Résoudre $y'+2y=0$.",
      "solution": "$y=Ce^{-2x}$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "difficulte": 2,
      "contenu": "Résoudre $y'+y=1$, $y(0)=1$.",
      "solution": "$y=1+Ce^{-x}$ et $C=0$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "difficulte": 3,
      "contenu": "Résoudre $y'+2y=4$, $y(0)=1$.",
      "solution": "$y=2+Ce^{-2x}$, puis $C=-1$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "difficulte": 3,
      "contenu": "Résoudre $y'-y=0$, $y(0)=3$.",
      "solution": "$y=3e^x$."
    }
  ]
});
