// Contenu généré depuis contenus/seconde.txt
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "seconde-programmation-boucles",
  "niveau": "seconde",
  "theme": "Logique",
  "titre": "Variables, boucles et simulations",
  "ordre": 24,
  "prerequis": [
    "seconde-logique",
    "seconde-calcul-litteral"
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
      "contenu": "Pour simuler cent lancers de dé, on répète une opération et on compte les résultats. Un tableau de suivi aide à comprendre un programme."
    },
    {
      "type": "definition",
      "titre": "Affectation",
      "contenu": "Une affectation remplace la valeur associée à une variable. Une boucle répète un bloc d’instructions."
    },
    {
      "type": "theoreme",
      "titre": "Compteur",
      "contenu": "Si un compteur part de zéro et augmente de 1 à chacune de $n$ itérations, il vaut $n$ à la fin."
    },
    {
      "type": "demonstration",
      "titre": "Justification",
      "contenu": "Après zéro itération le compteur vaut 0. Si après $k$ itérations il vaut $k$, l’itération suivante lui donne $k+1$. La propriété suit par récurrence."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Noter les valeurs initiales\n2. Exécuter une itération à la fois sur un petit cas\n3. Vérifier la condition d’arrêt et la valeur finale"
    },
    {
      "type": "exemple",
      "titre": "Compter trois tours",
      "contenu": "Exemple guidé.",
      "solution": "Le compteur suit les valeurs $0,1,2,3$."
    },
    {
      "type": "exemple",
      "titre": "Somme de 1 à 4",
      "contenu": "Exemple guidé.",
      "solution": "En ajoutant successivement 1, 2, 3 et 4 à zéro, on obtient 10."
    },
    {
      "type": "piege",
      "titre": "Point de vigilance",
      "contenu": "En Python, la borne finale de range est exclue. Vérifier aussi l’indentation des instructions répétées."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "difficulte": 1,
      "contenu": "Combien de valeurs produit range(3) ?",
      "solution": "Trois, les entiers 0, 1 et 2."
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "difficulte": 1,
      "contenu": "Compteur initial 2, augmenté trois fois de 1 ?",
      "solution": "Il prend les valeurs 3, 4, puis 5."
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "difficulte": 2,
      "contenu": "Somme des entiers de 0 à 5 inclus ?",
      "solution": "$0+1+2+3+4+5=15$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "difficulte": 2,
      "contenu": "Combien de tours pour range(2,8,2) ?",
      "solution": "Les valeurs sont 2, 4 et 6, soit trois tours."
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "difficulte": 3,
      "contenu": "Une boucle double $u$ initialisé à 3 quatre fois. Résultat ?",
      "solution": "$3\\times2^4=48$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "difficulte": 3,
      "contenu": "Un compteur part de 0 et augmente si un dé affiche 6. Sur les résultats 6, 2, 6, 1, que vaut-il ?",
      "solution": "Deux résultats satisfont la condition, donc le compteur vaut 2."
    }
  ]
});
