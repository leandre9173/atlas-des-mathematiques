// Contenu généré depuis contenus/licence3.txt
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "licence3-probabilites",
  "niveau": "licence3",
  "theme": "Probabilités & Statistiques",
  "titre": "Convergences probabilistes",
  "ordre": 16,
  "prerequis": [
    "licence12-probabilites"
  ],
  "ressources": [
    "exo7-deux",
    "proofwiki",
    "lean",
    "mit-probabilites",
    "bibmath-general"
  ],
  "sections": [
    {
      "type": "cours",
      "titre": "À quoi cela sert-il ?",
      "contenu": "Une moyenne empirique se rapproche souvent d’une moyenne théorique lorsque le nombre d’observations augmente."
    },
    {
      "type": "definition",
      "titre": "Convergence en probabilité",
      "contenu": "$X_n\\to X$ en probabilité si pour tout $\\varepsilon>0$, $P(|X_n-X|>\\varepsilon)\\to0$."
    },
    {
      "type": "theoreme",
      "titre": "Bienaymé-Tchebychev",
      "contenu": "Si $X$ a une variance finie, $P(|X-E(X)|\\geq t)\\leq\\operatorname{Var}(X)/t^2$ pour $t>0$."
    },
    {
      "type": "demonstration",
      "titre": "Justification",
      "contenu": "Sur l’événement considéré, $(X-E(X))^2\\geq t^2$. Prendre l’espérance de cette minoration donne l’inégalité."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Calculer l’espérance\n2. Calculer la variance\n3. Appliquer la borne\n4. Interpréter le seuil"
    },
    {
      "type": "exemple",
      "titre": "Moyenne de $n$ Bernoulli indépendantes de paramètre $p$",
      "contenu": "Exemple guidé.",
      "solution": "Sa variance vaut $p(1-p)/n$."
    },
    {
      "type": "exemple",
      "titre": "Variance 4, seuil 4",
      "contenu": "Exemple guidé.",
      "solution": "La probabilité est majorée par $4/16=1/4$."
    },
    {
      "type": "piege",
      "titre": "Point de vigilance",
      "contenu": "Une borne de probabilité supérieure à 1 est valide mais peu informative."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "difficulte": 1,
      "contenu": "Variance d’une constante ?",
      "solution": "0."
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "difficulte": 1,
      "contenu": "Espérance d’une Bernoulli de paramètre $p$ ?",
      "solution": "$p$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "difficulte": 2,
      "contenu": "Borne de Tchebychev pour variance 1 et seuil 2 ?",
      "solution": "$1/4$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "difficulte": 2,
      "contenu": "Variance de la moyenne de $n$ variables indépendantes de variance 9 ?",
      "solution": "$9/n$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "difficulte": 3,
      "contenu": "Pour $n$ Bernoulli indépendantes de paramètre $1/2$, majorer l’écart de la moyenne à $1/2$ d’au moins $0{,}1$.",
      "solution": "La variance vaut $1/(4n)$, la borne vaut $25/n$, à plafonner à 1."
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "difficulte": 3,
      "contenu": "Déduire la loi faible des grands nombres dans le cas indépendant identiquement distribué de variance finie.",
      "solution": "La moyenne a espérance $\\mu$ et variance $\\sigma^2/n$. Tchebychev donne une borne $\\sigma^2/(n\\varepsilon^2)$ qui tend vers 0."
    }
  ]
});
