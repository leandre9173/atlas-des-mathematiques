// Contenu généré depuis contenus/premiere.txt
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "premiere-variables",
  "niveau": "premiere",
  "theme": "Probabilités & Statistiques",
  "titre": "Variables aléatoires et espérance",
  "ordre": 16,
  "prerequis": [
    "premiere-conditionnelles",
    "seconde-statistiques"
  ],
  "ressources": [
    "bo",
    "eduscol",
    "sesamath",
    "bibmath-general"
  ],
  "sections": [
    {
      "type": "cours",
      "titre": "À quoi cela sert-il ?",
      "contenu": "Un jeu associe un gain numérique à chaque issue. L’espérance décrit le gain moyen théorique."
    },
    {
      "type": "definition",
      "titre": "Espérance finie",
      "contenu": "Si $X$ prend les valeurs $x_i$ de probabilités $p_i$, $E(X)=\\sum_i x_ip_i$."
    },
    {
      "type": "theoreme",
      "titre": "Linéarité",
      "contenu": "Pour des variables à valeurs finies, $E(aX+b)=aE(X)+b$."
    },
    {
      "type": "demonstration",
      "titre": "Justification",
      "contenu": "Sommer $(ax_i+b)p_i$ donne $a\\sum_i x_ip_i+b\\sum_i p_i$. La dernière somme vaut 1."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Lister les valeurs\n2. Vérifier que les probabilités totalisent 1\n3. Calculer la somme pondérée"
    },
    {
      "type": "exemple",
      "titre": "Gain 0 ou 10 avec probabilités 0,7 et 0,3",
      "contenu": "Exemple guidé.",
      "solution": "L’espérance vaut $0+3=3$."
    },
    {
      "type": "exemple",
      "titre": "Mise de 2 et gain brut moyen de 3",
      "contenu": "Exemple guidé.",
      "solution": "Le gain net moyen vaut 1."
    },
    {
      "type": "piege",
      "titre": "Point de vigilance",
      "contenu": "L’espérance peut être une valeur que la variable ne prend jamais."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "difficulte": 1,
      "contenu": "$X=4$ avec certitude. Espérance ?",
      "solution": "4."
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "difficulte": 1,
      "contenu": "Valeurs 0 et 2 équiprobables ?",
      "solution": "1."
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "difficulte": 2,
      "contenu": "Valeurs 1 et 5 de probabilités 0,75 et 0,25 ?",
      "solution": "$0{,}75+1{,}25=2$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "difficulte": 2,
      "contenu": "Si $E(X)=3$, calculer $E(2X-1)$.",
      "solution": "$6-1=5$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "difficulte": 3,
      "contenu": "Gain net 8 avec probabilité 1/4, perte de 2 sinon. Espérance ?",
      "solution": "$8/4-6/4=1/2$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "difficulte": 3,
      "contenu": "Une variable vaut $-1,0,2$ avec probabilités $p,1-2p,p$. Pour quelles valeurs est-elle valide et quelle est son espérance ?",
      "solution": "$0\\leq p\\leq1/2$. L’espérance vaut $-p+2p=p$."
    }
  ]
});
