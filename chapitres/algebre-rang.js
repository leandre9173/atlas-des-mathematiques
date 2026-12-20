// Chapitre original du parcours supérieur Atlas.
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "algebre-rang",
  "niveau": "licence12",
  "theme": "Algèbre",
  "titre": "Rang des matrices et théorème du rang",
  "ordre": 45,
  "prerequis": [
    "licence12-gauss",
    "licence12-applications-lineaires"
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
      "contenu": "Le rang indique combien de directions indépendantes une transformation conserve."
    },
    {
      "type": "definition",
      "titre": "Définition",
      "contenu": "Le rang de $u:E\\to F$ est la dimension de son image. Son noyau est l’ensemble des vecteurs envoyés sur zéro."
    },
    {
      "type": "theoreme",
      "titre": "Résultat essentiel",
      "contenu": "Si $E$ est de dimension finie, $\\dim E=\\dim\\ker u+\\operatorname{rg}u$."
    },
    {
      "type": "demonstration",
      "titre": "Idée de la démonstration",
      "contenu": "Compléter une base du noyau en une base de $E$. Les images des vecteurs ajoutés forment une base de l’image, ce qui donne l’égalité."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Écrire la matrice.\n2. Échelonner par opérations sur les lignes.\n3. Compter les pivots puis déduire la dimension du noyau."
    },
    {
      "type": "exemple",
      "titre": "Exemple corrigé",
      "contenu": "Pour $u(x,y,z)=(x+y,2x+2y)$, le rang vaut 1 et le noyau a dimension 2."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "contenu": "Calculer le rang de $\\begin{pmatrix}1&2\\\\2&4\\end{pmatrix}$.",
      "solution": "La seconde ligne vaut deux fois la première. Il reste un pivot, donc le rang vaut 1.",
      "difficulte": 1
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "contenu": "Calculer le rang de $\\begin{pmatrix}1&0\\\\0&1\\end{pmatrix}$.",
      "solution": "Les deux pivots sont non nuls. Le rang vaut 2.",
      "difficulte": 1
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "contenu": "Une application de $\\mathbb R^5$ de rang 3 a quelle nullité ?",
      "solution": "Le théorème donne $5-3=2$.",
      "difficulte": 2
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "contenu": "Déterminer le noyau de $u(x,y)=(x+y,x+y)$.",
      "solution": "Il faut $x+y=0$. Le noyau est engendré par $(1,-1)$.",
      "difficulte": 2
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "contenu": "Une application $\\mathbb R^3\\to\\mathbb R^2$ peut-elle être injective ?",
      "solution": "Non. Le rang est au plus 2, donc le noyau a dimension au moins 1.",
      "difficulte": 3
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "contenu": "Si $u$ est surjective de $\\mathbb R^4$ vers $\\mathbb R^2$, calculer son rang et sa nullité.",
      "solution": "Le rang est 2. La nullité vaut $4-2=2$.",
      "difficulte": 3
    }
  ]
});
