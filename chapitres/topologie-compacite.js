// Chapitre original du parcours supérieur Atlas.
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "topologie-compacite",
  "niveau": "licence3",
  "theme": "Analyse",
  "titre": "Compacité dans les espaces métriques",
  "ordre": 33,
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
      "contenu": "La compacité permet de passer d’une famille potentiellement infinie de voisinages à une famille finie."
    },
    {
      "type": "definition",
      "titre": "Définition",
      "contenu": "Un espace est compact si tout recouvrement par des ouverts admet un sous-recouvrement fini."
    },
    {
      "type": "theoreme",
      "titre": "Résultat essentiel",
      "contenu": "Dans un espace métrique, la compacité équivaut à l’existence, pour toute suite, d’une sous-suite convergente vers un point de l’espace."
    },
    {
      "type": "demonstration",
      "titre": "Idée de la démonstration",
      "contenu": "La compacité donne des sous-recouvrements finis par des boules de rayon $1/n$, puis une extraction de Cauchy. Réciproquement, la compacité séquentielle implique la totale bornitude et la complétude, qui entraînent la compacité métrique."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Identifier la distance.\n2. Chercher une sous-suite convergente pour toute suite.\n3. Vérifier que la limite appartient à l’ensemble."
    },
    {
      "type": "exemple",
      "titre": "Exemple corrigé",
      "contenu": "Dans $\\mathbb R^n$, un fermé borné est compact par le théorème de Heine-Borel."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "contenu": "$[0,1]$ est-il compact dans $\\mathbb R$ ?",
      "solution": "Il est fermé et borné dans $\\mathbb R$. Heine-Borel donne la compacité.",
      "difficulte": 1
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "contenu": "$]0,1[$ est-il compact ?",
      "solution": "La suite $1/n$, pour $n\\ge2$, converge vers 0 hors de l’ensemble. Aucune sous-suite ne converge dans cet espace.",
      "difficulte": 1
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "contenu": "Une fonction continue réelle sur un compact non vide atteint-elle son maximum ?",
      "solution": "Oui. Son image est un compact non vide de $\\mathbb R$, donc fermé et borné, qui contient son supremum.",
      "difficulte": 2
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "contenu": "Pourquoi fermé et borné ne suffit-il pas dans tout espace normé ?",
      "solution": "Dans un espace de dimension infinie, la boule unité fermée peut ne pas être compacte. Dans $\\ell^2$, les vecteurs canoniques sont à distance $\\sqrt2$ deux à deux.",
      "difficulte": 2
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "contenu": "Une réunion finie de compacts est-elle compacte ?",
      "solution": "Pour chaque compact, extraire un sous-recouvrement fini du recouvrement donné. Leur réunion finie recouvre l’ensemble.",
      "difficulte": 3
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "contenu": "Une intersection quelconque de compacts d’un espace métrique est-elle compacte ?",
      "solution": "Pour une famille non vide, l’intersection est fermée dans l’un des compacts puisque les compacts sont fermés. Un fermé d’un compact est compact.",
      "difficulte": 3
    }
  ]
});
