// Chapitre original du parcours supérieur Atlas.
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "prob-convergences",
  "niveau": "licence3",
  "theme": "Probabilités & Statistiques",
  "titre": "Modes de convergence des variables aléatoires",
  "ordre": 40,
  "prerequis": [
    "licence3-probabilites"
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
      "contenu": "Une suite d’estimations peut se rapprocher de la vérité de plusieurs façons. Les modes de convergence précisent ce rapprochement."
    },
    {
      "type": "definition",
      "titre": "Définition",
      "contenu": "On dit que $X_n$ converge en probabilité vers $X$ si pour tout $\\varepsilon>0$, $P(|X_n-X|>\\varepsilon)\\to0$. La convergence presque sûre signifie que $X_n(\\omega)\\to X(\\omega)$ hors d’un ensemble négligeable."
    },
    {
      "type": "theoreme",
      "titre": "Résultat essentiel",
      "contenu": "La convergence dans $L^2$ entraîne la convergence en probabilité."
    },
    {
      "type": "demonstration",
      "titre": "Idée de la démonstration",
      "contenu": "Par l’inégalité de Markov, $P(|X_n-X|>\\varepsilon)\\le E(|X_n-X|^2)/\\varepsilon^2$. Le membre de droite tend vers zéro."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Identifier le mode demandé.\n2. Pour la probabilité, borner la probabilité d’un écart.\n3. Pour $L^2$, calculer le moment quadratique."
    },
    {
      "type": "exemple",
      "titre": "Exemple corrigé",
      "contenu": "Si $X_n=1/n$ est déterministe, alors $E(X_n^2)=1/n^2$ et la convergence vers 0 a lieu dans $L^2$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "contenu": "Si $E(|X_n-X|^2)=1/n$, que peut-on conclure ?",
      "solution": "La borne $1/(n\\varepsilon^2)$ tend vers zéro pour chaque $\\varepsilon>0$. Donc $X_n\\to X$ en probabilité.",
      "difficulte": 1
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "contenu": "Une convergence presque sûre entraîne-t-elle la convergence en probabilité ?",
      "solution": "Oui sur un espace de probabilité. Les indicatrices des événements $|X_n-X|>\\varepsilon$ tendent vers zéro presque sûrement et sont dominées par 1.",
      "difficulte": 1
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "contenu": "Pour $X_n=1/n$, calculer la norme $L^2$.",
      "solution": "Elle vaut $\\sqrt{1/n^2}=1/n$.",
      "difficulte": 2
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "contenu": "La convergence en probabilité entraîne-t-elle toujours $L^2$ ?",
      "solution": "Non. Sur $[0,1]$ uniforme, $X_n=\\sqrt n\\mathbf1_{[0,1/n]}$ tend en probabilité vers 0, mais $E(X_n^2)=1$.",
      "difficulte": 2
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "contenu": "Si $X_n\\to X$ dans $L^1$, montrer la convergence en probabilité.",
      "solution": "Appliquer Markov à $|X_n-X|$ et obtenir une borne $E|X_n-X|/\\varepsilon$.",
      "difficulte": 3
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "contenu": "La convergence en loi implique-t-elle la convergence en probabilité vers une variable non constante ?",
      "solution": "Non en général. Si $X$ est une variable de Bernoulli équilibrée et $X_n=1-X$, les lois sont identiques mais $|X_n-X|=1$.",
      "difficulte": 3
    }
  ]
});
