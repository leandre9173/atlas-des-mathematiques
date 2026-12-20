// Contenu généré depuis contenus/seconde.txt
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "seconde-logique",
  "niveau": "seconde",
  "theme": "Logique",
  "titre": "Ensembles et logique",
  "ordre": 17,
  "prerequis": [],
  "ressources": [
    "bo-seconde",
    "eduscol",
    "sesamath",
    "bibmath-general"
  ],
  "sections": [
    {
      "type": "cours",
      "titre": "À quoi cela sert-il ?",
      "contenu": "Classer des objets selon deux propriétés aide à distinguer « et » de « ou »."
    },
    {
      "type": "definition",
      "titre": "Intersection et réunion",
      "contenu": "$A\\cap B$ contient les éléments communs. $A\\cup B$ contient ceux qui appartiennent à au moins un des deux ensembles."
    },
    {
      "type": "theoreme",
      "titre": "Lois de De Morgan",
      "contenu": "Dans un univers fixé, $\\overline{A\\cup B}=\\overline A\\cap\\overline B$."
    },
    {
      "type": "demonstration",
      "titre": "Justification",
      "contenu": "Un élément est hors de la réunion exactement lorsqu’il est hors de chacun des ensembles."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Traduire la phrase en appartenance\n2. Identifier « et », « ou » et « non »\n3. Tester un élément et un contre-exemple"
    },
    {
      "type": "exemple",
      "titre": "$A=\\{1,2\\}$ et $B=\\{2,3\\}$",
      "contenu": "Exemple guidé.",
      "solution": "L’intersection vaut $\\{2\\}$ et la réunion $\\{1,2,3\\}$."
    },
    {
      "type": "exemple",
      "titre": "Nier « $x>2$ »",
      "contenu": "Exemple guidé.",
      "solution": "La négation est $x\\leq2$."
    },
    {
      "type": "piege",
      "titre": "Point de vigilance",
      "contenu": "En mathématiques, « ou » inclut généralement le cas où les deux propositions sont vraies."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "difficulte": 1,
      "contenu": "Intersection de $\\{1,3\\}$ et $\\{3,5\\}$ ?",
      "solution": "$\\{3\\}$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "difficulte": 1,
      "contenu": "Réunion de $\\{0\\}$ et $\\{1\\}$ ?",
      "solution": "$\\{0,1\\}$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "difficulte": 2,
      "contenu": "Nier « $x\\geq0$ ».",
      "solution": "$x<0$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "difficulte": 2,
      "contenu": "« $x=2$ implique $x^2=4$ » a-t-il une réciproque vraie ?",
      "solution": "Non. $x=-2$ est un contre-exemple."
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "difficulte": 3,
      "contenu": "Pour $A=\\{1,2\\}$ et $B=\\{2,4\\}$ dans $\\{1,2,3,4\\}$, calculer le complément de $A\\cup B$.",
      "solution": "La réunion vaut $\\{1,2,4\\}$, son complément vaut $\\{3\\}$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "difficulte": 3,
      "contenu": "Nier « pour tout réel $x$, $x^2>0$ ».",
      "solution": "Il existe un réel $x$ tel que $x^2\\leq0$, par exemple 0."
    }
  ]
});
