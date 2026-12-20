// Contenu généré depuis contenus/avance.txt
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "avance-categories",
  "niveau": "avance",
  "theme": "Logique",
  "titre": "Catégories et foncteurs",
  "ordre": 13,
  "prerequis": [
    "licence3-groupes",
    "licence3-logique"
  ],
  "ressources": [
    "exo7-deux",
    "proofwiki",
    "lean",
    "mit-analyse"
  ],
  "sections": [
    {
      "type": "cours",
      "titre": "À quoi cela sert-il ?",
      "contenu": "Une catégorie formalise des objets et les transformations que l’on peut composer."
    },
    {
      "type": "definition",
      "titre": "Catégorie",
      "contenu": "Une catégorie possède des objets, des morphismes, des identités et une composition associative compatible avec les identités."
    },
    {
      "type": "theoreme",
      "titre": "Préservation des identités",
      "contenu": "Un foncteur envoie chaque identité sur l’identité de l’objet image."
    },
    {
      "type": "demonstration",
      "titre": "Justification",
      "contenu": "C’est un des axiomes d’un foncteur. Préserver la composition seul ne suffit pas en général à obtenir cet axiome."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Identifier les objets\n2. Décrire les morphismes\n3. Vérifier identités et composition"
    },
    {
      "type": "exemple",
      "titre": "Ensembles et applications",
      "contenu": "Exemple guidé.",
      "solution": "Les ensembles sont les objets, les fonctions les morphismes et la composition des fonctions la composition."
    },
    {
      "type": "exemple",
      "titre": "Un groupe comme catégorie",
      "contenu": "Exemple guidé.",
      "solution": "Un objet unique et les éléments du groupe comme endomorphismes donnent une catégorie."
    },
    {
      "type": "piege",
      "titre": "Point de vigilance",
      "contenu": "La composition n’est définie que pour des morphismes composables."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "difficulte": 1,
      "contenu": "Identité d’un ensemble $E$ ?",
      "solution": "L’application $x\\mapsto x$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "difficulte": 1,
      "contenu": "Dans un groupe vu comme catégorie, combien d’objets ?",
      "solution": "Un."
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "difficulte": 2,
      "contenu": "Composition de $x\\mapsto x+1$ puis $x\\mapsto2x$ ?",
      "solution": "$x\\mapsto2x+2$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "difficulte": 2,
      "contenu": "Un isomorphisme admet quoi ?",
      "solution": "Un morphisme inverse bilatère."
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "difficulte": 3,
      "contenu": "Pourquoi la catégorie des ensembles a-t-elle une composition associative ?",
      "solution": "Pour trois fonctions composables, les deux parenthésages envoient $x$ sur $h(g(f(x)))$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "difficulte": 3,
      "contenu": "Un foncteur envoie-t-il un isomorphisme sur un isomorphisme ?",
      "solution": "Si $g$ inverse $f$, alors $F(g)F(f)=F(\\mathrm{id})=\\mathrm{id}$, et de même dans l’autre ordre."
    }
  ]
});
