// Contenu généré depuis contenus/avance.txt
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "avance-distributions",
  "niveau": "avance",
  "theme": "Analyse",
  "titre": "Distributions et dérivation faible",
  "ordre": 14,
  "prerequis": [
    "licence3-lebesgue",
    "licence12-integration"
  ],
  "ressources": [
    "exo7-deux",
    "proofwiki",
    "lean",
    "mit-analyse"
  ],
  "sections": [
    {
      "type": "cours",
      "titre": "À quoi cela sert-il ?",
      "contenu": "Une masse concentrée en un point peut être manipulée par son action sur des fonctions tests."
    },
    {
      "type": "definition",
      "titre": "Distribution de Dirac",
      "contenu": "La distribution $\\delta_a$ agit sur une fonction test $\\varphi$ par $\\langle\\delta_a,\\varphi\\rangle=\\varphi(a)$."
    },
    {
      "type": "theoreme",
      "titre": "Dérivée distributionnelle",
      "contenu": "Pour une distribution $T$, $\\langle T',\\varphi\\rangle=-\\langle T,\\varphi'\\rangle$."
    },
    {
      "type": "demonstration",
      "titre": "Justification",
      "contenu": "Cette définition prolonge la dérivée usuelle. Pour une fonction régulière à support adapté, l’intégration par parties annule les termes de bord des fonctions tests compactement supportées."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Choisir une fonction test lisse à support compact\n2. Appliquer la définition\n3. Reporter les dérivées sur la fonction test"
    },
    {
      "type": "exemple",
      "titre": "Action de $\\delta_0$ sur $\\varphi$",
      "contenu": "Exemple guidé.",
      "solution": "Elle vaut $\\varphi(0)$."
    },
    {
      "type": "exemple",
      "titre": "Action de $\\delta'_1$",
      "contenu": "Exemple guidé.",
      "solution": "Elle vaut $-\\varphi'(1)$."
    },
    {
      "type": "piege",
      "titre": "Point de vigilance",
      "contenu": "La dérivée distributionnelle introduit un signe par dérivation."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "difficulte": 1,
      "contenu": "$\\langle\\delta_2,\\varphi\\rangle$ ?",
      "solution": "$\\varphi(2)$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "difficulte": 1,
      "contenu": "$\\langle\\delta'_0,\\varphi\\rangle$ ?",
      "solution": "$-\\varphi'(0)$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "difficulte": 2,
      "contenu": "$\\langle\\delta''_a,\\varphi\\rangle$ ?",
      "solution": "$\\varphi''(a)$ car les deux signes se compensent."
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "difficulte": 2,
      "contenu": "Dérivée de la fonction de Heaviside au sens des distributions ?",
      "solution": "$\\delta_0$, par intégration de $-\\varphi'$ sur $[0,\\infty[$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "difficulte": 3,
      "contenu": "Action de $3\\delta_0-2\\delta_1$ ?",
      "solution": "$3\\varphi(0)-2\\varphi(1)$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "difficulte": 3,
      "contenu": "Dérivée distributionnelle de $|x|$ puis dérivée seconde ?",
      "solution": "La première est la fonction signe presque partout. Sa dérivée est $2\\delta_0$ par le saut de taille 2."
    }
  ]
});
