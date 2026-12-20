// Contenu généré depuis contenus/terminale.txt
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "terminale-matrices",
  "niveau": "terminale",
  "theme": "Algèbre",
  "titre": "Matrices et graphes · maths expertes",
  "ordre": 18,
  "prerequis": [
    "seconde-vecteurs"
  ],
  "ressources": [
    "bo-terminale-2019",
    "bo-terminale",
    "eduscol",
    "sesamath",
    "bo-expertes",
    "bibmath-general"
  ],
  "sections": [
    {
      "type": "cours",
      "titre": "À quoi cela sert-il ?",
      "contenu": "Un réseau de villes peut être décrit par une matrice indiquant les liaisons."
    },
    {
      "type": "definition",
      "titre": "Matrice",
      "contenu": "Une matrice est un tableau rectangulaire de nombres. Le produit est défini lorsque les dimensions intérieures coïncident."
    },
    {
      "type": "theoreme",
      "titre": "Chemins dans un graphe",
      "contenu": "Pour une matrice d’adjacence $A$ d’un graphe orienté simple, $(A^k)_{ij}$ compte les marches de longueur $k$ de $i$ à $j$."
    },
    {
      "type": "demonstration",
      "titre": "Justification",
      "contenu": "Pour passer de $k$ à $k+1$, sommer sur le dernier sommet intermédiaire. C’est exactement la règle du produit matriciel."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Vérifier les dimensions\n2. Multiplier ligne par colonne\n3. Additionner les produits"
    },
    {
      "type": "exemple",
      "titre": "Produit d’une ligne $(1,2)$ par une colonne $(3,4)$",
      "contenu": "Exemple guidé.",
      "solution": "$1\\times3+2\\times4=11$."
    },
    {
      "type": "exemple",
      "titre": "Matrice d’un cycle à deux sommets",
      "contenu": "Exemple guidé.",
      "solution": "Pour $A=\\begin{pmatrix}0&1\\\\1&0\\end{pmatrix}$, $A^2=I$."
    },
    {
      "type": "piege",
      "titre": "Point de vigilance",
      "contenu": "Le produit matriciel n’est généralement pas commutatif."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "difficulte": 1,
      "contenu": "Nombre de lignes d’une matrice $2\\times3$ ?",
      "solution": "2."
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "difficulte": 1,
      "contenu": "$(2,1)$ fois la colonne $(3,4)$ ?",
      "solution": "10."
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "difficulte": 2,
      "contenu": "Carré de $\\begin{pmatrix}1&0\\\\0&1\\end{pmatrix}$ ?",
      "solution": "La matrice identité."
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "difficulte": 2,
      "contenu": "Carré de $\\begin{pmatrix}0&1\\\\1&0\\end{pmatrix}$ ?",
      "solution": "$\\begin{pmatrix}1&0\\\\0&1\\end{pmatrix}$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "difficulte": 3,
      "contenu": "Nombre de marches de longueur 3 de 1 à 2 dans le graphe à deux sommets reliés ?",
      "solution": "$A^3=A$, donc une marche."
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "difficulte": 3,
      "contenu": "Pour $A=\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}$, calculer $A^2$.",
      "solution": "Le produit donne $\\begin{pmatrix}1&2\\\\0&1\\end{pmatrix}$."
    }
  ]
});
