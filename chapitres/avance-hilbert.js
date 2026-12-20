// Contenu généré depuis contenus/avance.txt
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "avance-hilbert",
  "niveau": "avance",
  "theme": "Analyse",
  "titre": "Espaces de Hilbert et projection",
  "ordre": 15,
  "prerequis": [
    "licence3-fonctionnelle"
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
      "contenu": "Une approximation par des fonctions se mesure avec un produit scalaire et une norme."
    },
    {
      "type": "definition",
      "titre": "Espace de Hilbert",
      "contenu": "C’est un espace préhilbertien complet pour la norme issue de son produit scalaire."
    },
    {
      "type": "theoreme",
      "titre": "Projection sur un sous-espace fermé",
      "contenu": "Tout vecteur d’un Hilbert admet une unique projection orthogonale sur un sous-espace vectoriel fermé."
    },
    {
      "type": "demonstration",
      "titre": "Justification",
      "contenu": "Une suite minimisante est de Cauchy grâce à l’identité du parallélogramme. La fermeture donne une limite dans le sous-espace. La minimisation selon chaque direction impose l’orthogonalité, qui donne l’unicité."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Identifier le sous-espace\n2. Chercher un résidu orthogonal\n3. Vérifier la minimalité par Pythagore"
    },
    {
      "type": "exemple",
      "titre": "Projection de $(2,3)$ sur l’axe horizontal",
      "contenu": "Exemple guidé.",
      "solution": "Elle vaut $(2,0)$."
    },
    {
      "type": "exemple",
      "titre": "Projection de $x$ sur les constantes dans $L^2([0,1])$",
      "contenu": "Exemple guidé.",
      "solution": "La constante est $\\int_0^1x\\,dx=1/2$."
    },
    {
      "type": "piege",
      "titre": "Point de vigilance",
      "contenu": "La fermeture du sous-espace est essentielle pour garantir la projection."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "difficulte": 1,
      "contenu": "Norme de $(3,4)$ ?",
      "solution": "5."
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "difficulte": 1,
      "contenu": "Projection sur l’espace nul ?",
      "solution": "Le vecteur nul."
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "difficulte": 2,
      "contenu": "Projection de $(1,3)$ sur la diagonale ?",
      "solution": "$(2,2)$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "difficulte": 2,
      "contenu": "Projection de $f=1$ sur les constantes ?",
      "solution": "$f$ lui-même."
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "difficulte": 3,
      "contenu": "Projection de $x^2$ sur les constantes dans $L^2([0,1])$ ?",
      "solution": "La constante $c$ vérifie $\\int_0^1(x^2-c)dx=0$, donc $c=1/3$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "difficulte": 3,
      "contenu": "Pourquoi la projection est-elle unique ?",
      "solution": "Si $p,q$ sont deux projections, $p-q$ appartient au sous-espace et est orthogonal à celui-ci. Sa norme est nulle."
    }
  ]
});
