// Contenu généré depuis contenus/terminale.txt
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "terminale-denombrement",
  "niveau": "terminale",
  "theme": "Algèbre",
  "titre": "Dénombrement et coefficients binomiaux",
  "ordre": 21,
  "prerequis": [
    "terminale-bernoulli"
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
      "contenu": "Compter les équipes possibles aide à distinguer un choix ordonné d’un choix sans ordre."
    },
    {
      "type": "definition",
      "titre": "Combinaison",
      "contenu": "Le nombre de sous-ensembles à $k$ éléments d’un ensemble de $n$ éléments est $\\binom nk=\\frac{n!}{k!(n-k)!}$."
    },
    {
      "type": "theoreme",
      "titre": "Symétrie",
      "contenu": "$\\binom nk=\\binom n{n-k}$."
    },
    {
      "type": "demonstration",
      "titre": "Justification",
      "contenu": "Choisir un sous-ensemble de taille $k$ revient à choisir son complément de taille $n-k$."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Identifier si l’ordre compte\n2. Choisir une formule\n3. Calculer\n4. Contrôler les cas extrêmes"
    },
    {
      "type": "exemple",
      "titre": "Choisir 2 personnes parmi 5",
      "contenu": "Exemple guidé.",
      "solution": "$\\binom52=10$."
    },
    {
      "type": "exemple",
      "titre": "Former un code de 3 chiffres avec répétition",
      "contenu": "Exemple guidé.",
      "solution": "Il y a $10^3=1000$ codes."
    },
    {
      "type": "piege",
      "titre": "Point de vigilance",
      "contenu": "Vérifier si l’ordre et la répétition sont autorisés."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "difficulte": 1,
      "contenu": "$\\binom30$ ?",
      "solution": "1."
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "difficulte": 1,
      "contenu": "$\\binom51$ ?",
      "solution": "5."
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "difficulte": 2,
      "contenu": "$\\binom63$ ?",
      "solution": "$6\\times5\\times4/(3\\times2)=20$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "difficulte": 2,
      "contenu": "Deux places ordonnées parmi 4 ?",
      "solution": "$4\\times3=12$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "difficulte": 3,
      "contenu": "Choisir 3 livres parmi 8 ?",
      "solution": "$\\binom83=56$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "difficulte": 3,
      "contenu": "Nombre de sous-ensembles de 5 éléments d’un ensemble de 8 ?",
      "solution": "$\\binom85=\\binom83=56$."
    }
  ]
});
