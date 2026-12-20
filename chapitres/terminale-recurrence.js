// Contenu généré depuis contenus/terminale.txt
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "terminale-recurrence",
  "niveau": "terminale",
  "theme": "Logique",
  "titre": "Démonstration par récurrence",
  "ordre": 22,
  "prerequis": [
    "premiere-suites-numeriques",
    "premiere-algorithmique"
  ],
  "ressources": [
    "bo-terminale-2019",
    "bo-terminale",
    "eduscol",
    "sesamath",
    "bibmath-general"
  ],
  "sections": [
    {
      "type": "cours",
      "titre": "À quoi cela sert-il ?",
      "contenu": "Une chaîne de dominos illustre comment une propriété passe d’un rang au suivant."
    },
    {
      "type": "definition",
      "titre": "Hérédité",
      "contenu": "La propriété $P(n)$ est héréditaire si $P(n)\\Rightarrow P(n+1)$ pour tout rang considéré."
    },
    {
      "type": "theoreme",
      "titre": "Récurrence",
      "contenu": "Si $P(n_0)$ est vraie et si $P(n)\\Rightarrow P(n+1)$ pour tout $n\\geq n_0$, alors $P(n)$ est vraie pour tout $n\\geq n_0$."
    },
    {
      "type": "demonstration",
      "titre": "Justification",
      "contenu": "Un premier rang faux, s’il existait, aurait un prédécesseur vrai. L’hérédité imposerait alors qu’il soit vrai lui aussi."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Définir $P(n)$\n2. Vérifier le premier rang\n3. Supposer $P(n)$ et établir $P(n+1)$\n4. Conclure"
    },
    {
      "type": "exemple",
      "titre": "Somme de 1 à n",
      "contenu": "Exemple guidé.",
      "solution": "Initialiser à 1. Ajouter $n+1$ à $n(n+1)/2$ donne $(n+1)(n+2)/2$."
    },
    {
      "type": "exemple",
      "titre": "$2^n\\geq n+1$",
      "contenu": "Exemple guidé.",
      "solution": "À 0, égalité. Doubler $n+1$ donne au moins $n+2$ pour $n\\geq0$."
    },
    {
      "type": "piege",
      "titre": "Point de vigilance",
      "contenu": "L’hypothèse au rang $n$ sert à établir le rang $n+1$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "difficulte": 1,
      "contenu": "Première étape d’une récurrence ?",
      "solution": "L’initialisation."
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "difficulte": 1,
      "contenu": "Si $u_n=3n$, calculer $u_{n+1}$.",
      "solution": "$3n+3$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "difficulte": 2,
      "contenu": "Prouver que $n(n+1)$ est pair.",
      "solution": "À chaque rang, deux entiers consécutifs incluent un pair."
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "difficulte": 2,
      "contenu": "Prouver $1+2+\\cdots+n=n(n+1)/2$.",
      "solution": "Initialiser à 1 puis ajouter $n+1$ à la formule au rang $n$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "difficulte": 3,
      "contenu": "Montrer $5^n-1$ divisible par 4.",
      "solution": "$5^n\\equiv1\\pmod4$ car $5\\equiv1$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "difficulte": 3,
      "contenu": "Pour $u_0=1$, $u_{n+1}=2u_n+1$, prouver $u_n=2^{n+1}-1$.",
      "solution": "À 0, la formule donne 1. Si elle vaut au rang $n$, alors $u_{n+1}=2(2^{n+1}-1)+1=2^{n+2}-1$."
    }
  ]
});
