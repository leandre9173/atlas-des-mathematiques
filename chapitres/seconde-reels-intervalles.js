// Contenu généré depuis contenus/seconde.txt
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "seconde-reels-intervalles",
  "niveau": "seconde",
  "theme": "Algèbre",
  "titre": "Réels, intervalles et valeur absolue",
  "ordre": 21,
  "prerequis": [
    "seconde-equations"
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
      "contenu": "Une mesure peut être connue à une marge près. Les intervalles décrivent toutes les valeurs possibles et la valeur absolue mesure un écart."
    },
    {
      "type": "definition",
      "titre": "Intervalle",
      "contenu": "Un intervalle contient tout réel situé entre deux de ses éléments. Les crochets indiquent si une borne appartient à l’intervalle."
    },
    {
      "type": "definition",
      "titre": "Valeur absolue",
      "contenu": "Pour $x\\in\\mathbb R$, $|x|$ vaut $x$ si $x\\geq0$ et $-x$ sinon. La distance entre $x$ et $a$ vaut $|x-a|$."
    },
    {
      "type": "theoreme",
      "titre": "Distance et intervalle",
      "contenu": "Pour $r\\geq0$, $|x-a|\\leq r$ équivaut à $a-r\\leq x\\leq a+r$."
    },
    {
      "type": "demonstration",
      "titre": "Justification",
      "contenu": "Par définition, $|x-a|\\leq r$ équivaut à $-r\\leq x-a\\leq r$. Ajouter $a$ donne l’encadrement annoncé."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Isoler la valeur absolue\n2. Traduire en encadrement\n3. Lire les bornes et vérifier leur inclusion"
    },
    {
      "type": "exemple",
      "titre": "$|x-3|\\leq2$",
      "contenu": "Exemple guidé.",
      "solution": "On obtient $1\\leq x\\leq5$, soit $[1;5]$."
    },
    {
      "type": "exemple",
      "titre": "$|x+1|<4$",
      "contenu": "Exemple guidé.",
      "solution": "Le centre est $-1$ et le rayon 4. Donc $x\\in]-5;3[$."
    },
    {
      "type": "piege",
      "titre": "Point de vigilance",
      "contenu": "Pour une inégalité stricte, les bornes ne sont pas incluses. Une borne infinie ne s’inclut jamais."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "difficulte": 1,
      "contenu": "Écrire $[2;6]$ avec une valeur absolue.",
      "solution": "$|x-4|\\leq2$, car le centre vaut 4 et le rayon 2."
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "difficulte": 1,
      "contenu": "Résoudre $|x|\\leq3$.",
      "solution": "$-3\\leq x\\leq3$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "difficulte": 2,
      "contenu": "Résoudre $|2x-1|<3$.",
      "solution": "$-3<2x-1<3$, puis $-1<x<2$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "difficulte": 2,
      "contenu": "Distance entre $-4$ et 7 ?",
      "solution": "$|7-(-4)|=11$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "difficulte": 3,
      "contenu": "Résoudre $|x-2|\\geq5$.",
      "solution": "La distance vaut au moins 5, donc $x\\leq-3$ ou $x\\geq7$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "difficulte": 3,
      "contenu": "Encadrer $x$ si $|3x+6|\\leq9$.",
      "solution": "$-9\\leq3x+6\\leq9$, d’où $-5\\leq x\\leq1$."
    }
  ]
});
