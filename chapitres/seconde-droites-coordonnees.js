// Contenu généré depuis contenus/seconde.txt
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "seconde-droites-coordonnees",
  "niveau": "seconde",
  "theme": "Géométrie",
  "titre": "Droites et équations dans le plan",
  "ordre": 22,
  "prerequis": [
    "seconde-repere",
    "seconde-vecteurs"
  ],
  "ressources": [
    "bo-seconde",
    "eduscol",
    "sesamath",
    "geogebra",
    "bibmath-general"
  ],
  "sections": [
    {
      "type": "cours",
      "titre": "À quoi cela sert-il ?",
      "contenu": "Une carte quadrillée permet de décrire un trajet rectiligne par une relation entre les coordonnées."
    },
    {
      "type": "definition",
      "titre": "Équation réduite",
      "contenu": "Une droite non verticale admet une équation $y=mx+p$. Le réel $m$ est son coefficient directeur et $p$ son ordonnée à l’origine."
    },
    {
      "type": "theoreme",
      "titre": "Coefficient directeur",
      "contenu": "Pour deux points distincts $A(x_A;y_A)$ et $B(x_B;y_B)$ avec $x_A\\ne x_B$, la droite $(AB)$ a pour coefficient $\\frac{y_B-y_A}{x_B-x_A}$."
    },
    {
      "type": "demonstration",
      "titre": "Justification",
      "contenu": "Les points vérifient $y_A=mx_A+p$ et $y_B=mx_B+p$. Soustraire donne $y_B-y_A=m(x_B-x_A)$, puis diviser donne la formule."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Comparer les abscisses\n2. Calculer le coefficient si elles diffèrent\n3. Trouver $p$ avec un point puis vérifier l’autre"
    },
    {
      "type": "exemple",
      "titre": "Droite par $(1;2)$ et $(3;6)$",
      "contenu": "Exemple guidé.",
      "solution": "$m=2$ puis $p=0$, donc $y=2x$."
    },
    {
      "type": "exemple",
      "titre": "Droite par $(2;-1)$ et $(2;4)$",
      "contenu": "Exemple guidé.",
      "solution": "Les abscisses sont égales, donc l’équation est $x=2$."
    },
    {
      "type": "piege",
      "titre": "Point de vigilance",
      "contenu": "Une droite verticale ne possède pas d’équation réduite de la forme $y=mx+p$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "difficulte": 1,
      "contenu": "Le point $(2;5)$ appartient-il à $y=2x+1$ ?",
      "solution": "Oui, car $2\\times2+1=5$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "difficulte": 1,
      "contenu": "Équation de la verticale par $(3;0)$ ?",
      "solution": "$x=3$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "difficulte": 2,
      "contenu": "Droite par $(0;3)$ et $(2;7)$ ?",
      "solution": "$m=2$ et $p=3$, donc $y=2x+3$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "difficulte": 2,
      "contenu": "Droite par $(-1;2)$ et $(1;0)$ ?",
      "solution": "$m=-1$ puis $p=1$, donc $y=-x+1$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "difficulte": 3,
      "contenu": "Intersection de $y=3x-2$ et $y=-x+6$ ?",
      "solution": "$4x=8$ donc $x=2$ et $y=4$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "difficulte": 3,
      "contenu": "Les droites $2x-y=1$ et $4x-2y=3$ se coupent-elles ?",
      "solution": "Les équations donnent $y=2x-1$ et $y=2x-\\frac32$. Elles sont parallèles distinctes."
    }
  ]
});
