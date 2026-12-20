// Contenu généré depuis contenus/licence12.txt
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "licence12-fourier",
  "niveau": "licence12",
  "theme": "Analyse",
  "titre": "Séries de Fourier élémentaires",
  "ordre": 18,
  "prerequis": [
    "premiere-trigonometrie",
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
      "contenu": "Un signal périodique peut être étudié à l’aide de ses composantes sinusoïdales."
    },
    {
      "type": "definition",
      "titre": "Coefficient complexe",
      "contenu": "Pour une fonction intégrable de période $2\\pi$, $\\widehat f(n)=\\frac1{2\\pi}\\int_{-\\pi}^{\\pi}f(x)e^{-inx}dx$."
    },
    {
      "type": "theoreme",
      "titre": "Orthogonalité",
      "contenu": "L’intégrale normalisée de $e^{i(n-m)x}$ sur $[-\\pi;\\pi]$ vaut 1 si $n=m$ et 0 sinon."
    },
    {
      "type": "demonstration",
      "titre": "Justification",
      "contenu": "Si $n=m$, l’intégrande vaut 1. Sinon une primitive est $e^{i(n-m)x}/(i(n-m))$ et les valeurs aux bornes coïncident."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Identifier les fréquences\n2. Multiplier par l’exponentielle conjuguée\n3. Intégrer\n4. Normaliser"
    },
    {
      "type": "exemple",
      "titre": "$f=1$",
      "contenu": "Exemple guidé.",
      "solution": "Seul le coefficient d’indice 0 vaut 1, les autres valent 0."
    },
    {
      "type": "exemple",
      "titre": "$f(x)=\\cos x$",
      "contenu": "Exemple guidé.",
      "solution": "Écrire $\\cos x=(e^{ix}+e^{-ix})/2$. Les coefficients en 1 et $-1$ valent $1/2$."
    },
    {
      "type": "piege",
      "titre": "Point de vigilance",
      "contenu": "La normalisation du coefficient dépend de la convention choisie."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "difficulte": 1,
      "contenu": "$\\widehat 1(0)$ ?",
      "solution": "1."
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "difficulte": 1,
      "contenu": "$\\widehat 1(2)$ ?",
      "solution": "0."
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "difficulte": 2,
      "contenu": "Coefficient d’indice 1 de $\\sin x$ ?",
      "solution": "$1/(2i)$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "difficulte": 2,
      "contenu": "Coefficient d’indice 0 de $2+\\cos x$ ?",
      "solution": "2."
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "difficulte": 3,
      "contenu": "Coefficients de $e^{3ix}$ ?",
      "solution": "1 à l’indice 3 et 0 ailleurs."
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "difficulte": 3,
      "contenu": "Coefficient d’indice 2 de $e^{ix}+2e^{2ix}$ ?",
      "solution": "2 par orthogonalité."
    }
  ]
});
