// Contenu généré depuis contenus/premiere.txt
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "premiere-second-degre",
  "niveau": "premiere",
  "theme": "Algèbre",
  "titre": "Polynômes du second degré",
  "ordre": 10,
  "prerequis": [
    "seconde-calcul-litteral",
    "seconde-equations"
  ],
  "ressources": [
    "bo",
    "eduscol",
    "sesamath",
    "bibmath-general"
  ],
  "sections": [
    {
      "type": "cours",
      "titre": "À quoi cela sert-il ?",
      "contenu": "La hauteur d’un objet dans un modèle simple peut être une parabole. Sa forme permet de chercher un maximum."
    },
    {
      "type": "definition",
      "titre": "Forme canonique",
      "contenu": "Pour $a\\ne0$, $ax^2+bx+c=a(x-\\alpha)^2+\\beta$ avec $\\alpha=-b/(2a)$ et $\\beta=f(\\alpha)$."
    },
    {
      "type": "theoreme",
      "titre": "Discriminant",
      "contenu": "Si $\\Delta=b^2-4ac$, le nombre de racines réelles distinctes est 2, 1 ou 0 selon que $\\Delta$ est strictement positif, nul ou strictement négatif."
    },
    {
      "type": "demonstration",
      "titre": "Justification",
      "contenu": "Compléter le carré donne $a[(x+b/(2a))^2-\\Delta/(4a^2)]$. Un carré ne peut être négatif, ce qui conduit aux trois cas."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Identifier $a,b,c$\n2. Calculer $\\Delta$\n3. Choisir le cas\n4. Vérifier les racines"
    },
    {
      "type": "exemple",
      "titre": "$x^2-5x+6=0$",
      "contenu": "Exemple guidé.",
      "solution": "$\\Delta=25-24=1$. Les racines sont 2 et 3."
    },
    {
      "type": "exemple",
      "titre": "Minimum de $x^2-4x+7$",
      "contenu": "Exemple guidé.",
      "solution": "Écrire $(x-2)^2+3$. Le minimum est 3 en $x=2$."
    },
    {
      "type": "piege",
      "titre": "Point de vigilance",
      "contenu": "La formule du discriminant suppose $a\\ne0$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "difficulte": 1,
      "contenu": "Racines de $x^2-4$ ?",
      "solution": "$-2$ et 2."
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "difficulte": 1,
      "contenu": "Sommet de $x^2+2x+3$ ?",
      "solution": "$(x+1)^2+2$ donne $(-1;2)$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "difficulte": 2,
      "contenu": "Résoudre $2x^2-8x=0$.",
      "solution": "$2x(x-4)=0$ donne 0 et 4."
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "difficulte": 2,
      "contenu": "Signe de $x^2-x-6$ ?",
      "solution": "$(x+2)(x-3)$ est négatif entre les racines et positif à l’extérieur, nul aux bornes."
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "difficulte": 3,
      "contenu": "Résoudre $x^2-2x+5=0$ dans $\\mathbb R$.",
      "solution": "$\\Delta=4-20=-16<0$, donc aucune solution réelle."
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "difficulte": 3,
      "contenu": "Maximum de $-2x^2+8x-3$ ?",
      "solution": "La forme $-2(x-2)^2+5$ donne le maximum 5 en 2."
    }
  ]
});
