window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "avance-foncteurs",
  "niveau": "avance",
  "theme": "Logique",
  "titre": "Foncteurs et transformations naturelles",
  "ordre": 30,
  "prerequis": [
    "avance-categories"
  ],
  "sections": [
    {
      "type": "cours",
      "titre": "À quoi cela sert-il ?",
      "contenu": "Un foncteur transporte des objets et des flèches d’un univers mathématique à un autre en conservant les compositions."
    },
    {
      "type": "definition",
      "titre": "Définition",
      "contenu": "Un foncteur $F:\\mathcal C\\to\\mathcal D$ associe des objets et des flèches en respectant les identités et la composition. Une transformation naturelle $\\eta:F\\Rightarrow G$ vérifie $G(f)\\eta_X=\\eta_Y F(f)$ pour toute flèche $f:X\\to Y$."
    },
    {
      "type": "theoreme",
      "titre": "Résultat essentiel",
      "contenu": "La composée de deux foncteurs est un foncteur."
    },
    {
      "type": "demonstration",
      "titre": "Démonstration",
      "contenu": "Pour $F:\\mathcal C\\to\\mathcal D$ et $G:\\mathcal D\\to\\mathcal E$, on a $GF(\\mathrm{id}_X)=\\mathrm{id}_{GF(X)}$. De même $GF(g\\circ f)=G(F(g)\\circ F(f))=GF(g)\\circ GF(f)$."
    },
    {
      "type": "methode",
      "titre": "Méthode",
      "contenu": "Identifier les catégories, définir l’action sur les objets et les flèches, puis vérifier les deux axiomes. Pour une transformation, vérifier le carré de naturalité."
    },
    {
      "type": "exemple",
      "titre": "Exemple guidé",
      "contenu": "Le foncteur oubli des espaces vectoriels vers les ensembles garde les vecteurs et les applications linéaires comme applications ordinaires. Les identités et compositions restent les mêmes."
    },
    {
      "type": "exercice",
      "titre": "Application",
      "contenu": "Vérifier que l’application identité de chaque objet définit une transformation naturelle de $F$ vers lui-même.",
      "solution": "Pour chaque flèche $f:X\\to Y$, $F(f)\\mathrm{id}_{F(X)}=F(f)=\\mathrm{id}_{F(Y)}F(f)$.",
      "difficulte": 1
    },
    {
      "type": "exercice",
      "titre": "Approfondissement",
      "contenu": "Si $\\eta:F\\Rightarrow G$ et $\\theta:G\\Rightarrow H$, vérifier la naturalité de $\\theta_X\\eta_X$.",
      "solution": "Pour $f:X\\to Y$, $H(f)\\theta_X\\eta_X=\\theta_Y G(f)\\eta_X=\\theta_Y\\eta_Y F(f)$. C’est la condition demandée.",
      "difficulte": 2
    }
,
  {
    "type": "exercice",
    "titre": "Exercice supplémentaire",
    "contenu": "Que fait le foncteur identité sur une catégorie ?",
    "solution": "Il conserve chaque objet et chaque flèche. Les identités et compositions sont donc conservées.",
    "difficulte": 1
  },
  {
    "type": "exercice",
    "titre": "Exercice supplémentaire",
    "contenu": "Le foncteur oubli des groupes vers les ensembles conserve-t-il les compositions ?",
    "solution": "Une composition de morphismes de groupes est aussi leur composition comme applications. Le foncteur oubli conserve donc la composition.",
    "difficulte": 2
  },
  {
    "type": "exercice",
    "titre": "Exercice supplémentaire",
    "contenu": "Montrer que la composée verticale de transformations naturelles est naturelle.",
    "solution": "Pour $\\eta:F\\Rightarrow G$ et $\\theta:G\\Rightarrow H$, on a $H(f)\\theta_X\\eta_X=\\theta_Y G(f)\\eta_X=\\theta_Y\\eta_Y F(f)$.",
    "difficulte": 3
  },
  {
    "type": "exercice",
    "titre": "Exercice supplémentaire",
    "contenu": "Si toutes les composantes d’une transformation naturelle $\\eta:F\\Rightarrow G$ sont des isomorphismes, montrer que leurs inverses sont naturels.",
    "solution": "De $G(f)\\eta_X=\\eta_Y F(f)$ on déduit $\\eta_Y^{-1}G(f)=F(f)\\eta_X^{-1}$. C’est la naturalité de l’inverse.",
    "difficulte": 3
  }
  ]
});
