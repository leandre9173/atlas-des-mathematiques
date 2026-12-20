// Contenu généré depuis contenus/terminale.txt
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "terminale-espace",
  "niveau": "terminale",
  "theme": "Géométrie",
  "titre": "Géométrie dans l’espace",
  "ordre": 19,
  "prerequis": [
    "premiere-produit-scalaire"
  ],
  "ressources": [
    "bo-terminale-2019",
    "bo-terminale",
    "eduscol",
    "sesamath",
    "geogebra",
    "bibmath-general"
  ],
  "sections": [
    {
      "type": "cours",
      "titre": "À quoi cela sert-il ?",
      "contenu": "Décrire un plan permet de modéliser une surface et de calculer une distance."
    },
    {
      "type": "definition",
      "titre": "Plan cartésien",
      "contenu": "Un plan a une équation $ax+by+cz+d=0$ avec $(a,b,c)\\ne(0,0,0)$. Le vecteur $(a,b,c)$ est normal au plan dans un repère orthonormé."
    },
    {
      "type": "theoreme",
      "titre": "Orthogonalité",
      "contenu": "Un vecteur directeur $u$ est parallèle au plan si $u\\cdot(a,b,c)=0$."
    },
    {
      "type": "demonstration",
      "titre": "Justification",
      "contenu": "Les différences de coordonnées de deux points du plan vérifient l’équation homogène. Leur produit scalaire avec le normal est nul."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Identifier le normal\n2. Substituer les coordonnées\n3. Vérifier la condition\n4. Interpréter"
    },
    {
      "type": "exemple",
      "titre": "$(1,2,0)$ appartient-il à $x+y-3=0$ ?",
      "contenu": "Exemple guidé.",
      "solution": "$1+2-3=0$, oui."
    },
    {
      "type": "exemple",
      "titre": "Normal de $2x-z+1=0$",
      "contenu": "Exemple guidé.",
      "solution": "Un normal est $(2,0,-1)$."
    },
    {
      "type": "piege",
      "titre": "Point de vigilance",
      "contenu": "Un vecteur normal au plan est orthogonal à ses directions."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "difficulte": 1,
      "contenu": "Norme de $(0,0,3)$ ?",
      "solution": "3."
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "difficulte": 1,
      "contenu": "$(0,1,0)\\cdot(1,0,0)$ ?",
      "solution": "0."
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "difficulte": 2,
      "contenu": "$(1,1,1)$ appartient-il à $x+y+z=3$ ?",
      "solution": "Oui, la somme vaut 3."
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "difficulte": 2,
      "contenu": "$(1,-1,0)$ est-il parallèle à $x+y=0$ ?",
      "solution": "Oui, son produit avec $(1,1,0)$ vaut 0."
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "difficulte": 3,
      "contenu": "Intersection de $(t,t,t)$ avec $x+y+z=6$ ?",
      "solution": "$3t=6$, donc le point $(2,2,2)$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "difficulte": 3,
      "contenu": "Distance de l’origine au plan $z=4$ ?",
      "solution": "La projection est $(0,0,4)$, à distance 4."
    }
  ]
});
