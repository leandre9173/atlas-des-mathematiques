const {niveaux,themes,types}=require('../catalogue.js');
function validate(chapters){
  const issues=[],ids=new Set(),orders=new Set();
  for(const c of chapters){
    if(typeof c.id!=='string'||!/^[a-z0-9-]+$/.test(c.id))issues.push('Identifiant invalide');
    if(ids.has(c.id))issues.push('Identifiant en double : '+c.id);
    ids.add(c.id);
    if(!niveaux.some(n=>n.id===c.niveau))issues.push('Niveau inconnu : '+c.id);
    if(!themes.includes(c.theme))issues.push('Thème inconnu : '+c.id);
    if(!Number.isInteger(c.ordre)||c.ordre<0)issues.push('Ordre invalide : '+c.id);
    const order=c.niveau+'/'+c.ordre;
    if(orders.has(order))issues.push('Ordre en double dans le niveau : '+order);
    orders.add(order);
    if(!Array.isArray(c.sections)||!c.sections.length)issues.push('Sections absentes : '+c.id);
    else for(const s of c.sections){
      if(!Object.hasOwn(types,s.type)||typeof s.titre!=='string'||typeof s.contenu!=='string')issues.push('Section invalide : '+c.id);
      if(s.type==='exercice' && (![1,2,3].includes(s.difficulte)||typeof s.solution!=='string'||!s.solution.trim()))issues.push('Exercice invalide : '+c.id);
      if(s.reponseNumerique!==undefined && !Number.isFinite(s.reponseNumerique))issues.push('Réponse numérique invalide : '+c.id);
    }
    if(!Array.isArray(c.prerequis))issues.push('Prérequis invalides : '+c.id);
  }
  const byId=new Map(chapters.map(c=>[c.id,c]));
  function visit(id,stack){
    if(!byId.has(id)){issues.push('Prérequis inconnu : '+id);return}
    if(stack.has(id)){issues.push('Cycle de prérequis : '+id);return}
    const next=new Set(stack);next.add(id);
    const pre=byId.get(id).prerequis;
    if(Array.isArray(pre))for(const p of pre)visit(p,next);
  }
  chapters.forEach(c=>visit(c.id,new Set()));
  return issues;
}
module.exports={validate};
