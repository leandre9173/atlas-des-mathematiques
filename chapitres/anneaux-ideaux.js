// Chapitre original du parcours supérieur Atlas.
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "anneaux-ideaux",
  "niveau": "licence3",
  "theme": "Algèbre",
  "titre": "Idéaux et anneaux quotients",
  "ordre": 39,
  "prerequis": [
    "licence3-anneaux"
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
      "contenu": "Le calcul modulo un entier se généralise aux anneaux et permet de rendre certains polynômes nuls."
    },
    {
      "type": "definition",
      "titre": "Définition",
      "contenu": "Dans un anneau commutatif unitaire $A$, un idéal est un sous-groupe additif $I$ tel que $a x\\in I$ pour $a\\in A$, $x\\in I$. Le quotient $A/I$ est un anneau."
    },
    {
      "type": "theoreme",
      "titre": "Résultat essentiel",
      "contenu": "Le noyau d’un morphisme d’anneaux est un idéal et l’image est isomorphe au quotient par ce noyau."
    },
    {
      "type": "demonstration",
      "titre": "Idée de la démonstration",
      "contenu": "Le noyau est stable par différence et multiplication par les éléments de l’anneau. L’application $[a]\\mapsto f(a)$ est bien définie, injective et surjective sur l’image."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Décrire les classes modulo l’idéal.\n2. Réduire les expressions.\n3. Vérifier les opérations sur les représentants."
    },
    {
      "type": "exemple",
      "titre": "Exemple corrigé",
      "contenu": "Dans $\\mathbb R[X]/(X^2+1)$, la classe de $X$ vérifie $X^2=-1$ et le quotient est isomorphe à $\\mathbb C$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "contenu": "Calculer la classe de $X^3$ modulo $X^2+1$.",
      "solution": "On a $X^2=-1$, donc $X^3=-X$.",
      "difficulte": 1
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "contenu": "Calculer $[3]+[5]$ dans $\\mathbb Z/6\\mathbb Z$.",
      "solution": "La somme vaut $[8]=[2]$.",
      "difficulte": 1
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "contenu": "Le quotient $\\mathbb Z/6\\mathbb Z$ est-il un corps ?",
      "solution": "Non. Les classes non nulles de 2 et 3 ont un produit nul.",
      "difficulte": 2
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "contenu": "Décrire le noyau de l’évaluation $\\mathbb R[X]\\to\\mathbb R$, $P\\mapsto P(2)$.",
      "solution": "Le théorème de factorisation donne $P(2)=0$ si et seulement si $X-2$ divise $P$. Le noyau est $(X-2)$.",
      "difficulte": 2
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "contenu": "Calculer l’inverse de $[3]$ modulo 7.",
      "solution": "Comme $3\\times5=15\\equiv1\\pmod7$, l’inverse est $[5]$.",
      "difficulte": 3
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "contenu": "Calculer le reste de $X^4+X$ modulo $X^2-X$.",
      "solution": "La relation $X^2=X$ donne $X^4=X$. Le reste est $2X$.",
      "difficulte": 3
    }
  ]
});
