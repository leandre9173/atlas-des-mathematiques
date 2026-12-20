// Contenu généré depuis contenus/licence3.txt
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "licence3-anneaux",
  "niveau": "licence3",
  "theme": "Algèbre",
  "titre": "Anneaux et polynômes",
  "ordre": 13,
  "prerequis": [
    "premiere-second-degre",
    "licence3-groupes"
  ],
  "ressources": [
    "exo7-deux",
    "proofwiki",
    "lean",
    "mit-algebre",
    "bibmath-general"
  ],
  "sections": [
    {
      "type": "cours",
      "titre": "À quoi cela sert-il ?",
      "contenu": "Les polynômes permettent de manipuler des expressions en conservant une structure de calcul."
    },
    {
      "type": "definition",
      "titre": "Anneau",
      "contenu": "Un anneau possède une addition de groupe abélien et une multiplication associative distributive sur l’addition."
    },
    {
      "type": "theoreme",
      "titre": "Division euclidienne des polynômes",
      "contenu": "Sur un corps, pour $B\\ne0$, il existe un unique couple $(Q,R)$ tel que $A=BQ+R$ et $\\deg R<\\deg B$ ou $R=0$."
    },
    {
      "type": "demonstration",
      "titre": "Justification",
      "contenu": "Éliminer successivement le terme dominant de $A$ par un multiple de $B$ diminue le degré. Deux décompositions différeraient d’un multiple de $B$ de degré inférieur à celui de $B$, donc nul."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Diviser les termes dominants\n2. Soustraire le multiple\n3. Répéter jusqu’au degré requis\n4. Vérifier"
    },
    {
      "type": "exemple",
      "titre": "$(x^2-1)/(x-1)$",
      "contenu": "Exemple guidé.",
      "solution": "La division donne $Q=x+1$, $R=0$."
    },
    {
      "type": "exemple",
      "titre": "$(x^2+1)/(x-1)$",
      "contenu": "Exemple guidé.",
      "solution": "$x^2+1=(x-1)(x+1)+2$."
    },
    {
      "type": "piege",
      "titre": "Point de vigilance",
      "contenu": "La multiplication d’un anneau n’est pas nécessairement commutative."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "difficulte": 1,
      "contenu": "Degré de $3x^2+1$ ?",
      "solution": "2."
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "difficulte": 1,
      "contenu": "Évaluer $x^2+1$ en 2.",
      "solution": "5."
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "difficulte": 2,
      "contenu": "Diviser $x^2-4$ par $x-2$.",
      "solution": "Quotient $x+2$, reste 0."
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "difficulte": 2,
      "contenu": "Reste de $x^3$ modulo $x-1$ ?",
      "solution": "$1$, car $x^3=(x-1)(x^2+x+1)+1$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "difficulte": 3,
      "contenu": "Factoriser $x^3-1$ sur $\\mathbb R$.",
      "solution": "$(x-1)(x^2+x+1)$, le second facteur a discriminant négatif."
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "difficulte": 3,
      "contenu": "Diviser $x^3+2x+1$ par $x^2+1$.",
      "solution": "$x^3+2x+1=x(x^2+1)+(x+1)$."
    }
  ]
});
