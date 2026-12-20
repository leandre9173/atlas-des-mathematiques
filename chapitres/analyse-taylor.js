// Chapitre original du parcours supérieur Atlas.
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "analyse-taylor",
  "niveau": "licence12",
  "theme": "Analyse",
  "titre": "Formules de Taylor et approximations",
  "ordre": 40,
  "prerequis": [
    "premiere-derivation",
    "terminale-primitives"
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
      "contenu": "Près d’un point, une fonction régulière peut être approchée par un polynôme pour effectuer des calculs simples."
    },
    {
      "type": "definition",
      "titre": "Définition",
      "contenu": "Pour une fonction $C^{n+1}$ sur un intervalle contenant $a$ et $x$, le polynôme de Taylor est $T_n(x)=\\sum_{k=0}^n f^{(k)}(a)(x-a)^k/k!$."
    },
    {
      "type": "theoreme",
      "titre": "Résultat essentiel",
      "contenu": "La formule de Taylor-Lagrange donne $f(x)=T_n(x)+f^{(n+1)}(c)(x-a)^{n+1}/(n+1)!$ pour un $c$ entre $a$ et $x$."
    },
    {
      "type": "demonstration",
      "titre": "Idée de la démonstration",
      "contenu": "Le reste découle d’applications successives du théorème des accroissements finis à la différence entre la fonction et son polynôme, avec un terme auxiliaire choisi pour s’annuler en $x$."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Calculer les dérivées au point $a$.\n2. Construire le polynôme.\n3. Majorer la dérivée suivante pour borner le reste."
    },
    {
      "type": "exemple",
      "titre": "Exemple corrigé",
      "contenu": "Pour $e^x$ en 0, $T_2(x)=1+x+x^2/2$. Pour $0\\le x\\le 0,1$, le reste est au plus $e^{0,1}|x|^3/6$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "contenu": "Donner $T_2$ de $\\cos x$ en 0.",
      "solution": "Les dérivées en 0 valent $1,0,-1$. Ainsi $T_2=1-x^2/2$.",
      "difficulte": 1
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "contenu": "Donner $T_3$ de $\\sin x$ en 0.",
      "solution": "Les dérivées en 0 valent $0,1,0,-1$. Donc $T_3=x-x^3/6$.",
      "difficulte": 1
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "contenu": "Majorer l’erreur de $\\sin x\\simeq x$ pour $|x|\\le0,1$ via Taylor à l’ordre 2.",
      "solution": "Le polynôme vaut $x$ et la dérivée troisième est bornée par 1. Le reste est au plus $|x|^3/6\\le1/6000$.",
      "difficulte": 2
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "contenu": "Donner $T_2$ de $\\log(1+x)$ en 0.",
      "solution": "Les dérivées en 0 valent $0,1,-1$. On obtient $x-x^2/2$.",
      "difficulte": 2
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "contenu": "Approcher $e^{0,1}$ à l’ordre 1 et borner l’erreur.",
      "solution": "Le polynôme vaut 1,1. Pour $0\\le x\\le0,1$, $e^x\\le e^{0,1}$, donc le reste est au plus $e^{0,1}/200$.",
      "difficulte": 3
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "contenu": "Pourquoi un polynôme de Taylor ne garantit-il pas une série égale à la fonction ?",
      "solution": "Il faut montrer que le reste tend vers zéro avec l’ordre. Une fonction lisse peut avoir toutes ses dérivées nulles en 0 sans être identiquement nulle.",
      "difficulte": 3
    }
  ]
});
