// Contenu généré depuis contenus/avance.txt
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "avance-modules",
  "niveau": "avance",
  "theme": "Algèbre",
  "titre": "Modules et applications linéaires sur un anneau",
  "ordre": 21,
  "prerequis": [
    "licence3-anneaux",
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
      "contenu": "Un module généralise un espace vectoriel lorsque les scalaires forment un anneau."
    },
    {
      "type": "definition",
      "titre": "Module",
      "contenu": "Un $R$-module est un groupe abélien muni d’une action de $R$ distributive et compatible avec la multiplication de $R$."
    },
    {
      "type": "theoreme",
      "titre": "Modules sur un corps",
      "contenu": "Un module sur un corps est un espace vectoriel si l’action est unitaire."
    },
    {
      "type": "demonstration",
      "titre": "Justification",
      "contenu": "Les axiomes du module unitaire sur un corps sont précisément ceux d’un espace vectoriel."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Identifier l’anneau\n2. Décrire l’action\n3. Vérifier les axiomes\n4. Étudier les sous-modules"
    },
    {
      "type": "exemple",
      "titre": "$\\mathbb Z$ comme module sur lui-même",
      "contenu": "Exemple guidé.",
      "solution": "L’action est la multiplication des entiers."
    },
    {
      "type": "exemple",
      "titre": "$\\mathbb Z/6\\mathbb Z$ comme $\\mathbb Z$-module",
      "contenu": "Exemple guidé.",
      "solution": "L’action est la multiplication répétée, réduite modulo 6."
    },
    {
      "type": "piege",
      "titre": "Point de vigilance",
      "contenu": "Un module sur un anneau n’a pas nécessairement de base."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "difficulte": 1,
      "contenu": "$3$ agit sur $[2]$ modulo 5.",
      "solution": "$[6]=[1]$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "difficulte": 1,
      "contenu": "Le groupe additif $\\mathbb Z$ est-il un espace vectoriel sur $\\mathbb Q$ avec son addition usuelle ?",
      "solution": "Non, 1 n’a pas de moitié entière."
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "difficulte": 2,
      "contenu": "Les sous-modules de $\\mathbb Z$ comme $\\mathbb Z$-module ?",
      "solution": "Les sous-groupes additifs sont les $n\\mathbb Z$ pour $n\\geq0$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "difficulte": 2,
      "contenu": "Annulateur de $\\mathbb Z/4\\mathbb Z$ ?",
      "solution": "$4\\mathbb Z$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "difficulte": 3,
      "contenu": "Calculer $\\mathbb Z/6\\mathbb Z$ modulo le sous-module engendré par $[2]$.",
      "solution": "Le sous-module contient $[0],[2],[4]$. Le quotient a deux classes."
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "difficulte": 3,
      "contenu": "Un module sur $\\mathbb Z$ sans torsion est-il toujours libre ?",
      "solution": "Non en général. $\\mathbb Q$ est sans torsion comme groupe additif mais n’a pas de base sur $\\mathbb Z$."
    }
  ]
});
