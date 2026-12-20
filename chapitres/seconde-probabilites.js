// Contenu généré depuis contenus/seconde.txt
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "seconde-probabilites",
  "niveau": "seconde",
  "theme": "Probabilités & Statistiques",
  "titre": "Probabilités sur un univers fini",
  "ordre": 15,
  "prerequis": [
    "seconde-fonctions-reference"
  ],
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
      "contenu": "Un dé équilibré permet de quantifier la chance d’obtenir un résultat choisi."
    },
    {
      "type": "definition",
      "titre": "Équiprobabilité",
      "contenu": "Si les issues d’un univers fini sont équiprobables, $P(A)=\\frac{\\operatorname{card}(A)}{\\operatorname{card}(\\Omega)}$."
    },
    {
      "type": "theoreme",
      "titre": "Événement contraire",
      "contenu": "$P(\\overline A)=1-P(A)$."
    },
    {
      "type": "demonstration",
      "titre": "Justification",
      "contenu": "Les événements $A$ et son contraire sont disjoints et leur réunion est l’univers. Leurs probabilités ont donc pour somme 1."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Décrire les issues\n2. Vérifier l’équiprobabilité\n3. Compter les issues favorables\n4. Former le quotient"
    },
    {
      "type": "exemple",
      "titre": "Dé équilibré et nombre pair",
      "contenu": "Exemple guidé.",
      "solution": "Trois issues sur six donnent $1/2$."
    },
    {
      "type": "exemple",
      "titre": "Deux lancers indépendants d’une pièce équilibrée",
      "contenu": "Exemple guidé.",
      "solution": "Les quatre couples sont équiprobables. Deux donnent exactement une face, soit $1/2$."
    },
    {
      "type": "piege",
      "titre": "Point de vigilance",
      "contenu": "Le quotient des nombres d’issues suppose leur équiprobabilité."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "difficulte": 1,
      "contenu": "Probabilité de 6 sur un dé équilibré ?",
      "solution": "$1/6$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "difficulte": 1,
      "contenu": "Probabilité de ne pas obtenir 1 ?",
      "solution": "$5/6$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "difficulte": 2,
      "contenu": "Dé équilibré, obtenir un nombre supérieur à 3 ?",
      "solution": "Trois issues sur six, soit $1/2$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "difficulte": 2,
      "contenu": "Deux pièces équilibrées indépendantes, deux faces ?",
      "solution": "Une issue sur quatre, soit $1/4$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "difficulte": 3,
      "contenu": "Dé équilibré, obtenir un multiple de 2 ou de 3 ?",
      "solution": "Les issues sont 2, 3, 4, 6, soit $4/6=2/3$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "difficulte": 3,
      "contenu": "Deux dés équilibrés indépendants, somme 7 ?",
      "solution": "Six couples sur 36, donc $1/6$."
    }
  ]
});
