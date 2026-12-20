// Contenu généré depuis contenus/terminale.txt
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "terminale-projections-espace",
  "niveau": "terminale",
  "theme": "Géométrie",
  "titre": "Orthogonalité et projections dans l’espace",
  "ordre": 28,
  "prerequis": [
    "terminale-espace",
    "premiere-produit-scalaire"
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
      "contenu": "L’ombre d’un point sur un sol horizontal illustre une projection orthogonale sur un plan."
    },
    {
      "type": "definition",
      "titre": "Plan",
      "contenu": "Dans un repère orthonormé, un plan de vecteur normal $(a;b;c)\\ne(0;0;0)$ a une équation $ax+by+cz+d=0$."
    },
    {
      "type": "theoreme",
      "titre": "Projection sur un plan",
      "contenu": "Le projeté de $M$ sur un plan de point $A$ et de normale $\\vec n$ est le point d’intersection du plan avec la droite $M+t\\vec n$."
    },
    {
      "type": "demonstration",
      "titre": "Justification",
      "contenu": "La droite est perpendiculaire au plan car son vecteur directeur est normal. Son intersection est unique puisque $\\vec n\\cdot\\vec n>0$."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Écrire la droite passant par le point et dirigée par la normale\n2. Substituer ses coordonnées dans l’équation du plan\n3. Résoudre puis calculer les coordonnées du projeté"
    },
    {
      "type": "exemple",
      "titre": "Plan horizontal",
      "contenu": "Exemple guidé.",
      "solution": "Sur $z=0$, le projeté de $(2;-1;3)$ est $(2;-1;0)$."
    },
    {
      "type": "exemple",
      "titre": "Plan oblique",
      "contenu": "Exemple guidé.",
      "solution": "Pour $x+y=0$ et $M(2;0;1)$, la droite $(2+t;t;1)$ coupe le plan en $t=-1$. Le projeté est $(1;-1;1)$."
    },
    {
      "type": "piege",
      "titre": "Point de vigilance",
      "contenu": "Un produit scalaire nul donne des directions orthogonales. Deux droites de l’espace peuvent être orthogonales sans être sécantes."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "difficulte": 1,
      "contenu": "Une normale au plan $z=0$ ?",
      "solution": "$(0;0;1)$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "difficulte": 1,
      "contenu": "Projeté de $(1;2;4)$ sur $z=0$ ?",
      "solution": "$(1;2;0)$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "difficulte": 2,
      "contenu": "Normale à $2x-y+z=3$ ?",
      "solution": "$(2;-1;1)$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "difficulte": 2,
      "contenu": "Le point $(1;1;2)$ appartient-il à $x+y-z=0$ ?",
      "solution": "Oui, car $1+1-2=0$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "difficulte": 3,
      "contenu": "Projeté de $(2;0;0)$ sur $x+y+z=0$ ?",
      "solution": "La droite est $(2+t;t;t)$. $2+3t=0$ donne $t=-2/3$, donc $(4/3;-2/3;-2/3)$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "difficulte": 3,
      "contenu": "Distance de $M(1;2;3)$ au plan $z=1$ ?",
      "solution": "Le projeté est $(1;2;1)$, à distance 2 de $M$."
    }
  ]
});
