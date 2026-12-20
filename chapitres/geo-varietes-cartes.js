// Chapitre original du parcours supérieur Atlas.
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "geo-varietes-cartes",
  "niveau": "avance",
  "theme": "Géométrie",
  "titre": "Cartes et changements de coordonnées",
  "ordre": 32,
  "prerequis": [
    "avance-varietes"
  ],
  "ressources": [
    "exo7",
    "mit",
    "bibmath",
    "proofwiki"
  ],
  "sections": [
    {
      "type": "cours",
      "titre": "À quoi cela sert-il ?",
      "contenu": "Sur une sphère, une seule grille de coordonnées ne fonctionne pas partout. Plusieurs cartes permettent de décrire la surface localement."
    },
    {
      "type": "definition",
      "titre": "Définition",
      "contenu": "Une carte d’une variété de dimension $n$ est un homéomorphisme d’un ouvert vers un ouvert de $\\mathbb R^n$. Les transitions d’un atlas lisse sont des difféomorphismes."
    },
    {
      "type": "theoreme",
      "titre": "Résultat essentiel",
      "contenu": "La règle de changement des composantes d’un vecteur tangent est donnée par la différentielle du changement de coordonnées."
    },
    {
      "type": "demonstration",
      "titre": "Idée de la démonstration",
      "contenu": "Pour une courbe $c$, les composantes tangentes sont les dérivées de sa représentation. La règle de la chaîne donne la multiplication par la matrice jacobienne."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Écrire la transition entre les cartes.\n2. Calculer sa jacobienne.\n3. L’appliquer aux composantes du vecteur."
    },
    {
      "type": "exemple",
      "titre": "Exemple corrigé",
      "contenu": "Pour $u=2x$, $v=y$, un vecteur de composantes $(a,b)$ devient $(2a,b)$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "contenu": "Pour $u=x+ y$, $v=y$, transformer $(1,2)$.",
      "solution": "La jacobienne est $\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}$. Le vecteur devient $(3,2)$.",
      "difficulte": 1
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "contenu": "Pour $u=3x$, $v=2y$, transformer $(2,-1)$.",
      "solution": "La multiplication par la diagonale $(3,2)$ donne $(6,-2)$.",
      "difficulte": 1
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "contenu": "La carte polaire est-elle régulière à l’origine ?",
      "solution": "Non. La coordonnée angulaire n’y est pas définie de façon unique.",
      "difficulte": 2
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "contenu": "Calculer la jacobienne de $(r,\\theta)\\mapsto(r\\cos\\theta,r\\sin\\theta)$.",
      "solution": "Elle vaut $\\begin{pmatrix}\\cos\\theta&-r\\sin\\theta\\\\\\sin\\theta&r\\cos\\theta\\end{pmatrix}$ et son déterminant est $r$.",
      "difficulte": 2
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "contenu": "Pourquoi restreindre l’angle dans une carte polaire ?",
      "solution": "Deux angles diffèrent éventuellement de $2\\pi$. Une restriction adaptée rend l’application injective localement.",
      "difficulte": 3
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "contenu": "Pour $u=x^2$ sur $x>0$, transformer un vecteur $a$ au point $x=3$.",
      "solution": "La dérivée vaut $2x=6$. La composante en $u$ est $6a$.",
      "difficulte": 3
    }
  ]
});
