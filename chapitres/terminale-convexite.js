// Contenu généré depuis contenus/terminale.txt
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "terminale-convexite",
  "niveau": "terminale",
  "theme": "Analyse",
  "titre": "Convexité et tangentes",
  "ordre": 13,
  "prerequis": [
    "premiere-derivation"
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
      "contenu": "Une courbe dont la pente augmente se situe au-dessus de ses tangentes."
    },
    {
      "type": "definition",
      "titre": "Convexité",
      "contenu": "Une fonction est convexe sur un intervalle si le segment joignant deux points de sa courbe reste au-dessus de la courbe."
    },
    {
      "type": "theoreme",
      "titre": "Critère de dérivée seconde",
      "contenu": "Une fonction deux fois dérivable est convexe si sa dérivée seconde est positive ou nulle sur l’intervalle."
    },
    {
      "type": "demonstration",
      "titre": "Justification",
      "contenu": "La dérivée seconde positive rend la dérivée croissante. Les pentes des sécantes sont alors ordonnées par le théorème des accroissements finis, ce qui donne la convexité."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Calculer $f''$\n2. Étudier son signe\n3. Repérer les changements de signe\n4. Conclure sur chaque intervalle"
    },
    {
      "type": "exemple",
      "titre": "$f(x)=x^2$",
      "contenu": "Exemple guidé.",
      "solution": "$f''=2>0$, donc $f$ est convexe."
    },
    {
      "type": "exemple",
      "titre": "$f(x)=-x^2$",
      "contenu": "Exemple guidé.",
      "solution": "$f''=-2<0$, donc $f$ est concave."
    },
    {
      "type": "piege",
      "titre": "Point de vigilance",
      "contenu": "Une dérivée seconde nulle en un point ne suffit pas à prouver un point d’inflexion."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "difficulte": 1,
      "contenu": "Dérivée seconde de $x^2$ ?",
      "solution": "2."
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "difficulte": 1,
      "contenu": "Dérivée seconde de $3x+1$ ?",
      "solution": "0, la fonction est convexe et concave."
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "difficulte": 2,
      "contenu": "Convexité de $x^3$ sur les positifs ?",
      "solution": "$f''=6x\\geq0$, donc convexe."
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "difficulte": 2,
      "contenu": "Tangente à $x^2$ en 1 ?",
      "solution": "$f(1)=1$, pente 2, donc $y=2x-1$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "difficulte": 3,
      "contenu": "Montrer $x^2\\geq 2x-1$.",
      "solution": "La différence vaut $(x-1)^2\\geq0$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "difficulte": 3,
      "contenu": "Étudier la convexité de $x^3-3x$.",
      "solution": "$f''=6x$, négative avant 0 et positive après. La fonction est concave sur les négatifs, convexe sur les positifs."
    }
  ]
});
