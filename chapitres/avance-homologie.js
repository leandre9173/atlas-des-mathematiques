// Contenu généré depuis contenus/avance.txt
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "avance-homologie",
  "niveau": "avance",
  "theme": "Géométrie",
  "titre": "Homologie simpliciale",
  "ordre": 16,
  "prerequis": [
    "avance-categories",
    "licence3-topologie"
  ],
  "ressources": [
    "exo7-deux",
    "proofwiki",
    "lean",
    "mit-algebre"
  ],
  "sections": [
    {
      "type": "cours",
      "titre": "À quoi cela sert-il ?",
      "contenu": "Un trou dans une figure peut être détecté en étudiant des cycles qui ne bordent pas de surface dans cette figure."
    },
    {
      "type": "definition",
      "titre": "Groupe d’homologie",
      "contenu": "Pour un complexe de chaînes avec $\\partial_k\\partial_{k+1}=0$, $H_k=\\ker\\partial_k/\\operatorname{im}\\partial_{k+1}$."
    },
    {
      "type": "theoreme",
      "titre": "Bord d’un bord",
      "contenu": "Pour des simplexes orientés, le bord composé avec lui-même est nul."
    },
    {
      "type": "demonstration",
      "titre": "Justification",
      "contenu": "Chaque face de codimension deux apparaît deux fois avec des signes opposés dans la somme des faces."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Orienter les simplexes\n2. Construire les matrices de bord\n3. Calculer noyaux et images\n4. Former le quotient"
    },
    {
      "type": "exemple",
      "titre": "Triangle sans face remplie",
      "contenu": "Exemple guidé.",
      "solution": "Le cycle des trois arêtes engendre $H_1$ à coefficients entiers, isomorphe à $\\mathbb Z$."
    },
    {
      "type": "exemple",
      "titre": "Triangle rempli",
      "contenu": "Exemple guidé.",
      "solution": "Le cycle du contour est le bord de la face, donc $H_1=0$."
    },
    {
      "type": "piege",
      "titre": "Point de vigilance",
      "contenu": "Un cycle peut être un bord et représenter zéro en homologie."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "difficulte": 1,
      "contenu": "Bord d’un sommet dans le complexe non augmenté ?",
      "solution": "0."
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "difficulte": 1,
      "contenu": "Bord de l’arête orientée $[a,b]$ ?",
      "solution": "$[b]-[a]$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "difficulte": 2,
      "contenu": "Bord du bord d’un triangle ?",
      "solution": "0."
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "difficulte": 2,
      "contenu": "$H_0$ d’un segment connexe ?",
      "solution": "$\\mathbb Z$ à coefficients entiers."
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "difficulte": 3,
      "contenu": "Deux sommets isolés ont quel $H_0$ ?",
      "solution": "$\\mathbb Z^2$ car il n’y a aucune arête pour relier les classes."
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "difficulte": 3,
      "contenu": "Dans un triangle rempli, pourquoi le contour représente-t-il zéro dans $H_1$ ?",
      "solution": "Il appartient à l’image de $\\partial_2$, donc sa classe dans le quotient est nulle."
    }
  ]
});
