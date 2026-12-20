// Chapitre original du parcours supérieur Atlas.
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "complexe-cauchy",
  "niveau": "licence3",
  "theme": "Analyse",
  "titre": "Intégrales complexes et formule de Cauchy",
  "ordre": 36,
  "prerequis": [
    "licence3-holomorphie"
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
      "contenu": "Dans le plan complexe, une intégrale sur un contour peut donner la valeur d’une fonction à l’intérieur."
    },
    {
      "type": "definition",
      "titre": "Définition",
      "contenu": "Une fonction est holomorphe sur un ouvert si elle est dérivable au sens complexe en chacun de ses points."
    },
    {
      "type": "theoreme",
      "titre": "Résultat essentiel",
      "contenu": "Si $f$ est holomorphe au voisinage d’un disque fermé de bord positivement orienté $\\gamma$, alors pour $a$ intérieur, $f(a)=\\frac1{2\\pi i}\\int_\\gamma \\frac{f(z)}{z-a}dz$."
    },
    {
      "type": "demonstration",
      "titre": "Idée de la démonstration",
      "contenu": "La fonction $(f(z)-f(a))/(z-a)$ se prolonge holomorphiquement en $a$. Son intégrale sur le bord est nulle par Cauchy. Il reste $f(a)$ fois l’intégrale de $1/(z-a)$, égale à $2\\pi i$."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Repérer les singularités.\n2. Vérifier lesquelles sont à l’intérieur du contour.\n3. Appliquer la formule de Cauchy avec l’orientation donnée."
    },
    {
      "type": "exemple",
      "titre": "Exemple corrigé",
      "contenu": "Sur le cercle unité orienté positivement, $\\int dz/z=2\\pi i$ en posant $z=e^{it}$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "contenu": "Calculer $\\int_{|z|=1}e^z/z\\,dz$ dans le sens positif.",
      "solution": "La formule de Cauchy en 0 donne $2\\pi i e^0=2\\pi i$.",
      "difficulte": 1
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "contenu": "Calculer $\\int_{|z|=1}1/(z-2)\\,dz$.",
      "solution": "Le pôle est extérieur au disque. La fonction est holomorphe au voisinage du disque, donc l’intégrale vaut 0.",
      "difficulte": 1
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "contenu": "Calculer $\\int_{|z|=2}z^2/(z-1)\\,dz$.",
      "solution": "Le point 1 est intérieur. Cauchy donne $2\\pi i\\times1^2=2\\pi i$.",
      "difficulte": 2
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "contenu": "Que devient l’intégrale si l’orientation est inversée ?",
      "solution": "Le changement d’orientation change le signe de l’intégrale.",
      "difficulte": 2
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "contenu": "Calculer $\\int_{|z|=1}e^z/z^2\\,dz$.",
      "solution": "La formule dérivée de Cauchy donne $2\\pi i f^{(1)}(0)=2\\pi i$ pour $f=e^z$.",
      "difficulte": 3
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "contenu": "Peut-on appliquer directement Cauchy à $\\int_{|z|=1}dz/(z-1)$ ?",
      "solution": "Non. Le pôle appartient au contour, et l’intégrale usuelle n’est pas définie.",
      "difficulte": 3
    }
  ]
});
