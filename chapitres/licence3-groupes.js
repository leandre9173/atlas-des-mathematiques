// Contenu généré depuis contenus/licence3.txt
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "licence3-groupes",
  "niveau": "licence3",
  "theme": "Algèbre",
  "titre": "Groupes et morphismes",
  "ordre": 12,
  "prerequis": [
    "licence12-recurrence"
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
      "contenu": "Les symétries d’une figure se composent et forment une structure algébrique."
    },
    {
      "type": "definition",
      "titre": "Groupe",
      "contenu": "Un groupe est un ensemble muni d’une loi associative, d’un neutre et d’un inverse pour chaque élément."
    },
    {
      "type": "theoreme",
      "titre": "Noyau",
      "contenu": "Le noyau d’un morphisme de groupes est un sous-groupe normal du groupe de départ."
    },
    {
      "type": "demonstration",
      "titre": "Justification",
      "contenu": "Si $f$ est un morphisme, $f(xy^{-1})=e$ pour $x,y$ du noyau. Pour $g$ quelconque, $f(gxg^{-1})=e$, donc le noyau est normal."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Vérifier la loi\n2. Identifier le neutre et les inverses\n3. Calculer les images\n4. Résoudre $f(x)=e$"
    },
    {
      "type": "exemple",
      "titre": "$f:\\mathbb Z\\to\\mathbb Z/3\\mathbb Z$",
      "contenu": "Exemple guidé.",
      "solution": "La réduction modulo 3 est un morphisme de groupes additifs, de noyau $3\\mathbb Z$."
    },
    {
      "type": "exemple",
      "titre": "Symétries de carré",
      "contenu": "Exemple guidé.",
      "solution": "Les quatre rotations et quatre réflexions forment un groupe de huit éléments."
    },
    {
      "type": "piege",
      "titre": "Point de vigilance",
      "contenu": "Le noyau dépend du morphisme et de son élément neutre cible."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "difficulte": 1,
      "contenu": "Neutre de $(\\mathbb Z,+)$ ?",
      "solution": "0."
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "difficulte": 1,
      "contenu": "Inverse additif de $-4$ ?",
      "solution": "4."
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "difficulte": 2,
      "contenu": "Noyau de $n\\mapsto 2n$ sur $\\mathbb Z$ ?",
      "solution": "$2n=0$ impose $n=0$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "difficulte": 2,
      "contenu": "Les rotations du cercle commutent-elles ?",
      "solution": "Oui, leurs angles s’additionnent modulo $2\\pi$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "difficulte": 3,
      "contenu": "Montrer que $2\\mathbb Z$ est normal dans $\\mathbb Z$.",
      "solution": "Le groupe additif est abélien, donc $g+x-g=x$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "difficulte": 3,
      "contenu": "Image de $n\\mapsto 2n$ modulo 6 ?",
      "solution": "Les classes obtenues sont 0, 2 et 4. Le noyau est $3\\mathbb Z$."
    }
  ]
});
