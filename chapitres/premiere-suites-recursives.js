// Contenu généré depuis contenus/premiere.txt
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "premiere-suites-recursives",
  "niveau": "premiere",
  "theme": "Analyse",
  "titre": "Suites définies par récurrence",
  "ordre": 22,
  "prerequis": [
    "premiere-suites-numeriques"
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
      "contenu": "Un capital évolue chaque année à partir du montant de l’année précédente. Cette description permet de prévoir son évolution étape par étape."
    },
    {
      "type": "definition",
      "titre": "Suite récurrente",
      "contenu": "Une suite définie par $u_0$ et $u_{n+1}=f(u_n)$ est calculée en appliquant successivement $f$."
    },
    {
      "type": "theoreme",
      "titre": "Suite arithmétique",
      "contenu": "Si $u_{n+1}=u_n+r$ pour tout $n\\geq0$, alors $u_n=u_0+nr$."
    },
    {
      "type": "demonstration",
      "titre": "Justification",
      "contenu": "La formule est vraie au rang 0. Si elle est vraie au rang $n$, alors $u_{n+1}=u_0+nr+r=u_0+(n+1)r$. La récurrence conclut."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Identifier le terme initial et la règle\n2. Calculer quelques termes\n3. Proposer une formule et la justifier par récurrence"
    },
    {
      "type": "exemple",
      "titre": "Ajout constant",
      "contenu": "Exemple guidé.",
      "solution": "Pour $u_0=4$ et $u_{n+1}=u_n+3$, on trouve $u_1=7$, $u_2=10$ et $u_n=4+3n$."
    },
    {
      "type": "exemple",
      "titre": "Doublement",
      "contenu": "Exemple guidé.",
      "solution": "Pour $v_0=2$ et $v_{n+1}=2v_n$, on obtient $v_3=16$ et $v_n=2^{n+1}$."
    },
    {
      "type": "piege",
      "titre": "Point de vigilance",
      "contenu": "Une formule vérifiée sur trois rangs reste une conjecture tant que la preuve manque."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "difficulte": 1,
      "contenu": "$u_0=3$, $u_{n+1}=u_n+2$. Calculer $u_2$.",
      "solution": "$u_1=5$ puis $u_2=7$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "difficulte": 1,
      "contenu": "$v_0=5$, $v_{n+1}=2v_n$. Calculer $v_2$.",
      "solution": "$v_1=10$ puis $v_2=20$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "difficulte": 2,
      "contenu": "$u_0=7$, raison $-3$. Calculer $u_5$.",
      "solution": "$7-5\\times3=-8$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "difficulte": 2,
      "contenu": "$v_0=3$, raison 4 géométrique. Calculer $v_3$.",
      "solution": "$3\\times4^3=192$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "difficulte": 3,
      "contenu": "$u_0=1$, $u_{n+1}=u_n+2n+1$. Conjecturer puis prouver $u_n$.",
      "solution": "La formule $u_n=n^2+1$ est vraie au rang 0. L’hypothèse donne $u_{n+1}=n^2+1+2n+1=(n+1)^2+1$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "difficulte": 3,
      "contenu": "$v_0=2$, $v_{n+1}=3v_n+2$. Exprimer $v_n$.",
      "solution": "Poser $w_n=v_n+1$. Alors $w_{n+1}=3w_n$, $w_0=3$, donc $v_n=3^{n+1}-1$."
    }
  ]
});
