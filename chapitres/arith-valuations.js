// Chapitre original du parcours supérieur Atlas.
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "arith-valuations",
  "niveau": "avance",
  "theme": "Arithmétique",
  "titre": "Valuations p-adiques élémentaires",
  "ordre": 34,
  "prerequis": [
    "licence3-arithmetique"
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
      "contenu": "Une valuation mesure combien de fois un nombre premier intervient dans un entier ou un rationnel."
    },
    {
      "type": "definition",
      "titre": "Définition",
      "contenu": "Pour un premier $p$ et un entier non nul $n$, $v_p(n)$ est l’exposant de $p$ dans sa factorisation. On étend aux rationnels par différence et on pose $v_p(0)=+\\infty$."
    },
    {
      "type": "theoreme",
      "titre": "Résultat essentiel",
      "contenu": "Pour des rationnels non nuls, $v_p(xy)=v_p(x)+v_p(y)$ et $v_p(x+y)\\ge\\min(v_p(x),v_p(y))$."
    },
    {
      "type": "demonstration",
      "titre": "Idée de la démonstration",
      "contenu": "La première formule vient de la factorisation. Pour la seconde, factoriser la plus petite puissance de $p$ dans la somme. Le facteur restant a une valuation positive ou nulle."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Factoriser numérateur et dénominateur.\n2. Soustraire les exposants.\n3. Utiliser la règle du produit ou de la somme."
    },
    {
      "type": "exemple",
      "titre": "Exemple corrigé",
      "contenu": "Pour $x=12/5$, $v_2(x)=2$ et $v_3(x)=1$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "contenu": "Calculer $v_3(81)$.",
      "solution": "Puisque $81=3^4$, la valuation vaut 4.",
      "difficulte": 1
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "contenu": "Calculer $v_2(18/8)$.",
      "solution": "On a $v_2(18)-v_2(8)=1-3=-2$.",
      "difficulte": 1
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "contenu": "Calculer $v_5(125\\times 10)$.",
      "solution": "Les valuations s’ajoutent : $3+1=4$.",
      "difficulte": 2
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "contenu": "Calculer $v_2(1+7)$.",
      "solution": "La somme vaut 8, donc la valuation vaut 3.",
      "difficulte": 2
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "contenu": "Si $v_p(x)<v_p(y)$, quelle est la valuation de la somme ?",
      "solution": "Factoriser $x$ donne $x(1+y/x)$. Le second facteur a valuation 0, donc $v_p(x+y)=v_p(x)$.",
      "difficulte": 3
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "contenu": "Calculer $v_2(10!)$.",
      "solution": "Compter les multiples de 2, 4 et 8 donne $5+2+1=8$.",
      "difficulte": 3
    }
  ]
});
