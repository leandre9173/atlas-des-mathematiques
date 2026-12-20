// Fonctions pures partagées par l'atelier et les tests.
(function(root,factory){
  const api=factory();
  if(typeof module==='object' && module.exports)module.exports=api;
  else root.AtlasMaths=api;
})(typeof window==='object'?window:globalThis,()=>{
  const number=n=>Number.isFinite(n)?Number(n.toFixed(8)).toString().replace('.',','):'';
  const tex=n=>number(n).replace(',','{,}');
  function term(a,body){
    if(a===0)return '';
    return (a<0?'-':'')+(Math.abs(a)===1?'':tex(Math.abs(a)))+body;
  }
  function add(left,b){
    if(!b)return left||'0';
    if(!left)return tex(b);
    return left+(b<0?'-':'+')+tex(Math.abs(b));
  }
  function functionTex(a,body,b){return 'f(x)='+add(term(a,body),b)}
  function sequenceTex(kind,u,r){
    if(kind==='arithmetique'){
      const step=term(r,'n');
      if(!step)return 'u_n='+tex(u);
      if(!u)return 'u_n='+step;
      return 'u_n='+tex(u)+(r<0?'-':'+')+(Math.abs(r)===1?'':tex(Math.abs(r)))+'n';
    }
    if(!u || r===1)return 'u_n='+tex(u);
    if(r===0)return 'u_0='+tex(u)+',\\quad u_n=0\\ (n\\geq 1)';
    const power=(r<0?'\\left('+tex(r)+'\\right)':tex(r))+'^n';
    return 'u_n='+term(u,power);
  }
  function value(n){return Number.isFinite(n)?new Intl.NumberFormat('fr-FR',{maximumFractionDigits:4}).format(Math.abs(n)<0.00005?0:n):'indéfinie'}
  return {functionTex,sequenceTex,value};
});
