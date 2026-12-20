// Contenu généré depuis contenus/licence3.txt
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "licence3-convergence-dominee",
  "niveau": "licence3",
  "theme": "Analyse",
  "titre": "Théorème de convergence dominée",
  "ordre": 20,
  "prerequis": [
    "licence3-lebesgue"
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
      "contenu": "Passer une limite sous une intégrale exige un contrôle des fonctions."
    },
    {
      "type": "definition",
      "titre": "Domination",
      "contenu": "Une suite $f_n$ est dominée par $g$ si $|f_n|\\leq g$ presque partout pour tout $n$."
    },
    {
      "type": "theoreme",
      "titre": "Convergence dominée",
      "contenu": "Si les fonctions mesurables réelles $f_n$ convergent vers $f$ presque partout et vérifient $|f_n|\\leq g$ presque partout pour un même $g$ intégrable, alors $\\int f_n\\to\\int f$."
    },
    {
      "type": "demonstration",
      "titre": "Justification",
      "contenu": "Appliquer le lemme de Fatou à $g+f_n$ et $g-f_n$ donne les deux inégalités sur les limites inférieure et supérieure des intégrales."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Vérifier la convergence presque partout\n2. Trouver un majorant intégrable\n3. Appliquer le théorème"
    },
    {
      "type": "exemple",
      "titre": "$f_n=x^n$ sur $[0;1]$",
      "contenu": "Exemple guidé.",
      "solution": "Le majorant 1 est intégrable et la limite vaut 0 presque partout. Les intégrales tendent vers 0."
    },
    {
      "type": "exemple",
      "titre": "$f_n=e^{-x}/n$ sur $[0;\\infty[$",
      "contenu": "Exemple guidé.",
      "solution": "Pour $n\\geq1$, dominer par $e^{-x}$, intégrable. La limite est 0."
    },
    {
      "type": "piege",
      "titre": "Point de vigilance",
      "contenu": "Le majorant doit être intégrable et indépendant de l’indice."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "difficulte": 1,
      "contenu": "Intégrale de 1 sur $[0;1]$ ?",
      "solution": "1."
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "difficulte": 1,
      "contenu": "Limite de $x^n$ pour $0\\leq x<1$ ?",
      "solution": "0."
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "difficulte": 2,
      "contenu": "Limite de $\\int_0^1 x^n dx$ ?",
      "solution": "$1/(n+1)\\to0$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "difficulte": 2,
      "contenu": "$1/n$ sur $[0;2]$ admet-il un majorant intégrable ?",
      "solution": "Oui, 1 pour $n\\geq1$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "difficulte": 3,
      "contenu": "Pourquoi $n\\mathbf1_{]0;1/n[}$ ne satisfait-il pas la conclusion attendue ?",
      "solution": "Ses intégrales valent 1 malgré une limite ponctuelle nulle. Il ne peut donc pas avoir de majorant intégrable commun."
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "difficulte": 3,
      "contenu": "Limite de $\\int_0^\\infty e^{-x}\\cos(x/n)dx$ ?",
      "solution": "Le majorant $e^{-x}$ est intégrable et la limite ponctuelle est $e^{-x}$. La limite vaut 1."
    }
  ]
});
