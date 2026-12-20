// Chapitre original du parcours supérieur Atlas.
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "categories-universelles",
  "niveau": "avance",
  "theme": "Algèbre",
  "titre": "Propriétés universelles des produits",
  "ordre": 35,
  "prerequis": [
    "avance-foncteurs"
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
      "contenu": "Un produit de deux objets rassemble leurs composantes. Une propriété universelle décrit ce rassemblement sans dépendre d’une représentation particulière."
    },
    {
      "type": "definition",
      "titre": "Définition",
      "contenu": "Dans une catégorie, un produit de $A,B$ est un objet $P$ muni de projections vers $A,B$ tel que toute paire de flèches depuis $X$ se factorise de façon unique par $P$."
    },
    {
      "type": "theoreme",
      "titre": "Résultat essentiel",
      "contenu": "Deux produits d’une même paire d’objets sont isomorphes par un unique isomorphisme compatible avec les projections."
    },
    {
      "type": "demonstration",
      "titre": "Idée de la démonstration",
      "contenu": "La propriété universelle donne une flèche dans chaque sens compatible avec les projections. Les compositions sont les identités par unicité."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Identifier les deux projections.\n2. Pour une paire de flèches, construire la flèche vers le produit.\n3. Vérifier son unicité."
    },
    {
      "type": "exemple",
      "titre": "Exemple corrigé",
      "contenu": "Dans les ensembles, $X\\to A\\times B$ est déterminée par les deux fonctions coordonnées."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "contenu": "Écrire les projections de $\\mathbb R^2$ sur $\\mathbb R$.",
      "solution": "Elles sont $p_1(x,y)=x$ et $p_2(x,y)=y$.",
      "difficulte": 1
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "contenu": "Pour $f(t)=t^2$, $g(t)=t+1$, construire la flèche vers $\\mathbb R^2$.",
      "solution": "Elle est $h(t)=(t^2,t+1)$. Ses projections sont $f$ et $g$.",
      "difficulte": 1
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "contenu": "Deux fonctions vers un produit avec mêmes projections peuvent-elles différer ?",
      "solution": "Non. Chaque composante est déterminée par sa projection.",
      "difficulte": 2
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "contenu": "Montrer que $\\mathbb R^2$ avec projections coordonnées est un produit dans les espaces vectoriels.",
      "solution": "Pour deux applications linéaires $f,g$, la fonction $x\\mapsto(f(x),g(x))$ est linéaire et unique.",
      "difficulte": 2
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "contenu": "Le produit cartésien de $A$ et de l’ensemble à un élément est-il isomorphe à $A$ ?",
      "solution": "Oui dans les ensembles. La projection sur $A$ est bijective, d’inverse $a\\mapsto(a,*)$.",
      "difficulte": 3
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "contenu": "Un produit est-il toujours un objet existant dans une catégorie ?",
      "solution": "Non. Par exemple dans la catégorie des ensembles non vides et fonctions, deux singletons ont un produit, mais certaines autres limites peuvent manquer. Pour un exemple de produit absent, prendre un ensemble ordonné sans infimum de deux éléments, vu comme catégorie.",
      "difficulte": 3
    }
  ]
});
