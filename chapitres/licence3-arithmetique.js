// Contenu généré depuis contenus/licence3.txt
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "licence3-arithmetique",
  "niveau": "licence3",
  "theme": "Arithmétique",
  "titre": "Théorème chinois des restes",
  "ordre": 17,
  "prerequis": [
    "licence12-euclide",
    "terminale-congruences"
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
      "contenu": "Deux calendriers périodiques conduisent à chercher un entier satisfaisant plusieurs contraintes de reste."
    },
    {
      "type": "definition",
      "titre": "Coprimalité",
      "contenu": "Deux entiers sont premiers entre eux si leur pgcd vaut 1."
    },
    {
      "type": "theoreme",
      "titre": "Restes chinois",
      "contenu": "Pour des modules $m,n$ premiers entre eux, chaque couple de restes définit une unique classe modulo $mn$."
    },
    {
      "type": "demonstration",
      "titre": "Justification",
      "contenu": "Bézout donne $um+vn=1$. Pour les restes $a$ modulo $m$ et $b$ modulo $n$, prendre $x=avn+bum$. Deux solutions diffèrent d’un multiple de $m$ et de $n$, donc de $mn$."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Vérifier la coprimalité\n2. Calculer Bézout\n3. Construire une solution\n4. Réduire modulo le produit"
    },
    {
      "type": "exemple",
      "titre": "$x\\equiv1$ modulo 2 et $x\\equiv2$ modulo 3",
      "contenu": "Exemple guidé.",
      "solution": "$x=5$ convient et toutes les solutions valent $5+6k$."
    },
    {
      "type": "exemple",
      "titre": "$x\\equiv0$ modulo 3 et $x\\equiv1$ modulo 4",
      "contenu": "Exemple guidé.",
      "solution": "$x=9$ convient modulo 12."
    },
    {
      "type": "piege",
      "titre": "Point de vigilance",
      "contenu": "Le théorème chinois sous cette forme exige des modules premiers entre eux."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "difficulte": 1,
      "contenu": "Reste de 14 modulo 5 ?",
      "solution": "4."
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "difficulte": 1,
      "contenu": "Inverse de 2 modulo 3 ?",
      "solution": "2."
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "difficulte": 2,
      "contenu": "Résoudre $x\\equiv0$ modulo 2 et $x\\equiv1$ modulo 3.",
      "solution": "$x\\equiv4\\pmod6$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "difficulte": 2,
      "contenu": "Résoudre $x\\equiv2$ modulo 3 et $x\\equiv3$ modulo 5.",
      "solution": "$8$ satisfait les deux, donc $x\\equiv8\\pmod{15}$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "difficulte": 3,
      "contenu": "Résoudre $x\\equiv1$ modulo 4 et $x\\equiv2$ modulo 6.",
      "solution": "Aucune solution, les restes ont des parités différentes alors que les modules sont pairs."
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "difficulte": 3,
      "contenu": "Résoudre $x\\equiv2$ modulo 5 et $x\\equiv3$ modulo 7.",
      "solution": "Écrire $x=2+5k$. Il faut $5k\\equiv1\\pmod7$, donc $k\\equiv3$ et $x\\equiv17\\pmod{35}$."
    }
  ]
});
