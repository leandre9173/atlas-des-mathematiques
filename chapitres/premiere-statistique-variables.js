// Contenu généré depuis contenus/premiere.txt
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "premiere-statistique-variables",
  "niveau": "premiere",
  "theme": "Probabilités & Statistiques",
  "titre": "Dispersion et séries pondérées",
  "ordre": 18,
  "prerequis": [
    "seconde-statistiques"
  ],
  "ressources": [
    "bo",
    "eduscol",
    "sesamath",
    "bibmath-general"
  ],
  "sections": [
    {
      "type": "cours",
      "titre": "À quoi cela sert-il ?",
      "contenu": "Deux séries de même moyenne peuvent présenter des écarts très différents."
    },
    {
      "type": "definition",
      "titre": "Variance",
      "contenu": "Pour des valeurs $x_i$ de fréquences $p_i$, $\\operatorname{Var}(X)=\\sum p_i(x_i-\\bar x)^2$."
    },
    {
      "type": "theoreme",
      "titre": "Formule de calcul",
      "contenu": "$\\operatorname{Var}(X)=\\sum p_ix_i^2-\\bar x^2$ lorsque $\\sum p_i=1$."
    },
    {
      "type": "demonstration",
      "titre": "Justification",
      "contenu": "Développer le carré donne une somme de carrés, moins deux fois la moyenne au carré, plus la moyenne au carré."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Normaliser les effectifs\n2. Calculer la moyenne\n3. Calculer la moyenne des carrés\n4. Soustraire le carré de la moyenne"
    },
    {
      "type": "exemple",
      "titre": "Valeurs 1 et 3 équiprobables",
      "contenu": "Exemple guidé.",
      "solution": "La moyenne vaut 2 et la variance $5-4=1$."
    },
    {
      "type": "exemple",
      "titre": "Ajouter 4 à toutes les valeurs",
      "contenu": "Exemple guidé.",
      "solution": "Les écarts à la moyenne restent identiques, donc la variance ne change pas."
    },
    {
      "type": "piege",
      "titre": "Point de vigilance",
      "contenu": "L’écart type est la racine carrée de la variance."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "difficulte": 1,
      "contenu": "Variance d’une série constante ?",
      "solution": "0."
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "difficulte": 1,
      "contenu": "Moyenne de 2 et 4 équiprobables ?",
      "solution": "3."
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "difficulte": 2,
      "contenu": "Variance de 0 et 4 équiprobables ?",
      "solution": "Moyenne 2, variance 4."
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "difficulte": 2,
      "contenu": "Écart type si la variance vaut 9 ?",
      "solution": "3."
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "difficulte": 3,
      "contenu": "Variance de $2X+3$ si celle de $X$ vaut 5 ?",
      "solution": "Les écarts sont doublés, donc la variance vaut $4\\times5=20$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "difficulte": 3,
      "contenu": "Valeurs 0, 2, 4 de fréquences 1/4, 1/2, 1/4 : variance ?",
      "solution": "Moyenne 2, moyenne des carrés 6, variance 2."
    }
  ]
});
