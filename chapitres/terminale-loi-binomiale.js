// Contenu généré depuis contenus/terminale.txt
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "terminale-loi-binomiale",
  "niveau": "terminale",
  "theme": "Probabilités & Statistiques",
  "titre": "Loi binomiale et seuils",
  "ordre": 30,
  "prerequis": [
    "terminale-bernoulli",
    "terminale-denombrement"
  ],
  "ressources": [
    "bo-terminale-2019",
    "bo-terminale",
    "eduscol",
    "sesamath",
    "bibmath-general"
  ],
  "sections": [
    {
      "type": "cours",
      "titre": "À quoi cela sert-il ?",
      "contenu": "On répète un test indépendant plusieurs fois et on compte les succès. La loi binomiale permet de calculer la chance d’atteindre un nombre donné."
    },
    {
      "type": "definition",
      "titre": "Loi binomiale",
      "contenu": "Pour $n$ épreuves de Bernoulli indépendantes de paramètre $p$, le nombre de succès $X$ suit la loi $\\mathcal B(n,p)$."
    },
    {
      "type": "theoreme",
      "titre": "Probabilité exacte",
      "contenu": "Pour $0\\leq k\\leq n$, $P(X=k)=\\binom nk p^k(1-p)^{n-k}$."
    },
    {
      "type": "demonstration",
      "titre": "Justification",
      "contenu": "Chaque suite de $k$ succès et $n-k$ échecs a la probabilité $p^k(1-p)^{n-k}$ par indépendance. Il existe $\\binom nk$ suites et elles sont disjointes."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Identifier $n$ et $p$\n2. Traduire la question par $X=k$, $X\\leq k$ ou $X\\geq k$\n3. Calculer la somme utile et vérifier son ordre de grandeur"
    },
    {
      "type": "exemple",
      "titre": "Deux succès",
      "contenu": "Exemple guidé.",
      "solution": "Pour $n=3$ et $p=1/2$, $P(X=2)=3/8$."
    },
    {
      "type": "exemple",
      "titre": "Au moins un",
      "contenu": "Exemple guidé.",
      "solution": "Pour $n=4$ et $p=1/2$, $P(X\\geq1)=1-P(X=0)=15/16$."
    },
    {
      "type": "piege",
      "titre": "Point de vigilance",
      "contenu": "« Au moins » inclut la borne. Pour utiliser le complément, écrire $P(X\\geq k)=1-P(X\\leq k-1)$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "difficulte": 1,
      "contenu": "Pour $n=2$, $p=1/2$, calculer $P(X=0)$.",
      "solution": "$(1/2)^2=1/4$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "difficulte": 1,
      "contenu": "Pour $n=2$, $p=1/2$, calculer $P(X=1)$.",
      "solution": "$2\\times1/2\\times1/2=1/2$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "difficulte": 2,
      "contenu": "Pour $n=3$, $p=1/2$, calculer $P(X=3)$.",
      "solution": "$1/8$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "difficulte": 2,
      "contenu": "Pour $n=3$, $p=1/2$, calculer $P(X\\geq1)$.",
      "solution": "$1-P(X=0)=7/8$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "difficulte": 3,
      "contenu": "Pour $n=4$, $p=1/4$, calculer $P(X=1)$.",
      "solution": "$4(1/4)(3/4)^3=27/64$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "difficulte": 3,
      "contenu": "Pour $n=5$, $p=1/2$, calculer $P(X\\geq4)$.",
      "solution": "$P(X=4)+P(X=5)=(5+1)/32=3/16$."
    }
  ]
});
