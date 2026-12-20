// Contenu généré depuis contenus/licence3.txt
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "licence3-corps-extensions",
  "niveau": "licence3",
  "theme": "Algèbre",
  "titre": "Corps et extensions",
  "ordre": 21,
  "prerequis": [
    "licence3-anneaux"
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
      "contenu": "Ajouter une racine à un corps permet de résoudre une équation qui n’y avait pas de solution."
    },
    {
      "type": "definition",
      "titre": "Extension",
      "contenu": "Un corps $L$ est une extension de $K$ si $K$ est un sous-corps de $L$."
    },
    {
      "type": "theoreme",
      "titre": "Formule de la tour",
      "contenu": "Si $K\\subset L\\subset M$ sont des extensions finies, $[M:K]=[M:L][L:K]$."
    },
    {
      "type": "demonstration",
      "titre": "Justification",
      "contenu": "Les produits d’éléments d’une base de $M$ sur $L$ et d’une base de $L$ sur $K$ forment une base de $M$ sur $K$ par développement des coefficients."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Identifier les corps\n2. Trouver un polynôme annulateur\n3. Vérifier son irréductibilité\n4. Calculer le degré"
    },
    {
      "type": "exemple",
      "titre": "$\\mathbb Q(\\sqrt2)$ sur $\\mathbb Q$",
      "contenu": "Exemple guidé.",
      "solution": "Le polynôme $X^2-2$ est irréductible sur $\\mathbb Q$, donc le degré vaut 2."
    },
    {
      "type": "exemple",
      "titre": "$\\mathbb C$ sur $\\mathbb R$",
      "contenu": "Exemple guidé.",
      "solution": "Une base est $(1,i)$, donc le degré vaut 2."
    },
    {
      "type": "piege",
      "titre": "Point de vigilance",
      "contenu": "Le degré d’une tour finie est un produit, pas une somme."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "difficulte": 1,
      "contenu": "Degré de $\\mathbb Q$ sur lui-même ?",
      "solution": "1."
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "difficulte": 1,
      "contenu": "Degré de $\\mathbb C/\\mathbb R$ ?",
      "solution": "2."
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "difficulte": 2,
      "contenu": "$X^2+1$ a-t-il une racine réelle ?",
      "solution": "Non, car un carré réel est positif ou nul."
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "difficulte": 2,
      "contenu": "Base de $\\mathbb Q(\\sqrt3)$ sur $\\mathbb Q$ ?",
      "solution": "$(1,\\sqrt3)$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "difficulte": 3,
      "contenu": "Le degré d’une tour de degrés 2 puis 3 ?",
      "solution": "$2\\times3=6$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "difficulte": 3,
      "contenu": "Pourquoi $\\sqrt2+\\sqrt2$ appartient-il à $\\mathbb Q(\\sqrt2)$ ?",
      "solution": "Il vaut $2\\sqrt2$, combinaison linéaire des éléments de la base."
    }
  ]
});
