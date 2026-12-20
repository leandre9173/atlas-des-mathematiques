// Contenu généré depuis contenus/premiere.txt
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "premiere-derivation",
  "niveau": "premiere",
  "theme": "Analyse",
  "titre": "Dérivation et variations",
  "ordre": 11,
  "prerequis": [
    "seconde-fonctions-variations"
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
      "contenu": "La pente instantanée d’une courbe décrit la vitesse de changement d’une quantité."
    },
    {
      "type": "definition",
      "titre": "Nombre dérivé",
      "contenu": "Lorsque la limite de $(f(a+h)-f(a))/h$ existe et est finie quand $h$ tend vers zéro, elle vaut $f'(a)$."
    },
    {
      "type": "theoreme",
      "titre": "Variations et dérivée",
      "contenu": "Sur un intervalle, une fonction dérivable dont la dérivée est positive ou nulle est croissante."
    },
    {
      "type": "demonstration",
      "titre": "Justification",
      "contenu": "Le théorème des accroissements finis, démontré plus tard, donne pour $x<y$ un point $c$ entre eux tel que $f(y)-f(x)=f'(c)(y-x)$. Le produit est positif ou nul."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Calculer la dérivée\n2. Étudier son signe\n3. Dresser le tableau de variations\n4. Vérifier les valeurs aux points critiques"
    },
    {
      "type": "exemple",
      "titre": "Tangente à $f(x)=x^2$ en 3",
      "contenu": "Exemple guidé.",
      "solution": "$f'(3)=6$ et $f(3)=9$. La tangente est $y=9+6(x-3)$."
    },
    {
      "type": "exemple",
      "titre": "Variations de $x^2-6x$",
      "contenu": "Exemple guidé.",
      "solution": "$f'=2x-6$ change de signe en 3. La fonction décroît puis croît, avec minimum $-9$."
    },
    {
      "type": "piege",
      "titre": "Point de vigilance",
      "contenu": "La pente de la tangente est $f'(a)$, son ordonnée à l’origine n’est pas toujours $f(a)$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "difficulte": 1,
      "contenu": "Dérivée de $3x+2$ ?",
      "solution": "3."
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "difficulte": 1,
      "contenu": "Dérivée de $x^3$ ?",
      "solution": "$3x^2$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "difficulte": 2,
      "contenu": "Tangente à $x^2+1$ en 0 ?",
      "solution": "$f(0)=1$, $f'(0)=0$, donc $y=1$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "difficulte": 2,
      "contenu": "Variations de $x^2+4x$ ?",
      "solution": "$f'=2x+4$, négative avant $-2$, positive après. Minimum $-4$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "difficulte": 3,
      "contenu": "Maximum de $-x^2+4x$ sur $[0;5]$ ?",
      "solution": "$f'=4-2x$ change de signe en 2. Comparer $f(0)=0$, $f(2)=4$, $f(5)=-5$. Maximum 4."
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "difficulte": 3,
      "contenu": "Dériver $f(x)=(2x+1)^2$.",
      "solution": "Par développement $4x^2+4x+1$, donc $f'(x)=8x+4$."
    }
  ]
});
