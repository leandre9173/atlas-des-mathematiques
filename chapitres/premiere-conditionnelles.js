// Contenu généré depuis contenus/premiere.txt
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "premiere-conditionnelles",
  "niveau": "premiere",
  "theme": "Probabilités & Statistiques",
  "titre": "Probabilités conditionnelles",
  "ordre": 15,
  "prerequis": [
    "seconde-probabilites"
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
      "contenu": "Une information sur un groupe modifie la population dans laquelle on calcule une fréquence."
    },
    {
      "type": "definition",
      "titre": "Conditionnement",
      "contenu": "Si $P(B)>0$, $P_B(A)=P(A\\cap B)/P(B)$."
    },
    {
      "type": "theoreme",
      "titre": "Formule des probabilités totales",
      "contenu": "Si les $B_i$ forment une partition de probabilités positives, $P(A)=\\sum_iP(B_i)P_{B_i}(A)$."
    },
    {
      "type": "demonstration",
      "titre": "Justification",
      "contenu": "Les événements $A\\cap B_i$ sont disjoints et leur réunion est $A$. Appliquer la définition puis additionner."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Identifier l’événement conditionnant\n2. Calculer son poids\n3. Calculer l’intersection\n4. Diviser"
    },
    {
      "type": "exemple",
      "titre": "10 élèves sur 20 lisent, dont 6 étudient aussi la musique",
      "contenu": "Exemple guidé.",
      "solution": "Parmi les lecteurs, la proportion de musiciens est $6/10=0{,}6$."
    },
    {
      "type": "exemple",
      "titre": "Deux branches de poids 0,4 et 0,6 avec probabilités 0,5 et 0,2",
      "contenu": "Exemple guidé.",
      "solution": "La probabilité totale vaut $0{,}4\\times0{,}5+0{,}6\\times0{,}2=0{,}32$."
    },
    {
      "type": "piege",
      "titre": "Point de vigilance",
      "contenu": "$P_B(A)$ et $P_A(B)$ sont généralement différents."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "difficulte": 1,
      "contenu": "$P(A\\cap B)=0{,}1$ et $P(B)=0{,}5$. Calculer $P_B(A)$.",
      "solution": "$0{,}2$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "difficulte": 1,
      "contenu": "Si $P(B)=0{,}3$ et $P_B(A)=0{,}4$, calculer l’intersection.",
      "solution": "$0{,}12$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "difficulte": 2,
      "contenu": "Une branche de poids 0,7 donne A avec probabilité 0,1, l’autre avec 0,4. Calculer $P(A)$.",
      "solution": "$0{,}07+0{,}12=0{,}19$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "difficulte": 2,
      "contenu": "$P(A)=0{,}4$, $P(B)=0{,}5$, $P(A\\cap B)=0{,}2$. Indépendance ?",
      "solution": "Le produit vaut 0,2, donc oui."
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "difficulte": 3,
      "contenu": "$P(A)=0{,}2$, $P_A(B)=0{,}6$ et $P(B)=0{,}3$. Calculer $P_B(A)$.",
      "solution": "L’intersection vaut 0,12, donc $0{,}12/0{,}3=0{,}4$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "difficulte": 3,
      "contenu": "Deux groupes de poids 0,25 et 0,75 ont des taux 0,8 et 0,2. Part du premier parmi les succès ?",
      "solution": "Le succès a probabilité $0{,}2+0{,}15=0{,}35$. La part cherchée vaut $0{,}2/0{,}35=4/7$."
    }
  ]
});
