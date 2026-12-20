// Contenu généré depuis contenus/avance.txt
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "avance-nombres-premiers",
  "niveau": "avance",
  "theme": "Arithmétique",
  "titre": "Congruences et petit théorème de Fermat",
  "ordre": 20,
  "prerequis": [
    "terminale-congruences",
    "licence12-euclide"
  ],
  "ressources": [
    "exo7-deux",
    "proofwiki",
    "lean",
    "mit-analyse"
  ],
  "sections": [
    {
      "type": "cours",
      "titre": "À quoi cela sert-il ?",
      "contenu": "Les puissances modulo un nombre premier présentent des régularités utiles pour les calculs."
    },
    {
      "type": "definition",
      "titre": "Groupe des unités",
      "contenu": "Les classes inversibles modulo $m$ sont celles des entiers premiers avec $m$."
    },
    {
      "type": "theoreme",
      "titre": "Petit théorème de Fermat",
      "contenu": "Si $p$ est premier et $p$ ne divise pas $a$, alors $a^{p-1}\\equiv1\\pmod p$."
    },
    {
      "type": "demonstration",
      "titre": "Justification",
      "contenu": "La multiplication par $a$ permute les classes non nulles modulo $p$. Multiplier ces classes puis simplifier donne le résultat."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Vérifier que le module est premier\n2. Réduire la base\n3. Réduire l’exposant modulo $p-1$\n4. Calculer le reste"
    },
    {
      "type": "exemple",
      "titre": "$2^6$ modulo 7",
      "contenu": "Exemple guidé.",
      "solution": "Fermat donne le reste 1."
    },
    {
      "type": "exemple",
      "titre": "$3^9$ modulo 5",
      "contenu": "Exemple guidé.",
      "solution": "$9\\equiv1\\pmod4$, donc le reste est 3."
    },
    {
      "type": "piege",
      "titre": "Point de vigilance",
      "contenu": "Le petit théorème de Fermat exige que le premier ne divise pas la base."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "difficulte": 1,
      "contenu": "$4^4$ modulo 5 ?",
      "solution": "1."
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "difficulte": 1,
      "contenu": "$2^3$ modulo 3 ?",
      "solution": "2."
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "difficulte": 2,
      "contenu": "$2^{10}$ modulo 7 ?",
      "solution": "$10\\equiv4\\pmod6$, et $2^4\\equiv2\\pmod7$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "difficulte": 2,
      "contenu": "Inverse de 3 modulo 7 ?",
      "solution": "5 car $3\\times5=15\\equiv1$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "difficulte": 3,
      "contenu": "$5^{100}$ modulo 11 ?",
      "solution": "Fermat donne $5^{10}\\equiv1$, donc le reste est 1."
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "difficulte": 3,
      "contenu": "$7^{202}$ modulo 13 ?",
      "solution": "$202\\equiv10\\pmod{12}$. $7^2\\equiv10$, $7^4\\equiv9$, $7^8\\equiv3$, donc $7^{10}\\equiv4$."
    }
  ]
});
