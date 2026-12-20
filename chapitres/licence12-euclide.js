// Contenu généré depuis contenus/licence12.txt
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "licence12-euclide",
  "niveau": "licence12",
  "theme": "Arithmétique",
  "titre": "Bézout et algorithme d’Euclide",
  "ordre": 15,
  "prerequis": [
    "seconde-divisibilite"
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
      "contenu": "Trouver une unité commune pour deux longueurs entières conduit au plus grand commun diviseur."
    },
    {
      "type": "definition",
      "titre": "Identité de Bézout",
      "contenu": "Pour des entiers $a,b$ non tous deux nuls, il existe $u,v$ entiers tels que $au+bv=\\operatorname{pgcd}(a,b)$."
    },
    {
      "type": "theoreme",
      "titre": "Invariance du pgcd",
      "contenu": "$\\operatorname{pgcd}(a,b)=\\operatorname{pgcd}(b,a-bq)$ pour tout entier $q$."
    },
    {
      "type": "demonstration",
      "titre": "Justification",
      "contenu": "Les diviseurs communs de $a,b$ divisent $a-bq$. Réciproquement ceux de $b,a-bq$ divisent leur somme $a$."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Effectuer des divisions euclidiennes\n2. S’arrêter au dernier reste non nul\n3. Remonter pour obtenir Bézout"
    },
    {
      "type": "exemple",
      "titre": "$\\operatorname{pgcd}(30,18)$",
      "contenu": "Exemple guidé.",
      "solution": "$30=18+12$, $18=12+6$, donc le pgcd est 6."
    },
    {
      "type": "exemple",
      "titre": "Bézout pour 30 et 18",
      "contenu": "Exemple guidé.",
      "solution": "$6=18-12=2\\times18-30$."
    },
    {
      "type": "piege",
      "titre": "Point de vigilance",
      "contenu": "Le pgcd est choisi positif lorsque les entiers ne sont pas tous deux nuls."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "difficulte": 1,
      "contenu": "$\\operatorname{pgcd}(8,12)$ ?",
      "solution": "4."
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "difficulte": 1,
      "contenu": "7 et 10 sont-ils premiers entre eux ?",
      "solution": "Oui, leur pgcd vaut 1."
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "difficulte": 2,
      "contenu": "$\\operatorname{pgcd}(84,30)$ ?",
      "solution": "$84=2\\times30+24$, $30=24+6$, donc 6."
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "difficulte": 2,
      "contenu": "Écrire 1 comme combinaison de 5 et 3.",
      "solution": "$1=2\\times3-5$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "difficulte": 3,
      "contenu": "Bézout pour 17 et 5 ?",
      "solution": "$17=3\\times5+2$, $5=2\\times2+1$, donc $1=7\\times5-2\\times17$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "difficulte": 3,
      "contenu": "Résoudre $6x\\equiv3\\pmod9$.",
      "solution": "Diviser par 3 donne $2x\\equiv1\\pmod3$, donc $x\\equiv2\\pmod3$."
    }
  ]
});
