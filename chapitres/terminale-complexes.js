// Contenu généré depuis contenus/terminale.txt
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "terminale-complexes",
  "niveau": "terminale",
  "theme": "Algèbre",
  "titre": "Nombres complexes · maths expertes",
  "ordre": 16,
  "prerequis": [
    "premiere-trigonometrie"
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
      "contenu": "Un nombre complexe représente un point du plan et permet de calculer des rotations."
    },
    {
      "type": "definition",
      "titre": "Nombre complexe",
      "contenu": "Un complexe s’écrit $z=a+ib$ avec $a,b$ réels et $i^2=-1$."
    },
    {
      "type": "theoreme",
      "titre": "Module d’un produit",
      "contenu": "$|zw|=|z||w|$."
    },
    {
      "type": "demonstration",
      "titre": "Justification",
      "contenu": "Comme $z\\overline z=|z|^2$, on a $zw\\overline{zw}=(z\\overline z)(w\\overline w)$. Prendre les racines positives conclut."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Développer avec $i^2=-1$\n2. Regrouper réel et imaginaire\n3. Utiliser le conjugué pour un quotient"
    },
    {
      "type": "exemple",
      "titre": "$(1+i)^2$",
      "contenu": "Exemple guidé.",
      "solution": "Développer donne $1+2i-1=2i$."
    },
    {
      "type": "exemple",
      "titre": "Inverse de $1+i$",
      "contenu": "Exemple guidé.",
      "solution": "Multiplier par le conjugué donne $(1-i)/2$."
    },
    {
      "type": "piege",
      "titre": "Point de vigilance",
      "contenu": "Le conjugué change le signe de la partie imaginaire."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "difficulte": 1,
      "contenu": "Partie réelle de $3-2i$ ?",
      "solution": "3."
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "difficulte": 1,
      "contenu": "$i^2$ ?",
      "solution": "$-1$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "difficulte": 2,
      "contenu": "$(2+i)+(1-3i)$ ?",
      "solution": "$3-2i$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "difficulte": 2,
      "contenu": "Module de $3+4i$ ?",
      "solution": "5."
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "difficulte": 3,
      "contenu": "Résoudre $z^2=-9$ dans $\\mathbb C$.",
      "solution": "$z=\\pm3i$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "difficulte": 3,
      "contenu": "Écrire $(1+i)/(1-i)$ sous forme algébrique.",
      "solution": "Multiplier par $1+i$ donne $(1+i)^2/2=i$."
    }
  ]
});
