window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "licence12-series-entieres",
  "niveau": "licence12",
  "theme": "Analyse",
  "titre": "Séries entières et rayon de convergence",
  "ordre": 31,
  "prerequis": [
    "licence12-suites-series"
  ],
  "sections": [
    {
      "type": "cours",
      "titre": "À quoi cela sert-il ?",
      "contenu": "Une fonction compliquée peut parfois être approchée par des polynômes dont le degré augmente. Il faut savoir où cette approximation converge."
    },
    {
      "type": "definition",
      "titre": "Définition",
      "contenu": "Une série entière est une série $\\sum_{n\\geq0}a_n(x-c)^n$. Son rayon $R\\in[0,+\\infty]$ délimite la convergence absolue à l’intérieur de $|x-c|<R$."
    },
    {
      "type": "theoreme",
      "titre": "Résultat essentiel",
      "contenu": "Si $a_n\\neq0$ à partir d’un certain rang et $|a_{n+1}/a_n|\\to L$, alors $R=1/L$ avec les conventions usuelles."
    },
    {
      "type": "demonstration",
      "titre": "Démonstration",
      "contenu": "Pour $x\\ne c$, le rapport des modules des termes tend vers $L|x-c|$. Le critère de d’Alembert donne convergence si ce nombre est inférieur à 1 et divergence s’il dépasse 1. Les points frontières sont étudiés séparément."
    },
    {
      "type": "methode",
      "titre": "Méthode",
      "contenu": "Calculer le rapport des coefficients, trouver le rayon, puis examiner individuellement les deux extrémités si le rayon est fini et positif."
    },
    {
      "type": "exemple",
      "titre": "Exemple guidé",
      "contenu": "Pour $\\sum_{n\\geq1}x^n/n$, le rayon vaut 1. En $x=1$ la série harmonique diverge, en $x=-1$ la série alternée converge."
    },
    {
      "type": "exercice",
      "titre": "Application",
      "contenu": "Trouver le rayon de $\\sum_{n\\geq0}3^n x^n$.",
      "solution": "Le rapport vaut 3, donc $R=1/3$. Aux deux bornes les termes ne tendent pas vers zéro.",
      "difficulte": 1
    },
    {
      "type": "exercice",
      "titre": "Approfondissement",
      "contenu": "Étudier $\\sum_{n\\geq1}x^n/n^2$ en $x=\\pm1$.",
      "solution": "Dans les deux cas, les modules sont majorés par $1/n^2$, série convergente. La convergence est absolue.",
      "difficulte": 2
    }
,
  {
    "type": "exercice",
    "titre": "Exercice supplémentaire",
    "contenu": "Quel est le rayon de $\\sum_{n\\ge0}x^n$ ?",
    "solution": "La série géométrique converge pour $|x|<1$ et diverge si $|x|\\ge1$. Le rayon vaut 1.",
    "difficulte": 1
  },
  {
    "type": "exercice",
    "titre": "Exercice supplémentaire",
    "contenu": "Trouver le rayon de $\\sum_{n\\ge0}x^n/n!$.",
    "solution": "Le rapport des modules vaut $|x|/(n+1)$ et tend vers zéro pour tout $x$ fixé. Le rayon est infini.",
    "difficulte": 2
  },
  {
    "type": "exercice",
    "titre": "Exercice supplémentaire",
    "contenu": "Étudier la convergence aux bornes de $\\sum_{n\\ge1}x^n/\\sqrt n$.",
    "solution": "Le rayon vaut 1. En 1 la série de Riemann diverge. En $-1$ la série alternée converge, sans convergence absolue.",
    "difficulte": 3
  },
  {
    "type": "exercice",
    "titre": "Exercice supplémentaire",
    "contenu": "Pour $|x|<1$, sommer $\\sum_{n\\ge1}nx^{n-1}$.",
    "solution": "La dérivation terme à terme est valable à l’intérieur du rayon. Dériver $1/(1-x)$ donne $1/(1-x)^2$.",
    "difficulte": 3
  }
  ]
});
