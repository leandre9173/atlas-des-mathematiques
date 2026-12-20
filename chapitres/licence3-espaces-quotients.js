window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "licence3-espaces-quotients",
  "niveau": "licence3",
  "theme": "Algèbre",
  "titre": "Espaces vectoriels quotients",
  "ordre": 32,
  "prerequis": [
    "licence12-applications-lineaires"
  ],
  "sections": [
    {
      "type": "cours",
      "titre": "À quoi cela sert-il ?",
      "contenu": "Deux vecteurs peuvent être considérés comme équivalents si leur différence appartient à un sous-espace. Le quotient rassemble ces classes en un nouvel espace."
    },
    {
      "type": "definition",
      "titre": "Définition",
      "contenu": "Pour un sous-espace $F$ de $E$, le quotient $E/F$ est l’ensemble des classes $x+F$. On définit $(x+F)+(y+F)=(x+y)+F$ et $\\lambda(x+F)=\\lambda x+F$."
    },
    {
      "type": "theoreme",
      "titre": "Résultat essentiel",
      "contenu": "Si $E$ est de dimension finie, alors $\\dim(E/F)=\\dim E-\\dim F$."
    },
    {
      "type": "demonstration",
      "titre": "Démonstration",
      "contenu": "Compléter une base de $F$ en une base de $E$. Les classes des vecteurs ajoutés engendrent le quotient. Une combinaison nulle signifie que la combinaison des vecteurs ajoutés appartient à $F$, ce qui impose des coefficients nuls par indépendance de la base."
    },
    {
      "type": "methode",
      "titre": "Méthode",
      "contenu": "Choisir une base de $F$, la compléter dans $E$, puis utiliser les classes des vecteurs ajoutés comme base du quotient."
    },
    {
      "type": "exemple",
      "titre": "Exemple guidé",
      "contenu": "Dans $\\mathbb R^2$ avec $F=\\mathbb R(1,0)$, deux points ont la même classe si leurs secondes coordonnées sont égales. Le quotient est de dimension 1."
    },
    {
      "type": "exercice",
      "titre": "Application",
      "contenu": "Déterminer la dimension de $\\mathbb R^3/\\mathbb R(1,1,1)$.",
      "solution": "Le sous-espace a dimension 1. La dimension du quotient est $3-1=2$.",
      "difficulte": 1
    },
    {
      "type": "exercice",
      "titre": "Approfondissement",
      "contenu": "Dans $\\mathbb R^2/\\mathbb R(1,1)$, les classes de $(2,3)$ et $(0,1)$ sont-elles égales ?",
      "solution": "Leur différence vaut $(2,2)=2(1,1)$ et appartient au sous-espace. Les classes sont égales.",
      "difficulte": 2
    }
,
  {
    "type": "exercice",
    "titre": "Exercice supplémentaire",
    "contenu": "Quelle est la dimension de $\\mathbb R^4/F$ si $\\dim F=2$ ?",
    "solution": "La dimension vaut $4-2=2$.",
    "difficulte": 1
  },
  {
    "type": "exercice",
    "titre": "Exercice supplémentaire",
    "contenu": "Dans $\\mathbb R^2/\\mathbb R(1,0)$, les classes de $(1,2)$ et $(8,2)$ sont-elles égales ?",
    "solution": "La différence $(7,0)$ appartient à $\\mathbb R(1,0)$. Les classes sont égales.",
    "difficulte": 2
  },
  {
    "type": "exercice",
    "titre": "Exercice supplémentaire",
    "contenu": "Construire un isomorphisme de $\\mathbb R^3/\\mathbb R(1,0,0)$ vers $\\mathbb R^2$.",
    "solution": "Associer à la classe de $(x,y,z)$ le couple $(y,z)$. Cette application est bien définie, linéaire, surjective et son noyau dans le quotient est nul.",
    "difficulte": 3
  },
  {
    "type": "exercice",
    "titre": "Exercice supplémentaire",
    "contenu": "Si $u:E\\to F$ est linéaire, pourquoi $\\bar u:E/\\ker u\\to\\operatorname{Im}u$ est-elle injective ?",
    "solution": "Définir $\\bar u([x])=u(x)$. Si $\\bar u([x])=0$, alors $x\\in\\ker u$, donc $[x]=[0]$.",
    "difficulte": 3
  }
  ]
});
