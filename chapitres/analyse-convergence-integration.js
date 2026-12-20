// Chapitre original du parcours supérieur Atlas.
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "analyse-convergence-integration",
  "niveau": "licence3",
  "theme": "Analyse",
  "titre": "Convergence monotone et intégration",
  "ordre": 35,
  "prerequis": [
    "licence3-mesure"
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
      "contenu": "Pour intégrer une limite de fonctions, il faut savoir à quelles conditions on peut échanger limite et intégrale."
    },
    {
      "type": "definition",
      "titre": "Définition",
      "contenu": "Une fonction mesurable positive admet une intégrale de Lebesgue dans $[0,+\\infty]$. Une fonction réelle est intégrable si l’intégrale de sa valeur absolue est finie."
    },
    {
      "type": "theoreme",
      "titre": "Résultat essentiel",
      "contenu": "Théorème de convergence monotone : si $0\\le f_n\\uparrow f$ presque partout, alors $\\int f_n\\to\\int f$."
    },
    {
      "type": "demonstration",
      "titre": "Idée de la démonstration",
      "contenu": "Les intégrales sont croissantes et majorées par celle de $f$. Toute fonction simple positive sous $f$ peut être approchée par les minima avec $f_n$ après multiplication par un facteur strictement inférieur à 1. La définition de l’intégrale par supremum conclut."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Vérifier la mesurabilité.\n2. Vérifier positivité et croissance.\n3. Appliquer le théorème, en autorisant une limite infinie."
    },
    {
      "type": "exemple",
      "titre": "Exemple corrigé",
      "contenu": "Sur $[0,1]$, $f_n(x)=x^{1/n}$ croît vers 1 sauf en 0. Les intégrales valent $n/(n+1)$ et tendent vers 1."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "contenu": "Calculer $\\lim_n\\int_0^1(1-x^n)dx$.",
      "solution": "Les fonctions sont décroissantes en $n$ sur $[0,1]$ et dominées par 1. Le calcul direct donne $1-1/(n+1)\\to1$.",
      "difficulte": 1
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "contenu": "Calculer $\\int_0^1 x^{-1/2}dx$.",
      "solution": "Sur $]0,1]$, intégrer sur $[a,1]$ donne $2-2\\sqrt a$, qui tend vers 2. La valeur au point 0 ne change pas l’intégrale.",
      "difficulte": 1
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "contenu": "La convergence ponctuelle suffit-elle à échanger limite et intégrale ?",
      "solution": "Non. Sur $[0,1]$, $f_n=n\\mathbf1_{]0,1/n[}$ tend vers 0 partout mais son intégrale vaut 1.",
      "difficulte": 2
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "contenu": "Appliquer la convergence monotone à $f_n=\\mathbf1_{[0,n]}$ sur $\\mathbb R$.",
      "solution": "La limite est $\\mathbf1_{[0,\\infty[}$ et les intégrales valent $n$, tendant vers $+\\infty$.",
      "difficulte": 2
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "contenu": "Quelle hypothèse essentielle du théorème dominé manque pour $n\\mathbf1_{]0,1/n[}$ ?",
      "solution": "Il n’existe pas de fonction intégrable dominant tous les termes presque partout. Sinon la convergence dominée contredirait les intégrales constantes.",
      "difficulte": 3
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "contenu": "Sur $[0,1]$, calculer la limite des intégrales de $x^n$.",
      "solution": "La limite vaut 0 presque partout et la domination par 1 est intégrable. Les intégrales valent aussi $1/(n+1)$.",
      "difficulte": 3
    }
  ]
});
