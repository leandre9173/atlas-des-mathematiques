// Contenu généré depuis contenus/seconde.txt
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "seconde-divisibilite",
  "niveau": "seconde",
  "theme": "Arithmétique",
  "titre": "Divisibilité et nombres premiers",
  "ordre": 16,
  "prerequis": [],
  "ressources": [
    "bo-seconde",
    "eduscol",
    "sesamath",
    "bibmath-general"
  ],
  "sections": [
    {
      "type": "cours",
      "titre": "À quoi cela sert-il ?",
      "contenu": "Répartir des objets en groupes de même taille conduit à chercher des diviseurs communs."
    },
    {
      "type": "definition",
      "titre": "Diviseur",
      "contenu": "Un entier non nul $d$ divise $n$ s’il existe un entier $k$ tel que $n=dk$."
    },
    {
      "type": "theoreme",
      "titre": "Division euclidienne",
      "contenu": "Pour $a$ entier et $b$ entier strictement positif, il existe un unique couple $(q,r)$ tel que $a=bq+r$ et $0\\leq r<b$."
    },
    {
      "type": "demonstration",
      "titre": "Justification",
      "contenu": "Prendre $q=\\lfloor a/b\\rfloor$ donne le reste voulu. Deux restes admissibles différeraient d’un multiple de $b$ de valeur absolue inférieure à $b$, donc seraient égaux."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Diviser par le nombre positif\n2. Prendre la partie entière du quotient\n3. Calculer et vérifier le reste"
    },
    {
      "type": "exemple",
      "titre": "Division de 29 par 5",
      "contenu": "Exemple guidé.",
      "solution": "$29=5\\times5+4$."
    },
    {
      "type": "exemple",
      "titre": "Division de $-7$ par 3",
      "contenu": "Exemple guidé.",
      "solution": "$-7=3(-3)+2$."
    },
    {
      "type": "piege",
      "titre": "Point de vigilance",
      "contenu": "Le reste euclidien est toujours positif ou nul et strictement inférieur au diviseur positif."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "difficulte": 1,
      "contenu": "Reste de 17 par 4 ?",
      "solution": "1 car $17=4\\times4+1$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "difficulte": 1,
      "contenu": "21 est-il divisible par 7 ?",
      "solution": "Oui, $21=7\\times3$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "difficulte": 2,
      "contenu": "Quotient et reste de 43 par 6 ?",
      "solution": "$43=6\\times7+1$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "difficulte": 2,
      "contenu": "Décomposer 30 en facteurs premiers.",
      "solution": "$30=2\\times3\\times5$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "difficulte": 3,
      "contenu": "Division euclidienne de $-19$ par 4 ?",
      "solution": "$-19=4(-5)+1$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "difficulte": 3,
      "contenu": "Montrer que la somme de deux multiples de 7 est multiple de 7.",
      "solution": "$7a+7b=7(a+b)$ et $a+b$ est entier."
    }
  ]
});
