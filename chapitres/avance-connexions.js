window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "avance-connexions",
  "niveau": "avance",
  "theme": "Géométrie",
  "titre": "Connexions et dérivation covariante",
  "ordre": 31,
  "prerequis": [
    "avance-formes-diff"
  ],
  "sections": [
    {
      "type": "cours",
      "titre": "À quoi cela sert-il ?",
      "contenu": "Sur une surface courbe, comparer des vecteurs attachés à des points différents demande une règle. Une connexion fournit cette règle de dérivation."
    },
    {
      "type": "definition",
      "titre": "Définition",
      "contenu": "Une connexion sur le fibré tangent associe $\\nabla_XY$ à deux champs de vecteurs. Elle est linéaire sur les fonctions dans $X$, additive dans $Y$ et vérifie $\\nabla_X(fY)=X(f)Y+f\\nabla_XY$."
    },
    {
      "type": "theoreme",
      "titre": "Résultat essentiel",
      "contenu": "La différence de deux connexions est tensorielle en ses deux arguments."
    },
    {
      "type": "demonstration",
      "titre": "Démonstration",
      "contenu": "Pour $A(X,Y)=\\nabla_XY-\\widetilde\\nabla_XY$, la linéarité dans $X$ est immédiate. Dans $Y$, les termes $X(f)Y$ se compensent. Ainsi $A(fX,gY)=fgA(X,Y)$."
    },
    {
      "type": "methode",
      "titre": "Méthode",
      "contenu": "Dans des coordonnées, écrire $Y=\\sum Y^j\\partial_j$ et $\\nabla_{\\partial_i}\\partial_j=\\sum_k\\Gamma^k_{ij}\\partial_k$. Appliquer la règle du produit aux coefficients."
    },
    {
      "type": "exemple",
      "titre": "Exemple guidé",
      "contenu": "Dans le plan euclidien avec la connexion usuelle en coordonnées cartésiennes, $\\nabla_{\\partial_x}(x\\partial_y)=\\partial_y$."
    },
    {
      "type": "exercice",
      "titre": "Application",
      "contenu": "Avec la connexion usuelle du plan, calculer $\\nabla_{\\partial_x}(x^2\\partial_x)$.",
      "solution": "La dérivée du coefficient vaut $2x$ et $\\nabla_{\\partial_x}\\partial_x=0$. Le résultat est $2x\\partial_x$.",
      "difficulte": 1
    },
    {
      "type": "exercice",
      "titre": "Approfondissement",
      "contenu": "Calculer $\\nabla_{2\\partial_x}(x\\partial_y)$ dans le plan euclidien.",
      "solution": "La connexion est linéaire sur les fonctions dans le premier argument. Le résultat vaut $2\\nabla_{\\partial_x}(x\\partial_y)=2\\partial_y$.",
      "difficulte": 2
    }
,
  {
    "type": "exercice",
    "titre": "Exercice supplémentaire",
    "contenu": "Dans le plan usuel, calculer $\\nabla_{\\partial_y}(y\\partial_x)$.",
    "solution": "La règle du produit donne $\\partial_x$ puisque $\\partial_y(y)=1$ et les dérivées des champs de coordonnées sont nulles.",
    "difficulte": 1
  },
  {
    "type": "exercice",
    "titre": "Exercice supplémentaire",
    "contenu": "Dans le plan usuel, calculer $\\nabla_{\\partial_x}(xy\\partial_y)$.",
    "solution": "La dérivée de $xy$ selon $x$ vaut $y$. Le résultat est $y\\partial_y$.",
    "difficulte": 2
  },
  {
    "type": "exercice",
    "titre": "Exercice supplémentaire",
    "contenu": "Pour une connexion, calculer $\\nabla_{fX}Y$ en fonction de $\\nabla_XY$.",
    "solution": "Par linéarité sur les fonctions dans le premier argument, $\\nabla_{fX}Y=f\\nabla_XY$.",
    "difficulte": 3
  },
  {
    "type": "exercice",
    "titre": "Exercice supplémentaire",
    "contenu": "Si $A$ est la différence de deux connexions, vérifier $A(X,fY)=fA(X,Y)$.",
    "solution": "Les deux règles de Leibniz contiennent le même terme $X(f)Y$. Il disparaît par soustraction et il reste $fA(X,Y)$.",
    "difficulte": 3
  }
  ]
});
