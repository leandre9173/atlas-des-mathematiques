// Chapitre original du parcours supérieur Atlas.
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "arithmetique-groupes",
  "niveau": "licence3",
  "theme": "Arithmétique",
  "titre": "Congruences et théorème chinois des restes",
  "ordre": 41,
  "prerequis": [
    "licence3-arithmetique"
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
      "contenu": "Plusieurs contraintes de restes peuvent être résolues simultanément grâce à une seule classe modulo un produit."
    },
    {
      "type": "definition",
      "titre": "Définition",
      "contenu": "Deux entiers sont congrus modulo $m$ si leur différence est divisible par $m$. Des modules sont premiers entre eux deux à deux si chaque paire a pour PGCD 1."
    },
    {
      "type": "theoreme",
      "titre": "Résultat essentiel",
      "contenu": "Pour des modules deux à deux premiers entre eux, chaque système de congruences admet une unique solution modulo leur produit."
    },
    {
      "type": "demonstration",
      "titre": "Idée de la démonstration",
      "contenu": "Pour $M=\\prod m_i$, construire des coefficients égaux à 1 modulo $m_i$ et 0 modulo les autres grâce à Bézout. Leur combinaison donne une solution. Deux solutions diffèrent d’un multiple de chaque module, donc de $M$."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Calculer le produit des modules.\n2. Construire les inverses des produits partiels.\n3. Additionner les contributions et réduire."
    },
    {
      "type": "exemple",
      "titre": "Exemple corrigé",
      "contenu": "Pour $x\\equiv1\\pmod3$ et $x\\equiv2\\pmod5$, on peut prendre $x=7$. Les solutions sont $7+15k$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "contenu": "Résoudre $x\\equiv2\\pmod3$, $x\\equiv1\\pmod2$.",
      "solution": "Les entiers congrus à 2 modulo 3 sont 2, 5, 8 modulo 6. Seul 5 est impair. Donc $x\\equiv5\\pmod6$.",
      "difficulte": 1
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "contenu": "Résoudre $x\\equiv0\\pmod4$, $x\\equiv1\\pmod3$.",
      "solution": "Les multiples de 4 modulo 12 sont 0, 4, 8. Le seul qui vaut 1 modulo 3 est 4.",
      "difficulte": 1
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "contenu": "Résoudre $x\\equiv1\\pmod2$, $x\\equiv0\\pmod3$, $x\\equiv2\\pmod5$.",
      "solution": "Les multiples impairs de 3 sont 3, 9, 15, 21, 27. Le premier qui vaut 2 modulo 5 est 27. Donc $x\\equiv27\\pmod{30}$.",
      "difficulte": 2
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "contenu": "Le système $x\\equiv1\\pmod4$, $x\\equiv2\\pmod6$ est-il compatible ?",
      "solution": "Non. La première congruence impose un entier impair et la seconde un entier pair.",
      "difficulte": 2
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "contenu": "Calculer l’inverse de 3 modulo 7.",
      "solution": "Comme $3\\times5=15\\equiv1\\pmod7$, l’inverse vaut 5.",
      "difficulte": 3
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "contenu": "Résoudre $4x\\equiv2\\pmod6$.",
      "solution": "Diviser par 2 donne $2x\\equiv1\\pmod3$, donc $x\\equiv2\\pmod3$. Modulo 6, les solutions sont 2 et 5.",
      "difficulte": 3
    }
  ]
});
