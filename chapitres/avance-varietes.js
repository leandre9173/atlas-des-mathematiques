// Contenu généré depuis contenus/avance.txt
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "avance-varietes",
  "niveau": "avance",
  "theme": "Géométrie",
  "titre": "Variétés et espaces tangents",
  "ordre": 10,
  "prerequis": [
    "licence3-topologie"
  ],
  "ressources": [
    "exo7-deux",
    "proofwiki",
    "lean",
    "mit-algebre"
  ],
  "sections": [
    {
      "type": "cours",
      "titre": "À quoi cela sert-il ?",
      "contenu": "Une surface courbe ressemble localement à un plan. Les cartes rendent cette idée précise."
    },
    {
      "type": "definition",
      "titre": "Carte",
      "contenu": "Une carte d’une variété de dimension $n$ est un homéomorphisme d’un ouvert sur un ouvert de $\\mathbb R^n$."
    },
    {
      "type": "theoreme",
      "titre": "Changement de coordonnées",
      "contenu": "La règle de chaîne relie les matrices jacobiennes de deux cartes compatibles."
    },
    {
      "type": "demonstration",
      "titre": "Justification",
      "contenu": "Si $g$ est le changement de carte, la représentation d’une fonction composée se dérive par la règle de chaîne. Les dérivées des transitions sont inversibles car les transitions sont des difféomorphismes."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Choisir une carte\n2. Écrire les coordonnées\n3. Dériver\n4. Vérifier la compatibilité"
    },
    {
      "type": "exemple",
      "titre": "Cercle unité au voisinage de $(1,0)$",
      "contenu": "Exemple guidé.",
      "solution": "La coordonnée $y$ convient sur le demi-cercle $x>0$, avec $x=\\sqrt{1-y^2}$."
    },
    {
      "type": "exemple",
      "titre": "Sphère près du pôle nord",
      "contenu": "Exemple guidé.",
      "solution": "Utiliser $(x,y)$ avec $z=\\sqrt{1-x^2-y^2}$ pour $x^2+y^2<1$."
    },
    {
      "type": "piege",
      "titre": "Point de vigilance",
      "contenu": "Une carte est généralement locale et peut ne pas couvrir toute la variété."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "difficulte": 1,
      "contenu": "Dimension du cercle ?",
      "solution": "1."
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "difficulte": 1,
      "contenu": "Dimension de la sphère usuelle dans $\\mathbb R^3$ ?",
      "solution": "2."
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "difficulte": 2,
      "contenu": "Vecteur tangent au cercle en $(1,0)$ ?",
      "solution": "$(0,v)$ car la dérivée de $x^2+y^2=1$ impose $v_x=0$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "difficulte": 2,
      "contenu": "Dérivée de la carte $t\\mapsto(\\cos t,\\sin t)$ ?",
      "solution": "$(-\\sin t,\\cos t)$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "difficulte": 3,
      "contenu": "Plan tangent à la sphère en $(0,0,1)$ ?",
      "solution": "Le normal est $(0,0,1)$, donc le plan est $z=1$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "difficulte": 3,
      "contenu": "Pourquoi $(x,y)$ n’est-il pas une carte globale de la sphère ?",
      "solution": "Les points de même $(x,y)$ peuvent avoir des coordonnées $z$ opposées. La projection n’est pas injective."
    }
  ]
});
