window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "licence3-mesure",
  "niveau": "licence3",
  "theme": "Analyse",
  "titre": "Mesures et intégration de Lebesgue",
  "ordre": 30,
  "prerequis": [
    "licence3-lebesgue"
  ],
  "sections": [
    {
      "type": "cours",
      "titre": "À quoi cela sert-il ?",
      "contenu": "Pour intégrer des fonctions très irrégulières, on mesure les ensembles sur lesquels elles prennent certaines valeurs. Cette idée permet de traiter des limites de fonctions."
    },
    {
      "type": "definition",
      "titre": "Définition",
      "contenu": "Une mesure $\\mu$ sur une tribu $\\mathcal A$ est une application à valeurs dans $[0,+\\infty]$, nulle sur l’ensemble vide et dénombrablement additive sur les familles disjointes."
    },
    {
      "type": "theoreme",
      "titre": "Résultat essentiel",
      "contenu": "Si $A_n$ est une suite croissante d’ensembles mesurables, alors $\\mu(\\bigcup_n A_n)=\\lim_n\\mu(A_n)$."
    },
    {
      "type": "demonstration",
      "titre": "Démonstration",
      "contenu": "Poser $B_1=A_1$ et $B_n=A_n\\setminus A_{n-1}$. Les $B_n$ sont disjoints et leur réunion est celle des $A_n$. La somme de leurs mesures jusqu’à $n$ vaut $\\mu(A_n)$. L’additivité donne le résultat."
    },
    {
      "type": "methode",
      "titre": "Méthode",
      "contenu": "Décomposer une réunion croissante en différences disjointes, appliquer l’additivité, puis reconnaître les sommes partielles."
    },
    {
      "type": "exemple",
      "titre": "Exemple guidé",
      "contenu": "Pour $A_n=[0,1-1/n]$, la réunion est $[0,1[$. Les longueurs $1-1/n$ tendent vers 1."
    },
    {
      "type": "exercice",
      "titre": "Application",
      "contenu": "Calculer la mesure de $\\bigcup_{n\\ge1}[0,n]$ pour la mesure de Lebesgue.",
      "solution": "La réunion est $[0,+\\infty[$. Les mesures valent $n$ et tendent vers $+\\infty$.",
      "difficulte": 1
    },
    {
      "type": "exercice",
      "titre": "Approfondissement",
      "contenu": "Pourquoi une union dénombrable de singletons de $\\mathbb R$ est-elle de mesure nulle ?",
      "solution": "Chaque singleton a mesure nulle. Par sous-additivité, la mesure de leur réunion est au plus la somme des zéros, donc nulle.",
      "difficulte": 2
    }
,
  {
    "type": "exercice",
    "titre": "Exercice supplémentaire",
    "contenu": "Quelle est la mesure de Lebesgue de $[2,5]$ ?",
    "solution": "La longueur vaut $5-2=3$.",
    "difficulte": 1
  },
  {
    "type": "exercice",
    "titre": "Exercice supplémentaire",
    "contenu": "Calculer l’intégrale de $\\mathbf1_{[0,2]}+2\\mathbf1_{(2,3]}$.",
    "solution": "Les intervalles sont disjoints et de longueurs 2 et 1. L’intégrale vaut $1\\times2+2\\times1=4$.",
    "difficulte": 2
  },
  {
    "type": "exercice",
    "titre": "Exercice supplémentaire",
    "contenu": "Pour $A_n=[n,+\\infty[$, les ensembles décroissent vers le vide. Peut-on déduire que leurs mesures tendent vers zéro ?",
    "solution": "Non. La continuité décroissante exige une mesure finie pour au moins un ensemble de la suite. Ici toutes les mesures sont infinies.",
    "difficulte": 3
  },
  {
    "type": "exercice",
    "titre": "Exercice supplémentaire",
    "contenu": "Montrer que $\\mathbf1_{[0,1/n]}$ tend presque partout vers zéro et calculer la limite des intégrales.",
    "solution": "Pour $x\\ne0$, les indicatrices tendent vers zéro. Au point 0 elles valent 1, ce qui ne change pas la mesure presque partout. Les intégrales valent $1/n$ et tendent vers zéro.",
    "difficulte": 3
  }
  ]
});
