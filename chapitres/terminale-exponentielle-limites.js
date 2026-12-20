// Contenu généré depuis contenus/terminale.txt
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "terminale-exponentielle-limites",
  "niveau": "terminale",
  "theme": "Analyse",
  "titre": "Limites et croissances comparées",
  "ordre": 29,
  "prerequis": [
    "terminale-limites",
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
      "contenu": "Une population qui double régulièrement finit par dépasser une quantité qui augmente d’un montant fixe à chaque étape."
    },
    {
      "type": "definition",
      "titre": "Limite infinie",
      "contenu": "Dire que $f(x)\\to+\\infty$ quand $x\\to+\\infty$ signifie que $f(x)$ dépasse toute borne fixée dès que $x$ est assez grand."
    },
    {
      "type": "theoreme",
      "titre": "Croissance comparée",
      "contenu": "Pour tout entier $n\\geq0$, $\\lim_{x\\to+\\infty}\\frac{x^n}{e^x}=0$."
    },
    {
      "type": "demonstration",
      "titre": "Justification",
      "contenu": "Pour $x>0$, $e^{x/(n+1)}\\geq x/(n+1)$ par l’inégalité $e^t\\geq1+t$. Ainsi $e^x\\geq (x/(n+1))^{n+1}$. Le quotient est compris entre 0 et $(n+1)^{n+1}/x$, qui tend vers zéro."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Identifier les termes dominants\n2. Utiliser la croissance comparée\n3. Vérifier le sens de la limite et le domaine"
    },
    {
      "type": "exemple",
      "titre": "Quotient",
      "contenu": "Exemple guidé.",
      "solution": "$\\frac{x^2+1}{e^x}=\\frac{x^2}{e^x}+\\frac1{e^x}$ tend vers 0 en $+\\infty$."
    },
    {
      "type": "exemple",
      "titre": "Produit",
      "contenu": "Exemple guidé.",
      "solution": "Comme $xe^x$ tend vers $+\\infty$ pour $x\\to+\\infty$, son inverse tend vers 0."
    },
    {
      "type": "piege",
      "titre": "Point de vigilance",
      "contenu": "Une forme $\\frac\\infty\\infty$ ne donne pas une limite. Ne pas traiter $x\\to-\\infty$ comme $x\\to+\\infty$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "difficulte": 1,
      "contenu": "Limite de $e^x$ en $+\\infty$ ?",
      "solution": "$+\\infty$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "difficulte": 1,
      "contenu": "Limite de $1/e^x$ en $+\\infty$ ?",
      "solution": "0."
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "difficulte": 2,
      "contenu": "Limite de $x^3/e^x$ en $+\\infty$ ?",
      "solution": "0 par croissance comparée."
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "difficulte": 2,
      "contenu": "Limite de $(2x^2+3)/e^x$ en $+\\infty$ ?",
      "solution": "Chaque terme tend vers 0."
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "difficulte": 3,
      "contenu": "Limite de $xe^{-x}$ en $+\\infty$ ?",
      "solution": "C’est $x/e^x$, de limite 0."
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "difficulte": 3,
      "contenu": "Limite de $x^2e^x$ en $-\\infty$ ?",
      "solution": "Poser $t=-x$ donne $t^2/e^t$, de limite 0."
    }
  ]
});
