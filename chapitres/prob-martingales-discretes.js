// Chapitre original du parcours supérieur Atlas.
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "prob-martingales-discretes",
  "niveau": "licence3",
  "theme": "Probabilités & Statistiques",
  "titre": "Martingales en temps discret",
  "ordre": 42,
  "prerequis": [
    "licence3-probabilites",
    "prob-conditionnement"
  ],
  "ressources": [
    "exo7",
    "mit",
    "bibmath",
    "proofwiki"
  ],
  "sections": [
    {
      "type": "cours",
      "titre": "À quoi cela sert-il ?",
      "contenu": "Une fortune dans un jeu équitable peut dépendre de tout le passé. Les martingales formalisent l’absence de gain moyen conditionnel."
    },
    {
      "type": "definition",
      "titre": "Définition",
      "contenu": "Une suite intégrable et adaptée $M_n$ à une filtration $\\mathcal F_n$ est une martingale si $E(M_{n+1}\\mid\\mathcal F_n)=M_n$."
    },
    {
      "type": "theoreme",
      "titre": "Résultat essentiel",
      "contenu": "Une somme de différences centrées indépendantes du passé est une martingale adaptée à la filtration naturelle."
    },
    {
      "type": "demonstration",
      "titre": "Idée de la démonstration",
      "contenu": "Si $M_n=\\sum_{k\\le n}X_k$ avec $E(X_{n+1})=0$ et indépendance du passé, alors $E(M_{n+1}\\mid\\mathcal F_n)=M_n+0$."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Vérifier intégrabilité et adaptation.\n2. Calculer l’espérance conditionnelle.\n3. Comparer à la valeur actuelle."
    },
    {
      "type": "exemple",
      "titre": "Exemple corrigé",
      "contenu": "Pour une marche aléatoire symétrique de pas $\\pm1$, la fortune cumulée est une martingale."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "contenu": "Pour des pas $\\pm1$ équiprobables indépendants, calculer $E(M_{n+1}\\mid\\mathcal F_n)$.",
      "solution": "Le prochain pas a moyenne 0 et est indépendant du passé. Le résultat vaut $M_n$.",
      "difficulte": 1
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "contenu": "Un pas vaut 1 avec probabilité 3/4 et −1 sinon. Calculer son espérance.",
      "solution": "La moyenne vaut $3/4-1/4=1/2$. La marche cumulée n’est pas une martingale.",
      "difficulte": 1
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "contenu": "La suite constante $M_n=5$ est-elle une martingale ?",
      "solution": "Oui. L’espérance conditionnelle d’une constante est cette constante.",
      "difficulte": 2
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "contenu": "Pour une marche symétrique $S_n$, montrer que $S_n^2-n$ est une martingale.",
      "solution": "Développer $(S_n+X)^2=S_n^2+2S_nX+1$. L’espérance conditionnelle du terme croisé vaut 0.",
      "difficulte": 2
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "contenu": "L’espérance d’une martingale intégrable dépend-elle de $n$ ?",
      "solution": "Non. La propriété de la tour donne $E(M_{n+1})=E(M_n)$.",
      "difficulte": 3
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "contenu": "Une martingale est-elle nécessairement croissante ?",
      "solution": "Non. La marche symétrique peut diminuer au prochain pas.",
      "difficulte": 3
    }
  ]
});
