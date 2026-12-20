// Contenu généré depuis contenus/terminale.txt
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "terminale-bernoulli",
  "niveau": "terminale",
  "theme": "Probabilités & Statistiques",
  "titre": "Schéma de Bernoulli",
  "ordre": 15,
  "prerequis": [
    "premiere-conditionnelles",
    "premiere-variables"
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
      "contenu": "Répéter une expérience indépendante permet d’étudier le nombre de succès."
    },
    {
      "type": "definition",
      "titre": "Loi binomiale",
      "contenu": "Pour $n$ épreuves indépendantes de même probabilité de succès $p$, le nombre de succès suit $\\mathcal B(n,p)$."
    },
    {
      "type": "theoreme",
      "titre": "Probabilité de k succès",
      "contenu": "$P(X=k)=\\binom nk p^k(1-p)^{n-k}$ pour $0\\leq k\\leq n$."
    },
    {
      "type": "demonstration",
      "titre": "Justification",
      "contenu": "Chaque suite de $k$ succès et $n-k$ échecs a la même probabilité par indépendance. Il existe $\\binom nk$ placements des succès."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Identifier $n,p,k$\n2. Calculer le coefficient binomial\n3. Multiplier les probabilités\n4. Vérifier les bornes"
    },
    {
      "type": "exemple",
      "titre": "Trois essais avec $p=1/2$, deux succès",
      "contenu": "Exemple guidé.",
      "solution": "$\\binom32(1/2)^3=3/8$."
    },
    {
      "type": "exemple",
      "titre": "Au moins un succès en deux essais",
      "contenu": "Exemple guidé.",
      "solution": "Le contraire a probabilité $(1-p)^2$, donc $1-(1-p)^2$."
    },
    {
      "type": "piege",
      "titre": "Point de vigilance",
      "contenu": "Une loi binomiale exige des épreuves indépendantes de même paramètre."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "difficulte": 1,
      "contenu": "$\\binom40$ ?",
      "solution": "1."
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "difficulte": 1,
      "contenu": "Espérance de $\\mathcal B(5,0{,}2)$ ?",
      "solution": "$np=1$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "difficulte": 2,
      "contenu": "Deux succès sur trois avec $p=1/2$ ?",
      "solution": "$3/8$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "difficulte": 2,
      "contenu": "Variance de $\\mathcal B(4,1/2)$ ?",
      "solution": "$np(1-p)=1$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "difficulte": 3,
      "contenu": "Au moins un succès sur cinq essais de probabilité 0,2 ?",
      "solution": "$1-0{,}8^5=0{,}67232$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "difficulte": 3,
      "contenu": "Exactement deux succès sur quatre avec $p=0{,}3$ ?",
      "solution": "$6(0{,}3)^2(0{,}7)^2=0{,}2646$."
    }
  ]
});
