// Chapitre original du parcours supérieur Atlas.
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "prob-conditionnement",
  "niveau": "licence12",
  "theme": "Probabilités & Statistiques",
  "titre": "Conditionnement et indépendance",
  "ordre": 39,
  "prerequis": [
    "licence12-probabilites"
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
      "contenu": "Une information nouvelle change la population de référence et peut modifier fortement la probabilité d’un événement."
    },
    {
      "type": "definition",
      "titre": "Définition",
      "contenu": "Pour $P(B)>0$, $P(A\\mid B)=P(A\\cap B)/P(B)$. Les événements sont indépendants si $P(A\\cap B)=P(A)P(B)$."
    },
    {
      "type": "theoreme",
      "titre": "Résultat essentiel",
      "contenu": "Formule de Bayes : si les dénominateurs sont non nuls, $P(A\\mid B)=P(B\\mid A)P(A)/P(B)$."
    },
    {
      "type": "demonstration",
      "titre": "Idée de la démonstration",
      "contenu": "Les deux produits $P(A\\mid B)P(B)$ et $P(B\\mid A)P(A)$ valent $P(A\\cap B)$. Diviser par $P(B)$ donne la formule."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Identifier l’événement observé.\n2. Calculer la probabilité de l’intersection.\n3. Diviser par la probabilité de l’observation."
    },
    {
      "type": "exemple",
      "titre": "Exemple corrigé",
      "contenu": "Si $P(A)=0,4$, $P(B\\mid A)=0,5$ et $P(B)=0,25$, alors $P(A\\mid B)=0,8$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "contenu": "Si $P(A\\cap B)=0,12$ et $P(B)=0,3$, calculer $P(A\\mid B)$.",
      "solution": "Le quotient vaut $0,12/0,3=0,4$.",
      "difficulte": 1
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "contenu": "Deux événements de probabilités $0,2$ et $0,5$ sont indépendants. Calculer leur intersection.",
      "solution": "Par indépendance, $P(A\\cap B)=0,2\\times0,5=0,1$.",
      "difficulte": 1
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "contenu": "Deux événements disjoints de probabilités positives sont-ils indépendants ?",
      "solution": "Non. Leur intersection a probabilité 0, tandis que le produit de leurs probabilités est strictement positif.",
      "difficulte": 2
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "contenu": "Une urne contient 3 boules rouges et 2 bleues. Deux tirages sans remise. Probabilité de deux rouges ?",
      "solution": "La première rouge a probabilité $3/5$, puis la seconde $2/4$. Le produit vaut $3/10$.",
      "difficulte": 2
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "contenu": "Une maladie touche 1 % des personnes. Un test est positif dans 90 % des cas malades et 5 % des cas sains. Calculer la probabilité d’être malade sachant le test positif.",
      "solution": "La probabilité positive vaut $0,01\\times0,9+0,99\\times0,05=0,0585$. Le quotient $0,009/0,0585=2/13$ vaut environ 15,4 %.",
      "difficulte": 3
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "contenu": "Si $P(A)=0,6$, $P(B)=0,5$, $P(A\\cap B)=0,3$, conclure.",
      "solution": "Le produit vaut $0,3$, égal à la probabilité de l’intersection. Les événements sont indépendants.",
      "difficulte": 3
    }
  ]
});
