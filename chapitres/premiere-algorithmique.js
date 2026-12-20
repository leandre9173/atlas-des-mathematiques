// Contenu généré depuis contenus/premiere.txt
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "premiere-algorithmique",
  "niveau": "premiere",
  "theme": "Logique",
  "titre": "Algorithmique et logique des boucles",
  "ordre": 17,
  "prerequis": [
    "premiere-suites-numeriques"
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
      "contenu": "Une boucle répète une règle. Un invariant permet d’expliquer pourquoi le résultat est correct."
    },
    {
      "type": "definition",
      "titre": "Invariant",
      "contenu": "Une propriété est un invariant si elle est vraie avant la première itération et préservée par chaque itération."
    },
    {
      "type": "theoreme",
      "titre": "Principe de l’invariant",
      "contenu": "Un invariant est vrai après tout nombre fini d’itérations."
    },
    {
      "type": "demonstration",
      "titre": "Justification",
      "contenu": "La propriété est vraie au rang zéro. Si elle est vraie au rang $n$, elle l’est au rang $n+1$ par préservation. La récurrence conclut."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Décrire les variables\n2. Vérifier l’initialisation\n3. Vérifier la préservation\n4. Relier l’arrêt au résultat"
    },
    {
      "type": "exemple",
      "titre": "Somme de 1 à n",
      "contenu": "Exemple guidé.",
      "solution": "Après $k$ étapes, garder $s=k(k+1)/2$. Ajouter $k+1$ donne $(k+1)(k+2)/2$."
    },
    {
      "type": "exemple",
      "titre": "Recherche du premier entier de carré supérieur à 20",
      "contenu": "Exemple guidé.",
      "solution": "Tester 0, 1, 2, 3, 4 puis 5. Le premier est 5."
    },
    {
      "type": "piege",
      "titre": "Point de vigilance",
      "contenu": "Un invariant ne garantit pas à lui seul que la boucle termine."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "difficulte": 1,
      "contenu": "Après deux incréments de 1 depuis 3 ?",
      "solution": "5."
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "difficulte": 1,
      "contenu": "Nier « $n>4$ et $n<9$ ».",
      "solution": "$n\\leq4$ ou $n\\geq9$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "difficulte": 2,
      "contenu": "Une boucle double $x$ trois fois depuis 2. Résultat ?",
      "solution": "$2\\times2^3=16$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "difficulte": 2,
      "contenu": "Invariant après $k$ additions de 3 depuis 0 ?",
      "solution": "$s=3k$, préservé car $3k+3=3(k+1)$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "difficulte": 3,
      "contenu": "Une boucle part de 1 et multiplie par 2 jusqu’à dépasser 20. Nombre d’itérations ?",
      "solution": "Les valeurs sont 1, 2, 4, 8, 16, 32. Il faut 5 itérations."
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "difficulte": 3,
      "contenu": "Montrer qu’une boucle ajoutant les impairs de 1 à $2n-1$ donne $n^2$.",
      "solution": "Après $k$ ajouts, $s=k^2$. Initialement 0. Ajouter $2k+1$ donne $(k+1)^2$."
    }
  ]
});
