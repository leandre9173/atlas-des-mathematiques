// Chapitre original du parcours supérieur Atlas.
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "analyse-contractions",
  "niveau": "licence12",
  "theme": "Analyse",
  "titre": "Théorème du point fixe de Banach",
  "ordre": 41,
  "prerequis": [
    "analyse-cauchy",
    "premiere-variations-derivee"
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
      "contenu": "Une procédure répétée peut approcher une solution stable si chaque étape rapproche suffisamment les points."
    },
    {
      "type": "definition",
      "titre": "Définition",
      "contenu": "Une application $T:E\\to E$ est contractante si $d(Tx,Ty)\\le qd(x,y)$ pour un $q\\in[0,1[$ et tous $x,y$."
    },
    {
      "type": "theoreme",
      "titre": "Résultat essentiel",
      "contenu": "Sur un espace métrique complet non vide, toute contraction admet un unique point fixe. Les itérations convergent vers lui."
    },
    {
      "type": "demonstration",
      "titre": "Idée de la démonstration",
      "contenu": "Les écarts successifs sont bornés par une suite géométrique de raison $q$. Les itérés sont de Cauchy, donc convergent. La continuité de $T$ donne un point fixe et la contraction assure son unicité."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Vérifier que $T$ envoie l’ensemble dans lui-même.\n2. Trouver $q<1$.\n3. Itérer et utiliser la borne d’erreur."
    },
    {
      "type": "exemple",
      "titre": "Exemple corrigé",
      "contenu": "Pour $T(x)=(x+2)/2$ sur $\\mathbb R$, $q=1/2$ et le point fixe est 2."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "contenu": "Résoudre $x=(x+6)/2$ par point fixe.",
      "solution": "L’équation donne $2x=x+6$, donc $x=6$. La constante de contraction vaut $1/2$.",
      "difficulte": 1
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "contenu": "Calculer trois itérations de $T(x)=x/2$ depuis 8.",
      "solution": "Les itérés sont 4, 2 et 1.",
      "difficulte": 1
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "contenu": "La fonction $T(x)=2x$ est-elle contractante sur $\\mathbb R$ ?",
      "solution": "Non. Le rapport des distances vaut 2 pour deux points distincts.",
      "difficulte": 2
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "contenu": "Pour $T(x)=x/3+2$, trouver le point fixe.",
      "solution": "Résoudre $x=x/3+2$ donne $x=3$.",
      "difficulte": 2
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "contenu": "Pourquoi la complétude est-elle utile ?",
      "solution": "Elle garantit que la limite de la suite de Cauchy appartient à l’espace. Sur $]0,1[$, $T(x)=x/2$ n’a pas de point fixe dans l’espace.",
      "difficulte": 3
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "contenu": "Pour $q=1/2$, majorer l’erreur après $n$ itérations si $d(x_1,x_0)=4$.",
      "solution": "La somme géométrique donne $d(x_n,x_*)\\le q^n d(x_1,x_0)/(1-q)=8\\cdot2^{-n}$.",
      "difficulte": 3
    }
  ]
});
