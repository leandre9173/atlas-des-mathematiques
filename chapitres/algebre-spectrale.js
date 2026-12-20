// Chapitre original du parcours supérieur Atlas.
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "algebre-spectrale",
  "niveau": "licence12",
  "theme": "Algèbre",
  "titre": "Théorème spectral réel",
  "ordre": 42,
  "prerequis": [
    "licence12-valeurs-propres",
    "licence12-espaces-euclidiens"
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
      "contenu": "Une matrice symétrique peut être décrite par des directions orthogonales privilégiées, utiles pour les formes quadratiques."
    },
    {
      "type": "definition",
      "titre": "Définition",
      "contenu": "Une matrice réelle $A$ est symétrique si $A^T=A$. Une matrice orthogonale vérifie $Q^TQ=I$."
    },
    {
      "type": "theoreme",
      "titre": "Résultat essentiel",
      "contenu": "Toute matrice symétrique réelle est diagonalisable dans une base orthonormée, avec des valeurs propres réelles."
    },
    {
      "type": "demonstration",
      "titre": "Idée de la démonstration",
      "contenu": "Maximiser le quotient de Rayleigh sur la sphère compacte donne un vecteur propre. Son orthogonal est stable par symétrie. Une récurrence sur la dimension fournit une base orthonormée de vecteurs propres."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Vérifier la symétrie.\n2. Calculer les valeurs propres.\n3. Orthonormaliser les espaces propres et former $Q$."
    },
    {
      "type": "exemple",
      "titre": "Exemple corrigé",
      "contenu": "Pour $A=\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}$, les valeurs propres sont 3 et 1, avec vecteurs orthogonaux $(1,1)$ et $(1,-1)$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "contenu": "Trouver les valeurs propres de $\\begin{pmatrix}4&0\\\\0&-1\\end{pmatrix}$.",
      "solution": "La matrice est diagonale. Les valeurs propres sont 4 et −1.",
      "difficulte": 1
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "contenu": "Diagonaliser $\\begin{pmatrix}0&1\\\\1&0\\end{pmatrix}$.",
      "solution": "Les vecteurs $(1,1)/\\sqrt2$ et $(1,-1)/\\sqrt2$ donnent les valeurs propres 1 et −1.",
      "difficulte": 1
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "contenu": "Une matrice symétrique réelle peut-elle avoir une valeur propre non réelle ?",
      "solution": "Non. Le théorème spectral fournit une base réelle de vecteurs propres.",
      "difficulte": 2
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "contenu": "Calculer les valeurs propres de $\\begin{pmatrix}1&2\\\\2&1\\end{pmatrix}$.",
      "solution": "Le polynôme caractéristique est $(1-\\lambda)^2-4$. Ses racines sont 3 et −1.",
      "difficulte": 2
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "contenu": "Si $A=QDQ^T$, calculer $A^2$.",
      "solution": "Puisque $Q^TQ=I$, on a $A^2=QD^2Q^T$.",
      "difficulte": 3
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "contenu": "Montrer que les vecteurs propres associés à des valeurs distinctes sont orthogonaux.",
      "solution": "Pour $Au=\\lambda u$, $Av=\\mu v$, la symétrie donne $\\lambda\\langle u,v\\rangle=\\mu\\langle u,v\\rangle$. Si les valeurs diffèrent, le produit scalaire est nul.",
      "difficulte": 3
    }
  ]
});
