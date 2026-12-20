// Contenu généré depuis contenus/terminale.txt
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "terminale-limites",
  "niveau": "terminale",
  "theme": "Analyse",
  "titre": "Limites de fonctions",
  "ordre": 10,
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
      "contenu": "Une courbe peut se rapprocher d’une droite ou d’une valeur sans jamais l’atteindre."
    },
    {
      "type": "definition",
      "titre": "Limite finie en l’infini",
      "contenu": "Dire que $f(x)$ tend vers $L$ quand $x$ tend vers $+\\infty$ signifie que $f(x)$ devient arbitrairement proche de $L$ pour $x$ assez grand."
    },
    {
      "type": "theoreme",
      "titre": "Quotient de polynômes à l’infini",
      "contenu": "Si les degrés du numérateur et du dénominateur sont égaux, la limite est le quotient des coefficients dominants."
    },
    {
      "type": "demonstration",
      "titre": "Justification",
      "contenu": "Diviser haut et bas par la puissance dominante fait tendre les termes en $1/x$ vers zéro. Le coefficient dominant du dénominateur est non nul."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Repérer les degrés\n2. Diviser par la puissance dominante\n3. Calculer la limite du quotient"
    },
    {
      "type": "exemple",
      "titre": "$\\frac{3x^2+1}{2x^2-4}$ à $+\\infty$",
      "contenu": "Exemple guidé.",
      "solution": "Diviser par $x^2$ donne une limite $3/2$."
    },
    {
      "type": "exemple",
      "titre": "$1/x$ quand $x$ tend vers $0$ par valeurs positives",
      "contenu": "Exemple guidé.",
      "solution": "La fonction devient arbitrairement grande, donc tend vers $+\\infty$."
    },
    {
      "type": "piege",
      "titre": "Point de vigilance",
      "contenu": "Une forme indéterminée exige une transformation avant de conclure."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "difficulte": 1,
      "contenu": "Limite de $2+1/x$ en $+\\infty$ ?",
      "solution": "2."
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "difficulte": 1,
      "contenu": "Limite de $1/x^2$ en $+\\infty$ ?",
      "solution": "0."
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "difficulte": 2,
      "contenu": "Limite de $(4x+1)/(2x-3)$ en $+\\infty$ ?",
      "solution": "Diviser par $x$ donne $4/2=2$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "difficulte": 2,
      "contenu": "Limite de $x^2-3x$ en $+\\infty$ ?",
      "solution": "Factoriser $x^2(1-3/x)$ donne $+\\infty$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "difficulte": 3,
      "contenu": "Limite de $\\sqrt{x^2+x}-x$ en $+\\infty$ ?",
      "solution": "Rationaliser donne $x/(\\sqrt{x^2+x}+x)=1/(\\sqrt{1+1/x}+1)$, donc $1/2$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "difficulte": 3,
      "contenu": "Limite de $(2x^2+1)/(x^3+1)$ en $+\\infty$ ?",
      "solution": "Diviser par $x^3$ donne $0/1=0$."
    }
  ]
});
