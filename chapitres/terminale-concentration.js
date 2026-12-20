// Contenu généré depuis contenus/terminale.txt
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "terminale-concentration",
  "niveau": "terminale",
  "theme": "Probabilités & Statistiques",
  "titre": "Concentration et loi des grands nombres",
  "ordre": 25,
  "prerequis": [
    "terminale-bernoulli",
    "premiere-variables"
  ],
  "ressources": [
    "bo-terminale-2019",
    "bo-terminale",
    "eduscol",
    "sesamath",
    "bibmath-general"
  ],
  "sections": [
    {
      "type": "cours",
      "titre": "À quoi cela sert-il ?",
      "contenu": "La moyenne de nombreux lancers tend à être plus stable que le résultat d’un seul lancer."
    },
    {
      "type": "definition",
      "titre": "Variance",
      "contenu": "Pour une variable $X$ de moyenne $\\mu$, $\\operatorname{Var}(X)=\\mathbb E[(X-\\mu)^2]$ si ce moment existe."
    },
    {
      "type": "theoreme",
      "titre": "Inégalité de Bienaymé-Tchebychev",
      "contenu": "Pour une variance finie et $\\varepsilon>0$, $P(|X-\\mu|\\geq\\varepsilon)\\leq\\frac{\\operatorname{Var}(X)}{\\varepsilon^2}$."
    },
    {
      "type": "demonstration",
      "titre": "Justification",
      "contenu": "Sur l’événement $|X-\\mu|\\geq\\varepsilon$, le carré vaut au moins $\\varepsilon^2$. Son espérance est donc au moins $\\varepsilon^2$ fois la probabilité de cet événement."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Calculer la moyenne et la variance\n2. Pour une moyenne de variables indépendantes de même loi, diviser la variance par leur nombre\n3. Appliquer l’inégalité puis borner éventuellement par 1"
    },
    {
      "type": "exemple",
      "titre": "Fréquence d’un succès",
      "contenu": "Exemple guidé.",
      "solution": "Pour $n$ épreuves de Bernoulli de paramètre $p$ indépendantes, la fréquence a pour variance $\\frac{p(1-p)}n$."
    },
    {
      "type": "exemple",
      "titre": "Borne",
      "contenu": "Exemple guidé.",
      "solution": "Avec $p=\\frac12$, $n=100$ et $\\varepsilon=\\frac15$, la borne est $\\frac{1/4}{100(1/5)^2}=\\frac1{16}$."
    },
    {
      "type": "piege",
      "titre": "Point de vigilance",
      "contenu": "Une borne supérieure n’est pas une probabilité exacte. L’indépendance intervient dans le calcul de la variance de la moyenne."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "difficulte": 1,
      "contenu": "Variance d’une Bernoulli de paramètre $p$ ?",
      "solution": "$p(1-p)$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "difficulte": 1,
      "contenu": "Une probabilité peut-elle dépasser 1 ?",
      "solution": "Non."
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "difficulte": 2,
      "contenu": "Pour $p=1/2$ et $n=25$, variance de la fréquence ?",
      "solution": "$\\frac1{100}$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "difficulte": 2,
      "contenu": "Avec variance $0{,}01$ et $\\varepsilon=0{,}2$, quelle borne ?",
      "solution": "$\\frac{0{,}01}{0{,}04}=0{,}25$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "difficulte": 3,
      "contenu": "Pour $p=1/2$, garantir par cette borne une probabilité d’écart d’au moins $0{,}1$ inférieure ou égale à 5 %.",
      "solution": "Il faut $\\frac{0{,}25}{n\\times0{,}01}\\leq0{,}05$, soit $n\\geq500$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "difficulte": 3,
      "contenu": "Expliquer pourquoi la fréquence converge en probabilité vers $p$.",
      "solution": "Pour tout $\\varepsilon>0$, la borne $p(1-p)/(n\\varepsilon^2)$ tend vers zéro."
    }
  ]
});
