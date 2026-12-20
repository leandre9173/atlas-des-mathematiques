// Contenu généré depuis contenus/licence3.txt
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "licence3-topologie",
  "niveau": "licence3",
  "theme": "Analyse",
  "titre": "Espaces métriques et continuité",
  "ordre": 10,
  "prerequis": [
    "terminale-limites"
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
      "contenu": "La notion de proximité permet d’étudier la continuité même lorsque les points ne sont pas des nombres."
    },
    {
      "type": "definition",
      "titre": "Distance",
      "contenu": "Une distance est une application positive, symétrique, séparante et satisfaisant l’inégalité triangulaire."
    },
    {
      "type": "theoreme",
      "titre": "Continuité séquentielle",
      "contenu": "Dans un espace métrique, $f$ est continue en $x$ si et seulement si toute suite $x_n\\to x$ vérifie $f(x_n)\\to f(x)$."
    },
    {
      "type": "demonstration",
      "titre": "Justification",
      "contenu": "La continuité implique directement la convergence des images. Si elle échoue, il existe $\\varepsilon>0$ et pour chaque $n$ un point à distance inférieure à $1/n$ dont l’image reste à distance au moins $\\varepsilon$."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Identifier les distances\n2. Écrire la condition epsilon-delta\n3. Contrôler la distance des images"
    },
    {
      "type": "exemple",
      "titre": "$f(x)=2x$",
      "contenu": "Exemple guidé.",
      "solution": "$|f(x)-f(y)|=2|x-y|$. Prendre $\\delta=\\varepsilon/2$."
    },
    {
      "type": "exemple",
      "titre": "$f(x)=x^2$ en 1",
      "contenu": "Exemple guidé.",
      "solution": "Si $|x-1|<1$, alors $|x+1|<3$. Prendre $\\delta=\\min(1,\\varepsilon/3)$."
    },
    {
      "type": "piege",
      "titre": "Point de vigilance",
      "contenu": "La continuité en chaque point n’implique pas la continuité uniforme."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "difficulte": 1,
      "contenu": "Distance usuelle entre 2 et 5 ?",
      "solution": "3."
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "difficulte": 1,
      "contenu": "Boule ouverte de centre 0 et rayon 2 dans $\\mathbb R$ ?",
      "solution": "$]-2;2[$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "difficulte": 2,
      "contenu": "$x_n=1/n$ converge-t-elle vers 0 ?",
      "solution": "Oui, pour $n>1/\\varepsilon$, $1/n<\\varepsilon$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "difficulte": 2,
      "contenu": "$f(x)=3x$ est-elle lipschitzienne ?",
      "solution": "Oui, de constante 3."
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "difficulte": 3,
      "contenu": "$f(x)=x^2$ est-elle uniformément continue sur $\\mathbb R$ ?",
      "solution": "Non. Prendre $x_n=n$ et $y_n=n+1/n$. La distance tend vers 0 mais celle des images tend vers 2."
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "difficulte": 3,
      "contenu": "Montrer qu’une limite dans un espace métrique est unique.",
      "solution": "Si $x_n\\to a$ et $x_n\\to b$, l’inégalité triangulaire donne $d(a,b)\\leq d(a,x_n)+d(x_n,b)\\to0$."
    }
  ]
});
