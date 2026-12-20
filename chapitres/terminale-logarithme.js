// Contenu généré depuis contenus/terminale.txt
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "terminale-logarithme",
  "niveau": "terminale",
  "theme": "Analyse",
  "titre": "Logarithme népérien",
  "ordre": 12,
  "prerequis": [
    "premiere-exponentielle"
  ],
  "ressources": [
    "bo-terminale-2019",
    "bo-terminale",
    "eduscol",
    "sesamath",
    "geogebra",
    "bibmath-general"
  ],
  "sections": [
    {
      "type": "cours",
      "titre": "À quoi cela sert-il ?",
      "contenu": "Le logarithme transforme les multiplications en additions, ce qui simplifie la comparaison de grandes quantités."
    },
    {
      "type": "definition",
      "titre": "Logarithme",
      "contenu": "Pour $x>0$, $\\ln x$ est l’unique réel $y$ tel que $e^y=x$."
    },
    {
      "type": "theoreme",
      "titre": "Produit",
      "contenu": "Pour $a,b>0$, $\\ln(ab)=\\ln a+\\ln b$."
    },
    {
      "type": "demonstration",
      "titre": "Justification",
      "contenu": "L’exponentielle de $\\ln a+\\ln b$ vaut $ab$. L’unicité du logarithme conclut."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Vérifier la positivité des arguments\n2. Utiliser les règles de produit ou quotient\n3. Résoudre puis vérifier"
    },
    {
      "type": "exemple",
      "titre": "$\\ln(e^3)$",
      "contenu": "Exemple guidé.",
      "solution": "Les fonctions sont réciproques, donc 3."
    },
    {
      "type": "exemple",
      "titre": "Résoudre $\\ln x=\\ln 4$",
      "contenu": "Exemple guidé.",
      "solution": "La fonction est injective sur les positifs, donc $x=4$."
    },
    {
      "type": "piege",
      "titre": "Point de vigilance",
      "contenu": "Le logarithme réel exige un argument strictement positif."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "difficulte": 1,
      "contenu": "$\\ln 1$ ?",
      "solution": "0."
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "difficulte": 1,
      "contenu": "$\\ln(e^2)$ ?",
      "solution": "2."
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "difficulte": 2,
      "contenu": "Simplifier $\\ln 6-\\ln 2$.",
      "solution": "$\\ln(6/2)=\\ln 3$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "difficulte": 2,
      "contenu": "Dérivée de $\\ln x$ pour $x>0$ ?",
      "solution": "$1/x$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "difficulte": 3,
      "contenu": "Résoudre $\\ln(x-1)=0$.",
      "solution": "Le domaine impose $x>1$. On a $x-1=1$, donc $x=2$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "difficulte": 3,
      "contenu": "Résoudre $\\ln x+\\ln(x+1)=\\ln 6$.",
      "solution": "Pour $x>0$, $x(x+1)=6$. Les racines sont 2 et $-3$, seule 2 convient."
    }
  ]
});
