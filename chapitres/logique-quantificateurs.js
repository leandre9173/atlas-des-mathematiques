// Chapitre original du parcours supérieur Atlas.
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "logique-quantificateurs",
  "niveau": "licence12",
  "theme": "Logique",
  "titre": "Quantificateurs et rédaction des preuves",
  "ordre": 44,
  "prerequis": [
    "terminale-logique",
    "licence12-recurrence"
  ],
  "ressources": [
    "exo7",
    "mit",
    "bibmath",
    "proofwiki"
  ],
  "sections": [
    {
      "type": "cours",
      "titre": "À quoi cela sert-il ?",
      "contenu": "Une preuve précise indique quels objets sont choisis et de quoi chaque choix dépend."
    },
    {
      "type": "definition",
      "titre": "Définition",
      "contenu": "La négation de $\\forall x\\,P(x)$ est $\\exists x\\,\\neg P(x)$. La négation de $\\exists x\\,P(x)$ est $\\forall x\\,\\neg P(x)$."
    },
    {
      "type": "theoreme",
      "titre": "Résultat essentiel",
      "contenu": "Pour réfuter une implication universelle, il suffit d’un cas où l’hypothèse est vraie et la conclusion fausse."
    },
    {
      "type": "demonstration",
      "titre": "Idée de la démonstration",
      "contenu": "Une implication $P\\Rightarrow Q$ est fausse exactement lorsque $P$ est vraie et $Q$ fausse. Un tel témoin réfute donc la proposition universelle."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Écrire les quantificateurs dans leur ordre.\n2. Nier chaque quantificateur.\n3. Nier la propriété finale et préciser les domaines."
    },
    {
      "type": "exemple",
      "titre": "Exemple corrigé",
      "contenu": "La négation de « pour tout réel $x$, $x^2>0$ » est « il existe un réel $x$ tel que $x^2\\le0$ », avec témoin 0."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "contenu": "Nier $\\forall x\\in\\mathbb R,\\exists y\\in\\mathbb R:y>x$.",
      "solution": "La négation est $\\exists x\\in\\mathbb R,\\forall y\\in\\mathbb R:y\\le x$.",
      "difficulte": 1
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "contenu": "Donner un contre-exemple à « tout réel a un carré strictement positif ».",
      "solution": "Le réel 0 a pour carré 0.",
      "difficulte": 1
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "contenu": "Nier $\\exists n\\in\\mathbb N,\\forall m\\in\\mathbb N:m\\le n$.",
      "solution": "La négation est $\\forall n\\in\\mathbb N,\\exists m\\in\\mathbb N:m>n$.",
      "difficulte": 2
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "contenu": "La réciproque de « multiple de 4 implique pair » est-elle vraie ?",
      "solution": "Non. 2 est pair mais n’est pas multiple de 4.",
      "difficulte": 2
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "contenu": "Écrire la négation de « $u_n$ tend vers 0 ».",
      "solution": "Il existe $\\varepsilon>0$ tel que pour tout $N$ il existe $n\\ge N$ avec $|u_n|\\ge\\varepsilon$.",
      "difficulte": 3
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "contenu": "Prouver que si $a\\ne0$ et $ab=0$ dans $\\mathbb R$, alors $b=0$.",
      "solution": "Multiplier par l’inverse de $a$ donne $b=a^{-1}0=0$.",
      "difficulte": 3
    }
  ]
});
