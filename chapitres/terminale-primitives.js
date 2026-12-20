// Contenu généré depuis contenus/terminale.txt
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "terminale-primitives",
  "niveau": "terminale",
  "theme": "Analyse",
  "titre": "Primitives et calcul d’aires",
  "ordre": 26,
  "prerequis": [
    "terminale-integrales",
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
      "contenu": "Une vitesse décrit un déplacement instantané. Une primitive permet de retrouver une variation de position à partir de cette vitesse."
    },
    {
      "type": "definition",
      "titre": "Primitive",
      "contenu": "Une primitive de $f$ sur un intervalle est une fonction $F$ dérivable telle que $F'=f$."
    },
    {
      "type": "theoreme",
      "titre": "Intégrale d’une dérivée",
      "contenu": "Si $f$ est continue sur $[a;b]$ et $F$ une primitive, alors $\\int_a^b f(x)\\,dx=F(b)-F(a)$."
    },
    {
      "type": "demonstration",
      "titre": "Justification",
      "contenu": "La fonction $G(x)=\\int_a^x f(t)\\,dt$ est dérivable et $G'=f$ par le théorème fondamental. Ainsi $F-G$ a une dérivée nulle et est constante. Évaluer en $a$ et $b$ donne l’égalité."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Chercher une primitive en dérivant mentalement\n2. Évaluer la primitive aux bornes\n3. Soustraire la valeur à la borne inférieure"
    },
    {
      "type": "exemple",
      "titre": "Carré",
      "contenu": "Exemple guidé.",
      "solution": "Une primitive de $x^2$ est $x^3/3$. De 0 à 2, l’intégrale vaut $8/3$."
    },
    {
      "type": "exemple",
      "titre": "Exponentielle",
      "contenu": "Exemple guidé.",
      "solution": "$\\int_0^1 e^x\\,dx=e-1$."
    },
    {
      "type": "piege",
      "titre": "Point de vigilance",
      "contenu": "Une intégrale peut être négative si la fonction est négative. Une aire géométrique est toujours positive ou nulle."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "difficulte": 1,
      "contenu": "Une primitive de 2 ?",
      "solution": "$2x$ convient."
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "difficulte": 1,
      "contenu": "$\\int_0^2 1\\,dx$ ?",
      "solution": "2."
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "difficulte": 2,
      "contenu": "$\\int_0^3 x\\,dx$ ?",
      "solution": "$\\left[x^2/2\\right]_0^3=9/2$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "difficulte": 2,
      "contenu": "$\\int_1^2 3x^2\\,dx$ ?",
      "solution": "$\\left[x^3\\right]_1^2=7$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "difficulte": 3,
      "contenu": "Aire sous $x^2+1$ sur $[0;3]$ ?",
      "solution": "La fonction est positive. L’intégrale vaut $\\left[x^3/3+x\\right]_0^3=12$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "difficulte": 3,
      "contenu": "Calculer $\\int_0^2 (x-1)\\,dx$ et comparer à l’aire.",
      "solution": "La primitive $x^2/2-x$ donne 0. Les deux triangles ont chacun une aire de $1/2$, donc l’aire totale vaut 1."
    }
  ]
});
