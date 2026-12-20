// Contenu généré depuis contenus/premiere.txt
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "premiere-produit-scalaire",
  "niveau": "premiere",
  "theme": "Géométrie",
  "titre": "Produit scalaire et orthogonalité",
  "ordre": 14,
  "prerequis": [
    "seconde-vecteurs"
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
      "contenu": "Le travail d’une force constante dépend de sa composante dans la direction du déplacement."
    },
    {
      "type": "definition",
      "titre": "Produit scalaire",
      "contenu": "Dans un repère orthonormé, $(a;b)\\cdot(c;d)=ac+bd$."
    },
    {
      "type": "theoreme",
      "titre": "Identité de la norme",
      "contenu": "$\\Vert u-v\\Vert^2=\\Vert u\\Vert^2+\\Vert v\\Vert^2-2u\\cdot v$."
    },
    {
      "type": "demonstration",
      "titre": "Justification",
      "contenu": "Développer $(u-v)\\cdot(u-v)$ par bilinéarité et symétrie."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Écrire les coordonnées\n2. Calculer le produit\n3. Interpréter le signe ou la nullité"
    },
    {
      "type": "exemple",
      "titre": "$(1;2)\\cdot(2;-1)$",
      "contenu": "Exemple guidé.",
      "solution": "$2-2=0$, donc les vecteurs non nuls sont orthogonaux."
    },
    {
      "type": "exemple",
      "titre": "Norme de $(3;4)$",
      "contenu": "Exemple guidé.",
      "solution": "$\\sqrt{9+16}=5$."
    },
    {
      "type": "piege",
      "titre": "Point de vigilance",
      "contenu": "Un produit scalaire nul traduit l’orthogonalité, même si les deux vecteurs ne sont pas unitaires."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "difficulte": 1,
      "contenu": "$(1;0)\\cdot(2;3)$ ?",
      "solution": "2."
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "difficulte": 1,
      "contenu": "Norme de $(0;-4)$ ?",
      "solution": "4."
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "difficulte": 2,
      "contenu": "$(2;1)\\cdot(3;4)$ ?",
      "solution": "10."
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "difficulte": 2,
      "contenu": "Les vecteurs $(1;1)$ et $(1;-1)$ sont-ils orthogonaux ?",
      "solution": "Le produit vaut $1-1=0$, oui."
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "difficulte": 3,
      "contenu": "Trouver $t$ tel que $(t;2)$ soit orthogonal à $(3;-1)$.",
      "solution": "$3t-2=0$, donc $t=2/3$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "difficulte": 3,
      "contenu": "Dans le triangle $A(0;0),B(4;0),C(1;3)$, calculer $\\overrightarrow{AB}\\cdot\\overrightarrow{AC}$.",
      "solution": "$(4;0)\\cdot(1;3)=4$. L’angle en A est aigu."
    }
  ]
});
