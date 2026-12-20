// Contenu généré depuis contenus/premiere.txt
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "premiere-trigonometrie",
  "niveau": "premiere",
  "theme": "Géométrie",
  "titre": "Trigonométrie sur le cercle",
  "ordre": 13,
  "prerequis": [
    "seconde-triangles"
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
      "contenu": "Le mouvement d’un point sur un cercle permet de décrire des phénomènes périodiques."
    },
    {
      "type": "definition",
      "titre": "Cercle trigonométrique",
      "contenu": "Sur le cercle unité, l’angle orienté $t$ repère le point $(\\cos t;\\sin t)$."
    },
    {
      "type": "theoreme",
      "titre": "Identité fondamentale",
      "contenu": "Pour tout réel $t$, $\\cos^2t+\\sin^2t=1$."
    },
    {
      "type": "demonstration",
      "titre": "Justification",
      "contenu": "Le point appartient au cercle de centre l’origine et de rayon 1. Son équation est $x^2+y^2=1$."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Réduire l’angle modulo $2\\pi$\n2. Repérer le quadrant\n3. Lire les coordonnées et leurs signes"
    },
    {
      "type": "exemple",
      "titre": "Angle $\\pi/3$",
      "contenu": "Exemple guidé.",
      "solution": "Le point a pour coordonnées $(1/2;\\sqrt3/2)$."
    },
    {
      "type": "exemple",
      "titre": "Angle $-\\pi/2$",
      "contenu": "Exemple guidé.",
      "solution": "Le point est $(0;-1)$."
    },
    {
      "type": "piege",
      "titre": "Point de vigilance",
      "contenu": "Les angles de ces formules sont en radians."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "difficulte": 1,
      "contenu": "$\\cos 0$ ?",
      "solution": "1."
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "difficulte": 1,
      "contenu": "$\\sin(\\pi/2)$ ?",
      "solution": "1."
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "difficulte": 2,
      "contenu": "$\\cos(\\pi)$ et $\\sin(\\pi)$ ?",
      "solution": "$-1$ et 0."
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "difficulte": 2,
      "contenu": "$\\sin(5\\pi/6)$ ?",
      "solution": "$1/2$ par symétrie avec $\\pi/6$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "difficulte": 3,
      "contenu": "Résoudre $\\cos t=0$ sur $[0;2\\pi[$.",
      "solution": "$t=\\pi/2$ ou $3\\pi/2$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "difficulte": 3,
      "contenu": "Si $\\cos t=3/5$ et $t$ est dans le premier quadrant, trouver $\\sin t$.",
      "solution": "$\\sin^2t=1-9/25=16/25$. Le signe positif donne $4/5$."
    }
  ]
});
