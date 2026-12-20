// Contenu généré depuis contenus/terminale.txt
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "terminale-congruences",
  "niveau": "terminale",
  "theme": "Arithmétique",
  "titre": "Arithmétique · maths expertes",
  "ordre": 17,
  "prerequis": [
    "seconde-divisibilite"
  ],
  "ressources": [
    "bo-terminale-2019",
    "bo-terminale",
    "eduscol",
    "sesamath",
    "bo-expertes",
    "bibmath-general"
  ],
  "sections": [
    {
      "type": "cours",
      "titre": "À quoi cela sert-il ?",
      "contenu": "Les heures d’une horloge se répètent. Les congruences décrivent ce calcul avec des restes."
    },
    {
      "type": "definition",
      "titre": "Congruence",
      "contenu": "$a\\equiv b\\pmod m$ signifie que $m$ divise $a-b$, pour $m\\geq2$."
    },
    {
      "type": "theoreme",
      "titre": "Compatibilité du produit",
      "contenu": "Si $a\\equiv b$ et $c\\equiv d$ modulo $m$, alors $ac\\equiv bd$ modulo $m$."
    },
    {
      "type": "demonstration",
      "titre": "Justification",
      "contenu": "$ac-bd=(a-b)c+b(c-d)$ est une somme de multiples de $m$."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Réduire les nombres modulo $m$\n2. Effectuer les opérations\n3. Réduire le résultat"
    },
    {
      "type": "exemple",
      "titre": "$17$ modulo 5",
      "contenu": "Exemple guidé.",
      "solution": "$17=3\\times5+2$, donc reste 2."
    },
    {
      "type": "exemple",
      "titre": "$3^4$ modulo 7",
      "contenu": "Exemple guidé.",
      "solution": "$3^2\\equiv2$, donc $3^4\\equiv4$."
    },
    {
      "type": "piege",
      "titre": "Point de vigilance",
      "contenu": "On ne simplifie un facteur modulo $m$ que sous des conditions appropriées."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "difficulte": 1,
      "contenu": "Reste de 13 modulo 4 ?",
      "solution": "1."
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "difficulte": 1,
      "contenu": "$8+7$ modulo 3 ?",
      "solution": "0."
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "difficulte": 2,
      "contenu": "$6\\times7$ modulo 5 ?",
      "solution": "2."
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "difficulte": 2,
      "contenu": "$2^5$ modulo 3 ?",
      "solution": "$2\\equiv-1$, donc 2."
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "difficulte": 3,
      "contenu": "$5^3$ modulo 6 ?",
      "solution": "$5\\equiv-1$, donc $-1\\equiv5$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "difficulte": 3,
      "contenu": "Résoudre $3x\\equiv1\\pmod7$.",
      "solution": "$3\\times5=15\\equiv1$. Donc $x\\equiv5\\pmod7$."
    }
  ]
});
