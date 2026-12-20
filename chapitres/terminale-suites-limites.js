// Contenu généré depuis contenus/terminale.txt
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "terminale-suites-limites",
  "niveau": "terminale",
  "theme": "Analyse",
  "titre": "Convergence des suites",
  "ordre": 14,
  "prerequis": [
    "premiere-suites-numeriques"
  ],
  "ressources": [
    "bo-terminale-2019",
    "bo-terminale",
    "eduscol",
    "sesamath",
    "geogebra",
    "bibmath-general"
  ],
  "sections": [
    {
      "type": "cours",
      "titre": "À quoi cela sert-il ?",
      "contenu": "Une itération peut se stabiliser près d’une valeur, osciller ou croître sans borne."
    },
    {
      "type": "definition",
      "titre": "Convergence",
      "contenu": "Une suite converge vers $L$ si pour tout $\\varepsilon>0$ ses termes sont à distance de $L$ inférieure à $\\varepsilon$ à partir d’un certain rang."
    },
    {
      "type": "theoreme",
      "titre": "Suite monotone bornée",
      "contenu": "Toute suite réelle croissante et majorée converge."
    },
    {
      "type": "demonstration",
      "titre": "Justification",
      "contenu": "L’ensemble de ses termes possède une borne supérieure $L$. Pour tout $\\varepsilon>0$, un terme dépasse $L-\\varepsilon$. Les suivants restent entre ce terme et $L$, donc convergent vers $L$."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Étudier la monotonie\n2. Trouver une borne\n3. Conclure à la convergence\n4. Chercher la limite si possible"
    },
    {
      "type": "exemple",
      "titre": "$u_n=1/(n+1)$",
      "contenu": "Exemple guidé.",
      "solution": "Les termes tendent vers zéro."
    },
    {
      "type": "exemple",
      "titre": "$u_n=(-1)^n$",
      "contenu": "Exemple guidé.",
      "solution": "Les sous-suites paires et impaires ont des limites différentes, donc la suite diverge."
    },
    {
      "type": "piege",
      "titre": "Point de vigilance",
      "contenu": "Une suite croissante n’est pas forcément convergente sans majorant."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "difficulte": 1,
      "contenu": "Limite de $1/n$ ?",
      "solution": "0."
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "difficulte": 1,
      "contenu": "Limite de $(1/2)^n$ ?",
      "solution": "0."
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "difficulte": 2,
      "contenu": "Limite de $3+2/n$ ?",
      "solution": "3."
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "difficulte": 2,
      "contenu": "$u_n=1-1/(n+1)$ est-elle croissante ?",
      "solution": "$u_{n+1}-u_n=1/((n+1)(n+2))>0$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "difficulte": 3,
      "contenu": "$u_0=0$, $u_{n+1}=(u_n+4)/2$. Limite ?",
      "solution": "Par récurrence $0\\leq u_n\\leq4$. La différence vaut $(4-u_n)/2\\geq0$. La limite satisfait $L=(L+4)/2$, donc 4."
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "difficulte": 3,
      "contenu": "Limite de $n(1/2)^n$ ?",
      "solution": "Pour $n\\geq2$, le rapport du terme suivant au terme courant vaut $(n+1)/(2n)\\leq3/4$. Une majoration géométrique donne 0."
    }
  ]
});
