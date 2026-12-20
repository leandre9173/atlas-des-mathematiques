// Contenu généré depuis contenus/seconde.txt
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "seconde-repere",
  "niveau": "seconde",
  "theme": "Géométrie",
  "titre": "Repérage et distances",
  "ordre": 13,
  "prerequis": [
    "seconde-calcul-litteral"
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
      "contenu": "Une carte quadrillée permet de localiser un point et de mesurer une distance en ligne droite."
    },
    {
      "type": "definition",
      "titre": "Milieu",
      "contenu": "Le milieu de $A(x_A;y_A)$ et $B(x_B;y_B)$ a pour coordonnées les moyennes des coordonnées correspondantes."
    },
    {
      "type": "theoreme",
      "titre": "Distance euclidienne",
      "contenu": "Dans un repère orthonormé, $AB^2=(x_B-x_A)^2+(y_B-y_A)^2$."
    },
    {
      "type": "demonstration",
      "titre": "Justification",
      "contenu": "Les différences de coordonnées sont les longueurs algébriques des côtés d’un triangle rectangle. Le théorème de Pythagore donne la formule."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Calculer les différences\n2. Additionner leurs carrés\n3. Prendre la racine positive si une distance est demandée"
    },
    {
      "type": "exemple",
      "titre": "Distance de $(0;0)$ à $(3;4)$",
      "contenu": "Exemple guidé.",
      "solution": "La somme des carrés vaut 25, donc la distance vaut 5."
    },
    {
      "type": "exemple",
      "titre": "Milieu de $(1;3)$ et $(5;1)$",
      "contenu": "Exemple guidé.",
      "solution": "Les moyennes donnent $(3;2)$."
    },
    {
      "type": "piege",
      "titre": "Point de vigilance",
      "contenu": "La formule de distance suppose un repère orthonormé."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "difficulte": 1,
      "contenu": "Milieu de $(0;0)$ et $(4;6)$ ?",
      "solution": "$(2;3)$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "difficulte": 1,
      "contenu": "Distance de $(0;0)$ à $(0;7)$ ?",
      "solution": "7."
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "difficulte": 2,
      "contenu": "Distance entre $(1;1)$ et $(4;5)$ ?",
      "solution": "$\\sqrt{9+16}=5$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "difficulte": 2,
      "contenu": "Équation du cercle de centre $(2;1)$ et de rayon 3 ?",
      "solution": "$(x-2)^2+(y-1)^2=9$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "difficulte": 3,
      "contenu": "Montrer que le triangle $(0;0),(3;0),(0;4)$ est rectangle.",
      "solution": "Les carrés des distances valent 9, 16 et 25. Comme $9+16=25$, la réciproque de Pythagore conclut."
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "difficulte": 3,
      "contenu": "Sur l’axe des abscisses, trouver les points à distance 5 de $(0;3)$.",
      "solution": "$x^2+9=25$, donc $x=-4$ ou $x=4$."
    }
  ]
});
