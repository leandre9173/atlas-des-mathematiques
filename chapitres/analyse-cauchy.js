// Chapitre original du parcours supérieur Atlas.
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "analyse-cauchy",
  "niveau": "licence12",
  "theme": "Analyse",
  "titre": "Suites de Cauchy et complétude",
  "ordre": 33,
  "prerequis": [
    "licence12-suites-series"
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
      "contenu": "Pour approcher une valeur inconnue, on peut vérifier que les approximations finissent par être très proches les unes des autres."
    },
    {
      "type": "definition",
      "titre": "Définition",
      "contenu": "Une suite réelle est de Cauchy si, pour tout $\\varepsilon>0$, il existe $N$ tel que $|u_p-u_q|<\\varepsilon$ dès que $p,q\\ge N$."
    },
    {
      "type": "theoreme",
      "titre": "Résultat essentiel",
      "contenu": "Toute suite réelle de Cauchy converge dans $\\mathbb R$."
    },
    {
      "type": "demonstration",
      "titre": "Idée de la démonstration",
      "contenu": "Une suite de Cauchy est bornée. Le théorème de Bolzano-Weierstrass fournit une sous-suite convergente vers $\\ell$. Pour $p$ assez grand, choisir un terme de cette sous-suite à distance inférieure à $\\varepsilon/2$ de $\\ell$, puis appliquer l’inégalité triangulaire."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Majorer $|u_p-u_q|$.\n2. Choisir un rang indépendant de $p,q$.\n3. Conclure par complétude."
    },
    {
      "type": "exemple",
      "titre": "Exemple corrigé",
      "contenu": "Pour $u_n=1/n$, si $p,q\\ge N\\ge1$, alors $|1/p-1/q|\\le 1/N$. Prendre $N>1/\\varepsilon$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "contenu": "Montrer que $u_n=3+1/n$ est de Cauchy pour $n\\ge1$.",
      "solution": "On a $|u_p-u_q|=|1/p-1/q|\\le1/N$ pour $p,q\\ge N$. Choisir $N>1/\\varepsilon$.",
      "difficulte": 1
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "contenu": "Une suite de Cauchy est-elle bornée ?",
      "solution": "Oui. Pour $\\varepsilon=1$, tous les termes après $N$ sont à distance inférieure à 1 de $u_N$. Les termes précédents sont en nombre fini.",
      "difficulte": 1
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "contenu": "La suite $(-1)^n$ est-elle de Cauchy ?",
      "solution": "Non. Pour tout rang, on trouve deux termes de parités opposées à distance 2. Prendre $\\varepsilon=1$.",
      "difficulte": 2
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "contenu": "Donner une suite de Cauchy dans $\\mathbb Q$ sans limite dans $\\mathbb Q$.",
      "solution": "Les troncatures décimales de $\\sqrt2$ sont de Cauchy car elles convergent dans $\\mathbb R$. Leur seule limite réelle est irrationnelle.",
      "difficulte": 2
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "contenu": "Prouver que $u_n=\\sum_{k=1}^n 1/k^2$ est de Cauchy.",
      "solution": "Pour $q>p\\ge1$, $u_q-u_p\\le\\sum_{k=p+1}^q 1/(k(k-1))=1/p-1/q\\le1/p$.",
      "difficulte": 3
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "contenu": "Une suite bornée est-elle toujours de Cauchy ?",
      "solution": "Non. La suite $(-1)^n$ est bornée et fournit le contre-exemple précédent.",
      "difficulte": 3
    }
  ]
});
