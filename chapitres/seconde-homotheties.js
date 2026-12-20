// Contenu généré depuis contenus/seconde.txt
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "seconde-homotheties",
  "niveau": "seconde",
  "theme": "Géométrie",
  "titre": "Agrandissements et homothéties",
  "ordre": 26,
  "prerequis": [
    "seconde-vecteurs"
  ],
  "ressources": [
    "bo-seconde",
    "eduscol",
    "sesamath",
    "geogebra",
    "bibmath-general"
  ],
  "sections": [
    {
      "type": "cours",
      "titre": "À quoi cela sert-il ?",
      "contenu": "Agrandir un dessin en conservant ses angles conduit à multiplier les longueurs par un même facteur."
    },
    {
      "type": "definition",
      "titre": "Homothétie",
      "contenu": "L’homothétie de centre $O$ et de rapport $k$ envoie $M$ sur $M'$ tel que $\\overrightarrow{OM'}=k\\overrightarrow{OM}$."
    },
    {
      "type": "theoreme",
      "titre": "Longueurs",
      "contenu": "Pour deux points $A,B$, la distance des images vaut $|k|AB$."
    },
    {
      "type": "demonstration",
      "titre": "Justification",
      "contenu": "En soustrayant les égalités vectorielles, on obtient $\\overrightarrow{A'B'}=k\\overrightarrow{AB}$. La norme donne la distance annoncée."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Placer le centre\n2. Multiplier le vecteur par le rapport\n3. Vérifier le sens et les longueurs"
    },
    {
      "type": "exemple",
      "titre": "Rapport 2",
      "contenu": "Exemple guidé.",
      "solution": "Une longueur de 3 devient 6 et une aire de 4 devient 16."
    },
    {
      "type": "exemple",
      "titre": "Rapport négatif",
      "contenu": "Exemple guidé.",
      "solution": "Pour $k=-1$, l’image est le symétrique central de $M$ par rapport à $O$."
    },
    {
      "type": "piege",
      "titre": "Point de vigilance",
      "contenu": "Les aires sont multipliées par $k^2$ et les volumes par $|k|^3$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "difficulte": 1,
      "contenu": "Une longueur 5 agrandie de rapport 3 ?",
      "solution": "15."
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "difficulte": 1,
      "contenu": "Que devient le centre ?",
      "solution": "Il reste fixe."
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "difficulte": 2,
      "contenu": "Une aire 7 avec rapport 2 ?",
      "solution": "$7\\times4=28$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "difficulte": 2,
      "contenu": "Pour $k=-2$, quelle longueur pour 4 ?",
      "solution": "8."
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "difficulte": 3,
      "contenu": "Un volume 10 avec rapport $-3$ ?",
      "solution": "$10\\times27=270$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "difficulte": 3,
      "contenu": "Dans un repère de centre $O=(0;0)$, image de $(2;-3)$ par $k=-\\frac12$ ?",
      "solution": "Multiplier chaque coordonnée par $-1/2$ donne $(-1;3/2)$."
    }
  ]
});
