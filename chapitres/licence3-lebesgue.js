// Contenu généré depuis contenus/licence3.txt
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "licence3-lebesgue",
  "niveau": "licence3",
  "theme": "Analyse",
  "titre": "Mesure et intégration de Lebesgue",
  "ordre": 11,
  "prerequis": [
    "licence12-integration"
  ],
  "ressources": [
    "exo7-deux",
    "proofwiki",
    "lean",
    "mit-analyse",
    "bibmath-general"
  ],
  "sections": [
    {
      "type": "cours",
      "titre": "À quoi cela sert-il ?",
      "contenu": "Une mesure généralise la longueur et permet de définir des intégrales pour des fonctions très irrégulières."
    },
    {
      "type": "definition",
      "titre": "Fonction simple positive",
      "contenu": "Une fonction mesurable simple positive s’écrit $\\sum_i a_i\\mathbf1_{A_i}$ avec un nombre fini de valeurs $a_i\\geq0$ sur une partition mesurable."
    },
    {
      "type": "theoreme",
      "titre": "Intégrale d’une fonction simple",
      "contenu": "Pour une telle partition, $\\int f\\,d\\mu=\\sum_i a_i\\mu(A_i)$ avec la convention $0\\cdot\\infty=0$."
    },
    {
      "type": "demonstration",
      "titre": "Justification",
      "contenu": "Raffiner deux partitions en intersections conserve les sommes par additivité de la mesure. La valeur est donc indépendante de la représentation."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Identifier les ensembles de niveau\n2. Calculer leurs mesures\n3. Sommer les produits\n4. Vérifier la positivité"
    },
    {
      "type": "exemple",
      "titre": "Indicatrice de $[0;2]$",
      "contenu": "Exemple guidé.",
      "solution": "Son intégrale de Lebesgue vaut 2."
    },
    {
      "type": "exemple",
      "titre": "Fonction valant 3 sur $[0;1]$ et 1 sur $]1;3]$",
      "contenu": "Exemple guidé.",
      "solution": "L’intégrale vaut $3\\times1+1\\times2=5$."
    },
    {
      "type": "piege",
      "titre": "Point de vigilance",
      "contenu": "Une fonction définie presque partout peut différer sur un ensemble de mesure nulle."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "difficulte": 1,
      "contenu": "Intégrale de $\\mathbf1_{[0;4]}$ pour la mesure de Lebesgue ?",
      "solution": "4."
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "difficulte": 1,
      "contenu": "Mesure d’un singleton réel ?",
      "solution": "0."
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "difficulte": 2,
      "contenu": "Intégrale de $2\\mathbf1_{[0;3]}$ ?",
      "solution": "6."
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "difficulte": 2,
      "contenu": "Intégrale de $\\mathbf1_{\\mathbb Q}$ sur $[0;1]$ ?",
      "solution": "Les rationnels sont dénombrables, donc de mesure nulle. L’intégrale vaut 0."
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "difficulte": 3,
      "contenu": "Sur $[0;1]$, $f_n(x)=x^n$. Limite presque partout et limite des intégrales ?",
      "solution": "$f_n\\to0$ sauf en 1. Les intégrales valent $1/(n+1)\\to0$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "difficulte": 3,
      "contenu": "Pourquoi $n\\mathbf1_{]0;1/n[}$ tend vers 0 presque partout sans que les intégrales tendent vers 0 ?",
      "solution": "Pour chaque $x>0$, la fonction est finalement nulle. Son intégrale vaut toujours 1. Aucune domination intégrable commune ne découle de la seule convergence ponctuelle."
    }
  ]
});
