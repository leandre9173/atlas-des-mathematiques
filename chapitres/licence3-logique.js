// Contenu généré depuis contenus/licence3.txt
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "licence3-logique",
  "niveau": "licence3",
  "theme": "Logique",
  "titre": "Logique et démonstration",
  "ordre": 19,
  "prerequis": [
    "licence12-recurrence"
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
      "contenu": "Une preuve précise distingue une hypothèse, une conclusion et les règles qui les relient."
    },
    {
      "type": "definition",
      "titre": "Implication",
      "contenu": "$P\\Rightarrow Q$ est fausse exactement lorsque $P$ est vraie et $Q$ fausse."
    },
    {
      "type": "theoreme",
      "titre": "Contraposée",
      "contenu": "$P\\Rightarrow Q$ est équivalente à $\\neg Q\\Rightarrow\\neg P$ en logique classique."
    },
    {
      "type": "demonstration",
      "titre": "Justification",
      "contenu": "Les deux implications sont fausses dans le même cas, à savoir $P$ vraie et $Q$ fausse."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Identifier les propositions\n2. Former leur négation\n3. Choisir une preuve directe ou par contraposée"
    },
    {
      "type": "exemple",
      "titre": "Si $n^2$ est impair alors $n$ est impair",
      "contenu": "Exemple guidé.",
      "solution": "La contraposée dit que si $n$ est pair, alors $n^2$ est pair. Écrire $n=2k$ donne $n^2=2(2k^2)$."
    },
    {
      "type": "exemple",
      "titre": "Nier une conjonction",
      "contenu": "Exemple guidé.",
      "solution": "$\\neg(P\\land Q)$ équivaut à $\\neg P\\lor\\neg Q$."
    },
    {
      "type": "piege",
      "titre": "Point de vigilance",
      "contenu": "Une implication et sa réciproque sont des énoncés différents."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "difficulte": 1,
      "contenu": "Nier $x=0$ ?",
      "solution": "$x\\ne0$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "difficulte": 1,
      "contenu": "Contraposée de $P\\Rightarrow Q$ ?",
      "solution": "$\\neg Q\\Rightarrow\\neg P$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "difficulte": 2,
      "contenu": "Nier $\\forall x\\,\\exists y\\,P(x,y)$.",
      "solution": "$\\exists x\\,\\forall y\\,\\neg P(x,y)$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "difficulte": 2,
      "contenu": "« $x>2$ implique $x>1$ » a-t-il une réciproque vraie ?",
      "solution": "Non, $x=1{,}5$ réfute la réciproque."
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "difficulte": 3,
      "contenu": "Nier « $f$ est continue en $a$ » en epsilon-delta.",
      "solution": "Il existe $\\varepsilon>0$ tel que pour tout $\\delta>0$ il existe $x$ du domaine avec $|x-a|<\\delta$ et $|f(x)-f(a)|\\geq\\varepsilon$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "difficulte": 3,
      "contenu": "Prouver que $\\sqrt2$ est irrationnel.",
      "solution": "Supposer $\\sqrt2=p/q$ en fraction irréductible. $p^2=2q^2$ impose $p$ pair, puis $q$ pair. Contradiction."
    }
  ]
});
