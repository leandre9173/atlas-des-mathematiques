// Contenu généré depuis contenus/terminale.txt
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "terminale-dichotomie",
  "niveau": "terminale",
  "theme": "Analyse",
  "titre": "Approximations et dichotomie",
  "ordre": 27,
  "prerequis": [
    "terminale-continuite-tvi",
    "terminale-suites-limites"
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
      "contenu": "Pour approcher une solution sans formule simple, on coupe un intervalle en deux et on conserve la moitié qui contient une racine."
    },
    {
      "type": "definition",
      "titre": "Dichotomie",
      "contenu": "Pour une fonction continue de signes opposés aux bornes, la dichotomie remplace l’intervalle par une moitié où les signes restent opposés, sauf si le milieu est une racine."
    },
    {
      "type": "theoreme",
      "titre": "Longueur",
      "contenu": "Après $n$ divisions par deux d’un intervalle de longueur $L$, la longueur vaut $L/2^n$."
    },
    {
      "type": "demonstration",
      "titre": "Justification",
      "contenu": "Chaque étape multiplie la longueur par $1/2$. La formule résulte de la récurrence ou du produit de $n$ facteurs."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Calculer le milieu\n2. Évaluer le signe et choisir la moitié appropriée\n3. Répéter jusqu’à obtenir la précision voulue"
    },
    {
      "type": "exemple",
      "titre": "Racine de $x^2-2$",
      "contenu": "Exemple guidé.",
      "solution": "Sur $[1;2]$, le milieu $1{,}5$ donne une valeur positive. On conserve $[1;1{,}5]$."
    },
    {
      "type": "exemple",
      "titre": "Étape suivante",
      "contenu": "Exemple guidé.",
      "solution": "Au milieu $1{,}25$, $1{,}25^2-2<0$. On conserve $[1{,}25;1{,}5]$."
    },
    {
      "type": "piege",
      "titre": "Point de vigilance",
      "contenu": "Une fonction discontinue peut changer de signe sans s’annuler. Une racine multiple peut ne pas changer de signe."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "difficulte": 1,
      "contenu": "Milieu de $[2;4]$ ?",
      "solution": "3."
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "difficulte": 1,
      "contenu": "Longueur après une division de $[0;8]$ ?",
      "solution": "4."
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "difficulte": 2,
      "contenu": "Après trois divisions d’un intervalle de longueur 4 ?",
      "solution": "$4/8=0{,}5$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "difficulte": 2,
      "contenu": "Pour $x^2-3$ sur $[1;2]$, quelle moitié après le milieu ?",
      "solution": "$f(1{,}5)=-0{,}75$, donc $[1{,}5;2]$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "difficulte": 3,
      "contenu": "Combien de divisions pour une longueur au plus $1/16$ depuis 2 ?",
      "solution": "$2/2^n\\leq1/16$ équivaut à $2^n\\geq32$, donc 5 divisions suffisent."
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "difficulte": 3,
      "contenu": "Une racine est dans $[1{,}4;1{,}5]$. Quelle erreur maximale pour le milieu ?",
      "solution": "Le milieu vaut 1,45. L’erreur est au plus 0,05."
    }
  ]
});
