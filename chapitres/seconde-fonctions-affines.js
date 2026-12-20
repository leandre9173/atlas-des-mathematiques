// Contenu généré depuis contenus/seconde.txt
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "seconde-fonctions-affines",
  "niveau": "seconde",
  "theme": "Analyse",
  "titre": "Fonctions affines et modèles de coût",
  "ordre": 25,
  "prerequis": [
    "seconde-equations",
    "seconde-droites-coordonnees"
  ],
  "ressources": [
    "bo-seconde",
    "eduscol",
    "sesamath",
    "geogebra",
    "bibmath-general"
  ],
  "sections": [
    {
      "type": "cours",
      "titre": "À quoi cela sert-il ?",
      "contenu": "Un taxi facture un départ puis un prix par kilomètre. La facture est une fonction affine de la distance."
    },
    {
      "type": "definition",
      "titre": "Fonction affine",
      "contenu": "Une fonction affine s’écrit $f(x)=ax+b$. Le coefficient $a$ est le taux de variation et $b=f(0)$."
    },
    {
      "type": "theoreme",
      "titre": "Variation",
      "contenu": "Pour $x<y$, $f(y)-f(x)=a(y-x)$. Le signe de $a$ détermine le sens de variation."
    },
    {
      "type": "demonstration",
      "titre": "Justification",
      "contenu": "En développant $ay+b-(ax+b)$, on obtient $a(y-x)$. Puisque $y-x>0$, le signe est celui de $a$."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Identifier le terme fixe et le coefficient\n2. Calculer une image ou résoudre une équation\n3. Vérifier que la valeur respecte le contexte"
    },
    {
      "type": "exemple",
      "titre": "Tarif",
      "contenu": "Exemple guidé.",
      "solution": "Pour $f(x)=4x+7$, la distance 3 coûte 19 unités."
    },
    {
      "type": "exemple",
      "titre": "Comparaison",
      "contenu": "Exemple guidé.",
      "solution": "$3x+8=5x+2$ donne $x=3$. Les deux tarifs valent 17."
    },
    {
      "type": "piege",
      "titre": "Point de vigilance",
      "contenu": "Une fonction linéaire est affine avec $b=0$. Un tarif à paliers ne suit pas forcément une seule fonction affine."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "difficulte": 1,
      "contenu": "Image de 2 par $f(x)=3x+1$ ?",
      "solution": "$3\\times2+1=7$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "difficulte": 1,
      "contenu": "Quel est le terme fixe de $2x+9$ ?",
      "solution": "9."
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "difficulte": 2,
      "contenu": "Résoudre $4x+3=15$.",
      "solution": "$4x=12$, donc $x=3$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "difficulte": 2,
      "contenu": "Sens de variation de $-2x+5$ ?",
      "solution": "Décroissante car $-2<0$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "difficulte": 3,
      "contenu": "Comparer $2x+10$ et $5x+1$ pour $x\\geq0$.",
      "solution": "Ils sont égaux en 3. Le second est moins cher pour $0\\leq x<3$, le premier pour $x>3$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "difficulte": 3,
      "contenu": "Une droite passe par $(2;7)$ et $(5;16)$. Déterminer $f$.",
      "solution": "$a=(16-7)/(5-2)=3$. Puis $b=7-6=1$, donc $f(x)=3x+1$."
    }
  ]
});
