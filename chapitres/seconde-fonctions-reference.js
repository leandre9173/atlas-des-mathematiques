window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  id: "seconde-fonctions-reference",
  niveau: "seconde",
  theme: "Analyse",
  titre: "Les fonctions de référence",
  ordre: 1,
  prerequis: [],
  atelier: "fonctions",
  ressources: ["bo-seconde", "eduscol", "sesamath", "geogebra"],
  sections: [
    {
      type: "cours",
      titre: "Lire une fonction",
      contenu: "Une fonction associe à chaque nombre de son ensemble de définition un unique nombre. On note souvent $x\\mapsto f(x)$. Sa représentation graphique est l’ensemble des points de coordonnées $(x;f(x))$ dans un repère."
    },
    {
      type: "definition",
      titre: "Image et antécédent",
      contenu: "Si $f(a)=b$, alors $b$ est l’image de $a$ par $f$, et $a$ est un antécédent de $b$. Un nombre peut avoir plusieurs antécédents, un seul ou aucun."
    },
    {
      type: "definition",
      titre: "Fonctions affine, linéaire et constante",
      contenu: "Une fonction affine s’écrit $f(x)=ax+b$ sur $\\mathbb{R}$. Sa courbe est une droite de coefficient directeur $a$ et d’ordonnée à l’origine $b$. Si $b=0$, elle est linéaire. Si $a=0$, elle est constante."
    },
    {
      type: "theoreme",
      titre: "Variations d’une fonction affine",
      contenu: "Pour $f(x)=ax+b$, la fonction est strictement croissante si $a>0$, strictement décroissante si $a<0$, et constante si $a=0$."
    },
    {
      type: "exemple",
      titre: "Lire une droite",
      contenu: "La droite de $f(x)=-2x+3$ coupe l’axe des ordonnées en $(0;3)$. Elle descend de deux unités lorsque $x$ augmente d’une unité. Ainsi $f(1)=1$."
    },
    {
      type: "methode",
      titre: "Retrouver une expression affine",
      contenu: "Si la droite passe par $(x_1;y_1)$ et $(x_2;y_2)$ avec $x_1\\neq x_2$, calculer $a=\\frac{y_2-y_1}{x_2-x_1}$. Puis utiliser $b=y_1-ax_1$."
    },
    {
      type: "definition",
      titre: "Fonction carré",
      contenu: "La fonction carré est définie sur $\\mathbb{R}$ par $f(x)=x^2$. Elle est décroissante sur $]-\\infty;0]$ et croissante sur $[0;+\\infty[$. Elle est paire, car $f(-x)=f(x)$."
    },
    {
      type: "theoreme",
      titre: "Signe et équations du carré",
      contenu: "Pour tout réel $x$, $x^2\\geq 0$. Si $a>0$, l’équation $x^2=a$ admet exactement deux solutions réelles, $-\\sqrt{a}$ et $\\sqrt{a}$. Pour $a=0$, elle admet seulement $0$, et pour $a<0$, aucune solution réelle."
    },
    {
      type: "demonstration",
      titre: "Pourquoi deux solutions ?",
      contenu: "Pour $a>0$, on écrit $x^2-a=(x-\\sqrt{a})(x+\\sqrt{a})$. Un produit de réels est nul si et seulement si l’un de ses facteurs est nul."
    },
    {
      type: "definition",
      titre: "Fonction inverse",
      contenu: "La fonction inverse est définie sur $\\mathbb{R}\\setminus\\{0\\}$ par $f(x)=\\frac{1}{x}$. Elle est décroissante sur chacun des intervalles $]-\\infty;0[$ et $]0;+\\infty[$. Elle est impaire, car $f(-x)=-f(x)$."
    },
    {
      type: "definition",
      titre: "Fonction racine carrée",
      contenu: "Pour $x\\geq 0$, $\\sqrt{x}$ est l’unique réel positif ou nul dont le carré vaut $x$. La fonction racine carrée est croissante sur $[0;+\\infty[$."
    },
    {
      type: "definition",
      titre: "Fonction cube",
      contenu: "La fonction cube est définie sur $\\mathbb{R}$ par $f(x)=x^3$. Elle est strictement croissante sur $\\mathbb{R}$ et impaire."
    },
    {
      type: "definition",
      titre: "Valeur absolue",
      contenu: "La valeur absolue de $x$ est sa distance à zéro. On note $|x|=x$ si $x\\geq 0$ et $|x|=-x$ si $x<0$. La fonction valeur absolue est paire, décroissante sur $]-\\infty;0]$ et croissante sur $[0;+\\infty[$."
    },
    {
      type: "theoreme",
      titre: "Racine du carré",
      contenu: "Pour tout réel $x$, $$\\sqrt{x^2}=|x|.$$ En effet, $|x|$ est positif ou nul et son carré vaut $x^2$."
    },
    {
      type: "methode",
      titre: "Déterminer un ensemble de définition",
      contenu: "Repérer les opérations qui imposent une condition. Pour $\\frac{1}{u(x)}$, imposer $u(x)\\neq 0$. Pour $\\sqrt{v(x)}$, imposer $v(x)\\geq 0$. Intersecter les conditions avec le domaine des expressions utilisées."
    },
    {
      type: "exemple",
      titre: "Un domaine avec deux contraintes",
      contenu: "Pour $f(x)=\\frac{\\sqrt{x-2}}{x-5}$, il faut $x\\geq 2$ et $x\\neq 5$. Ainsi, $D_f=[2;5[\\,\\cup\\,]5;+\\infty[$. Par exemple, $f(3)=-\\frac{1}{2}$."
    },
    {
      type: "methode",
      titre: "Résoudre une équation avec une valeur absolue",
      contenu: "Pour $a\\geq 0$, l’équation $|x|=a$ équivaut à $x=a$ ou $x=-a$. Si $a<0$, elle n’a aucune solution réelle. Pour $|x-b|=a$, remplacer $x$ par $x-b$ dans cette règle."
    },
    {
      type: "exemple",
      titre: "Calculer des images",
      contenu: "Si $f(x)=x^2$, alors $f(-3)=9$. Si $g(x)=\\frac{1}{x}$, alors $g(-2)=-\\frac{1}{2}$. La valeur $g(0)$ n’est pas définie."
    },
    {
      type: "piege",
      titre: "Ne pas oublier le signe",
      contenu: "L’égalité $\\sqrt{x^2}=x$ est vraie seulement si $x\\geq 0$. Pour $x=-4$, on obtient $\\sqrt{(-4)^2}=4$, et non $-4$."
    },
    {
      type: "piege",
      titre: "La fonction inverse autour de zéro",
      contenu: "La fonction inverse est décroissante sur chacun des deux intervalles de son domaine. Elle n’est pas décroissante sur tout $\\mathbb{R}\\setminus\\{0\\}$ : on a $-1<1$, mais $f(-1)=-1<1=f(1)$."
    },
    {
      type: "exemple",
      titre: "Images et antécédents",
      difficulte: 1,
      contenu: "Soit $f(x)=x^2$. Calculer $f(-5)$ et $f(2)$, puis déterminer les antécédents de $16$.",
      solution: "$f(-5)=25$ et $f(2)=4$. Les antécédents de $16$ sont $-4$ et $4$, car $x^2=16$."
    },
    {
      type: "exemple",
      titre: "Retrouver une droite",
      difficulte: 2,
      contenu: "Déterminer la fonction affine dont la droite passe par $(1;4)$ et $(3;10)$.",
      solution: "$a=\\frac{10-4}{3-1}=3$, puis $b=4-3\\times 1=1$. La fonction est $f(x)=3x+1$."
    },
    {
      type: "exemple",
      titre: "Domaine et calcul",
      difficulte: 2,
      contenu: "Déterminer le domaine de $g(x)=\\frac{1}{\\sqrt{x+3}}$, puis calculer $g(1)$.",
      solution: "La racine doit être définie et non nulle, donc $x+3>0$. Ainsi $D_g=]-3;+\\infty[$ et $g(1)=\\frac{1}{2}$."
    },
    {
      type: "exemple",
      titre: "Comparer deux expressions",
      difficulte: 3,
      contenu: "Résoudre dans $\\mathbb{R}$ l’équation $\\sqrt{x^2}=2x+3$. Vérifier les solutions obtenues.",
      solution: "On utilise $\\sqrt{x^2}=|x|$. Si $x\\geq 0$, alors $x=2x+3$, donc $x=-3$, exclu. Si $x<0$, alors $-x=2x+3$, donc $x=-1$. Cette valeur vérifie l’équation initiale, car $1=-2+3$. La solution est $-1$."
    }
  ]
});
// Compléments liés au programme de Seconde applicable à la rentrée 2026.
window.CHAPITRES[window.CHAPITRES.length - 1].sections.unshift({
  type: "cours",
  titre: "À quoi servent les fonctions ?",
  contenu: "Un trajet coûte un montant fixe auquel s’ajoute un prix par kilomètre. La distance détermine alors le prix. Une fonction permet de prévoir ce prix, de comparer deux offres ou de chercher la distance correspondant à un budget."
});
window.CHAPITRES[window.CHAPITRES.length - 1].sections.push(
  {
    type: "exemple",
    titre: "Du tableau à la droite",
    contenu: "Pour $f(x)=x+1$, quelques valeurs donnent les points suivants. La droite représentée passe par les points d’abscisses 0 et 1.\n| $x$ | $0$ | $1$ | $2$ |\n| --- | --- | --- | --- |\n| $f(x)$ | $1$ | $2$ | $3$ |",
    figure: {
      type: "schema",
      alt: "Repère schématique avec une droite montante de pente un.",
      legende: "Représentation schématique de la droite.",
      formes: [
        {type:"line",x1:30,y1:180,x2:370,y2:180},
        {type:"line",x1:120,y1:220,x2:120,y2:20},
        {type:"line",x1:40,y1:180,x2:320,y2:40}
      ]
    }
  },
  {
    type: "demonstration",
    titre: "Pourquoi une fonction affine varie selon son coefficient ?",
    contenu: "Pour $x<y$, on a $f(y)-f(x)=a(y-x)$. Comme $y-x>0$, cette différence a le signe de $a$. Cela donne les trois cas de variation."
  },
  {
    type: "demonstration",
    titre: "Variations du carré et de l’inverse",
    contenu: "Pour $x<y$, $y^2-x^2=(y-x)(y+x)$. Si $0\\leq x<y$, la différence est positive. Si $x<y\\leq0$, elle est négative.\nPour deux réels non nuls de même signe, $\\frac1y-\\frac1x=\\frac{x-y}{xy}<0$. La fonction inverse est donc strictement décroissante sur chacun des deux intervalles de son domaine."
  },
  {
    type: "exemple",
    titre: "Comparer le carré et l’identité",
    contenu: "Pour $x\\geq0$, $x^2-x=x(x-1)$. Sur $]0;1[$, le carré est inférieur à l’identité. Pour $x>1$, il lui est supérieur. Les courbes se rencontrent aux abscisses 0 et 1."
  },
  {
    type: "methode",
    titre: "Résoudre une équation avec une fonction de référence",
    contenu: "1. Identifier la fonction et son domaine.\n2. Pour $x^2=9$, utiliser les deux racines possibles.\n3. Vérifier les solutions dans l’équation initiale.\n4. Conclure avec l’ensemble $\\{-3;3\\}$."
  },
  {
    type: "methode",
    titre: "Construire un tableau de signes",
    contenu: "1. Factoriser si possible.\n2. Trouver les zéros de chaque facteur et les valeurs interdites du quotient.\n3. Placer ces valeurs dans l’ordre et déterminer le signe sur chaque intervalle.\n4. Multiplier les signes et exclure les valeurs interdites.\nExemple : $(x-1)(x+2)$ est positif pour $x<-2$ ou $x>1$, nul aux deux racines et négatif entre elles."
  },
  {
    type: "methode",
    titre: "Chercher un extrémum sur un intervalle",
    contenu: "1. Préciser l’intervalle étudié.\n2. Lire ou établir les variations.\n3. Comparer les valeurs aux extrémités et aux points où le sens change.\n4. Distinguer la valeur extrême et l’abscisse où elle est atteinte."
  },
  {
    type: "exemple",
    titre: "Résoudre une inéquation avec la valeur absolue",
    contenu: "$|x-2|\\leq3$ signifie que la distance entre $x$ et 2 est au plus 3. Ainsi $-3\\leq x-2\\leq3$, donc $x\\in[-1;5]$."
  },
  {
    type: "exemple",
    titre: "Un quotient et son signe",
    contenu: "Pour $g(x)=\\frac{x-2}{x+1}$, le domaine exclut $-1$. Les signes changent aux valeurs $-1$ et 2. Le quotient est positif sur $]-\\infty;-1[$ et $]2;+\\infty[$, négatif sur $]-1;2[$ et nul en 2."
  },
  {
    type: "piege",
    titre: "Pièges classiques",
    contenu: "- Confondre l’image $f(a)$ et un antécédent de $a$.\n- Écrire $\\sqrt{x^2}=x$ pour tout réel : la bonne expression est $|x|$.\n- Oublier que l’inverse n’est pas défini en zéro.\n- Affirmer que l’inverse décroît sur tout son domaine : il faut séparer les deux intervalles."
  },
  {
    type: "exercice", titre: "1. Image d’un nombre", difficulte: 1, reponseNumerique: -5,
    contenu: "Pour $f(x)=3x+1$, calculer $f(-2)$.",
    solution: "On remplace $x$ par $-2$ : $f(-2)=3\\times(-2)+1=-5$."
  },
  {
    type: "exercice", titre: "2. Carré", difficulte: 1, reponseNumerique: 16,
    contenu: "Calculer $(-4)^2$.",
    solution: "Le produit de deux nombres négatifs est positif : $(-4)\\times(-4)=16$."
  },
  {
    type: "exercice", titre: "3. Antécédents", difficulte: 2,
    contenu: "Résoudre $x^2=7$ dans $\\mathbb R$.",
    solution: "Comme 7 est positif, les solutions sont $-\\sqrt7$ et $\\sqrt7$. Leur carré vaut 7."
  },
  {
    type: "exercice", titre: "4. Droite", difficulte: 2, reponseNumerique: 2,
    contenu: "Une fonction affine vérifie $f(1)=3$ et $f(3)=7$. Déterminer son coefficient directeur.",
    solution: "Le coefficient directeur vaut $\\frac{7-3}{3-1}=2$. L’ordonnée à l’origine vaut 1, donc $f(x)=2x+1$ et $f(3)=7$."
  },
  {
    type: "exercice", titre: "5. Signe d’un produit", difficulte: 3,
    contenu: "Résoudre $(x-3)(2x+1)\\leq0$.",
    solution: "Les facteurs s’annulent en $3$ et $-\\frac12$. Le produit est négatif entre ces valeurs et nul aux bornes. L’ensemble solution est $[-\\frac12;3]$."
  },
  {
    type: "exercice", titre: "6. Comparer deux expressions", difficulte: 3,
    contenu: "Résoudre $x^2\\leq x$ dans $\\mathbb R$ et interpréter graphiquement.",
    solution: "On écrit $x^2-x=x(x-1)\\leq0$. Le produit est négatif ou nul entre 0 et 1. La parabole est donc sous la droite ou sur celle-ci pour $x\\in[0;1]$."
  }
);
