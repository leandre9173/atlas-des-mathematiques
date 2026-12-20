// Contenu généré depuis contenus/avance.txt
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "avance-courbes-algebriques",
  "niveau": "avance",
  "theme": "Géométrie",
  "titre": "Courbes algébriques et singularités",
  "ordre": 19,
  "prerequis": [
    "avance-varietes",
    "licence3-anneaux"
  ],
  "ressources": [
    "exo7-deux",
    "proofwiki",
    "lean",
    "mit-algebre"
  ],
  "sections": [
    {
      "type": "cours",
      "titre": "À quoi cela sert-il ?",
      "contenu": "Une équation polynomiale définit une courbe dont certains points peuvent être singuliers."
    },
    {
      "type": "definition",
      "titre": "Point régulier",
      "contenu": "Pour une courbe plane $F(x,y)=0$, un point est régulier si $\\nabla F\\ne0$ en ce point."
    },
    {
      "type": "theoreme",
      "titre": "Tangente implicite",
      "contenu": "En un point régulier $(a,b)$, la tangente vérifie $F_x(a,b)(x-a)+F_y(a,b)(y-b)=0$."
    },
    {
      "type": "demonstration",
      "titre": "Justification",
      "contenu": "Différencier $F(x(t),y(t))=0$ montre que le vecteur tangent est orthogonal au gradient. Le gradient non nul définit une droite."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Calculer les dérivées partielles\n2. Les évaluer au point\n3. Vérifier la régularité\n4. Écrire la tangente"
    },
    {
      "type": "exemple",
      "titre": "Cercle $x^2+y^2=1$ en $(1,0)$",
      "contenu": "Exemple guidé.",
      "solution": "Le gradient vaut $(2,0)$, donc la tangente est $x=1$."
    },
    {
      "type": "exemple",
      "titre": "$y-x^2=0$ en $(1,1)$",
      "contenu": "Exemple guidé.",
      "solution": "Le gradient vaut $(-2,1)$, donc $-2(x-1)+(y-1)=0$."
    },
    {
      "type": "piege",
      "titre": "Point de vigilance",
      "contenu": "Vérifier que le point appartient à la courbe avant de calculer la tangente."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "difficulte": 1,
      "contenu": "Gradient de $x+y$ ?",
      "solution": "$(1,1)$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "difficulte": 1,
      "contenu": "Le point $(0,0)$ est-il régulier sur $x^2+y^2=0$ ?",
      "solution": "Non, le gradient est nul."
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "difficulte": 2,
      "contenu": "Tangente à $y-x^2=0$ en $(0,0)$ ?",
      "solution": "Le gradient est $(0,1)$, donc $y=0$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "difficulte": 2,
      "contenu": "Tangente au cercle unité en $(0,1)$ ?",
      "solution": "$y=1$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "difficulte": 3,
      "contenu": "Tangente à $xy-1=0$ en $(1,1)$ ?",
      "solution": "Le gradient vaut $(1,1)$, donc $x+y=2$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "difficulte": 3,
      "contenu": "Singularité de $y^2-x^3=0$ à l’origine ?",
      "solution": "Le gradient $(-3x^2,2y)$ s’annule en $(0,0)$."
    }
  ]
});
