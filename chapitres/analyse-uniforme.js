// Chapitre original du parcours supérieur Atlas.
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "analyse-uniforme",
  "niveau": "licence12",
  "theme": "Analyse",
  "titre": "Convergence uniforme des fonctions",
  "ordre": 34,
  "prerequis": [
    "licence12-suites-series"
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
      "contenu": "Une approximation de fonction est utile si elle est précise sur tout un intervalle, y compris aux points les plus difficiles."
    },
    {
      "type": "definition",
      "titre": "Définition",
      "contenu": "La suite $f_n$ converge uniformément vers $f$ sur $E$ si, pour tout $\\varepsilon>0$, il existe $N$ tel que $|f_n(x)-f(x)|<\\varepsilon$ pour tout $x\\in E$ et $n\\ge N$."
    },
    {
      "type": "theoreme",
      "titre": "Résultat essentiel",
      "contenu": "Une limite uniforme de fonctions continues sur $E$ est continue sur $E$."
    },
    {
      "type": "demonstration",
      "titre": "Idée de la démonstration",
      "contenu": "Fixer $x_0$ et choisir $n$ pour que les deux erreurs $|f-f_n|$ soient inférieures à $\\varepsilon/3$ partout. La continuité de $f_n$ contrôle le terme intermédiaire près de $x_0$."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Identifier la limite ponctuelle.\n2. Majorer l’erreur sur tout l’ensemble.\n3. Vérifier si cette majoration tend vers zéro."
    },
    {
      "type": "exemple",
      "titre": "Exemple corrigé",
      "contenu": "Sur $[0,1]$, $f_n(x)=x/n$ converge uniformément vers zéro car $\\sup|f_n|=1/n$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "contenu": "Étudier $f_n(x)=x^n$ sur $[0,1]$.",
      "solution": "La limite vaut 0 sur $[0,1[$ et 1 en 1. Elle est discontinue, donc la convergence ne peut pas être uniforme.",
      "difficulte": 1
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "contenu": "Étudier $f_n(x)=x^n$ sur $[0,a]$, $0<a<1$.",
      "solution": "La limite est 0 et le supremum de $x^n$ vaut $a^n\\to0$.",
      "difficulte": 1
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "contenu": "Étudier $f_n(x)=\\sin(nx)/n$ sur $\\mathbb R$.",
      "solution": "L’erreur par rapport à 0 est au plus $1/n$, donc la convergence est uniforme.",
      "difficulte": 2
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "contenu": "Calculer la limite uniforme de $f_n(x)=x+1/n$ sur $\\mathbb R$.",
      "solution": "La limite est $x$ et l’écart vaut exactement $1/n$.",
      "difficulte": 2
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "contenu": "Sur $[0,1]$, $f_n(x)=x^n(1-x)$ converge-t-elle uniformément vers 0 ?",
      "solution": "Le maximum est atteint en $n/(n+1)$ et vaut $\\frac{1}{n+1}(\\frac n{n+1})^n\\le1/(n+1)$.",
      "difficulte": 3
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "contenu": "La dérivation commute-t-elle toujours avec une limite uniforme ?",
      "solution": "Non. Par exemple $f_n(x)=\\sqrt{x^2+1/n}$ converge uniformément vers $|x|$ sur $\\mathbb R$, qui n’est pas dérivable en 0.",
      "difficulte": 3
    }
  ]
});
