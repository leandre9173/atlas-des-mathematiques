// Chapitre original du parcours supérieur Atlas.
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "algebre-reduction",
  "niveau": "licence12",
  "theme": "Algèbre",
  "titre": "Polynômes annulateurs et réduction",
  "ordre": 38,
  "prerequis": [
    "licence12-valeurs-propres"
  ],
  "ressources": [
    "exo7",
    "mit",
    "bibmath",
    "proofwiki"
  ],
  "sections": [
    {
      "type": "cours",
      "titre": "À quoi cela sert-il ?",
      "contenu": "Une relation polynomiale satisfaite par une matrice permet de simplifier ses puissances et parfois de la diagonaliser."
    },
    {
      "type": "definition",
      "titre": "Définition",
      "contenu": "Un polynôme $P$ annule un endomorphisme $u$ si $P(u)=0$. Le polynôme minimal est le polynôme unitaire de plus petit degré qui l’annule."
    },
    {
      "type": "theoreme",
      "titre": "Résultat essentiel",
      "contenu": "Un endomorphisme de dimension finie est diagonalisable sur le corps considéré si et seulement si son polynôme minimal est scindé à racines simples."
    },
    {
      "type": "demonstration",
      "titre": "Idée de la démonstration",
      "contenu": "Si $u$ est diagonalisable, le produit des facteurs associés aux valeurs propres distinctes l’annule. Réciproquement, les facteurs linéaires distincts du minimal permettent une décomposition en sous-espaces propres par les identités de Bézout."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Chercher une relation $P(u)=0$.\n2. Factoriser $P$ sur le corps choisi.\n3. Si ses racines sont simples, conclure à la diagonalisation."
    },
    {
      "type": "exemple",
      "titre": "Exemple corrigé",
      "contenu": "Si $u^2=u$, le polynôme $X(X-1)$ annule $u$. Ses racines sont simples, donc $u$ est diagonalisable."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "contenu": "Si $u^2=0$ et $u\\ne0$, est-il diagonalisable ?",
      "solution": "Une matrice diagonale de carré nul est nulle. Le seul endomorphisme diagonalisable de carré nul est donc nul.",
      "difficulte": 1
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "contenu": "Si $u^2=I$, que peut-on conclure sur $\\mathbb R$ ?",
      "solution": "Le polynôme $X^2-1=(X-1)(X+1)$ annule $u$ et a des racines simples. Donc $u$ est diagonalisable.",
      "difficulte": 1
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "contenu": "Calculer $u^5$ lorsque $u^2=u$.",
      "solution": "Par récurrence, $u^n=u$ pour tout $n\\ge1$, donc $u^5=u$.",
      "difficulte": 2
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "contenu": "Si $u^2=-I$, est-il nécessairement diagonalisable sur $\\mathbb C$ ?",
      "solution": "Oui après complexification, car $X^2+1$ possède deux racines complexes distinctes. Sur un espace complexe, la même conclusion vaut directement.",
      "difficulte": 2
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "contenu": "Un polynôme annulateur à racines multiples interdit-il la diagonalisation ?",
      "solution": "Non. Le polynôme minimal peut diviser cet annulateur sans avoir de racine multiple. Par exemple $u=I$ est annulé par $(X-1)^2$.",
      "difficulte": 3
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "contenu": "Calculer $u^{2k}$ si $u^2=-I$.",
      "solution": "Pour $k\\ge0$, $u^{2k}=(u^2)^k=(-1)^k I$.",
      "difficulte": 3
    }
  ]
});
