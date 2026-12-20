// Contenu généré depuis contenus/licence12.txt
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "licence12-gauss",
  "niveau": "licence12",
  "theme": "Algèbre",
  "titre": "Systèmes linéaires et pivot de Gauss",
  "ordre": 12,
  "prerequis": [
    "seconde-equations"
  ],
  "ressources": [
    "exo7-deux",
    "proofwiki",
    "lean",
    "mit-algebre",
    "bibmath-general"
  ],
  "sections": [
    {
      "type": "cours",
      "titre": "À quoi cela sert-il ?",
      "contenu": "Plusieurs contraintes sur des inconnues peuvent être résolues en éliminant une inconnue à la fois."
    },
    {
      "type": "definition",
      "titre": "Opérations élémentaires",
      "contenu": "Échanger deux lignes, multiplier une ligne par un non-zéro ou ajouter à une ligne un multiple d’une autre conserve les solutions."
    },
    {
      "type": "theoreme",
      "titre": "Système échelonné",
      "contenu": "Un système équivalent échelonné se résout par substitution depuis la dernière ligne non nulle, sauf contradiction."
    },
    {
      "type": "demonstration",
      "titre": "Justification",
      "contenu": "Chaque opération est inversible. Une ligne $0=c$ avec $c\\ne0$ interdit toute solution. Sinon les variables sans pivot sont libres."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Écrire la matrice augmentée\n2. Choisir un pivot non nul\n3. Éliminer sous le pivot\n4. Remonter les équations"
    },
    {
      "type": "exemple",
      "titre": "$x+y=3$, $x-y=1$",
      "contenu": "Exemple guidé.",
      "solution": "Additionner donne $2x=4$, puis $y=1$."
    },
    {
      "type": "exemple",
      "titre": "$x+2y=4$, $2x+4y=8$",
      "contenu": "Exemple guidé.",
      "solution": "La seconde ligne est le double de la première. Les solutions sont $(4-2t,t)$."
    },
    {
      "type": "piege",
      "titre": "Point de vigilance",
      "contenu": "Un pivot nul peut nécessiter un échange de lignes."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "difficulte": 1,
      "contenu": "Résoudre $x+y=2$, $x-y=0$.",
      "solution": "$x=y=1$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "difficulte": 1,
      "contenu": "Résoudre $2x=6$.",
      "solution": "$x=3$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "difficulte": 2,
      "contenu": "Résoudre $x+2y=5$, $2x+y=4$.",
      "solution": "Soustraire deux fois la première à la seconde donne $-3y=-6$, donc $y=2$, $x=1$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "difficulte": 2,
      "contenu": "Résoudre $x+y=1$, $2x+2y=3$.",
      "solution": "La soustraction donne $0=1$, donc aucune solution."
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "difficulte": 3,
      "contenu": "Résoudre $x+y+z=3$, $y+z=2$, $z=1$.",
      "solution": "Remonter donne $z=1$, $y=1$, $x=1$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "difficulte": 3,
      "contenu": "Résoudre $x+y+z=0$, $x-y=0$.",
      "solution": "Poser $y=t$, alors $x=t$, $z=-2t$. Les solutions sont $(t,t,-2t)$."
    }
  ]
});
