// Contenu généré depuis contenus/premiere.txt
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "premiere-variations-derivee",
  "niveau": "premiere",
  "theme": "Analyse",
  "titre": "Tangentes et optimisation par dérivation",
  "ordre": 24,
  "prerequis": [
    "premiere-derivation",
    "premiere-second-degre"
  ],
  "ressources": [
    "bo",
    "eduscol",
    "sesamath",
    "geogebra",
    "bibmath-general"
  ],
  "sections": [
    {
      "type": "cours",
      "titre": "À quoi cela sert-il ?",
      "contenu": "Pour choisir les dimensions d’un enclos, on cherche la plus grande aire compatible avec une longueur de clôture."
    },
    {
      "type": "definition",
      "titre": "Nombre dérivé",
      "contenu": "Si la limite existe, $f'(a)=\\lim_{h\\to0}\\frac{f(a+h)-f(a)}h$."
    },
    {
      "type": "theoreme",
      "titre": "Signe de la dérivée",
      "contenu": "Si $f$ est dérivable sur un intervalle et $f'\\geq0$ sur cet intervalle, alors $f$ y est croissante."
    },
    {
      "type": "demonstration",
      "titre": "Justification",
      "contenu": "Pour $x<y$, le théorème des accroissements finis donne $f(y)-f(x)=f'(c)(y-x)$ pour un $c\\in]x;y[$, sous les hypothèses usuelles de continuité et dérivabilité. Le produit est positif ou nul."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Définir la variable et son domaine\n2. Dériver puis étudier le signe\n3. Comparer les valeurs aux points critiques et aux bornes admissibles"
    },
    {
      "type": "exemple",
      "titre": "Tangente à un carré",
      "contenu": "Exemple guidé.",
      "solution": "Pour $f(x)=x^2$, $f'(2)=4$ et $f(2)=4$. La tangente est $y=4(x-2)+4=4x-4$."
    },
    {
      "type": "exemple",
      "titre": "Aire avec périmètre fixé",
      "contenu": "Exemple guidé.",
      "solution": "Pour un rectangle de périmètre 12, $A(x)=x(6-x)$ sur $]0;6[$. Son maximum est 9 en 3."
    },
    {
      "type": "piege",
      "titre": "Point de vigilance",
      "contenu": "Une dérivée nulle en un point ne suffit pas à prouver un extremum, comme pour $x^3$ en zéro."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "difficulte": 1,
      "contenu": "Dérivée de $3x^2$ ?",
      "solution": "$6x$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "difficulte": 1,
      "contenu": "Tangente à $f(x)=x^2$ en 1 ?",
      "solution": "$y=2(x-1)+1=2x-1$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "difficulte": 2,
      "contenu": "Étudier le signe de $f'(x)=2x-4$.",
      "solution": "Négatif avant 2, nul en 2 et positif après 2."
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "difficulte": 2,
      "contenu": "Minimum de $x^2-6x+10$ ?",
      "solution": "La dérivée vaut $2x-6$. Le minimum est 1 en 3."
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "difficulte": 3,
      "contenu": "Un rectangle a un périmètre de 20. Quelles dimensions maximisent son aire ?",
      "solution": "$A(x)=x(10-x)$ et $A'(x)=10-2x$. Le maximum vaut 25 pour $x=5$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "difficulte": 3,
      "contenu": "Pour $f(x)=x^3$, pourquoi zéro n’est-il pas un minimum local ?",
      "solution": "$f'(0)=0$ mais $f(x)<0$ pour tout $x<0$, même proche de zéro."
    }
  ]
});
