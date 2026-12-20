// Contenu généré depuis contenus/avance.txt
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  "id": "avance-preuves-lean",
  "niveau": "avance",
  "theme": "Logique",
  "titre": "Formalisation des preuves et Lean",
  "ordre": 18,
  "prerequis": [
    "licence3-logique"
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
      "contenu": "Un assistant de preuve vérifie chaque étape d’un raisonnement à partir de règles explicites."
    },
    {
      "type": "definition",
      "titre": "Proposition et preuve",
      "contenu": "Dans Lean, une proposition est un type de sorte $\\mathrm{Prop}$. Une preuve est un terme de ce type."
    },
    {
      "type": "theoreme",
      "titre": "Modus ponens",
      "contenu": "À partir de $h:P\\to Q$ et $p:P$, l’application $h\\,p$ a le type $Q$."
    },
    {
      "type": "demonstration",
      "titre": "Justification",
      "contenu": "La règle d’élimination de l’implication applique une fonction à un argument du type attendu."
    },
    {
      "type": "methode",
      "titre": "Méthode pas à pas",
      "contenu": "1. Écrire l’énoncé\n2. Identifier les hypothèses\n3. Appliquer les règles\n4. Vérifier le terme de preuve dans Lean"
    },
    {
      "type": "exemple",
      "titre": "Identité de l’implication",
      "contenu": "Exemple guidé.",
      "solution": "Le terme `fun h => h` prouve $P\\to P$."
    },
    {
      "type": "exemple",
      "titre": "Composition",
      "contenu": "Exemple guidé.",
      "solution": "Le terme `fun f g x => g (f x)` compose $P\\to Q$ et $Q\\to R$."
    },
    {
      "type": "piege",
      "titre": "Point de vigilance",
      "contenu": "Un terme contenant une admission ne constitue pas une preuve complète."
    },
    {
      "type": "exercice",
      "titre": "Exercice 1",
      "difficulte": 1,
      "contenu": "Que prouve `fun h => h` ?",
      "solution": "$P\\to P$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 2",
      "difficulte": 1,
      "contenu": "Quel type a `h p` si `h : P → Q` et `p : P` ?",
      "solution": "$Q$."
    },
    {
      "type": "exercice",
      "titre": "Exercice 3",
      "difficulte": 2,
      "contenu": "Comment prouver $P\\land Q\\to P$ ?",
      "solution": "Extraire la première composante, par exemple `fun h => h.1`."
    },
    {
      "type": "exercice",
      "titre": "Exercice 4",
      "difficulte": 2,
      "contenu": "Comment construire $P\\land Q$ à partir de deux preuves ?",
      "solution": "Utiliser le constructeur de paire `⟨p, q⟩`."
    },
    {
      "type": "exercice",
      "titre": "Exercice 5",
      "difficulte": 3,
      "contenu": "Preuve de $(P\\to Q)\\to(Q\\to R)\\to P\\to R$ ?",
      "solution": "`fun f g p => g (f p)`."
    },
    {
      "type": "exercice",
      "titre": "Exercice 6",
      "difficulte": 3,
      "contenu": "Pourquoi `sorry` ne valide-t-il pas une preuve complète ?",
      "solution": "Il introduit un terme admis sans démonstration. Une preuve finale doit éliminer ces admissions."
    }
  ]
});
