// Contenu généré depuis contenus/licence12.txt
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "licence12-recurrence",
  "niveau": "licence12",
  "theme": "Logique",
  "titre": "Récurrence et quantificateurs",
  "ordre": 17,
  "prerequis": [
    "premiere-algorithmique"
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
      "contenu": "Une preuve par étapes peut établir une propriété pour tous les entiers."
    },
    {
      "type": "definition",
      "titre": "Récurrence",
      "contenu": "Pour établir $P(n)$ pour tout entier $n\\geq n_0$, montrer l’initialisation puis $P(n)\\Rightarrow P(n+1)$."
    },
    {
      "type": "theoreme",
      "titre": "Principe",
      "contenu": "Si ces deux étapes sont établies, $P(n)$ est vraie pour tout $n\\geq n_0$."
    },
    {
      "type": "demonstration",
      "titre": "Justification",
      "contenu": "S’il existait un contre-exemple, le plus petit serait supérieur à $n_0$. Son prédécesseur satisferait $P$, contradiction."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Écrire la propriété\n2. Vérifier le rang initial\n3. Supposer la propriété au rang $n$\n4. Démontrer le rang suivant"
    },
    {
      "type": "exemple",
      "titre": "Somme des impairs",
      "contenu": "Exemple guidé.",
      "solution": "Si $1+3+\\cdots+(2n-1)=n^2$, ajouter $2n+1$ donne $(n+1)^2$. Initialiser à 1."
    },
    {
      "type": "exemple",
      "titre": "Parité de $3^n-1$",
      "contenu": "Exemple guidé.",
      "solution": "Pour tout entier naturel $n$, $3^n$ est impair, donc $3^n-1$ est pair."
    },
    {
      "type": "piege",
      "titre": "Point de vigilance",
      "contenu": "L’initialisation et l’hérédité sont toutes deux nécessaires."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "difficulte": 1,
      "contenu": "Négation de « pour tout $x$, $P(x)$ » ?",
      "solution": "« Il existe $x$ tel que non $P(x)$. »"
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "difficulte": 1,
      "contenu": "Négation de $x\\leq2$ ?",
      "solution": "$x>2$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "difficulte": 2,
      "contenu": "Prouver par récurrence $2+4+\\cdots+2n=n(n+1)$.",
      "solution": "Initialiser à 1. Ajouter $2(n+1)$ donne $(n+1)(n+2)$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "difficulte": 2,
      "contenu": "La réciproque de « multiple de 4 implique pair » est-elle vraie ?",
      "solution": "Non, 2 est pair et n’est pas multiple de 4."
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "difficulte": 3,
      "contenu": "Prouver $2^n\\geq n+1$ pour $n\\geq0$.",
      "solution": "À 0, égalité. Si $2^n\\geq n+1$, alors $2^{n+1}\\geq2n+2\\geq n+2$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "difficulte": 3,
      "contenu": "Nier « pour tout $x\\in\\mathbb R$, il existe $y\\in\\mathbb R$ tel que $x+y=0$ ».",
      "solution": "La négation est « il existe $x$ tel que pour tout $y$, $x+y\\ne0$ ». Elle est fausse puisque $y=-x$ convient."
    }
  ]
});
