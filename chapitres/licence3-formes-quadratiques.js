// Contenu généré depuis contenus/licence3.txt
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "licence3-formes-quadratiques",
  "niveau": "licence3",
  "theme": "Géométrie",
  "titre": "Formes quadratiques",
  "ordre": 18,
  "prerequis": [
    "licence12-valeurs-propres"
  ],
  "ressources": [
    "exo7-deux",
    "proofwiki",
    "lean",
    "mit-algebre",
    "bibmath-general"
  ],
  "sections": [
    {
      "type": "cours",
      "titre": "À quoi cela sert-il ?",
      "contenu": "Une forme quadratique décrit notamment les niveaux elliptiques ou hyperboliques dans le plan."
    },
    {
      "type": "definition",
      "titre": "Forme quadratique",
      "contenu": "Sur $\\mathbb R^n$, une forme quadratique s’écrit $q(x)=x^\\mathsf{T}Ax$ avec $A$ symétrique."
    },
    {
      "type": "theoreme",
      "titre": "Théorème spectral réel",
      "contenu": "Une matrice symétrique réelle admet une base orthonormée de vecteurs propres."
    },
    {
      "type": "demonstration",
      "titre": "Justification",
      "contenu": "Maximiser $x^\\mathsf{T}Ax$ sur la sphère compacte donne un vecteur propre par multiplicateurs de Lagrange. Son orthogonal est stable par symétrie. Une récurrence conclut."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Écrire la matrice symétrique\n2. Calculer ses valeurs propres\n3. Choisir une base orthonormée\n4. Réécrire la forme"
    },
    {
      "type": "exemple",
      "titre": "$q(x,y)=2x^2+3y^2$",
      "contenu": "Exemple guidé.",
      "solution": "La matrice est diagonale de valeurs propres 2 et 3."
    },
    {
      "type": "exemple",
      "titre": "$q(x,y)=2xy$",
      "contenu": "Exemple guidé.",
      "solution": "La matrice est $\\begin{pmatrix}0&1\\\\1&0\\end{pmatrix}$. Ses valeurs propres sont 1 et $-1$."
    },
    {
      "type": "piege",
      "titre": "Point de vigilance",
      "contenu": "Le coefficient d’un terme croisé se partage entre deux entrées symétriques."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "difficulte": 1,
      "contenu": "Matrice de $x^2+y^2$ ?",
      "solution": "L’identité."
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "difficulte": 1,
      "contenu": "$q(1,2)$ pour $q=x^2+2y^2$ ?",
      "solution": "9."
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "difficulte": 2,
      "contenu": "Matrice de $x^2+4xy+y^2$ ?",
      "solution": "$\\begin{pmatrix}1&2\\\\2&1\\end{pmatrix}$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "difficulte": 2,
      "contenu": "$x^2-y^2$ est-elle définie positive ?",
      "solution": "Non, elle prend la valeur $-1$ en $(0,1)$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "difficulte": 3,
      "contenu": "Valeurs propres de $\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}$ ?",
      "solution": "Le déterminant caractéristique vaut $(2-\\lambda)^2-1$. Les valeurs sont 1 et 3."
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "difficulte": 3,
      "contenu": "Réécrire $2xy$ avec $u=(x+y)/\\sqrt2$, $v=(x-y)/\\sqrt2$.",
      "solution": "$u^2-v^2=2xy$."
    }
  ]
});
