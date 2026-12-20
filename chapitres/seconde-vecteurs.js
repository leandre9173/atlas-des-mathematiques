// Contenu généré depuis contenus/seconde.txt
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "seconde-vecteurs",
  "niveau": "seconde",
  "theme": "Géométrie",
  "titre": "Vecteurs du plan",
  "ordre": 12,
  "prerequis": [
    "seconde-repere"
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
      "contenu": "Déplacer une figure sans la tourner revient à appliquer le même déplacement à chacun de ses points."
    },
    {
      "type": "definition",
      "titre": "Vecteur",
      "contenu": "Dans un repère, le vecteur allant de $A(x_A;y_A)$ à $B(x_B;y_B)$ a pour coordonnées $(x_B-x_A;y_B-y_A)$."
    },
    {
      "type": "theoreme",
      "titre": "Relation de Chasles",
      "contenu": "Pour tous points $A,B,C$, $\\overrightarrow{AB}+\\overrightarrow{BC}=\\overrightarrow{AC}$."
    },
    {
      "type": "demonstration",
      "titre": "Justification",
      "contenu": "Les coordonnées s’additionnent et les termes associés à $B$ s’annulent dans chaque coordonnée."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Calculer les différences de coordonnées\n2. Additionner ou multiplier les coordonnées\n3. Interpréter le vecteur obtenu"
    },
    {
      "type": "exemple",
      "titre": "De $A(1;2)$ à $B(4;0)$",
      "contenu": "Exemple guidé.",
      "solution": "Les différences donnent $(3;-2)$."
    },
    {
      "type": "exemple",
      "titre": "Image de $C(2;1)$ par $(3;4)$",
      "contenu": "Exemple guidé.",
      "solution": "Ajouter les coordonnées donne $(5;5)$."
    },
    {
      "type": "piege",
      "titre": "Point de vigilance",
      "contenu": "Dans $\\overrightarrow{AB}$, soustraire les coordonnées de A à celles de B."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "difficulte": 1,
      "contenu": "Calculer $\\overrightarrow{AB}$ pour $A(0;1)$ et $B(2;4)$.",
      "solution": "$(2;3)$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "difficulte": 1,
      "contenu": "Additionner $(1;2)$ et $(3;-1)$.",
      "solution": "$(4;1)$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "difficulte": 2,
      "contenu": "Trouver $B$ si $A(2;-1)$ et $\\overrightarrow{AB}=(4;3)$.",
      "solution": "$B(6;2)$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "difficulte": 2,
      "contenu": "Vérifier que $A(0;0),B(2;1),C(4;2)$ sont alignés.",
      "solution": "$\\overrightarrow{AC}=2\\overrightarrow{AB}$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "difficulte": 3,
      "contenu": "Trouver $D$ pour que $ABCD$ soit un parallélogramme avec $A(1;2),B(4;1),C(6;5)$.",
      "solution": "$D=A+C-B=(3;6)$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "difficulte": 3,
      "contenu": "Trouver $t$ pour que $(t;6)$ soit colinéaire à $(2;3)$.",
      "solution": "Le déterminant vaut $3t-12$, donc $t=4$."
    }
  ]
});
