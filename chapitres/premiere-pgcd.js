// Contenu généré depuis contenus/premiere.txt
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "premiere-pgcd",
  "niveau": "premiere",
  "theme": "Arithmétique",
  "titre": "Divisibilité et Bézout · approfondissement",
  "ordre": 20,
  "prerequis": [
    "seconde-divisibilite"
  ],
  "ressources": [
    "bo",
    "eduscol",
    "sesamath",
    "bibmath-general"
  ],
  "sections": [
    {
      "type": "cours",
      "titre": "À quoi cela sert-il ?",
      "contenu": "Chercher des pas communs à deux rythmes conduit au pgcd et au plus petit multiple commun."
    },
    {
      "type": "definition",
      "titre": "Coprimalité",
      "contenu": "Deux entiers sont premiers entre eux si leur pgcd vaut 1."
    },
    {
      "type": "theoreme",
      "titre": "Bézout",
      "contenu": "Pour des entiers $a,b$ non tous deux nuls, il existe $u,v$ entiers tels que $au+bv=\\operatorname{pgcd}(a,b)$."
    },
    {
      "type": "demonstration",
      "titre": "Justification",
      "contenu": "Les divisions de l’algorithme d’Euclide conservent le pgcd. Remonter les égalités exprime le dernier reste non nul comme combinaison de $a$ et $b$."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Effectuer les divisions\n2. Identifier le dernier reste non nul\n3. Remonter les égalités"
    },
    {
      "type": "exemple",
      "titre": "$\\operatorname{pgcd}(21,15)$",
      "contenu": "Exemple guidé.",
      "solution": "$21=15+6$, $15=2\\times6+3$, donc le pgcd vaut 3."
    },
    {
      "type": "exemple",
      "titre": "Bézout pour 21 et 15",
      "contenu": "Exemple guidé.",
      "solution": "$3=15-2(21-15)=3\\times15-2\\times21$."
    },
    {
      "type": "piege",
      "titre": "Point de vigilance",
      "contenu": "Une identité de Bézout utilise des coefficients entiers éventuellement négatifs."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "difficulte": 1,
      "contenu": "$\\operatorname{pgcd}(6,9)$ ?",
      "solution": "3."
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "difficulte": 1,
      "contenu": "8 et 15 sont-ils premiers entre eux ?",
      "solution": "Oui."
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "difficulte": 2,
      "contenu": "$\\operatorname{pgcd}(35,20)$ ?",
      "solution": "$35=20+15$, $20=15+5$, donc 5."
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "difficulte": 2,
      "contenu": "Écrire 1 comme combinaison de 7 et 3.",
      "solution": "$1=7-2\\times3$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "difficulte": 3,
      "contenu": "$\\operatorname{pgcd}(48,18)$ et une identité de Bézout ?",
      "solution": "Le pgcd vaut 6 et $6=3\\times18-48$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "difficulte": 3,
      "contenu": "Si 7 divise $3n$ pour un entier $n$, pourquoi 7 divise-t-il $n$ ?",
      "solution": "Comme $1=5\\times3-2\\times7$, multiplier par $n$ montre que $n$ est divisible par 7."
    }
  ]
});
