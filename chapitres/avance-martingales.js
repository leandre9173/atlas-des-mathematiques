// Contenu généré depuis contenus/avance.txt
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "avance-martingales",
  "niveau": "avance",
  "theme": "Probabilités & Statistiques",
  "titre": "Martingales et information",
  "ordre": 17,
  "prerequis": [
    "licence3-probabilites",
    "licence3-lebesgue"
  ],
  "ressources": [
    "exo7-deux",
    "proofwiki",
    "lean",
    "mit-probabilites"
  ],
  "sections": [
    {
      "type": "cours",
      "titre": "À quoi cela sert-il ?",
      "contenu": "Une estimation évolue au fil des observations. Une martingale modélise une espérance conditionnelle stable."
    },
    {
      "type": "definition",
      "titre": "Martingale",
      "contenu": "Une suite adaptée intégrable $(M_n)$ est une martingale si $E[M_{n+1}\\mid\\mathcal F_n]=M_n$ presque sûrement."
    },
    {
      "type": "theoreme",
      "titre": "Sommes centrées indépendantes",
      "contenu": "Si $X_k$ sont indépendantes intégrables et centrées, leurs sommes partielles forment une martingale pour leur filtration naturelle."
    },
    {
      "type": "demonstration",
      "titre": "Justification",
      "contenu": "Le prochain incrément est indépendant de l’information passée et a espérance nulle. La linéarité de l’espérance conditionnelle donne la propriété."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Définir la filtration\n2. Vérifier l’intégrabilité\n3. Calculer l’espérance conditionnelle\n4. Conclure"
    },
    {
      "type": "exemple",
      "titre": "Marche symétrique",
      "contenu": "Exemple guidé.",
      "solution": "Des incréments indépendants valant $\\pm1$ avec probabilités égales donnent une martingale."
    },
    {
      "type": "exemple",
      "titre": "Marche biaisée",
      "contenu": "Exemple guidé.",
      "solution": "Si les incréments valent 1 avec probabilité $p$, leur moyenne est $2p-1$. Soustraire cette moyenne les centre."
    },
    {
      "type": "piege",
      "titre": "Point de vigilance",
      "contenu": "L’adaptation à la filtration et l’intégrabilité sont nécessaires."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "difficulte": 1,
      "contenu": "Espérance d’un signe symétrique ?",
      "solution": "0."
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "difficulte": 1,
      "contenu": "Espérance de $M_{n+1}$ sachant le passé pour une martingale ?",
      "solution": "$M_n$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "difficulte": 2,
      "contenu": "Pour $p=3/4$, moyenne d’un incrément $\\pm1$ ?",
      "solution": "$2p-1=1/2$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "difficulte": 2,
      "contenu": "Une marche de ce biais est-elle une martingale sans correction ?",
      "solution": "Non, son espérance conditionnelle vaut $M_n+1/2$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "difficulte": 3,
      "contenu": "Centrer la marche précédente au rang $n$",
      "solution": "Si $S_n$ est la somme, prendre $M_n=S_n-n/2$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "difficulte": 3,
      "contenu": "L’espérance d’une martingale intégrable dépend-elle de $n$ ?",
      "solution": "Non. Par la propriété de la tour, $E[M_{n+1}]=E[M_n]$, puis récurrence."
    }
  ]
});
