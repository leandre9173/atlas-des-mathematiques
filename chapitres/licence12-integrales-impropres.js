window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "licence12-integrales-impropres",
  "niveau": "licence12",
  "theme": "Analyse",
  "titre": "Intégrales impropres",
  "ordre": 32,
  "prerequis": [
    "licence12-integration"
  ],
  "sections": [
    {
      "type": "cours",
      "titre": "À quoi cela sert-il ?",
      "contenu": "Certaines quantités s’accumulent sur une durée infinie. Une aire peut rester finie même si la région s’étend indéfiniment."
    },
    {
      "type": "definition",
      "titre": "Définition",
      "contenu": "Pour $f$ continue sur $[a,+\\infty[$, l’intégrale impropre converge si $\\lim_{b\\to+\\infty}\\int_a^b f(x)\\,dx$ existe et est finie."
    },
    {
      "type": "theoreme",
      "titre": "Résultat essentiel",
      "contenu": "Pour $p>0$, l’intégrale $\\int_1^{+\\infty}x^{-p}\\,dx$ converge exactement lorsque $p>1$."
    },
    {
      "type": "demonstration",
      "titre": "Démonstration",
      "contenu": "Si $p\\ne1$, l’intégrale jusqu’à $b$ vaut $(b^{1-p}-1)/(1-p)$. Elle tend vers $1/(p-1)$ si $p>1$ et diverge si $p<1$. Pour $p=1$, elle vaut $\\ln b$ et diverge."
    },
    {
      "type": "methode",
      "titre": "Méthode",
      "contenu": "Remplacer la borne infinie par une borne variable, intégrer, puis prendre la limite. Pour une singularité intérieure, scinder l’intégrale et vérifier chaque côté."
    },
    {
      "type": "exemple",
      "titre": "Exemple guidé",
      "contenu": "Pour $p=2$, $\\int_1^{+\\infty}x^{-2}dx=\\lim_{b\\to\\infty}(1-1/b)=1$."
    },
    {
      "type": "exercice",
      "titre": "Application",
      "contenu": "Étudier $\\int_1^{+\\infty}x^{-3}dx$.",
      "solution": "Une primitive est $-1/(2x^2)$. La différence vaut $1/2-1/(2b^2)$ et tend vers $1/2$.",
      "difficulte": 1
    },
    {
      "type": "exercice",
      "titre": "Approfondissement",
      "contenu": "Étudier $\\int_0^1 x^{-1/2}dx$.",
      "solution": "Intégrer de $\\varepsilon$ à 1 donne $2-2\\sqrt\\varepsilon$, de limite 2 lorsque $\\varepsilon$ tend vers zéro.",
      "difficulte": 2
    }
,
  {
    "type": "exercice",
    "titre": "Exercice supplémentaire",
    "contenu": "Calculer $\\int_1^{+\\infty}x^{-4}dx$.",
    "solution": "La primitive $-1/(3x^3)$ donne la limite $1/3$.",
    "difficulte": 1
  },
  {
    "type": "exercice",
    "titre": "Exercice supplémentaire",
    "contenu": "Étudier $\\int_0^1 x^{-2}dx$.",
    "solution": "De $\\varepsilon$ à 1, l’intégrale vaut $1/\\varepsilon-1$. Elle diverge vers $+\\infty$.",
    "difficulte": 2
  },
  {
    "type": "exercice",
    "titre": "Exercice supplémentaire",
    "contenu": "Étudier $\\int_1^{+\\infty}1/(x(x+1))dx$.",
    "solution": "Décomposer en $1/x-1/(x+1)$. L’intégrale jusqu’à $b$ vaut $\\ln b-\\ln(b+1)+\\ln2$ et tend vers $\\ln2$.",
    "difficulte": 3
  },
  {
    "type": "exercice",
    "titre": "Exercice supplémentaire",
    "contenu": "Étudier $\\int_e^{+\\infty}1/(x\\ln x)dx$.",
    "solution": "Une primitive est $\\ln(\\ln x)$. Elle tend vers $+\\infty$, donc l’intégrale diverge.",
    "difficulte": 3
  }
  ]
});
