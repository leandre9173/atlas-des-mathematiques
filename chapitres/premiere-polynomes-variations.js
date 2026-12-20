// Contenu généré depuis contenus/premiere.txt
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "premiere-polynomes-variations",
  "niveau": "premiere",
  "theme": "Algèbre",
  "titre": "Optimisation du second degré",
  "ordre": 19,
  "prerequis": [
    "premiere-second-degre"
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
      "contenu": "Pour un périmètre fixé, plusieurs rectangles ont des aires différentes."
    },
    {
      "type": "definition",
      "titre": "Sommet",
      "contenu": "Pour $f(x)=a(x-\\alpha)^2+\\beta$, le sommet est $(\\alpha;\\beta)$."
    },
    {
      "type": "theoreme",
      "titre": "Extrémum",
      "contenu": "Si $a>0$, le minimum est $\\beta$ en $\\alpha$. Si $a<0$, le maximum est $\\beta$."
    },
    {
      "type": "demonstration",
      "titre": "Justification",
      "contenu": "Le carré est positif ou nul et s’annule en $\\alpha$. Le signe de $a$ détermine le sens de l’inégalité."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Définir la variable et son domaine\n2. Écrire la fonction\n3. Compléter le carré\n4. Vérifier que le sommet est admissible"
    },
    {
      "type": "exemple",
      "titre": "Rectangle de périmètre 12",
      "contenu": "Exemple guidé.",
      "solution": "Les côtés $x$ et $6-x$ donnent $A=9-(x-3)^2$. Le maximum vaut 9."
    },
    {
      "type": "exemple",
      "titre": "$-x^2+2x$",
      "contenu": "Exemple guidé.",
      "solution": "Écrire $1-(x-1)^2$. Le maximum vaut 1."
    },
    {
      "type": "piege",
      "titre": "Point de vigilance",
      "contenu": "Vérifier que le sommet appartient au domaine du problème."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "difficulte": 1,
      "contenu": "Sommet de $(x-4)^2+2$ ?",
      "solution": "$(4;2)$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "difficulte": 1,
      "contenu": "Minimum de $x^2+5$ ?",
      "solution": "5."
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "difficulte": 2,
      "contenu": "Maximum de $-x^2+6x$ ?",
      "solution": "$9-(x-3)^2$, donc 9."
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "difficulte": 2,
      "contenu": "Minimum de $x^2-2x$ ?",
      "solution": "$(x-1)^2-1$, donc $-1$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "difficulte": 3,
      "contenu": "Rectangle de périmètre 20, aire maximale ?",
      "solution": "$x(10-x)=25-(x-5)^2$. Le carré de côté 5 donne 25."
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "difficulte": 3,
      "contenu": "Maximum de $-x^2+4x$ sur $[0;1]$ ?",
      "solution": "$4-(x-2)^2$ croît sur cet intervalle. Le maximum vaut 3 en 1."
    }
  ]
});
