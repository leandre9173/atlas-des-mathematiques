window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "licence3-holomorphie",
  "niveau": "licence3",
  "theme": "Analyse",
  "titre": "Holomorphie et intégrale de Cauchy",
  "ordre": 31,
  "prerequis": [
    "licence3-complexe"
  ],
  "sections": [
    {
      "type": "cours",
      "titre": "À quoi cela sert-il ?",
      "contenu": "En analyse complexe, une fonction dérivable au sens complexe est très contrainte. Ses valeurs sur un contour permettent de retrouver ses valeurs à l’intérieur."
    },
    {
      "type": "definition",
      "titre": "Définition",
      "contenu": "Une fonction $f$ est holomorphe sur un ouvert si elle est dérivable au sens complexe en chacun de ses points."
    },
    {
      "type": "theoreme",
      "titre": "Résultat essentiel",
      "contenu": "Si $f$ est holomorphe au voisinage d’un disque fermé de centre $a$ et de rayon $r>0$, alors $f(a)=\\frac{1}{2\\pi i}\\int_{|z-a|=r}\\frac{f(z)}{z-a}\\,dz$ pour le cercle orienté positivement."
    },
    {
      "type": "demonstration",
      "titre": "Démonstration",
      "contenu": "La fonction $(f(z)-f(a))/(z-a)$ se prolonge holomorphiquement en $a$. Son intégrale sur le cercle est nulle par le théorème de Cauchy. L’intégrale de $1/(z-a)$ vaut $2\\pi i$ par paramétrage."
    },
    {
      "type": "methode",
      "titre": "Méthode",
      "contenu": "Vérifier l’holomorphie sur le disque, repérer le centre et l’orientation, puis appliquer la formule. Une singularité dans le disque impose une autre méthode."
    },
    {
      "type": "exemple",
      "titre": "Exemple guidé",
      "contenu": "Pour $f(z)=z^2$ sur le cercle unité, l’intégrale de $f(z)/z$ vaut l’intégrale de $z$, donc zéro, comme $2\\pi i f(0)$."
    },
    {
      "type": "exercice",
      "titre": "Application",
      "contenu": "Calculer $\\int_{|z|=1}e^z/z\\,dz$.",
      "solution": "L’exponentielle est entière. La formule au centre donne $2\\pi i e^0=2\\pi i$.",
      "difficulte": 1
    },
    {
      "type": "exercice",
      "titre": "Approfondissement",
      "contenu": "Calculer $\\int_{|z|=2}(z+1)/(z-1)\\,dz$.",
      "solution": "Écrire l’intégrande comme $f(z)/(z-1)$ avec $f(z)=z+1$. La formule de Cauchy au point 1 donne $2\\pi i f(1)=4\\pi i$.",
      "difficulte": 2
    }
,
  {
    "type": "exercice",
    "titre": "Exercice supplémentaire",
    "contenu": "Calculer $\\int_{|z|=1}1/z\\,dz$ dans le sens positif.",
    "solution": "La formule de Cauchy avec $f=1$ donne $2\\pi i$.",
    "difficulte": 1
  },
  {
    "type": "exercice",
    "titre": "Exercice supplémentaire",
    "contenu": "Calculer $\\int_{|z|=2}z^3/(z-1)\\,dz$ dans le sens positif.",
    "solution": "Le point 1 est intérieur et $f(z)=z^3$ est entière. La formule donne $2\\pi i f(1)=2\\pi i$.",
    "difficulte": 2
  },
  {
    "type": "exercice",
    "titre": "Exercice supplémentaire",
    "contenu": "Calculer $\\int_{|z|=1}e^z/z^2\\,dz$ dans le sens positif.",
    "solution": "La formule de Cauchy pour la dérivée donne $2\\pi i f'(0)=2\\pi i$.",
    "difficulte": 3
  },
  {
    "type": "exercice",
    "titre": "Exercice supplémentaire",
    "contenu": "Calculer $\\int_{|z|=1}1/(z-2)\\,dz$.",
    "solution": "Le pôle est extérieur au disque. L’intégrande est holomorphe au voisinage du disque fermé. Le théorème de Cauchy donne zéro.",
    "difficulte": 3
  }
  ]
});
