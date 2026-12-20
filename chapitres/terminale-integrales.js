// Contenu généré depuis contenus/terminale.txt
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "terminale-integrales",
  "niveau": "terminale",
  "theme": "Analyse",
  "titre": "Intégration",
  "ordre": 11,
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
      "contenu": "L’aire sous une courbe positive mesure une quantité accumulée, par exemple une distance à partir d’une vitesse."
    },
    {
      "type": "definition",
      "titre": "Primitive",
      "contenu": "Une primitive de $f$ sur un intervalle est une fonction dérivable $F$ telle que $F'=f$."
    },
    {
      "type": "theoreme",
      "titre": "Newton-Leibniz",
      "contenu": "Pour $f$ continue et $F$ une primitive sur $[a;b]$, $\\int_a^b f(x)dx=F(b)-F(a)$."
    },
    {
      "type": "demonstration",
      "titre": "Justification",
      "contenu": "La fonction aire orientée $G(x)=\\int_a^x f(t)dt$ a pour dérivée $f(x)$ par continuité. Alors $G-F$ est constante, ce qui donne la formule."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Trouver une primitive\n2. Évaluer aux bornes\n3. Soustraire la valeur à gauche\n4. Interpréter le signe"
    },
    {
      "type": "exemple",
      "titre": "$\\int_0^2 3x^2dx$",
      "contenu": "Exemple guidé.",
      "solution": "Une primitive est $x^3$, donc le résultat vaut 8."
    },
    {
      "type": "exemple",
      "titre": "$\\int_1^3 2dx$",
      "contenu": "Exemple guidé.",
      "solution": "Une primitive est $2x$, donc $6-2=4$."
    },
    {
      "type": "piege",
      "titre": "Point de vigilance",
      "contenu": "Une intégrale orientée peut être négative si la fonction est négative."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "difficulte": 1,
      "contenu": "$\\int_0^1 1dx$ ?",
      "solution": "1."
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "difficulte": 1,
      "contenu": "$\\int_0^1 xdx$ ?",
      "solution": "$[x^2/2]_0^1=1/2$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "difficulte": 2,
      "contenu": "$\\int_0^3 (2x+1)dx$ ?",
      "solution": "$[x^2+x]_0^3=12$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "difficulte": 2,
      "contenu": "$\\int_1^2 x^{-2}dx$ ?",
      "solution": "$[-1/x]_1^2=1/2$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "difficulte": 3,
      "contenu": "Aire sous $x^2$ de 0 à 3 ?",
      "solution": "La fonction est positive et l’intégrale vaut $[x^3/3]_0^3=9$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "difficulte": 3,
      "contenu": "Intégrer $2xe^{x^2}$ de 0 à 1.",
      "solution": "La dérivée de $e^{x^2}$ vaut $2xe^{x^2}$. Le résultat est $e-1$."
    }
  ]
});
