// Contenu généré depuis contenus/terminale.txt
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "terminale-equations-differentielles",
  "niveau": "terminale",
  "theme": "Analyse",
  "titre": "Équations différentielles linéaires simples",
  "ordre": 20,
  "prerequis": [
    "terminale-integrales",
    "premiere-exponentielle"
  ],
  "ressources": [
    "bo-terminale-2019",
    "bo-terminale",
    "eduscol",
    "sesamath",
    "geogebra",
    "bibmath-general"
  ],
  "sections": [
    {
      "type": "cours",
      "titre": "À quoi cela sert-il ?",
      "contenu": "Un modèle d’évolution peut faire dépendre la vitesse de variation de la quantité actuelle."
    },
    {
      "type": "definition",
      "titre": "Solution",
      "contenu": "Une fonction dérivable $y$ résout $y'=ay+b$ si l’égalité est vraie en tout point de l’intervalle."
    },
    {
      "type": "theoreme",
      "titre": "Solutions homogènes",
      "contenu": "Les solutions de $y'=ay$ sont $y(x)=Ce^{ax}$."
    },
    {
      "type": "demonstration",
      "titre": "Justification",
      "contenu": "Pour une solution, dériver $e^{-ax}y(x)$ donne zéro. Cette fonction est donc constante."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Résoudre l’équation homogène\n2. Trouver une solution particulière\n3. Ajouter les deux\n4. Utiliser la condition initiale"
    },
    {
      "type": "exemple",
      "titre": "$y'=2y$, $y(0)=3$",
      "contenu": "Exemple guidé.",
      "solution": "$y=3e^{2x}$."
    },
    {
      "type": "exemple",
      "titre": "$y'=y+1$",
      "contenu": "Exemple guidé.",
      "solution": "Une solution constante est $-1$. Les solutions sont $Ce^x-1$."
    },
    {
      "type": "piege",
      "titre": "Point de vigilance",
      "contenu": "Une solution particulière ne décrit pas toutes les solutions."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "difficulte": 1,
      "contenu": "Solution de $y'=0$ ?",
      "solution": "Toute constante."
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "difficulte": 1,
      "contenu": "$y'=y$, $y(0)=1$ ?",
      "solution": "$e^x$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "difficulte": 2,
      "contenu": "$y'=-2y$, $y(0)=4$ ?",
      "solution": "$4e^{-2x}$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "difficulte": 2,
      "contenu": "$y'=y+2$, solution constante ?",
      "solution": "$-2$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "difficulte": 3,
      "contenu": "$y'=2y+4$, $y(0)=0$ ?",
      "solution": "$y=Ce^{2x}-2$. La condition donne $C=2$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "difficulte": 3,
      "contenu": "Vérifier $y=3e^{-x}+1$ pour $y'=1-y$.",
      "solution": "$y'=-3e^{-x}=1-y$."
    }
  ]
});
