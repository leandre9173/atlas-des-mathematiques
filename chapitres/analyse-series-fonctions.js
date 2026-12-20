// Chapitre original du parcours supérieur Atlas.
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "analyse-series-fonctions",
  "niveau": "licence12",
  "theme": "Analyse",
  "titre": "Séries de fonctions et convergence normale",
  "ordre": 35,
  "prerequis": [
    "licence12-series-entieres",
    "analyse-uniforme"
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
      "contenu": "Additionner des approximations successives permet de construire de nouvelles fonctions, par exemple à partir de séries trigonométriques."
    },
    {
      "type": "definition",
      "titre": "Définition",
      "contenu": "Une série $\\sum f_n$ converge normalement sur $E$ si $\\sum \\sup_{x\\in E}|f_n(x)|<\\infty$."
    },
    {
      "type": "theoreme",
      "titre": "Résultat essentiel",
      "contenu": "La convergence normale entraîne la convergence uniforme de la série."
    },
    {
      "type": "demonstration",
      "titre": "Idée de la démonstration",
      "contenu": "La queue de série est majorée uniformément par la queue de la série numérique des supremums, qui tend vers zéro. Le critère de Cauchy uniforme donne le résultat."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Majorer chaque terme par une constante positive.\n2. Étudier la série de ces constantes.\n3. Utiliser le reste pour contrôler l’erreur."
    },
    {
      "type": "exemple",
      "titre": "Exemple corrigé",
      "contenu": "Pour $f_n(x)=\\sin(nx)/n^2$, $n\\ge1$, le supremum est au plus $1/n^2$. La série converge normalement sur $\\mathbb R$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "contenu": "Étudier $\\sum x^n/2^n$ sur $[0,1]$.",
      "solution": "Le supremum vaut $2^{-n}$, dont la série converge. La convergence est normale.",
      "difficulte": 1
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "contenu": "Étudier $\\sum \\cos(nx)/n$ sur $\\mathbb R$ en convergence normale.",
      "solution": "Le supremum de la valeur absolue vaut $1/n$. La série harmonique diverge, donc la convergence normale échoue.",
      "difficulte": 1
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "contenu": "Donner une borne du reste de $\\sum_{n\\ge1}1/n^2$ après $N$ termes.",
      "solution": "Pour $N\\ge1$, la comparaison intégrale donne $\\sum_{n>N}1/n^2\\le\\int_N^\\infty x^{-2}dx=1/N$.",
      "difficulte": 2
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "contenu": "Étudier la continuité de la somme de $\\sum \\sin(nx)/n^2$.",
      "solution": "Chaque terme est continu et la convergence est uniforme sur $\\mathbb R$. La somme est donc continue.",
      "difficulte": 2
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "contenu": "La série $\\sum x^n$ converge-t-elle uniformément sur $[0,1[$ ?",
      "solution": "Non. Le terme général ne tend pas uniformément vers zéro puisque son supremum vaut 1.",
      "difficulte": 3
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "contenu": "Étudier $\\sum_{n\\ge1}e^{-nx}$ sur $[a,\\infty[$ avec $a>0$.",
      "solution": "Le supremum vaut $e^{-na}$. La série géométrique converge, donc la série de fonctions converge normalement.",
      "difficulte": 3
    }
  ]
});
