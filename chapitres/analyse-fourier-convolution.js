// Chapitre original du parcours supérieur Atlas.
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "analyse-fourier-convolution",
  "niveau": "licence12",
  "theme": "Analyse",
  "titre": "Convolution et régularisation",
  "ordre": 43,
  "prerequis": [
    "licence12-fourier",
    "licence12-integration"
  ],
  "ressources": [
    "exo7",
    "mit",
    "bibmath",
    "proofwiki"
  ],
  "sections": [
    {
      "type": "cours",
      "titre": "À quoi cela sert-il ?",
      "contenu": "Lisser un signal revient souvent à le moyenner localement à l’aide d’un noyau."
    },
    {
      "type": "definition",
      "titre": "Définition",
      "contenu": "Pour $f,g\\in L^1(\\mathbb R)$, la convolution est $(f*g)(x)=\\int_{\\mathbb R}f(x-y)g(y)dy$ pour presque tout $x$."
    },
    {
      "type": "theoreme",
      "titre": "Résultat essentiel",
      "contenu": "La convolution appartient à $L^1$ et $\\|f*g\\|_1\\le\\|f\\|_1\\|g\\|_1$."
    },
    {
      "type": "demonstration",
      "titre": "Idée de la démonstration",
      "contenu": "Appliquer l’inégalité triangulaire puis Tonelli à $|f(x-y)g(y)|$. L’intégrale double se factorise en produit des normes par translation."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Déterminer les valeurs de $y$ où les deux facteurs sont non nuls.\n2. Intégrer sur leur intersection.\n3. Étudier les intervalles de $x$."
    },
    {
      "type": "exemple",
      "titre": "Exemple corrigé",
      "contenu": "Pour $f=g=\\mathbf1_{[0,1]}$, la convolution est la longueur de $[0,1]\\cap[x-1,x]$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "contenu": "Calculer la convolution de deux indicatrices de $[0,1]$ en $x=1/2$.",
      "solution": "L’intersection est $[0,1/2]$, de longueur $1/2$.",
      "difficulte": 1
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "contenu": "Calculer la même convolution en $x=3$.",
      "solution": "Les intervalles sont disjoints. Le résultat vaut zéro.",
      "difficulte": 1
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "contenu": "Calculer la même convolution en $x=3/2$.",
      "solution": "L’intersection est $[1/2,1]$, de longueur $1/2$.",
      "difficulte": 2
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "contenu": "Montrer que $f*g=g*f$ pour des fonctions intégrables.",
      "solution": "Dans l’intégrale, poser $u=x-y$. Le changement de variable échange les deux facteurs pour presque tout $x$.",
      "difficulte": 2
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "contenu": "Si $\\|f\\|_1=2$ et $\\|g\\|_1=3$, borner $\\|f*g\\|_1$.",
      "solution": "L’inégalité de convolution donne une borne de 6.",
      "difficulte": 3
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "contenu": "Calculer l’intégrale de $f*g$ pour $f,g\\ge0$ intégrables.",
      "solution": "Tonelli et une translation donnent $\\int(f*g)=(\\int f)(\\int g)$.",
      "difficulte": 3
    }
  ]
});
