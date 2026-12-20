// Contenu généré depuis contenus/licence12.txt
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "licence12-integration",
  "niveau": "licence12",
  "theme": "Analyse",
  "titre": "Intégration par parties",
  "ordre": 11,
  "prerequis": [
    "terminale-integrales"
  ],
  "ressources": [
    "exo7-deux",
    "proofwiki",
    "lean",
    "mit-analyse",
    "bibmath-general"
  ],
  "sections": [
    {
      "type": "cours",
      "titre": "À quoi cela sert-il ?",
      "contenu": "Une intégrale de produit peut devenir plus simple en transférant une dérivée."
    },
    {
      "type": "definition",
      "titre": "Régularité",
      "contenu": "Une fonction de classe $C^1$ sur un segment est dérivable et sa dérivée est continue."
    },
    {
      "type": "theoreme",
      "titre": "Formule",
      "contenu": "Pour $u,v$ de classe $C^1$, $\\int_a^b uv'=[uv]_a^b-\\int_a^b u'v$."
    },
    {
      "type": "demonstration",
      "titre": "Justification",
      "contenu": "Intégrer l’identité $(uv)'=u'v+uv'$ sur le segment donne la formule."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Choisir $u$ et $v'$\n2. Calculer $u'$ et une primitive $v$\n3. Appliquer les bornes\n4. Simplifier"
    },
    {
      "type": "exemple",
      "titre": "$\\int_0^1 xe^x dx$",
      "contenu": "Exemple guidé.",
      "solution": "Prendre $u=x$, $v'=e^x$. Le résultat est $e-(e-1)=1$."
    },
    {
      "type": "exemple",
      "titre": "$\\int_1^e\\ln x dx$",
      "contenu": "Exemple guidé.",
      "solution": "Prendre $u=\\ln x$, $v'=1$. On obtient $[x\\ln x-x]_1^e=1$."
    },
    {
      "type": "piege",
      "titre": "Point de vigilance",
      "contenu": "Ne pas oublier le terme de bord $[uv]_a^b$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "difficulte": 1,
      "contenu": "$\\int_0^1 xe^x dx$ ?",
      "solution": "1."
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "difficulte": 1,
      "contenu": "$\\int_0^1 2x dx$ ?",
      "solution": "1."
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "difficulte": 2,
      "contenu": "$\\int_0^1 x\\cos x dx$ ?",
      "solution": "$[x\\sin x+\\cos x]_0^1=\\sin 1+\\cos 1-1$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "difficulte": 2,
      "contenu": "$\\int_0^1 x e^{2x}dx$ ?",
      "solution": "Une primitive est $e^{2x}(x/2-1/4)$. La valeur est $(e^2+1)/4$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "difficulte": 3,
      "contenu": "$\\int_0^1 x^2e^x dx$ ?",
      "solution": "Deux intégrations par parties donnent la primitive $e^x(x^2-2x+2)$, puis $e-2$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "difficulte": 3,
      "contenu": "$\\int_1^2 x\\ln x dx$ ?",
      "solution": "Une primitive est $(x^2/2)\\ln x-x^2/4$. Le résultat vaut $2\\ln2-3/4$."
    }
  ]
});
