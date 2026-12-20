// Contenu généré depuis contenus/licence12.txt
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "licence12-espaces-euclidiens",
  "niveau": "licence12",
  "theme": "Géométrie",
  "titre": "Projection orthogonale",
  "ordre": 16,
  "prerequis": [
    "premiere-produit-scalaire"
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
      "contenu": "La meilleure approximation d’un vecteur sur une droite est son pied perpendiculaire."
    },
    {
      "type": "definition",
      "titre": "Projection",
      "contenu": "Sur une droite engendrée par $u\\ne0$, $\\operatorname{proj}_u(v)=\\frac{v\\cdot u}{u\\cdot u}u$."
    },
    {
      "type": "theoreme",
      "titre": "Distance minimale",
      "contenu": "La projection est l’unique point de la droite le plus proche de $v$."
    },
    {
      "type": "demonstration",
      "titre": "Justification",
      "contenu": "Écrire $v=p+w$ avec $w$ orthogonal à $u$. Pour tout point $tu$, $\\Vert v-tu\\Vert^2=\\Vert w\\Vert^2+\\Vert p-tu\\Vert^2$."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Calculer les deux produits scalaires\n2. Former le coefficient\n3. Multiplier le vecteur\n4. Vérifier l’orthogonalité"
    },
    {
      "type": "exemple",
      "titre": "$v=(2,3)$, $u=(1,0)$",
      "contenu": "Exemple guidé.",
      "solution": "La projection vaut $(2,0)$."
    },
    {
      "type": "exemple",
      "titre": "$v=(1,0)$, $u=(1,1)$",
      "contenu": "Exemple guidé.",
      "solution": "La projection vaut $(1/2,1/2)$."
    },
    {
      "type": "piege",
      "titre": "Point de vigilance",
      "contenu": "Le vecteur directeur de la droite doit être non nul."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "difficulte": 1,
      "contenu": "Projection de $(3,4)$ sur l’axe horizontal ?",
      "solution": "$(3,0)$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "difficulte": 1,
      "contenu": "Norme de $(0,5)$ ?",
      "solution": "5."
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "difficulte": 2,
      "contenu": "Projection de $(2,0)$ sur $(1,1)$ ?",
      "solution": "$(1,1)$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "difficulte": 2,
      "contenu": "Distance de $(1,2)$ à l’axe horizontal ?",
      "solution": "2."
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "difficulte": 3,
      "contenu": "Projection de $(3,1)$ sur $(1,2)$ ?",
      "solution": "Le coefficient vaut $5/5=1$, donc $(1,2)$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "difficulte": 3,
      "contenu": "Distance de $(3,1)$ à la droite dirigée par $(1,2)$ ?",
      "solution": "La projection est $(1,2)$. Le résidu $(2,-1)$ a norme $\\sqrt5$."
    }
  ]
});
