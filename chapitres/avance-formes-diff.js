// Contenu généré depuis contenus/avance.txt
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "avance-formes-diff",
  "niveau": "avance",
  "theme": "Géométrie",
  "titre": "Formes différentielles et Stokes",
  "ordre": 11,
  "prerequis": [
    "avance-varietes",
    "licence12-integration"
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
      "contenu": "Une circulation le long d’un bord peut se calculer en intégrant une rotation locale sur une surface."
    },
    {
      "type": "definition",
      "titre": "Forme différentielle",
      "contenu": "Une 1-forme sur un ouvert de $\\mathbb R^2$ s’écrit $\\omega=P\\,dx+Q\\,dy$."
    },
    {
      "type": "theoreme",
      "titre": "Green-Riemann",
      "contenu": "Sur un domaine plan régulier orienté positivement, $\\oint_{\\partial D}P\\,dx+Q\\,dy=\\iint_D(Q_x-P_y)\\,dx\\,dy$ pour des coefficients $C^1$."
    },
    {
      "type": "demonstration",
      "titre": "Justification",
      "contenu": "Sur un domaine simple, intégrer les dérivées partielles par le théorème fondamental et identifier les contributions du bord donne la formule. Une subdivision étend le résultat aux domaines réguliers."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Identifier l’orientation\n2. Calculer $Q_x-P_y$\n3. Intégrer sur le domaine\n4. Vérifier par le bord"
    },
    {
      "type": "exemple",
      "titre": "$\\omega=x\\,dy$ sur le cercle unité positif",
      "contenu": "Exemple guidé.",
      "solution": "$Q_x-P_y=1$. L’intégrale vaut l’aire du disque, soit $\\pi$."
    },
    {
      "type": "exemple",
      "titre": "$\\omega=y\\,dx$ sur le carré unité positif",
      "contenu": "Exemple guidé.",
      "solution": "$Q_x-P_y=-1$. L’intégrale vaut $-1$."
    },
    {
      "type": "piege",
      "titre": "Point de vigilance",
      "contenu": "Changer l’orientation du bord change le signe de l’intégrale."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "difficulte": 1,
      "contenu": "Dérivée partielle en $x$ de $xy$ ?",
      "solution": "$y$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "difficulte": 1,
      "contenu": "Pour $P=0,Q=x$, calculer $Q_x-P_y$.",
      "solution": "1."
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "difficulte": 2,
      "contenu": "Intégrale de $x\\,dy$ sur le bord positif du carré unité ?",
      "solution": "L’intégrande surfacique vaut 1, donc 1."
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "difficulte": 2,
      "contenu": "Inverser l’orientation change quoi ?",
      "solution": "Le signe de l’intégrale de bord."
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "difficulte": 3,
      "contenu": "Intégrale de $-y\\,dx+x\\,dy$ sur le cercle de rayon $r$ positif ?",
      "solution": "$Q_x-P_y=2$. Le disque a aire $\\pi r^2$, donc $2\\pi r^2$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "difficulte": 3,
      "contenu": "Pour $P=2x,Q=2y$, calculer la circulation sur un bord fermé admissible.",
      "solution": "$Q_x-P_y=0$. Green donne 0."
    }
  ]
});
