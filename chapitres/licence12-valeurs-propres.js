// Contenu généré depuis contenus/licence12.txt
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "licence12-valeurs-propres",
  "niveau": "licence12",
  "theme": "Algèbre",
  "titre": "Valeurs propres et diagonalisation",
  "ordre": 13,
  "prerequis": [
    "licence12-gauss",
    "terminale-matrices"
  ],
  "ressources": [
    "exo7-deux",
    "proofwiki",
    "lean",
    "mit-algebre",
    "bibmath-general"
  ],
  "sections": [
    {
      "type": "cours",
      "titre": "À quoi cela sert-il ?",
      "contenu": "Une transformation peut conserver certaines directions tout en changeant les longueurs."
    },
    {
      "type": "definition",
      "titre": "Vecteur propre",
      "contenu": "Pour une matrice carrée $A$, un vecteur non nul $v$ est propre de valeur $\\lambda$ si $Av=\\lambda v$."
    },
    {
      "type": "theoreme",
      "titre": "Valeurs propres triangulaires",
      "contenu": "Les valeurs propres d’une matrice triangulaire sont ses coefficients diagonaux, avec multiplicités algébriques."
    },
    {
      "type": "demonstration",
      "titre": "Justification",
      "contenu": "Le déterminant de $A-\\lambda I$ est le produit de ses termes diagonaux. Il s’annule exactement lorsqu’un terme est nul."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Calculer $\\det(A-\\lambda I)$\n2. Trouver ses racines\n3. Résoudre chaque noyau\n4. Vérifier la dimension des espaces propres"
    },
    {
      "type": "exemple",
      "titre": "Diagonale $(2,3)$",
      "contenu": "Exemple guidé.",
      "solution": "Les vecteurs de la base canonique sont propres de valeurs 2 et 3."
    },
    {
      "type": "exemple",
      "titre": "Matrice $\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}$",
      "contenu": "Exemple guidé.",
      "solution": "La seule valeur propre est 1. Son espace propre est engendré par $(1,0)$, donc elle n’est pas diagonalisable."
    },
    {
      "type": "piege",
      "titre": "Point de vigilance",
      "contenu": "Un vecteur propre est obligatoirement non nul."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "difficulte": 1,
      "contenu": "Valeur propre de $[4]$ ?",
      "solution": "4."
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "difficulte": 1,
      "contenu": "Valeurs propres de la diagonale $(1,-2)$ ?",
      "solution": "1 et $-2$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "difficulte": 2,
      "contenu": "La matrice $\\begin{pmatrix}2&1\\\\0&3\\end{pmatrix}$ a quelles valeurs propres ?",
      "solution": "2 et 3."
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "difficulte": 2,
      "contenu": "$(1,0)$ est propre de $\\begin{pmatrix}2&1\\\\0&3\\end{pmatrix}$ de valeur ?",
      "solution": "2."
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "difficulte": 3,
      "contenu": "Espace propre de 2 pour $\\begin{pmatrix}2&1\\\\0&2\\end{pmatrix}$ ?",
      "solution": "Résoudre $(A-2I)(x,y)=0$ donne $y=0$. Il est de dimension 1."
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "difficulte": 3,
      "contenu": "Calculer la valeur propre de $\\begin{pmatrix}0&1\\\\1&0\\end{pmatrix}$ et une direction pour chacune.",
      "solution": "Le polynôme est $\\lambda^2-1$. Les valeurs 1 et $-1$ ont pour directions $(1,1)$ et $(1,-1)$."
    }
  ]
});
