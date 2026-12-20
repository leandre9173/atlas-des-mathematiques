// Contenu généré depuis contenus/licence12.txt
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "licence12-suites-series",
  "niveau": "licence12",
  "theme": "Analyse",
  "titre": "Séries numériques",
  "ordre": 10,
  "prerequis": [
    "terminale-suites-limites"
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
      "contenu": "Additionner une infinité de termes demande d’étudier les sommes partielles."
    },
    {
      "type": "definition",
      "titre": "Série convergente",
      "contenu": "La série de terme général $u_n$ converge si $S_N=\\sum_{n=0}^N u_n$ admet une limite finie."
    },
    {
      "type": "theoreme",
      "titre": "Série géométrique",
      "contenu": "Si $|q|<1$, $\\sum_{n=0}^{\\infty}q^n=1/(1-q)$."
    },
    {
      "type": "demonstration",
      "titre": "Justification",
      "contenu": "La somme finie vaut $(1-q^{N+1})/(1-q)$ et $q^{N+1}$ tend vers zéro."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Calculer la somme partielle\n2. Étudier la limite\n3. Identifier la somme"
    },
    {
      "type": "exemple",
      "titre": "$\\sum_{n=0}^{\\infty}(1/3)^n$",
      "contenu": "Exemple guidé.",
      "solution": "La somme vaut $1/(1-1/3)=3/2$."
    },
    {
      "type": "exemple",
      "titre": "Série de terme constant 1",
      "contenu": "Exemple guidé.",
      "solution": "Les sommes partielles valent $N+1$ et divergent."
    },
    {
      "type": "piege",
      "titre": "Point de vigilance",
      "contenu": "La convergence du terme général vers zéro est nécessaire mais insuffisante."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "difficulte": 1,
      "contenu": "Somme de 1 à $N+1$ termes égaux à 1 ?",
      "solution": "$N+1$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "difficulte": 1,
      "contenu": "Somme de la série géométrique de raison $1/2$ ?",
      "solution": "2."
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "difficulte": 2,
      "contenu": "Somme de $\\sum_{n=0}^\\infty 2(1/4)^n$ ?",
      "solution": "$2/(3/4)=8/3$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "difficulte": 2,
      "contenu": "La série $(-1)^n$ converge-t-elle ?",
      "solution": "Non. Les sommes partielles alternent entre 1 et 0."
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "difficulte": 3,
      "contenu": "Somme de $\\sum_{n=1}^\\infty (1/3)^n$ ?",
      "solution": "Retirer le terme initial 1 de $3/2$ donne $1/2$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "difficulte": 3,
      "contenu": "Si $\\sum u_n$ converge, pourquoi $u_n\\to0$ ?",
      "solution": "$u_n=S_n-S_{n-1}$ et les deux sommes tendent vers la même limite. La réciproque est fausse pour la série harmonique."
    }
  ]
});
