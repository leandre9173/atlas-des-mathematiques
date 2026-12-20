// Contenu généré depuis contenus/licence3.txt
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "licence3-fonctionnelle",
  "niveau": "licence3",
  "theme": "Analyse",
  "titre": "Espaces normés et convergence",
  "ordre": 15,
  "prerequis": [
    "licence3-topologie",
    "licence12-espaces-euclidiens"
  ],
  "ressources": [
    "exo7-deux",
    "proofwiki",
    "lean",
    "mit-analyse",
    "bibmath-general"
  ],
  "sections": [
    {
      "type": "cours",
      "titre": "À quoi cela sert-il ?",
      "contenu": "Approcher une fonction entière demande une notion de distance entre fonctions."
    },
    {
      "type": "definition",
      "titre": "Norme uniforme",
      "contenu": "Sur $C([a;b])$, $\\Vert f\\Vert_\\infty=\\max_{x\\in[a;b]}|f(x)|$."
    },
    {
      "type": "theoreme",
      "titre": "Limite uniforme",
      "contenu": "Une limite uniforme de fonctions continues sur un espace métrique est continue."
    },
    {
      "type": "demonstration",
      "titre": "Justification",
      "contenu": "Pour un point $x$, choisir une fonction $f_n$ à moins de $\\varepsilon/3$ de la limite partout. La continuité de $f_n$ contrôle le terme du milieu dans l’inégalité triangulaire."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Borner la différence\n2. Prendre le supremum\n3. Étudier la borne quand $n$ augmente"
    },
    {
      "type": "exemple",
      "titre": "$f_n(x)=x/n$ sur $[0;1]$",
      "contenu": "Exemple guidé.",
      "solution": "La norme vaut $1/n$, donc la convergence vers 0 est uniforme."
    },
    {
      "type": "exemple",
      "titre": "$f_n(x)=x^n$ sur $[0;1]$",
      "contenu": "Exemple guidé.",
      "solution": "La limite ponctuelle vaut 0 pour $x<1$ et 1 en 1. Elle est discontinue, donc la convergence n’est pas uniforme."
    },
    {
      "type": "piege",
      "titre": "Point de vigilance",
      "contenu": "Une convergence ponctuelle ne donne pas une borne uniforme de l’erreur."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "difficulte": 1,
      "contenu": "Norme uniforme de la constante 3 ?",
      "solution": "3."
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "difficulte": 1,
      "contenu": "Norme de $x$ sur $[0;2]$ ?",
      "solution": "2."
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "difficulte": 2,
      "contenu": "$f_n(x)=x^2/n$ sur $[0;1]$ converge-t-elle uniformément ?",
      "solution": "Oui, la norme vaut $1/n$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "difficulte": 2,
      "contenu": "$f_n(x)=x/n$ sur $\\mathbb R$ converge-t-elle uniformément ?",
      "solution": "Non, pour chaque $n$ la différence à 0 est non bornée."
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "difficulte": 3,
      "contenu": "$f_n(x)=x/(n+x)$ sur $[0;1]$, norme ?",
      "solution": "La fonction est croissante, donc le maximum est $1/(n+1)$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "difficulte": 3,
      "contenu": "Montrer que $f_n(x)=\\sin(nx)/n$ converge uniformément vers 0.",
      "solution": "Pour tout $x$, $|f_n(x)|\\leq1/n$, qui tend vers zéro."
    }
  ]
});
