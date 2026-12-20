// Contenu généré depuis contenus/terminale.txt
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "terminale-logique",
  "niveau": "terminale",
  "theme": "Logique",
  "titre": "Implications, quantificateurs et contre-exemples",
  "ordre": 23,
  "prerequis": [
    "seconde-logique"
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
      "contenu": "Une affirmation générale demande une preuve valable pour tous les cas de son domaine."
    },
    {
      "type": "definition",
      "titre": "Quantificateur",
      "contenu": "$\\forall x\\,P(x)$ signifie que $P$ vaut pour chaque $x$ du domaine. $\\exists x\\,P(x)$ signifie qu’au moins un tel $x$ existe."
    },
    {
      "type": "theoreme",
      "titre": "Négation",
      "contenu": "La négation de $\\forall x\\,P(x)$ est $\\exists x\\,\\neg P(x)$."
    },
    {
      "type": "demonstration",
      "titre": "Justification",
      "contenu": "Une affirmation universelle échoue exactement quand au moins un contre-exemple existe."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Préciser le domaine\n2. Identifier les quantificateurs\n3. Nier la propriété et inverser les quantificateurs"
    },
    {
      "type": "exemple",
      "titre": "Nier « tous les réels sont positifs »",
      "contenu": "Exemple guidé.",
      "solution": "Il existe un réel strictement négatif, par exemple $-1$."
    },
    {
      "type": "exemple",
      "titre": "« $x=1$ implique $x^2=1$ »",
      "contenu": "Exemple guidé.",
      "solution": "La réciproque est fausse car $x=-1$ convient au carré."
    },
    {
      "type": "piege",
      "titre": "Point de vigilance",
      "contenu": "Inverser les quantificateurs change l’ordre des dépendances."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "difficulte": 1,
      "contenu": "Nier « $x<0$ ».",
      "solution": "$x\\geq0$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "difficulte": 1,
      "contenu": "Nier « il existe un réel nul ».",
      "solution": "Aucun réel n’est nul."
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "difficulte": 2,
      "contenu": "Réfuter « tous les entiers premiers sont impairs ».",
      "solution": "2 est premier et pair."
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "difficulte": 2,
      "contenu": "Contraposée de « multiple de 4 implique pair » ?",
      "solution": "Un entier impair n’est pas multiple de 4."
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "difficulte": 3,
      "contenu": "Nier « pour tout réel $x$, il existe un réel $y>x$ ».",
      "solution": "Il existe un réel $x$ tel que pour tout réel $y$, $y\\leq x$. C’est faux, prendre $y=x+1$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "difficulte": 3,
      "contenu": "La propriété « $x^2>1$ implique $x>1$ » est-elle vraie sur $\\mathbb R$ ?",
      "solution": "Non. Pour $x=-2$, le carré vaut 4 mais $x>1$ est faux."
    }
  ]
});
