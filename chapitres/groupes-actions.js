// Chapitre original du parcours supérieur Atlas.
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "groupes-actions",
  "niveau": "licence3",
  "theme": "Algèbre",
  "titre": "Actions de groupes et orbites",
  "ordre": 38,
  "prerequis": [
    "licence3-groupes"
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
      "contenu": "Les symétries d’un objet peuvent être étudiées en regardant comment un groupe agit sur ses éléments."
    },
    {
      "type": "definition",
      "titre": "Définition",
      "contenu": "Une action de $G$ sur $X$ est une application $(g,x)\\mapsto g\\cdot x$ telle que $e\\cdot x=x$ et $(gh)\\cdot x=g\\cdot(h\\cdot x)$."
    },
    {
      "type": "theoreme",
      "titre": "Résultat essentiel",
      "contenu": "Pour un groupe fini, $|G\\cdot x|=[G:G_x]$, où $G_x$ est le stabilisateur de $x$."
    },
    {
      "type": "demonstration",
      "titre": "Idée de la démonstration",
      "contenu": "L’application des classes à gauche $gG_x$ vers l’orbite, $gG_x\\mapsto g\\cdot x$, est bien définie et bijective. Compter les classes donne la formule."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Décrire les éléments qui fixent le point.\n2. Calculer le stabilisateur.\n3. Diviser l’ordre du groupe par celui du stabilisateur."
    },
    {
      "type": "exemple",
      "titre": "Exemple corrigé",
      "contenu": "Le groupe des rotations d’un carré agit sur ses quatre sommets. Le stabilisateur d’un sommet est trivial, donc son orbite a 4 éléments."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "contenu": "Le groupe cyclique d’ordre 6 agit par translation sur lui-même. Quel est le stabilisateur ?",
      "solution": "Seul l’élément neutre fixe un point. Chaque orbite est le groupe entier.",
      "difficulte": 1
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "contenu": "Le groupe des symétries d’un carré a 8 éléments. Combien fixent un sommet donné ?",
      "solution": "L’orbite contient 4 sommets. Le stabilisateur a donc $8/4=2$ éléments.",
      "difficulte": 1
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "contenu": "L’action triviale de $G$ sur $X$ a quelles orbites ?",
      "solution": "Chaque point est fixé par tout le groupe. Chaque orbite est un singleton.",
      "difficulte": 2
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "contenu": "Le groupe $S_3$ agit sur les trois lettres. Quel est l’ordre du stabilisateur de 1 ?",
      "solution": "Il est constitué de l’identité et de la transposition échangeant 2 et 3, donc d’ordre 2.",
      "difficulte": 2
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "contenu": "Montrer que deux orbites sont égales ou disjointes.",
      "solution": "Si $y=g\\cdot x$, tout $h\\cdot y=(hg)\\cdot x$ est dans l’orbite de $x$. L’inverse $g^{-1}$ donne l’inclusion réciproque.",
      "difficulte": 3
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "contenu": "Combien d’orbites a une action transitive sur un ensemble non vide ?",
      "solution": "Une seule, puisque tout point peut être envoyé sur tout autre.",
      "difficulte": 3
    }
  ]
});
