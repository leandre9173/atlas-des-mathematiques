// Chapitre original du parcours supérieur Atlas.
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "geo-formes-exterieures",
  "niveau": "avance",
  "theme": "Géométrie",
  "titre": "Algèbre extérieure et formes différentielles",
  "ordre": 33,
  "prerequis": [
    "avance-formes-diff",
    "geo-varietes-cartes"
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
      "contenu": "Les formes mesurent des longueurs orientées, des aires et des volumes et se transportent par changement de variables."
    },
    {
      "type": "definition",
      "titre": "Définition",
      "contenu": "Une $k$-forme sur un espace vectoriel est une application $k$-linéaire alternée à valeurs scalaires. Le produit extérieur vérifie $\\alpha\\wedge\\beta=(-1)^{pq}\\beta\\wedge\\alpha$ pour des degrés $p,q$."
    },
    {
      "type": "theoreme",
      "titre": "Résultat essentiel",
      "contenu": "Pour des formes lisses, la différentielle extérieure vérifie $d^2=0$."
    },
    {
      "type": "demonstration",
      "titre": "Idée de la démonstration",
      "contenu": "En coordonnées, les dérivées secondes mixtes des coefficients commutent. Les termes correspondants s’annulent par antisymétrie du produit extérieur."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Écrire la forme en coordonnées.\n2. Dériver chaque coefficient.\n3. Ordonner les produits et supprimer les termes répétés."
    },
    {
      "type": "exemple",
      "titre": "Exemple corrigé",
      "contenu": "Pour $\\alpha=x\\,dy$, $d\\alpha=dx\\wedge dy$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "contenu": "Calculer $dy\\wedge dx$.",
      "solution": "Par antisymétrie, $dy\\wedge dx=-dx\\wedge dy$.",
      "difficulte": 1
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "contenu": "Calculer $dx\\wedge dx$.",
      "solution": "Une forme alternée s’annule sur deux arguments identiques. Le produit vaut zéro.",
      "difficulte": 1
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "contenu": "Calculer $d(x^2+y^2)$.",
      "solution": "La différentielle vaut $2x\\,dx+2y\\,dy$.",
      "difficulte": 2
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "contenu": "Calculer $d(x\\,dy+y\\,dx)$.",
      "solution": "On obtient $dx\\wedge dy+dy\\wedge dx=0$.",
      "difficulte": 2
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "contenu": "Calculer $d(x\\,dy\\wedge dz)$.",
      "solution": "Comme $d(dy)=d(dz)=0$, le résultat est $dx\\wedge dy\\wedge dz$.",
      "difficulte": 3
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "contenu": "Calculer $\\int_{\\partial D}x\\,dy$ pour le disque unité orienté positivement.",
      "solution": "Par Stokes, intégrer $dx\\wedge dy$ sur le disque donne son aire $\\pi$.",
      "difficulte": 3
    }
  ]
});
