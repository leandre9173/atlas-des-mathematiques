// Contenu généré depuis contenus/seconde.txt
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "seconde-statistiques",
  "niveau": "seconde",
  "theme": "Probabilités & Statistiques",
  "titre": "Statistiques descriptives",
  "ordre": 14,
  "prerequis": [
    "seconde-proportions"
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
      "contenu": "Résumer une série de mesures aide à comparer des groupes sans perdre de vue leur dispersion."
    },
    {
      "type": "definition",
      "titre": "Moyenne",
      "contenu": "Pour des valeurs $x_i$ d’effectifs $n_i$, la moyenne est $\\bar x=\\frac{\\sum n_ix_i}{\\sum n_i}$ si l’effectif total est positif."
    },
    {
      "type": "theoreme",
      "titre": "Translation",
      "contenu": "Ajouter une constante $c$ à toutes les valeurs augmente la moyenne de $c$."
    },
    {
      "type": "demonstration",
      "titre": "Justification",
      "contenu": "La somme des nouvelles valeurs pondérées vaut $\\sum n_ix_i+c\\sum n_i$. Diviser par l’effectif donne $\\bar x+c$."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Calculer l’effectif total\n2. Calculer la somme pondérée\n3. Diviser et interpréter l’unité"
    },
    {
      "type": "exemple",
      "titre": "Moyenne de 2, 4 et 9",
      "contenu": "Exemple guidé.",
      "solution": "$(2+4+9)/3=5$."
    },
    {
      "type": "exemple",
      "titre": "Deux notes 8 et 14 de coefficients 1 et 2",
      "contenu": "Exemple guidé.",
      "solution": "La moyenne vaut $(8+28)/3=12$."
    },
    {
      "type": "piege",
      "titre": "Point de vigilance",
      "contenu": "Une moyenne pondérée exige les effectifs ou fréquences."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "difficulte": 1,
      "contenu": "Moyenne de 3 et 7 ?",
      "solution": "5."
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "difficulte": 1,
      "contenu": "Étendue de 2, 5, 9 ?",
      "solution": "$9-2=7$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "difficulte": 2,
      "contenu": "Moyenne de deux 4 et trois 9 ?",
      "solution": "$(8+27)/5=7$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "difficulte": 2,
      "contenu": "Médiane de 1, 3, 5, 7, 9 ?",
      "solution": "La troisième valeur est 5."
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "difficulte": 3,
      "contenu": "Ajouter 3 à chaque valeur d’une série de moyenne 8. Quelle moyenne ?",
      "solution": "La nouvelle moyenne vaut 11."
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "difficulte": 3,
      "contenu": "Quatre valeurs ont une moyenne de 6. Une cinquième vaut 11. Nouvelle moyenne ?",
      "solution": "La somme initiale vaut 24. La nouvelle moyenne est $35/5=7$."
    }
  ]
});
