// Chapitre original du parcours supérieur Atlas.
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "algebre-quotients",
  "niveau": "licence12",
  "theme": "Algèbre",
  "titre": "Noyaux, images et espaces quotients",
  "ordre": 37,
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
      "contenu": "Quand plusieurs vecteurs sont considérés comme équivalents, le quotient permet de ne garder que l’information qui les distingue."
    },
    {
      "type": "definition",
      "titre": "Définition",
      "contenu": "Pour un sous-espace $F\\subset E$, le quotient $E/F$ est l’ensemble des classes $x+F$. Deux classes sont égales si leur différence appartient à $F$."
    },
    {
      "type": "theoreme",
      "titre": "Résultat essentiel",
      "contenu": "En dimension finie, $\\dim(E/F)=\\dim E-\\dim F$."
    },
    {
      "type": "demonstration",
      "titre": "Idée de la démonstration",
      "contenu": "Compléter une base de $F$ en une base de $E$. Les classes des vecteurs ajoutés engendrent le quotient et sont indépendantes car toute relation se relève dans $F$."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Identifier le sous-espace à annuler.\n2. Choisir des représentants des classes.\n3. Vérifier l’égalité par la différence."
    },
    {
      "type": "exemple",
      "titre": "Exemple corrigé",
      "contenu": "Dans $\\mathbb R^2/\\mathbb R(1,0)$, deux points sont équivalents exactement quand ils ont la même seconde coordonnée."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "contenu": "Dans $\\mathbb R^3/\\mathbb R(1,0,0)$, les points $(1,2,3)$ et $(4,2,3)$ ont-ils la même classe ?",
      "solution": "Oui. Leur différence est un multiple de $(1,0,0)$.",
      "difficulte": 1
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "contenu": "Calculer la dimension de $\\mathbb R^4/F$ si $\\dim F=2$.",
      "solution": "La formule donne $4-2=2$.",
      "difficulte": 1
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "contenu": "Quelle est la dimension de $E/E$ ?",
      "solution": "Toutes les classes sont égales à la classe nulle. Le quotient est de dimension 0.",
      "difficulte": 2
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "contenu": "Le quotient de $\\mathbb R^2$ par la droite $y=x$ est décrit par quelle quantité ?",
      "solution": "La quantité $y-x$ est constante sur chaque classe et prend toute valeur réelle. Elle identifie le quotient à $\\mathbb R$.",
      "difficulte": 2
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "contenu": "Dans $\\mathbb R^3/\\{z=0\\}$, représenter la classe de $(2,5,-1)$.",
      "solution": "Soustraire $(2,5,0)$ donne le représentant $(0,0,-1)$.",
      "difficulte": 3
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "contenu": "Si $u:E\\to F$ est linéaire, pourquoi $[x]\\mapsto u(x)$ est-elle définie sur $E/\\ker u$ ?",
      "solution": "Si $x-y\\in\\ker u$, alors $u(x)-u(y)=0$. Le résultat ne dépend donc pas du représentant.",
      "difficulte": 3
    }
  ]
});
