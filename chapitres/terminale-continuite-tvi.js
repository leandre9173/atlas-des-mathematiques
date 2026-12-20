// Contenu généré depuis contenus/terminale.txt
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "terminale-continuite-tvi",
  "niveau": "terminale",
  "theme": "Analyse",
  "titre": "Continuité et théorème des valeurs intermédiaires",
  "ordre": 24,
  "prerequis": [
    "terminale-limites",
    "premiere-derivation"
  ],
  "ressources": [
    "bo-terminale-2019",
    "bo-terminale",
    "eduscol",
    "sesamath",
    "geogebra",
    "bibmath-general"
  ],
  "sections": [
    {
      "type": "cours",
      "titre": "À quoi cela sert-il ?",
      "contenu": "Un réservoir se remplit sans saut de volume. Si son volume passe de 2 à 5 litres, il atteint aussi 4 litres."
    },
    {
      "type": "definition",
      "titre": "Continuité",
      "contenu": "Une fonction $f$ est continue en $a$ si $\\lim_{x\\to a}f(x)=f(a)$, en prenant les limites dans son domaine."
    },
    {
      "type": "theoreme",
      "titre": "Valeurs intermédiaires",
      "contenu": "Si $f$ est continue sur $[a;b]$, toute valeur entre $f(a)$ et $f(b)$ est atteinte sur $[a;b]$."
    },
    {
      "type": "demonstration",
      "titre": "Justification",
      "contenu": "Idée. Repérer la frontière entre les points où la valeur est inférieure à la cible et ceux où elle ne l’est plus. Si $f(a)<k<f(b)$, l’ensemble $S=\\{x\\in[a;b]:f(x)<k\\}$ est non vide et majoré. Posons $c=\\sup S$. La continuité interdit $f(c)<k$, car des points à droite de $c$ seraient encore dans $S$ si $c<b$. Elle interdit aussi $f(c)>k$, car un voisinage de $c$ serait disjoint de $S$. Donc $f(c)=k$. Le cas décroissant aux bornes s’obtient en considérant $-f$."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Vérifier la continuité sur l’intervalle\n2. Comparer les valeurs aux bornes à la cible\n3. Utiliser la stricte monotonie pour établir l’unicité si elle est disponible"
    },
    {
      "type": "exemple",
      "titre": "Existence",
      "contenu": "Exemple guidé.",
      "solution": "$f(x)=x^3+x$ est continue sur $[0;2]$. Comme $f(0)=0$ et $f(2)=10$, elle atteint 4."
    },
    {
      "type": "exemple",
      "titre": "Unicité",
      "contenu": "Exemple guidé.",
      "solution": "$x^2-2$ croît strictement sur $[1;2]$ et change de signe. Il possède un unique zéro sur cet intervalle."
    },
    {
      "type": "piege",
      "titre": "Point de vigilance",
      "contenu": "Le théorème donne une existence. La continuité seule ne garantit ni unicité ni formule explicite."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "difficulte": 1,
      "contenu": "Un polynôme est-il continu sur $\\mathbb R$ ?",
      "solution": "Oui."
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "difficulte": 1,
      "contenu": "Si $f(0)=1$ et $f(2)=5$, continue sur $[0;2]$, atteint-elle 3 ?",
      "solution": "Oui, par le théorème."
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "difficulte": 2,
      "contenu": "$x^3-1$ a-t-il un zéro dans $[0;2]$ ?",
      "solution": "Les valeurs sont $-1$ et 7. Le théorème assure un zéro, ici 1."
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "difficulte": 2,
      "contenu": "$e^x+1$ peut-il être nul ?",
      "solution": "Non, $e^x>0$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "difficulte": 3,
      "contenu": "Prouver l’unicité d’une solution de $x^3+x=2$ sur $[0;2]$.",
      "solution": "La fonction est continue et strictement croissante car sa dérivée vaut $3x^2+1>0$. Elle passe de 0 à 10. La solution est 1."
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "difficulte": 3,
      "contenu": "Une fonction discontinue peut-elle prendre toutes les valeurs intermédiaires sur un intervalle ?",
      "solution": "Oui. La propriété du théorème est une condition suffisante. Par exemple $f(x)=\\sin(1/x)$ pour $x\\ne0$ et $f(0)=0$ a cette propriété sur $[-1;1]$ tout en étant discontinue en 0."
    }
  ]
});
