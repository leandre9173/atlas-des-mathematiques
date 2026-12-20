// Contenu généré depuis contenus/avance.txt
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "avance-galois",
  "niveau": "avance",
  "theme": "Algèbre",
  "titre": "Théorie de Galois · exemples quadratiques",
  "ordre": 22,
  "prerequis": [
    "licence3-corps-extensions",
    "licence3-groupes"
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
      "contenu": "Les symétries des racines d’un polynôme renseignent sur les extensions de corps."
    },
    {
      "type": "definition",
      "titre": "Automorphisme",
      "contenu": "Un automorphisme de corps est un isomorphisme du corps sur lui-même. Sur $K$, il fixe chaque élément de $K$."
    },
    {
      "type": "theoreme",
      "titre": "Extension quadratique rationnelle",
      "contenu": "Les automorphismes de $\\mathbb Q(\\sqrt d)$ sur $\\mathbb Q$, pour $d$ entier non carré, sont l’identité et la conjugaison $\\sqrt d\\mapsto-\\sqrt d$."
    },
    {
      "type": "demonstration",
      "titre": "Justification",
      "contenu": "L’image de $\\sqrt d$ doit être racine de $X^2-d$. Les deux choix prolongent l’identité sur $\\mathbb Q$ par la formule $a+b\\sqrt d\\mapsto a\\pm b\\sqrt d$."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Trouver le polynôme minimal\n2. Déterminer les images possibles\n3. Vérifier la préservation des opérations"
    },
    {
      "type": "exemple",
      "titre": "Conjugaison de $2+\\sqrt3$",
      "contenu": "Exemple guidé.",
      "solution": "Elle donne $2-\\sqrt3$."
    },
    {
      "type": "exemple",
      "titre": "Norme de $1+\\sqrt2$",
      "contenu": "Exemple guidé.",
      "solution": "Le produit avec son conjugué vaut $1-2=-1$."
    },
    {
      "type": "piege",
      "titre": "Point de vigilance",
      "contenu": "Un automorphisme fixe le corps de base et préserve les relations algébriques."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "difficulte": 1,
      "contenu": "Combien d’automorphismes de $\\mathbb Q(\\sqrt2)$ sur $\\mathbb Q$ ?",
      "solution": "Deux."
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "difficulte": 1,
      "contenu": "Image de 1 par un automorphisme de corps ?",
      "solution": "1."
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "difficulte": 2,
      "contenu": "Conjugué de $3-2\\sqrt5$ ?",
      "solution": "$3+2\\sqrt5$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "difficulte": 2,
      "contenu": "Norme de $2+\\sqrt3$ ?",
      "solution": "$4-3=1$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "difficulte": 3,
      "contenu": "Pourquoi $\\sqrt2$ ne peut-il pas aller sur 2 ?",
      "solution": "Son image doit vérifier $x^2=2$, et $2^2\\ne2$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "difficulte": 3,
      "contenu": "La conjugaison appliquée deux fois donne quoi ?",
      "solution": "Elle change deux fois le signe du coefficient de $\\sqrt d$, donc l’identité."
    }
  ]
});
