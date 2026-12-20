// Contenu généré depuis contenus/avance.txt
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "avance-nombres",
  "niveau": "avance",
  "theme": "Arithmétique",
  "titre": "Valuations et factorisation",
  "ordre": 12,
  "prerequis": [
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
      "contenu": "Les exposants des nombres premiers permettent de mesurer la divisibilité d’un entier."
    },
    {
      "type": "definition",
      "titre": "Valuation p-adique",
      "contenu": "Pour un premier $p$ et un entier non nul $n$, $v_p(n)$ est le plus grand $k$ tel que $p^k$ divise $n$."
    },
    {
      "type": "theoreme",
      "titre": "Additivité",
      "contenu": "Pour $a,b$ entiers non nuls, $v_p(ab)=v_p(a)+v_p(b)$."
    },
    {
      "type": "demonstration",
      "titre": "Justification",
      "contenu": "Écrire $a=p^ru$ et $b=p^sv$ avec $p$ ne divisant ni $u$ ni $v$. Le premier $p$ ne divise pas $uv$, donc l’exposant est $r+s$."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Décomposer les facteurs\n2. Additionner les exposants\n3. Contrôler les cas nuls séparément"
    },
    {
      "type": "exemple",
      "titre": "$v_2(24)$",
      "contenu": "Exemple guidé.",
      "solution": "$24=2^3\\times3$, donc 3."
    },
    {
      "type": "exemple",
      "titre": "$v_3(45\\times6)$",
      "contenu": "Exemple guidé.",
      "solution": "Les valuations valent 2 et 1, donc 3."
    },
    {
      "type": "piege",
      "titre": "Point de vigilance",
      "contenu": "La valuation définie ici exclut l’entier nul."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "difficulte": 1,
      "contenu": "$v_2(12)$ ?",
      "solution": "2."
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "difficulte": 1,
      "contenu": "$v_5(100)$ ?",
      "solution": "2."
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "difficulte": 2,
      "contenu": "$v_3(27\\times9)$ ?",
      "solution": "$3+2=5$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "difficulte": 2,
      "contenu": "$v_2(7\\times15)$ ?",
      "solution": "0 car les facteurs sont impairs."
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "difficulte": 3,
      "contenu": "$v_2(48^3)$ ?",
      "solution": "$v_2(48)=4$, donc 12."
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "difficulte": 3,
      "contenu": "$v_5(10! )$ ?",
      "solution": "Compter les multiples de 5 et de 25 donne $2+0=2$."
    }
  ]
});
