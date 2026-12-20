// Contenu généré depuis contenus/licence12.txt
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "licence12-probabilites",
  "niveau": "licence12",
  "theme": "Probabilités & Statistiques",
  "titre": "Variance et indépendance",
  "ordre": 14,
  "prerequis": [
    "premiere-variables"
  ],
  "ressources": [
    "exo7-deux",
    "proofwiki",
    "lean",
    "mit-probabilites",
    "bibmath-general"
  ],
  "sections": [
    {
      "type": "cours",
      "titre": "À quoi cela sert-il ?",
      "contenu": "Deux séries peuvent avoir la même moyenne et des dispersions très différentes."
    },
    {
      "type": "definition",
      "titre": "Variance",
      "contenu": "Pour une variable réelle de carré intégrable, $\\operatorname{Var}(X)=E[(X-E(X))^2]$."
    },
    {
      "type": "theoreme",
      "titre": "Formule de König",
      "contenu": "$\\operatorname{Var}(X)=E(X^2)-E(X)^2$."
    },
    {
      "type": "demonstration",
      "titre": "Justification",
      "contenu": "Développer le carré puis utiliser la linéarité de l’espérance donne la formule."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Calculer $E(X)$\n2. Calculer $E(X^2)$\n3. Soustraire le carré de la moyenne"
    },
    {
      "type": "exemple",
      "titre": "Pièce équilibrée codée 0 ou 1",
      "contenu": "Exemple guidé.",
      "solution": "$E(X)=1/2$, $E(X^2)=1/2$, donc la variance vaut $1/4$."
    },
    {
      "type": "exemple",
      "titre": "Variable constante 5",
      "contenu": "Exemple guidé.",
      "solution": "La variance vaut $25-25=0$."
    },
    {
      "type": "piege",
      "titre": "Point de vigilance",
      "contenu": "La variance d’une somme inclut les covariances."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "difficulte": 1,
      "contenu": "Variance d’une constante 7 ?",
      "solution": "0."
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "difficulte": 1,
      "contenu": "Si $X$ vaut 0 ou 1 avec probabilités égales, $E(X)$ ?",
      "solution": "$1/2$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "difficulte": 2,
      "contenu": "$X$ vaut $-1$ ou 1 équiprobablement. Variance ?",
      "solution": "$E(X)=0$, $E(X^2)=1$, donc 1."
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "difficulte": 2,
      "contenu": "Si $\\operatorname{Var}(X)=3$, variance de $2X+1$ ?",
      "solution": "$4\\times3=12$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "difficulte": 3,
      "contenu": "$X$ vaut 1 avec probabilité 1/4 et 3 sinon. Variance ?",
      "solution": "$E(X)=5/2$, $E(X^2)=7$. La variance vaut $7-25/4=3/4$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "difficulte": 3,
      "contenu": "Pour $X,Y$ indépendantes de variances 2 et 5, variance de $X+Y$ ?",
      "solution": "La covariance est nulle par indépendance. La variance vaut 7."
    }
  ]
});
