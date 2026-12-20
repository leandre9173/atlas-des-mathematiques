// Chapitre original du parcours supérieur Atlas.
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "fonctionnelle-banach",
  "niveau": "licence3",
  "theme": "Analyse",
  "titre": "Espaces de Banach et applications linéaires continues",
  "ordre": 37,
  "prerequis": [
    "licence3-fonctionnelle"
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
      "contenu": "Les espaces complets permettent de faire converger des approximations de fonctions tout en restant dans l’espace choisi."
    },
    {
      "type": "definition",
      "titre": "Définition",
      "contenu": "Un espace de Banach est un espace vectoriel normé complet. Une application linéaire est continue si et seulement si elle est bornée sur la boule unité."
    },
    {
      "type": "theoreme",
      "titre": "Résultat essentiel",
      "contenu": "Toute application linéaire continue $u:E\\to F$ entre espaces normés vérifie $\\|u(x)\\|\\le C\\|x\\|$ pour une constante $C$."
    },
    {
      "type": "demonstration",
      "titre": "Idée de la démonstration",
      "contenu": "Par continuité en zéro, il existe $r>0$ tel que $\\|y\\|<r$ implique $\\|u(y)\\|<1$. Appliquer cela à $y=rx/(2\\|x\\|)$ donne une borne de constante $2/r$. La réciproque suit de la même inégalité appliquée aux différences."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Fixer la norme de départ et celle d’arrivée.\n2. Chercher une majoration uniforme.\n3. Tester une suite de norme 1 si la borne semble impossible."
    },
    {
      "type": "exemple",
      "titre": "Exemple corrigé",
      "contenu": "Pour $u(x,y)=x+y$ avec la norme euclidienne, Cauchy-Schwarz donne $|u(x,y)|\\le\\sqrt2\\sqrt{x^2+y^2}$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "contenu": "La forme $f(x,y)=3x$ est-elle continue pour la norme euclidienne ?",
      "solution": "Oui, $|3x|\\le3\\sqrt{x^2+y^2}$.",
      "difficulte": 1
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "contenu": "Sur $C([0,1])$ muni de la norme uniforme, évaluer en 0 est-il continu ?",
      "solution": "Oui, $|f(0)|\\le\\|f\\|_\\infty$.",
      "difficulte": 1
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "contenu": "Sur $C([0,1])$ muni de la norme uniforme, la dérivation est-elle définie partout ?",
      "solution": "Non. Certaines fonctions continues ne sont pas dérivables. On peut considérer le domaine $C^1([0,1])$.",
      "difficulte": 2
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "contenu": "La dérivation de $C^1$ vers $C$ est-elle bornée pour la norme uniforme des deux côtés ?",
      "solution": "Non. Pour $f_n(x)=x^n$, la norme vaut 1 et celle de la dérivée vaut $n$.",
      "difficulte": 2
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "contenu": "L’intégrale $f\\mapsto\\int_0^1f(x)dx$ est-elle continue en norme uniforme ?",
      "solution": "Oui, sa valeur absolue est au plus $\\|f\\|_\\infty$.",
      "difficulte": 3
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "contenu": "Pourquoi une suite de Cauchy uniforme de fonctions continues admet-elle une limite continue ?",
      "solution": "Pour chaque point, les valeurs convergent dans $\\mathbb R$. Le caractère de Cauchy uniforme donne la convergence uniforme, qui préserve la continuité.",
      "difficulte": 3
    }
  ]
});
