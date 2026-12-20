// Chapitre original du parcours supérieur Atlas.
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "mesure-mesurabilite",
  "niveau": "licence3",
  "theme": "Analyse",
  "titre": "Mesures et fonctions mesurables",
  "ordre": 34,
  "prerequis": [
    "licence3-topologie"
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
      "contenu": "Mesurer une région puis intégrer une fonction demande de préciser quels ensembles sont mesurables."
    },
    {
      "type": "definition",
      "titre": "Définition",
      "contenu": "Une tribu est stable par complémentaire et réunion dénombrable et contient l’espace. Une mesure est une application positive dénombrablement additive sur les ensembles de la tribu, nulle sur l’ensemble vide."
    },
    {
      "type": "theoreme",
      "titre": "Résultat essentiel",
      "contenu": "Une limite ponctuelle de fonctions réelles mesurables est mesurable."
    },
    {
      "type": "demonstration",
      "titre": "Idée de la démonstration",
      "contenu": "Pour une suite convergente, écrire la limite comme une limite supérieure. Les supremums et infimums dénombrables sont mesurables, car les ensembles de niveau se décrivent par des opérations dénombrables."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Choisir la tribu de départ.\n2. Décrire les ensembles de niveau de la fonction.\n3. Utiliser les opérations stables de la tribu."
    },
    {
      "type": "exemple",
      "titre": "Exemple corrigé",
      "contenu": "Sur la tribu borélienne de $\\mathbb R$, l’indicatrice de $[0,1]$ est mesurable puisque cet intervalle est borélien."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "contenu": "Que vaut la mesure de Lebesgue de $[2,5]$ ?",
      "solution": "La longueur de l’intervalle est $5-2=3$.",
      "difficulte": 1
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "contenu": "La réunion de deux ensembles mesurables est-elle mesurable ?",
      "solution": "Oui, la stabilité par réunion dénombrable inclut les réunions finies.",
      "difficulte": 1
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "contenu": "La mesure d’un singleton réel vaut-elle zéro ?",
      "solution": "Oui. Il est inclus dans un intervalle de longueur arbitrairement petite.",
      "difficulte": 2
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "contenu": "Montrer que $x\\mapsto |x|$ est borélienne.",
      "solution": "Toute fonction continue entre espaces métriques est borélienne. La valeur absolue est continue.",
      "difficulte": 2
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "contenu": "L’ensemble des rationnels est-il de mesure nulle ?",
      "solution": "Il est dénombrable, réunion de singletons de mesure nulle.",
      "difficulte": 3
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "contenu": "Calculer la mesure de $\\bigcup_{n\\ge1}[n,n+1[$.",
      "solution": "Les intervalles sont disjoints et de mesure 1. La somme dénombrable vaut $+\\infty$.",
      "difficulte": 3
    }
  ]
});
