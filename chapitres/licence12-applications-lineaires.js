window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "licence12-applications-lineaires",
  "niveau": "licence12",
  "theme": "Algèbre",
  "titre": "Applications linéaires et matrices",
  "ordre": 30,
  "prerequis": [
    "licence12-gauss"
  ],
  "sections": [
    {
      "type": "cours",
      "titre": "À quoi cela sert-il ?",
      "contenu": "Une application linéaire transforme des vecteurs en respectant les combinaisons linéaires. Une matrice décrit cette transformation dans des bases choisies."
    },
    {
      "type": "definition",
      "titre": "Définition",
      "contenu": "Une application $u:E\\to F$ est linéaire si $u(\\lambda x+\\mu y)=\\lambda u(x)+\\mu u(y)$ pour tous $x,y$ et tous scalaires."
    },
    {
      "type": "theoreme",
      "titre": "Résultat essentiel",
      "contenu": "Si $E$ possède une base $(e_1,\\ldots,e_n)$, alors $u$ est déterminée par les images des vecteurs de cette base."
    },
    {
      "type": "demonstration",
      "titre": "Démonstration",
      "contenu": "Écrire $x=\\sum x_i e_i$. Par linéarité, $u(x)=\\sum x_i u(e_i)$, ce qui détermine chaque image."
    },
    {
      "type": "methode",
      "titre": "Méthode",
      "contenu": "Pour construire la matrice, calculer les images des vecteurs de la base de départ, puis écrire leurs coordonnées dans la base d’arrivée en colonnes."
    },
    {
      "type": "exemple",
      "titre": "Exemple guidé",
      "contenu": "Pour $u(x,y)=(x+2y,3x)$, les images de $(1,0)$ et $(0,1)$ sont $(1,3)$ et $(2,0)$. La matrice canonique est $\\begin{pmatrix}1&2\\\\3&0\\end{pmatrix}$."
    },
    {
      "type": "exercice",
      "titre": "Application",
      "contenu": "Déterminer la matrice de $u(x,y)=(2x-y,y)$.",
      "solution": "Les colonnes sont $u(1,0)=(2,0)$ et $u(0,1)=(-1,1)$. On obtient $\\begin{pmatrix}2&-1\\\\0&1\\end{pmatrix}$.",
      "difficulte": 1
    },
    {
      "type": "exercice",
      "titre": "Approfondissement",
      "contenu": "Calculer le noyau de $u(x,y)=(x+y,2x+2y)$.",
      "solution": "Résoudre $x+y=0$ donne $(x,y)=t(1,-1)$ pour $t\\in\\mathbb R$. Le noyau est la droite engendrée par $(1,-1)$.",
      "difficulte": 2
    }
,
  {
    "type": "exercice",
    "titre": "Exercice supplémentaire",
    "contenu": "Calculer $u(2,-1)$ pour $u(x,y)=(x+2y,3x)$.",
    "solution": "On obtient $(2-2,6)=(0,6)$.",
    "difficulte": 1
  },
  {
    "type": "exercice",
    "titre": "Exercice supplémentaire",
    "contenu": "Trouver l’image de $u(x,y)=(x+y,x-y)$.",
    "solution": "La matrice a pour déterminant $-2\\ne0$. Elle est inversible, donc l’image est $\\mathbb R^2$.",
    "difficulte": 2
  },
  {
    "type": "exercice",
    "titre": "Exercice supplémentaire",
    "contenu": "La fonction $f(x,y)=(x+y,1)$ est-elle linéaire ?",
    "solution": "Non, car $f(0,0)=(0,1)$ alors qu’une application linéaire envoie zéro sur zéro.",
    "difficulte": 3
  },
  {
    "type": "exercice",
    "titre": "Exercice supplémentaire",
    "contenu": "Composer $u(x,y)=(x+y,y)$ et $v(x,y)=(2x,y)$. Calculer $v\\circ u$.",
    "solution": "On applique d’abord $u$, puis $v$ pour obtenir $(2x+2y,y)$. La matrice est $\\begin{pmatrix}2&2\\\\0&1\\end{pmatrix}$.",
    "difficulte": 3
  }
  ]
});
