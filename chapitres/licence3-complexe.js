// Contenu généré depuis contenus/licence3.txt
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "licence3-complexe",
  "niveau": "licence3",
  "theme": "Analyse",
  "titre": "Analyse complexe",
  "ordre": 14,
  "prerequis": [
    "terminale-complexes",
    "premiere-derivation"
  ],
  "ressources": [
    "exo7-deux",
    "proofwiki",
    "lean",
    "mit-analyse",
    "bibmath-general"
  ],
  "sections": [
    {
      "type": "cours",
      "titre": "À quoi cela sert-il ?",
      "contenu": "Une fonction complexe possède une dérivée qui doit être la même dans toutes les directions du plan."
    },
    {
      "type": "definition",
      "titre": "Holomorphie",
      "contenu": "Une fonction est holomorphe sur un ouvert si elle est dérivable au sens complexe en chaque point de cet ouvert."
    },
    {
      "type": "theoreme",
      "titre": "Cauchy-Riemann",
      "contenu": "Pour $f=u+iv$ avec $u,v$ de classe $C^1$, l’holomorphie équivaut aux relations $u_x=v_y$ et $u_y=-v_x$."
    },
    {
      "type": "demonstration",
      "titre": "Justification",
      "contenu": "Les dérivées selon les axes donnent la nécessité. La différentiabilité réelle et ces relations rendent le terme linéaire de la forme $h\\mapsto f'(z)h$, ce qui suffit."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Séparer parties réelle et imaginaire\n2. Calculer les quatre dérivées\n3. Vérifier les deux égalités\n4. Calculer $f'$"
    },
    {
      "type": "exemple",
      "titre": "$f(z)=z^2$",
      "contenu": "Exemple guidé.",
      "solution": "$u=x^2-y^2$, $v=2xy$. Les relations sont vérifiées et $f'(z)=2z$."
    },
    {
      "type": "exemple",
      "titre": "$f(z)=\\overline z$",
      "contenu": "Exemple guidé.",
      "solution": "$u=x$, $v=-y$. Comme $u_x=1\\ne-1=v_y$, la fonction n’est holomorphe nulle part."
    },
    {
      "type": "piege",
      "titre": "Point de vigilance",
      "contenu": "Les équations de Cauchy-Riemann demandent des hypothèses de régularité pour la réciproque."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "difficulte": 1,
      "contenu": "Module de $i$ ?",
      "solution": "1."
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "difficulte": 1,
      "contenu": "Dérivée de $z^3$ ?",
      "solution": "$3z^2$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "difficulte": 2,
      "contenu": "$f(z)=2z+1$ est-elle holomorphe ?",
      "solution": "Oui, les relations sont vérifiées et $f'=2$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "difficulte": 2,
      "contenu": "$\\operatorname{Re}z$ est-elle holomorphe sur $\\mathbb C$ ?",
      "solution": "Non, $u_x=1$ et $v_y=0$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "difficulte": 3,
      "contenu": "Dérivée de $1/z$ hors de zéro ?",
      "solution": "La règle du quotient donne $-1/z^2$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "difficulte": 3,
      "contenu": "Pour $f(z)=z\\overline z$, où existe la dérivée complexe ?",
      "solution": "En 0, le quotient vaut $\\overline h$ et tend vers 0. Ailleurs les relations de Cauchy-Riemann échouent sauf si $x=y=0$."
    }
  ]
});
