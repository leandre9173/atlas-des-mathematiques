// Contenu généré depuis contenus/premiere.txt
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "premiere-exponentielle",
  "niveau": "premiere",
  "theme": "Analyse",
  "titre": "Fonction exponentielle",
  "ordre": 12,
  "prerequis": [
    "premiere-suites-numeriques"
  ],
  "ressources": [
    "bo",
    "eduscol",
    "sesamath",
    "geogebra",
    "bibmath-general"
  ],
  "sections": [
    {
      "type": "cours",
      "titre": "À quoi cela sert-il ?",
      "contenu": "Une croissance à taux instantané proportionnel à la quantité conduit à l’exponentielle."
    },
    {
      "type": "definition",
      "titre": "Exponentielle",
      "contenu": "La fonction exponentielle est l’unique fonction dérivable sur $\\mathbb R$ telle que $f'=f$ et $f(0)=1$."
    },
    {
      "type": "theoreme",
      "titre": "Produit",
      "contenu": "Pour tous réels $a,b$, $e^{a+b}=e^ae^b$."
    },
    {
      "type": "demonstration",
      "titre": "Justification",
      "contenu": "Pour $b$ fixé, $g(x)=e^{x+b}/e^x$ a une dérivée nulle par la règle du quotient. Elle est constante, égale à $e^b$ en zéro."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Isoler l’exponentielle\n2. Utiliser ses propriétés\n3. Comparer les exposants grâce à la croissance stricte"
    },
    {
      "type": "exemple",
      "titre": "Résoudre $e^{2x}=e^6$",
      "contenu": "Exemple guidé.",
      "solution": "L’exponentielle est injective, donc $2x=6$ et $x=3$."
    },
    {
      "type": "exemple",
      "titre": "Dériver $3e^x+2$",
      "contenu": "Exemple guidé.",
      "solution": "La dérivée vaut $3e^x$."
    },
    {
      "type": "piege",
      "titre": "Point de vigilance",
      "contenu": "$e^{a+b}$ est un produit, pas une somme d’exponentielles."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "difficulte": 1,
      "contenu": "Valeur de $e^0$ ?",
      "solution": "1."
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "difficulte": 1,
      "contenu": "Simplifier $e^2e^3$.",
      "solution": "$e^5$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "difficulte": 2,
      "contenu": "Résoudre $e^{x-1}=1$.",
      "solution": "$x-1=0$, donc $x=1$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "difficulte": 2,
      "contenu": "Dérivée de $-2e^x+4$ ?",
      "solution": "$-2e^x$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "difficulte": 3,
      "contenu": "Résoudre $e^{2x}>e^{x+3}$.",
      "solution": "La croissance stricte donne $2x>x+3$, donc $x>3$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "difficulte": 3,
      "contenu": "Résoudre $e^{2x}-3e^x+2=0$.",
      "solution": "Poser $X=e^x>0$. $(X-1)(X-2)=0$ donne $x=0$ ou $x=\\ln 2$, si le logarithme est disponible, où $\\ln 2$ vérifie $e^{\\ln 2}=2$."
    }
  ]
});
