// Chapitre original du parcours supérieur Atlas.
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "algebre-dualite",
  "niveau": "licence12",
  "theme": "Algèbre",
  "titre": "Formes linéaires et espace dual",
  "ordre": 36,
  "prerequis": [
    "licence12-applications-lineaires"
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
      "contenu": "Une forme linéaire extrait une mesure scalaire d’un vecteur, comme une coordonnée ou une combinaison de mesures."
    },
    {
      "type": "definition",
      "titre": "Définition",
      "contenu": "Le dual $E^*$ est l’espace des applications linéaires de $E$ vers le corps des scalaires."
    },
    {
      "type": "theoreme",
      "titre": "Résultat essentiel",
      "contenu": "Si $E$ est de dimension finie $n$, alors $E^*$ est de dimension $n$."
    },
    {
      "type": "demonstration",
      "titre": "Idée de la démonstration",
      "contenu": "Pour une base $(e_i)$, les formes coordonnées $e_i^*$ vérifient $e_i^*(e_j)=\\delta_{ij}$. Toute forme $\\varphi$ vaut $\\sum_i \\varphi(e_i)e_i^*$. L’évaluation sur chaque $e_j$ montre leur indépendance."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Fixer une base de départ.\n2. Calculer la valeur de la forme sur chaque vecteur de base.\n3. Écrire la combinaison des formes coordonnées."
    },
    {
      "type": "exemple",
      "titre": "Exemple corrigé",
      "contenu": "Sur $\\mathbb R^2$, $\\varphi(x,y)=2x-3y$ a pour coordonnées $(2,-3)$ dans la base duale canonique."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "contenu": "Trouver les coordonnées duales de $\\varphi(x,y)=x+4y$.",
      "solution": "On évalue sur $(1,0)$ et $(0,1)$, ce qui donne $(1,4)$.",
      "difficulte": 1
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "contenu": "Déterminer le noyau de $\\varphi(x,y)=x-y$.",
      "solution": "Résoudre $x-y=0$ donne $\\ker\\varphi=\\{(t,t):t\\in\\mathbb R\\}$.",
      "difficulte": 1
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "contenu": "Une forme linéaire non nulle sur $\\mathbb R^3$ peut-elle avoir un noyau de dimension 1 ?",
      "solution": "Non. Son rang vaut 1, donc le théorème du rang donne un noyau de dimension 2.",
      "difficulte": 2
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "contenu": "Pour $e_1=(1,1)$, $e_2=(1,-1)$, déterminer la première forme duale.",
      "solution": "Écrire $(x,y)=a(1,1)+b(1,-1)$ donne $a=(x+y)/2$. La première forme est donc $(x+y)/2$.",
      "difficulte": 2
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "contenu": "Montrer que $\\varphi(x,y)=x^2$ n’est pas linéaire.",
      "solution": "On a $\\varphi(2,0)=4$ alors que $2\\varphi(1,0)=2$.",
      "difficulte": 3
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "contenu": "Calculer les coordonnées duales de $p\\mapsto p(2)$ sur les polynômes de degré au plus 2.",
      "solution": "Sur la base $(1,X,X^2)$, les valeurs sont $1,2,4$.",
      "difficulte": 3
    }
  ]
});
