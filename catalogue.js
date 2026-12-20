// Référentiel partagé par le site et le générateur.
(function(root){
const niveaux = [
  {id:'seconde', nom:'Seconde', couleur:'#3974cf', detail:'Calcul, fonctions et géométrie'},
  {id:'premiere', nom:'Première (spécialité)', couleur:'#7960c5', detail:'Suites, dérivation et probabilités'},
  {id:'terminale', nom:'Terminale (spécialité + maths expertes)', couleur:'#a84683', detail:'Analyse, complexes et lois de probabilité'},
  {id:'licence12', nom:'Prépa / Licence 1-2', couleur:'#137e72', detail:'Analyse, algèbre linéaire et probabilités'},
  {id:'licence3', nom:'Licence 3 / Master', couleur:'#aa6425', detail:'Topologie, Lebesgue et analyse complexe'},
  {id:'avance', nom:'Niveau avancé', couleur:'#54647e', detail:'Géométrie différentielle, nombres et catégories'}
];
const themes = ['Algèbre','Analyse','Géométrie','Probabilités & Statistiques','Arithmétique','Logique'];
const types = {cours:'Cours',definition:'Définition',theoreme:'Théorème',demonstration:'Démonstration',methode:'Méthode',exemple:'Exemple',exercice:'Exercice',piege:'Piège à éviter'};

const api={niveaux,themes,types};
if(typeof module==='object' && module.exports)module.exports=api;else root.AtlasCatalogue=api;
})(typeof window==='object'?window:globalThis);
