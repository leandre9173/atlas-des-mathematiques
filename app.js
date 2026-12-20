  (() => {
    'use strict';
    const {niveaux,themes,types}=window.AtlasCatalogue;
    const apprentissage=window.AtlasApprentissage;
    let stopSession=()=>{};
    const app = document.getElementById('app');
    const chapitres = [...window.CHAPITRES].sort((a,b) => niveaux.findIndex(n=>n.id===a.niveau)-niveaux.findIndex(n=>n.id===b.niveau) || a.ordre-b.ordre);
    const storage = {
      read(key,fallback){try{return JSON.parse(localStorage.getItem(key)) ?? fallback}catch{return fallback}},
      write(key,value){try{localStorage.setItem(key,JSON.stringify(value));return true}catch{const notice=document.getElementById('storageNotice');if(notice)notice.hidden=false;return false}}
    };
    const saved = storage.read('atlas-progression',[]);
    const compris = new Set(Array.isArray(saved) ? saved : []);
    const themeButton = document.getElementById('themeButton');
    const skipLink=document.getElementById('skipLink');
    if(skipLink)skipLink.onclick=e=>{e.preventDefault();app.focus();app.scrollIntoView()};
    function setTheme(theme){document.documentElement.dataset.theme=theme;themeButton.textContent=theme==='dark'?'Mode clair':'Mode sombre';const meta=document.querySelector('meta[name="theme-color"]');if(meta)meta.content=theme==='dark'?'#111827':'#f6f7fb';storage.write('atlas-theme',theme)}
    setTheme(document.documentElement.dataset.theme==='dark'?'dark':'light');
    themeButton.onclick=()=>setTheme(document.documentElement.dataset.theme==='dark'?'light':'dark');
    function el(tag,cls,txt){const node=document.createElement(tag);if(cls)node.className=cls;if(txt!==undefined)node.textContent=txt;return node}
    function link(label,route,cls=''){const a=el('a',cls,label);a.href='#/'+route;return a}
    function button(label,fn,cls=''){const b=el('button',cls,label);b.type='button';b.onclick=fn;return b}
    function appendInline(parent, tokens){
      for(const token of tokens){
        if(token.type==='text'){
          token.text.split('\n').forEach((line,i)=>{if(i)parent.append(document.createElement('br'));parent.append(document.createTextNode(line))});
        }else if(token.type==='strong'){
          const strong=el('strong');appendInline(strong,token.children);parent.append(strong);
        }else if(token.type==='code'){
          parent.append(el('code','',token.text));
        }else if(token.type==='math'){
          const span=el(token.display?'div':'span',token.display?'math-display':'math-inline');
          span.dataset.tex=token.text;span.dataset.display=String(token.display);
          span.textContent=(token.display?'$$':'$')+token.text+(token.display?'$$':'$');parent.append(span);
        }
      }
    }
    function mathText(value){
      const box=el('div','math-text');
      for(const block of window.AtlasFormat.blocks(value)){
        if(block.type==='paragraph'){const p=el('p');appendInline(p,block.children);box.append(p)}
        else if(block.type==='ul'||block.type==='ol'){
          const list=el(block.type);if(block.type==='ol')list.start=block.start;
          block.items.forEach(item=>{const li=el('li');appendInline(li,item);list.append(li)});box.append(list);
        }else if(block.type==='table'){
          const wrap=el('div','table-scroll'),table=el('table'),head=el('thead'),row=el('tr'),body=el('tbody');
          block.head.forEach(cell=>{const th=el('th');th.scope='col';appendInline(th,window.AtlasFormat.inline(cell));row.append(th)});
          head.append(row);
          block.rows.forEach(cells=>{const tr=el('tr');cells.forEach(cell=>{const td=el('td');appendInline(td,window.AtlasFormat.inline(cell));tr.append(td)});body.append(tr)});
          table.append(head,body);wrap.append(table);box.append(wrap);
        }
      }
      renderMath(box);return box;
    }
    function renderMath(root){if(!window.katex)return;root.querySelectorAll('[data-tex]').forEach(n=>{try{window.katex.render(n.dataset.tex,n,{displayMode:n.dataset.display==='true',throwOnError:false,trust:false})}catch{}})}
    window.mathReady=()=>renderMath(document);
    function niveauDe(id){return niveaux.find(n=>n.id===id)}
    function parNiveau(id){return chapitres.filter(c=>c.niveau===id)}
    function progress(n){const all=parNiveau(n.id), done=all.filter(c=>compris.has(c.id)).length;return {total:all.length,done,pct:all.length?Math.round(done/all.length*100):0}}
    function progressBar(n){const p=progress(n),wrap=el('div');const row=el('div','row small muted');row.append(el('span','',`${p.done} / ${p.total} chapitre${p.total!==1?'s':''} compris`),el('span','',`${p.pct} %`));const track=el('div','track');track.setAttribute('role','progressbar');track.setAttribute('aria-label','Progression');track.setAttribute('aria-valuenow',p.pct);track.setAttribute('aria-valuemin','0');track.setAttribute('aria-valuemax','100');const fill=el('div','fill');fill.style.width=p.pct+'%';track.append(fill);wrap.append(row,track);return wrap}
    function title(kicker,heading,desc){const h=el('div','section-head');h.append(el('div','eyebrow',kicker),el('h1','page-title',heading));if(desc)h.append(el('p','muted',desc));return h}
    function profil(){const p=storage.read('atlas-profil','');return niveauDe(p)?p:''}
    function levelSelect(value,all=false){
      const select=el('select');select.setAttribute('aria-label','Choisir un niveau');
      if(all){const o=el('option','','Tous les niveaux');o.value='';select.append(o)}
      for(const n of niveaux){const o=el('option','',n.nom);o.value=n.id;select.append(o)}
      select.value=value;return select;
    }
    function home(){
      if(!storage.read('atlas-bienvenue-v1',false)){
        const welcome=el('section','card welcome-level');
        welcome.setAttribute('aria-label','Bienvenue sur Atlas');
        welcome.append(el('div','eyebrow','Première visite'),el('h2','','Quel est votre niveau ?'),
          el('p','muted','Choisissez votre niveau de travail pour retrouver facilement vos cours. Vous pourrez le changer à tout moment. Vous pouvez aussi passer cette étape.'));
        const select=levelSelect(profil(),true);
        const actions=el('div','info-links');
        const save=button('Enregistrer mon niveau',()=>{
          if(!niveauDe(select.value)){select.focus();return}
          storage.write('atlas-profil',select.value);storage.write('atlas-bienvenue-v1',true);route();
        },'button primary');
        const skip=button('Passer cette étape',()=>{storage.write('atlas-bienvenue-v1',true);route()},'button');
        actions.append(select,save,skip);welcome.append(actions);app.append(welcome);
      }
      const hero=el('section','hero home-hero');hero.append(el('div','eyebrow','Parcours de formation'),el('h1','','Les mathématiques, du lycée à la recherche.'),el('p','muted','Explorez les niveaux, étudiez les cours et entraînez-vous à votre rythme.'));
      hero.append(notionForm('home'));
      const ideas=el('div','search-ideas');ideas.append(el('span','muted small','Exemples de recherche'));
      for(const q of ['Dérivation','Probabilités conditionnelles','Espaces vectoriels','Intégration de Lebesgue'])
        ideas.append(link(q,'recherche/'+encodeURIComponent(q),'search-chip'));
      hero.append(ideas);app.append(hero);
      const start=el('section','card start-guide');start.append(el('h2','','Par où commencer ?'),el('p','muted','Choisissez votre objectif pour trouver rapidement la bonne page.'));
      const choices=el('div','start-choices');
      for(const [label,desc,route] of [
        ['Apprendre un cours','Choisir une classe et un chapitre.','niveaux'],
        ['Faire des exercices','S’entraîner et consulter les corrections.','entrainement'],
        ['Réviser rapidement','Retourner des fiches et revoir les notions.','revision'],
        ['Comprendre le site','Découvrir les boutons et les parcours.','aide']
      ]){const a=link('',route,'start-choice');a.append(el('strong','',label),el('span','muted small',desc));choices.append(a)}
      start.append(choices);app.append(start);
      app.append(controlesConseilles());
      const tools=el('section','card learning-tools'),label=el('label','','Mon niveau de travail '),select=levelSelect(profil(),true);
      const auto=link('Automatismes · réponses courtes','automatismes/'+(['seconde','premiere','terminale'].includes(profil())?profil():'premiere'),'button');
      const resume=link('Explorer mon niveau','niveau/'+(profil()||'seconde'),'button');resume.hidden=!profil();
      const program=link('Programme lycée','programme/'+(['seconde','premiere','terminale'].includes(profil())?profil():'seconde'),'button');
      select.onchange=()=>{storage.write('atlas-profil',select.value);auto.href='#/automatismes/'+(['seconde','premiere','terminale'].includes(select.value)?select.value:'premiere');
        resume.href='#/niveau/'+(select.value||'seconde');resume.hidden=!select.value;
        program.href='#/programme/'+(['seconde','premiere','terminale'].includes(select.value)?select.value:'seconde')};label.append(select);
      tools.append(label,auto,
        link('Révisions du jour','revisions-du-jour','button'),program,resume,
        link('Repères de couverture','couverture','button'),
        link('Évaluations et moyenne','evaluations','button'));
      app.append(tools);
      const last=chapitres.find(c=>c.id===storage.read('atlas-dernier',null));
      if(last)app.append(link('Reprendre · '+last.titre,'chapitre/'+encodeURIComponent(last.id),'button primary bottom'));
      const grid=el('div','grid');niveaux.forEach((n,i)=>{const card=el('section','card level');card.style.setProperty('--level',n.couleur);card.append(el('div','number',`NIVEAU ${String(i+1).padStart(2,'0')}`),el('h2','',n.nom),el('p','muted small',n.detail),progressBar(n));if(!parNiveau(n.id).length)card.append(el('span','pill','Bientôt disponible'));card.append(link('Explorer ce niveau →','niveau/'+n.id,'button'));grid.append(card)});app.append(grid,link('Gérer ma progression','progression','button bottom'));
    }
    function levelsPage(){
      app.append(link('← Accueil','','crumb'),title('Parcours','Choisir mon niveau','Sélectionnez votre classe ou votre niveau d’études.'));
      const grid=el('div','grid');
      for(const n of niveaux){const card=el('section','card level');card.style.setProperty('--level',n.couleur);
        card.append(el('h2','',n.nom),el('p','muted',n.detail),progressBar(n),link('Voir les chapitres','niveau/'+n.id,'button'));grid.append(card)}
      app.append(grid);
    }
    function helpPage(){
      app.append(link('← Accueil','','crumb'),title('Guide pratique','Bien utiliser l’Atlas','Suivez ces étapes pour apprendre, vous entraîner et retrouver votre travail.'));
      const steps=[
        ['1. Choisir un niveau','Ouvrez une classe, puis un thème et un chapitre. Les prérequis vous indiquent ce qu’il peut être utile de revoir.','Choisir mon niveau','niveaux'],
        ['2. Lire et pratiquer','Lisez le cours et les exemples. Dans un exercice, essayez de répondre avant d’afficher les indices ou la solution. Utilisez « J’ai compris » pour enregistrer le chapitre.','Explorer les cours','niveaux'],
        ['3. Réviser','Retournez les fiches de définitions et de théorèmes. Les révisions du jour vous proposent aussi les fiches arrivées à échéance.','Révisions du jour','revisions-du-jour'],
        ['4. S’entraîner','Choisissez un niveau pour les exercices ou les automatismes. Au lycée, le programme propose aussi des diagnostics par thème.','Ouvrir l’entraînement','entrainement'],
        ['5. Retrouver son travail','La progression est conservée dans ce navigateur. Exportez-la depuis Ma progression pour la transférer sur un autre appareil.','Ma progression','progression']
      ];
      const list=el('div','guide-steps');for(const [heading,desc,label,route] of steps){const card=el('section','card');card.append(el('h2','',heading),el('p','muted',desc),link(label,route,'button'));list.append(card)}
      app.append(list,el('h2','section-head','Les boutons utiles'));
      const tips=el('div','card');tips.append(el('p','','Recherche : saisissez un mot comme « dérivation » pour trouver un chapitre. Sur ordinateur, la touche / ouvre la recherche.'),
        el('p','','Outils : retrouvez le programme, les fiches, les ateliers graphiques et les ressources.'),
        el('p','','Mode sombre : change l’apparence de la page. Sur mobile, la barre du bas permet de revenir rapidement aux pages principales.'));
      app.append(tips,link('Explication pas à pas','aide-methode','button'),link('Évaluations et moyenne','evaluations','button'),link('Programme lycée','programme','button'),link('Ouvrir la recherche','recherche','button'));
    }
    function chapterCard(c){const a=link('', 'chapitre/'+encodeURIComponent(c.id),'card chapter-link');const row=el('div','row');row.append(el('span','pill',c.theme));if(compris.has(c.id))row.append(el('span','small muted','✓ Compris'));a.append(row,el('h3','',c.titre));return a}
    function levelPage(id){
      const n=niveauDe(id);if(!n)return missing();
      app.append(link('← Accueil','','crumb'),title('Niveau',n.nom,n.detail),progressBar(n));
      const list=parNiveau(id);
      if(!list.length){app.append(el('p','empty','Bientôt disponible. Les chapitres de ce niveau sont en préparation.'));return}
      app.append(link('Réviser ce niveau','revision/'+id,'button'));
      if(window.AtlasProgramme?.niveaux.some(x=>x.id===id))app.append(link('Voir le parcours du programme','programme/'+id,'button'));
      themes.forEach(t=>{
        const group=list.filter(c=>c.theme===t);if(!group.length)return;
        app.append(el('h2','section-head',t));const box=el('div','list');
        group.forEach(c=>box.append(chapterCard(c)));app.append(box);
      });
    }
    function programmePage(id){
      const programme=window.AtlasProgramme;
      if(!programme)return missing();
      const selected=programme.niveaux.find(n=>n.id===(id||profil()))||programme.niveaux[0];
      app.append(title('Lycée','Parcours du programme','Retrouvez les notions par classe et ouvrez les chapitres associés. Cette carte est un guide de travail. Les textes officiels restent la référence.'));
      const select=el('select');select.setAttribute('aria-label','Classe du programme');
      for(const n of programme.niveaux){const option=el('option','',n.nom);option.value=n.id;select.append(option)}
      select.value=selected.id;select.onchange=()=>{location.hash='#/programme/'+select.value};
      const box=el('section','card section-head');box.append(el('h2','',selected.nom),el('p','muted',selected.version));
      for(const [label,url] of selected.sources){
        const a=el('a','button',label+' ↗');a.href=url;a.target='_blank';a.rel='noopener noreferrer';box.append(a);
      }
      app.append(select,box,link('Tester mes connaissances · 6 questions','diagnostic/'+selected.id,'button'),
        link('Diagnostic par thème','diagnostic-theme/'+selected.id,'button'),link('Repères de couverture','couverture','button'));
      for(const [level,topic,...ids] of programme.parcours.filter(p=>p[0]===selected.id)){
        const card=el('section','card section-head'),items=el('div','list');
        card.append(el('h2','',topic));
        for(const cid of ids){const c=chapitres.find(x=>x.id===cid);if(c)items.append(chapterCard(c))}
        card.append(items);app.append(card);
      }
      app.append(el('p','muted','Les chapitres d’approfondissement et d’option peuvent dépasser les attendus de la spécialité.'));
    }
    function diagnosticPage(id){
      const programme=window.AtlasProgramme;
      const niveau=programme?.niveaux.find(n=>n.id===id);
      const questions=programme?.diagnostics[id];
      if(!niveau||!questions)return missing();
      app.append(link('← Programme lycée','programme/'+id,'crumb'),title('Entraînement', 'Diagnostic · '+niveau.nom,'Six questions pour repérer les notions à revoir. Le résultat ne modifie pas votre progression.'));
      const panel=el('section','card diagnostic');app.append(panel);
      let index=0,score=0;
      function paint(){
        panel.replaceChildren();
        if(index===questions.length){
          panel.append(el('h2','','Résultat · '+score+' / '+questions.length),el('p','muted','Reprenez les chapitres proposés après chaque réponse pour consolider les notions.'));
          panel.append(button('Recommencer',()=>{index=0;score=0;paint()},'primary'),link('Retour au programme','programme/'+id,'button'));
          return;
        }
        const [question,choices,correct,explanation,chapter]=questions[index];
        panel.append(el('p','eyebrow','Question '+(index+1)+' / '+questions.length),mathText(question));
        const answers=el('div','diagnostic-choices'),feedback=el('div','solution');feedback.hidden=true;feedback.setAttribute('role','status');
        const controls=[];
        choices.forEach((choice,i)=>{
          const b=button('',()=>{
            if(i===correct)score++;
            controls.forEach(c=>c.disabled=true);
            b.className='answer-selected';
            feedback.hidden=false;
            feedback.append(el('strong','',i===correct?'Bonne réponse':'Réponse à revoir'),mathText(explanation),link('Étudier le chapitre associé','chapitre/'+chapter,'button'));
            feedback.append(button(index===questions.length-1?'Voir le résultat':'Question suivante',()=>{index++;paint()},'primary'));
            feedback.scrollIntoView({block:'nearest'});
          });
          appendInline(b,window.AtlasFormat.inline(choice));renderMath(b);controls.push(b);answers.append(b);
        });
        panel.append(answers,feedback);
      }
      paint();
    }
    const revisionKey='atlas-revisions-v2';
    const reviewItems=chapitres.flatMap(c=>c.sections.map((s,i)=>({c,s,i,key:c.id+'/'+i}))
      .filter(x=>['definition','theoreme','exercice'].includes(x.s.type)));
    const reviewKeys=new Set(reviewItems.map(x=>x.key));
    function reviewRecords(){return apprentissage.records(storage.read(revisionKey,{}),reviewKeys)}
    function rateReview(key,result,hints=0,competence=''){
      const records=reviewRecords();records[key]=apprentissage.planifier(records[key],result,hints,Date.now(),competence);
      storage.write(revisionKey,records);return records[key];
    }
    function reviewButtons(key,hints=()=>0,after=()=>{}){
      const box=el('div','review-actions'),status=el('p','muted small');status.setAttribute('role','status');
      box.append(el('p','small','Comment s’est passée votre réponse ?'));
      const label=el('label','small','Compétence travaillée · facultatif '),select=el('select');
      const none=el('option','','À préciser');none.value='';select.append(none);
      for(const name of apprentissage.competences){const o=el('option','',name);o.value=name;select.append(o)}
      select.value=reviewRecords()[key]?.competence||'';label.append(select);box.append(label);
      for(const [result,label] of [['seul','Réussi seul'],['indices','Avec indices'],['difficile','Pas encore réussi']]){
        box.append(button(label,()=>{
          const record=rateReview(key,result,hints(),select.value);
          status.textContent='Prochaine révision prévue le '+new Date(record.prochaine).toLocaleDateString('fr-FR')+'.';
          after(record);
        }));
      }
      box.append(status);return box;
    }
    function revisionJour(){
      app.append(title('Mémoire','Révisions du jour','Les cartes reviennent selon votre auto-évaluation. Les dates restent sur cet appareil.'));
      const level=levelSelect(profil(),true),panel=el('section','card section-head');
      app.append(level,panel);
      let mode='dues',queue=[],index=0;
      function prepare(){
        const records=reviewRecords(),now=Date.now();
        const pool=reviewItems.filter(x=>!level.value||x.c.niveau===level.value);
        queue=mode==='dues'?pool.filter(x=>records[x.key]&&records[x.key].prochaine<=now)
          .sort((a,b)=>records[a.key].prochaine-records[b.key].prochaine):[...pool];
        if(mode==='mixte'){
          for(let i=queue.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[queue[i],queue[j]]=[queue[j],queue[i]]}
          queue=queue.slice(0,12);
        }
        index=0;paint();
      }
      function paint(){
        panel.replaceChildren();
        panel.append(button('Cartes arrivées à échéance',()=>{mode='dues';prepare()}),
          button('Révision mixte · 12 cartes',()=>{mode='mixte';prepare()}));
        if(index>=queue.length){
          panel.append(el('p','muted',queue.length?'Séance terminée.':'Aucune carte à échéance pour ce niveau.'),
            link('Explorer les cours','niveau/'+(level.value||'seconde'),'button'));return;
        }
        const item=queue[index],card=el('article','card section-head'),answer=el('div','solution');answer.hidden=true;
        card.append(el('p','eyebrow','Carte '+(index+1)+' / '+queue.length),el('h2','',item.s.titre));
        if(item.s.type==='exercice')card.append(mathText(item.s.contenu));
        else card.append(el('p','muted','Formulez la définition ou le résultat de mémoire.'));
        answer.append(mathText(item.s.type==='exercice'?item.s.solution:item.s.contenu),
          reviewButtons(item.key,()=>0,()=>{index++;paint()}));
        const reveal=button('Afficher la réponse',()=>{answer.hidden=!answer.hidden;reveal.textContent=answer.hidden?'Afficher la réponse':'Masquer la réponse'});
        card.append(reveal,answer,link('Ouvrir le chapitre','chapitre/'+item.c.id+'/'+item.i,'button'));panel.append(card);
      }
      level.onchange=prepare;prepare();
    }
    function couverturePage(){
      app.append(title('Programme lycée','Repères de couverture','Les codes identifient les repères internes du site. Les chapitres et exercices associés constituent une aide à la relecture du programme.'));
      const levels=window.AtlasProgramme.niveaux,select=el('select');select.setAttribute('aria-label','Classe à examiner');
      for(const n of levels){const o=el('option','',n.nom);o.value=n.id;select.append(o)}
      select.value=levels.some(n=>n.id===profil())?profil():levels[0].id;
      const list=el('div','section-head');app.append(select,list);
      function paint(){
        list.replaceChildren();const reps=window.AtlasProgramme.reperes.filter(r=>r.niveau===select.value);
        for(const r of reps){
          const card=el('section','card section-head'),courses=r.chapitres.map(id=>chapitres.find(c=>c.id===id)).filter(Boolean);
          const count=courses.reduce((n,c)=>n+c.sections.filter(s=>s.type==='exercice').length,0);
          card.append(el('p','eyebrow',r.id+(r.option?' · Option':'')),el('h2','',r.libelle),
            el('p','muted',courses.length+' chapitre(s), '+count+' exercice(s) dans ces chapitres.'));
          for(const c of courses)card.append(link(c.titre,'chapitre/'+c.id,'button'));
          list.append(card);
        }
        list.append(el('p','muted','Le nombre porte sur les chapitres associés. Chaque capacité du Bulletin officiel demande une vérification pédagogique individuelle.'),
          link('Consulter le parcours et les textes officiels','programme/'+select.value,'button'));
      }
      select.onchange=paint;paint();
    }
    function diagnosticThemePage(level,theme){
      const levels=['seconde','premiere','terminale'],id=levels.includes(level)?level:'premiere';
      const themes=apprentissage.themesNiveau(id);
      app.append(title('Diagnostic','Diagnostic par thème · '+niveauDe(id).nom,'Six réponses courtes pour repérer les notions à retravailler.'));
      const nav=el('div','info-links'),select=el('select');select.setAttribute('aria-label','Classe du diagnostic');
      for(const l of levels){const o=el('option','',niveauDe(l).nom);o.value=l;select.append(o)}
      select.value=id;select.onchange=()=>{location.hash='#/diagnostic-theme/'+select.value};
      app.append(select,nav);
      for(const t of themes)nav.append(link(t,'diagnostic-theme/'+id+'/'+encodeURIComponent(t),'button'));
      if(!theme)return;
      if(!themes.includes(theme)){app.append(el('p','empty','Thème inconnu.'));return}
      let questions=apprentissage.tirerTheme(id,theme);
      const panel=el('section','card section-head'),missed=[];
      let index=0,score=0;app.append(panel);
      function paint(){
        panel.replaceChildren();
        if(index===questions.length){
          panel.append(el('h2','','Résultat · '+score+' / '+questions.length));
          for(const chapter of [...new Set(missed)]){
            const c=chapitres.find(x=>x.id===chapter);if(!c)continue;
            panel.append(link('Revoir · '+c.titre,'chapitre/'+chapter,'button'));
            for(const p of (c.prerequis||[]).slice(0,1)){
              const pre=chapitres.find(x=>x.id===p);if(pre)panel.append(link('Prérequis · '+pre.titre,'chapitre/'+p,'button'));
            }
          }
          panel.append(button('Recommencer',()=>{questions=apprentissage.tirerTheme(id,theme);index=0;score=0;missed.length=0;paint()},'button'),
            link('Choisir un thème','diagnostic-theme/'+id,'button'));return;
        }
        const q=questions[index];panel.append(el('p','eyebrow','Question '+(index+1)+' / '+questions.length),mathText(q.question));
        const form=el('form','answer-form'),label=el('label','','Votre réponse '),input=el('input');input.type='text';label.append(input);
        const submit=el('button','primary','Vérifier');submit.type='submit';form.append(label,submit);
        const feedback=el('div','solution');feedback.hidden=true;feedback.setAttribute('role','status');
        form.onsubmit=e=>{
          e.preventDefault();if(input.disabled)return;
          if(apprentissage.nombre(input.value)===null){feedback.hidden=false;feedback.textContent='Saisissez un nombre, une fraction ou un pourcentage.';return}
          const ok=apprentissage.correct(input.value,q.reponse,0.0001);if(ok)score++;else missed.push(q.chapitre);
          input.disabled=true;submit.disabled=true;feedback.hidden=false;
          feedback.replaceChildren(el('strong','',ok?'Bonne réponse':'À revoir'),mathText(q.solution),
            el('p','','Résultat · '+window.AtlasMaths.value(q.reponse)),link('Voir le cours associé','chapitre/'+q.chapitre,'button'),
            button('Question suivante',()=>{index++;paint()},'primary'));
        };
        panel.append(form,feedback);
      }
      paint();
    }
    function automatismesPage(initial){
      const levels=['seconde','premiere','terminale'],selected=levels.includes(initial)?initial:levels.includes(profil())?profil():'premiere';
      app.append(title('Pratique','Automatismes','Répondez au clavier avec un nombre, une fraction ou un pourcentage. Les réponses approchées sont acceptées à 0,0001 près.'));
      const level=el('select');level.setAttribute('aria-label','Classe des automatismes');
      for(const id of levels){const o=el('option','',niveauDe(id).nom);o.value=id;level.append(o)}level.value=selected;
      const panel=el('section','card section-head');app.append(level,panel);
      function setup(){
        stopSession();stopSession=()=>{};
        panel.replaceChildren(el('h2','','Choisir une séance'),el('p','muted','Dix questions générées. Le mode chronométré propose un entraînement de dix minutes avec correction finale.'));
        panel.append(button('Entraînement libre',()=>start(false),'primary'),button('Séance chronométrée',()=>start(true)),
          link('Créer une fiche à imprimer','feuille/'+level.value+'/'+Math.floor(Math.random()*1000000),'button'));
      }
      function start(timed){
        stopSession();
        const questions=apprentissage.tirer(level.value,10),answers=[],deadline=Date.now()+600000;
        let index=0,score=0,timer=null,finished=false;
        const clock=el('p','muted');clock.setAttribute('role','timer');
        function stop(){if(timer!==null){clearInterval(timer);timer=null}}
        stopSession=stop;
        function finish(){
          if(finished)return;finished=true;stop();panel.replaceChildren(el('h2','','Résultat · '+score+' / '+questions.length));
          questions.forEach((q,i)=>{
            const card=el('article','card section-head');
            card.append(mathText(q.question),el('p','muted','Votre réponse · '+(answers[i]||'Sans réponse')),
              el('p','',apprentissage.correct(answers[i],q.reponse,0.0001)?'Correct':'À revoir'),
              mathText(q.solution),el('p','','Résultat · '+window.AtlasMaths.value(q.reponse)));
            panel.append(card);
          });
          panel.append(button('Nouvelle séance',setup,'primary'));
        }
        function tick(){
          const seconds=Math.max(0,Math.ceil((deadline-Date.now())/1000));
          clock.textContent='Temps restant · '+Math.floor(seconds/60)+' min '+String(seconds%60).padStart(2,'0')+' s';
          if(!seconds)finish();
        }
        function paint(){
          if(index>=questions.length){finish();return}
          const q=questions[index];panel.replaceChildren(el('p','eyebrow','Question '+(index+1)+' / '+questions.length));
          if(timed)panel.append(clock);
          panel.append(mathText(q.question));
          const form=el('form','answer-form'),label=el('label','','Votre réponse '),input=el('input');input.type='text';input.required=true;
          input.placeholder='Exemple · 1/2 ou 50 %';label.append(input);
          const submit=el('button','primary',timed?'Valider et continuer':'Vérifier');submit.type='submit';form.append(label,submit);
          const feedback=el('div','solution');feedback.hidden=true;feedback.setAttribute('role','status');
          function record(value){
            answers[index]=value;
            if(apprentissage.correct(value,q.reponse,0.0001))score++;
          }
          form.onsubmit=e=>{
            e.preventDefault();if(input.disabled)return;
            if(apprentissage.nombre(input.value)===null){feedback.hidden=false;feedback.textContent='Saisissez un nombre, une fraction ou un pourcentage valide.';return}
            record(input.value.trim());
            if(timed){index++;paint();return}
            input.disabled=true;submit.disabled=true;feedback.hidden=false;
            feedback.replaceChildren(el('strong','',apprentissage.correct(input.value,q.reponse,0.0001)?'Bonne réponse':'Réponse à revoir'),
              mathText(q.solution),el('p','','Résultat · '+window.AtlasMaths.value(q.reponse)),
              button('Question suivante',()=>{index++;paint()}));
          };
          panel.append(form,feedback);
          if(timed)panel.append(button('Passer cette question',()=>{record('');index++;paint()}));
          input.focus();
        }
        if(timed){timer=setInterval(tick,1000);tick()}paint();
      }
      level.onchange=setup;setup();
    }
    function feuillePage(level,seed){
      if(!['seconde','premiere','terminale'].includes(level)||!/^[0-9]{1,9}$/.test(seed||''))return missing();
      const questions=apprentissage.tirer(level,10,apprentissage.aleatoire(Number(seed)));
      app.append(title('Enseignant','Fiche d’automatismes · '+niveauDe(level).nom,'Cette fiche se retrouve avec le même lien et les mêmes questions.'));
      const share=el('input');share.type='text';share.readOnly=true;share.value=String(location.href||'').split('#')[0]+'#/feuille/'+level+'/'+seed;
      share.setAttribute('aria-label','Lien de la fiche');
      const controls=el('div','sheet-controls'),correction=el('section','sheet-correction');correction.hidden=true;
      const toggle=button('Afficher le corrigé',()=>{correction.hidden=!correction.hidden;toggle.textContent=correction.hidden?'Afficher le corrigé':'Masquer le corrigé'});
      controls.append(share,button('Imprimer la fiche',()=>window.print()),toggle);app.append(controls);
      questions.forEach((q,i)=>{
        const card=el('article','block');card.append(el('h2','','Question '+(i+1)),mathText(q.question));app.append(card);
        correction.append(el('h3','','Question '+(i+1)),mathText(q.solution),el('p','','Résultat · '+window.AtlasMaths.value(q.reponse)));
      });
      app.append(correction,link('Créer une nouvelle fiche','automatismes/'+level,'button'));
    }
    function courseFigure(spec){
      if(!spec || typeof spec!=='object')return null;
      const fig=el('figure','course-figure');
      if(spec.type==='image' && /^assets\/[a-zA-Z0-9_./-]+\.(?:png|jpg|jpeg|webp|svg)$/i.test(spec.src||'') && !spec.src.includes('..') && spec.alt){
        const img=el('img');img.src=spec.src;img.alt=String(spec.alt);img.loading='lazy';fig.append(img);
      }else if(spec.type==='schema' && Array.isArray(spec.formes) && spec.alt){
        const svg=svgEl('svg',{viewBox:'0 0 400 240',role:'img','aria-label':String(spec.alt)});
        const attrs={line:['x1','y1','x2','y2'],circle:['cx','cy','r'],rect:['x','y','width','height']};
        for(const shape of spec.formes){
          if(!shape || !Object.hasOwn(attrs,shape.type))continue;
          const values={};let valid=true;
          for(const k of attrs[shape.type]){if(typeof shape[k]!=='number'||!Number.isFinite(shape[k]))valid=false;else values[k]=shape[k]}
          if(valid)svg.append(svgEl(shape.type,{...values,stroke:'currentColor',fill:'none','stroke-width':2}));
        }
        fig.append(svg);
      }else return null;
      if(spec.legende)fig.append(el('figcaption','',String(spec.legende)));return fig;
    }
    function chapterPage(id){
      const c=chapitres.find(x=>x.id===id);if(!c)return missing();
      storage.write('atlas-dernier',id);
      const n=niveauDe(c.niveau);app.append(link('← '+(n?.nom||'Niveau'),'niveau/'+c.niveau,'crumb'));
      const layout=el('div','layout'),side=el('aside','card sidebar'),article=el('article','article');
      side.append(el('h2','','Sommaire'));
      const nav=el('nav');nav.id='chapterNav';nav.setAttribute('aria-label','Sommaire du chapitre');
      const toggle=button('Sommaire ▾',()=>{const open=side.className!=='card sidebar is-open';side.className=open?'card sidebar is-open':'card sidebar';toggle.setAttribute('aria-expanded',String(open))},'sidebar-toggle');
      toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-controls','chapterNav');side.append(toggle);
      c.sections.forEach((s,i)=>{
        const a=link((i+1)+'. '+s.titre,'chapitre/'+encodeURIComponent(id)+'/'+i);
        a.onclick=e=>{
          side.className='card sidebar';toggle.setAttribute('aria-expanded','false');
          if(!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey&&location.hash==='#/chapitre/'+encodeURIComponent(id)+'/'+i){
            e.preventDefault();const block=document.getElementById('section-'+i);
            block?.querySelector('h2')?.focus({preventScroll:true});block?.scrollIntoView();
          }
        };nav.append(a);
      });
      side.append(nav);article.append(title(c.theme,c.titre,n?.nom));
      const pre=el('div','card'),links=el('div','prerequis');pre.append(el('strong','','Prérequis'));
      const ids=Array.isArray(c.prerequis)?c.prerequis:[];
      if(!ids.length)pre.append(el('p','muted small','Aucun chapitre préalable indiqué.'));
      else{
        let absent=false;ids.forEach(pid=>{const p=chapitres.find(x=>x.id===pid);if(p)links.append(link(p.titre,'chapitre/'+encodeURIComponent(pid),'button'));else absent=true});
        pre.append(links);if(absent)pre.append(el('p','muted small','Un chapitre préalable est en préparation.'));
      }
      article.append(pre);
      article.append(link('Contrôle sur ce chapitre','evaluations/'+c.niveau+'/'+encodeURIComponent(c.id),'button primary'));
      const programme=window.AtlasProgramme;
      if(programme?.niveaux.some(level=>level.id===c.niveau)){
        const reperes=programme.reperes.filter(r=>r.chapitres.includes(c.id));
        if(reperes.length){
          const rep=el('div','card');rep.append(el('strong','','Repères du lycée'),el('p','muted small',reperes.map(r=>r.libelle).join(' · ')),link('Voir la carte du programme','couverture','button'));article.append(rep);
        }
        const pistes=(programme.approfondissements[c.theme]||[]).map(pid=>chapitres.find(x=>x.id===pid)).filter(Boolean);
        if(pistes.length){
          const suite=el('details','card');suite.append(el('summary','','Pour aller plus loin'));
          const choix=el('div','prerequis');for(const p of pistes)choix.append(link(p.titre,'chapitre/'+encodeURIComponent(p.id),'button'));
          suite.append(choix);article.append(suite);
        }
      }
      if(c.atelier)article.append(link('Ouvrir l’atelier graphique','atelier/'+encodeURIComponent(c.atelier),'button'));
      article.append(link('Besoin d’une explication ?','aide-methode/'+encodeURIComponent(c.id),'button primary'));
      article.append(link('S’entraîner à ce niveau','entrainement/'+c.niveau,'button'));
      article.append(button('Imprimer le chapitre',()=>window.print(),'button'));
      const sources=chapterResources(c);if(sources)article.append(sources);
      c.sections.forEach((s,i)=>{
        const block=el('section','block '+s.type);block.id='section-'+i;
        const heading=el('h2','',s.titre);heading.tabIndex=-1;
        block.append(el('div','tag',types[s.type]||s.type),heading);
        if(s.type==='exercice'){
          const d=Math.min(3,Math.max(1,Number(s.difficulte)||1));
          const stars=el('p','stars','★'.repeat(d)+'☆'.repeat(3-d));stars.setAttribute('aria-label','Difficulté '+d+' sur 3');block.append(stars);
        }
        block.append(mathText(s.contenu));const figure=courseFigure(s.figure);if(figure)block.append(figure);
        if(s.type==='exemple' && s.solution){
          const correction=el('div','solution');correction.append(el('strong','','Correction'),mathText(s.solution));block.append(correction);
        }
        if(s.type==='exercice' && s.reponseNumerique!==undefined){
          const label=el('label','', 'Votre réponse numérique '),input=el('input');input.type='text';input.inputMode='decimal';label.append(input);
          const feedback=el('p','muted');feedback.setAttribute('role','status');
          const check=button('Vérifier',()=>{
            const raw=input.value.trim().replace(',','.'),value=Number(raw);
            if(!raw || !Number.isFinite(value)){feedback.textContent='Saisissez un nombre valide.';return}
            const expected=Number(s.reponseNumerique),tol=Number.isFinite(s.tolerance)?Math.max(0,s.tolerance):1e-8;
            feedback.textContent=Math.abs(value-expected)<=tol?'Réponse correcte.':'Réponse incorrecte, essayez encore.';
          });block.append(label,check,feedback);
        }
        if(s.type==='exercice' && s.solution){
          let hints=0;
          const hintBox=el('div','hint-box'),hintText=el('div');hintText.hidden=true;
          const conseils={
            'Algèbre':'Repérez les inconnues, puis cherchez une transformation qui conserve les solutions.',
            'Analyse':'Identifiez le domaine et les outils du chapitre avant de calculer.',
            'Géométrie':'Faites un schéma et notez les données utiles.',
            'Probabilités & Statistiques':'Définissez la population ou les événements et les données de référence.',
            'Arithmétique':'Repérez les entiers et la relation de divisibilité utile.',
            'Logique':'Écrivez les hypothèses et la conclusion, puis choisissez un raisonnement.'
          };
          const hint=button('Voir un indice',()=>{
            hints++;
            hintText.hidden=false;
            if(hints===1){hintText.append(el('p','muted',s.indice||conseils[c.theme]||'Repérez les données utiles.'));hint.textContent='Voir le début du corrigé'}
            else{hintText.append(mathText(s.solution.split(/(?<=[.!?])\s+/)[0]));hint.disabled=true}
          });
          hintBox.append(hint,hintText);block.append(hintBox);
          const sol=el('div','solution');sol.hidden=true;sol.append(mathText(s.solution));
          sol.append(reviewButtons(c.id+'/'+i,()=>hints));
          const b=button('Voir la solution',()=>{sol.hidden=!sol.hidden;b.textContent=sol.hidden?'Voir la solution':'Masquer la solution';b.setAttribute('aria-expanded',String(!sol.hidden))});
          b.setAttribute('aria-expanded','false');block.append(b,sol);
        }
        article.append(block);
      });
      const suggestion=el('div','solution');suggestion.hidden=!compris.has(id);
      suggestion.append(el('p','muted','Contrôle conseillé sur le chapitre que vous venez de comprendre.'),
        link('Préparer ce contrôle','evaluations/'+c.niveau+'/'+encodeURIComponent(c.id),'button primary'));
      const done=button('J’ai compris',()=>{
        compris.has(id)?compris.delete(id):compris.add(id);storage.write('atlas-progression',[...compris]);
        done.setAttribute('aria-pressed',String(compris.has(id)));
        suggestion.hidden=!compris.has(id);
      },'primary');
      done.setAttribute('aria-pressed',String(compris.has(id)));
      const bottom=el('div','card bottom');bottom.append(done,
        link('Vérifier mes acquis sur ce chapitre','evaluations/'+c.niveau+'/'+encodeURIComponent(c.id),'button'));
      bottom.append(suggestion);
      const same=parNiveau(c.niveau),pos=same.indexOf(c),pager=el('div','row');
      function unavailable(label){const b=button(label,()=>{});b.disabled=true;return b}
      pager.append(pos>0?link('← Chapitre précédent','chapitre/'+encodeURIComponent(same[pos-1].id),'button'):unavailable('← Chapitre précédent'));
      pager.append(pos<same.length-1?link('Chapitre suivant →','chapitre/'+encodeURIComponent(same[pos+1].id),'button'):unavailable('Chapitre suivant →'));
      bottom.append(pager);article.append(bottom);layout.append(side,article);app.append(layout);
    }
    function revision(id){
      app.append(title('Fiches mémoire','Révision','Choisissez un niveau puis retournez les cartes pour vérifier vos connaissances.'));
      app.append(link('Révisions du jour et mélange','revisions-du-jour','button'));
      const selected=niveauDe(id)||niveauDe(profil())||niveaux[0],select=el('select');select.setAttribute('aria-label','Niveau à réviser');
      niveaux.forEach(n=>{const o=el('option','',n.nom);o.value=n.id;select.append(o)});
      select.value=selected.id;select.onchange=()=>location.hash='#/revision/'+select.value;app.append(select);
      const grid=el('div','grid section-head'),cards=parNiveau(selected.id).flatMap(c=>c.sections.map((s,i)=>({s,key:c.id+'/'+i})).filter(x=>['definition','theoreme'].includes(x.s.type)));
      const known=new Set(storage.read('atlas-fiches-su',[]));
      function paintCards(){
        grid.replaceChildren();
        for(const {s,key} of cards){
          const card=el('article','card flash'),face=el('div');let flipped=false;
          function paint(){
            face.replaceChildren(el('div','eyebrow',flipped?types[s.type]:'Question'),el('h3','',s.titre));
            if(flipped)face.append(mathText(s.contenu));
            flip.textContent=flipped?'Retourner la carte':'Afficher la réponse';
          }
          const flip=button('Afficher la réponse',()=>{flipped=!flipped;paint()});
          const mark=button(known.has(key)?'Su · à revoir':'Marquer comme su',()=>{
            known.has(key)?known.delete(key):known.add(key);storage.write('atlas-fiches-su',[...known]);
            mark.textContent=known.has(key)?'Su · à revoir':'Marquer comme su';
          });
          paint();card.append(face,flip,mark);grid.append(card);
        }
      }
      if(!cards.length){app.append(el('p','empty','Aucune définition ni aucun théorème disponible pour ce niveau.'));return}
      app.append(button('Mélanger les cartes',()=>{
        for(let i=cards.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[cards[i],cards[j]]=[cards[j],cards[i]]}
        paintCards();
      }));paintCards();app.append(grid);
    }
    const normalize=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
    let searchIndex=null;
    function notionIndex(){
      if(!searchIndex)searchIndex=window.AtlasNotions.indexer(chapitres);
      return searchIndex;
    }
    function notionRoute(d){return 'chapitre/'+encodeURIComponent(d.id)+(d.section===null?'':'/'+d.section)}
    function notionForm(context,value=''){
      const form=el('form','notion-search notion-search-'+context);
      form.setAttribute('role','search');
      const label=el('label','',context==='home'?'Quelle notion souhaitez-vous apprendre ?':'Rechercher une notion');
      const field=el('input');field.type='search';field.value=value;field.placeholder='Ex. : dérivée, matrices, convergence…';
      label.append(field);const row=el('div','notion-search-row');row.append(label);
      const submit=el('button','button primary','Rechercher');submit.type='submit';row.append(submit);form.append(row);
      attachSuggestions(form,field);
      form.onsubmit=e=>{e.preventDefault();goSearch(field.value)};
      return form;
    }
    function goSearch(value){
      const q=String(value||'').trim();if(!q)return;
      const hash='#/recherche/'+encodeURIComponent(q);
      if(location.hash===hash)route();else location.hash=hash;
    }
    function attachSuggestions(form,field){
      const box=el('div','notion-suggestions');box.hidden=true;form.append(box);
      function clear(){box.replaceChildren();box.hidden=true}
      field.oninput=()=>{
        clear();const q=field.value.trim();if(q.length<2)return;
        const found=window.AtlasNotions.chercher(notionIndex(),q),seen=new Set();
        const picks=found.filter(d=>{if(seen.has(d.id))return false;seen.add(d.id);return true}).slice(0,5);
        if(!picks.length)return;
        box.append(el('div','suggestion-heading','Cours et notions'));
        for(const d of picks){const a=link('',notionRoute(d),'suggestion-link');a.append(el('strong','',d.titre),el('span','muted small',niveauDe(d.niveau)?.nom||''));a.onclick=()=>{box.hidden=true};box.append(a)}
        box.hidden=false;
      };
      form.onfocusout=e=>{if(!form.contains(e.relatedTarget))clear()};
      form.onkeydown=e=>{if(e.key==='Escape'){clear();field.focus()}};
    }
    function search(q){
      app.append(title('Bibliothèque','Rechercher une notion','Retrouvez un cours, une définition ou un théorème dans tous les niveaux.'));
      app.append(notionForm('results',q));
      const filters=el('div','search-filters card'),level=levelSelect('',true),theme=el('select'),type=el('select');
      theme.setAttribute('aria-label','Filtrer par thème');type.setAttribute('aria-label','Filtrer par type');
      for(const [select,options] of [[theme,[['','Tous les thèmes'],...themes.map(t=>[t,t])]],[type,[['','Tous les contenus'],['chapitre','Chapitres'],['definition','Définitions'],['theoreme','Théorèmes'],['methode','Méthodes'],['exemple','Exemples'],['cours','Cours']]]]){
        for(const [v,t] of options){const o=el('option','',t);o.value=v;select.append(o)}select.value='';
      }
      for(const [label,control] of [['Niveau',level],['Thème',theme],['Contenu',type]]){const l=el('label','',label);l.append(control);filters.append(l)}
      const status=el('p','muted search-count');status.setAttribute('role','status');
      const list=el('div','notion-results');app.append(filters,status,list);
      function paint(limit=40){
        list.replaceChildren();
        if(!q.trim()){status.textContent='Saisissez une notion pour commencer.';return}
        const found=window.AtlasNotions.chercher(notionIndex(),q,{niveau:level.value,theme:theme.value,type:type.value});
        status.textContent=found.length+' résultat'+(found.length!==1?'s':'')+' pour « '+q+' »';
        for(const d of found.slice(0,limit)){
          const a=link('',notionRoute(d),'card notion-result');
          const meta=el('div','result-meta');meta.append(el('span','pill',d.type==='chapitre'?'Chapitre':types[d.type]||d.type),el('span','muted small',niveauDe(d.niveau)?.nom||''),el('span','muted small',d.theme));
          a.append(meta,el('h2','',d.titre));
          if(d.type!=='chapitre')a.append(el('p','muted small','Dans « '+d.chapitre+' »'));
          if(d.extrait){const preview=mathText(d.extrait);preview.className='math-text result-excerpt';a.append(preview)}
          list.append(a);
        }
        if(!found.length)list.append(el('p','empty','Aucun résultat. Essayez un mot plus court ou retirez un filtre.'));
        if(found.length>limit)list.append(button('Afficher davantage',()=>paint(limit+40),'button'));
      }
      level.onchange=theme.onchange=type.onchange=()=>paint();paint();
    }
    function missing(){app.append(el('p','empty','Page introuvable.'),link('Retour à l’accueil','','button'))}
    const ressources = window.ATLAS_RESSOURCES || [];
    function externalResource(r){
      const a=el('a','button',r.nom+' ↗');a.href=r.url;a.target='_blank';a.rel='noopener noreferrer';return a;
    }
    function resourcePage(){
      app.append(title('Bibliothèque','Ressources pour aller plus loin','Des liens vers des ressources externes, classées par niveau et par thème.'));
      const level=el('select'),theme=el('select');
      level.setAttribute('aria-label','Filtrer par niveau');theme.setAttribute('aria-label','Filtrer par thème');
      for(const [select,values] of [[level,[['','Tous les niveaux'],...niveaux.map(n=>[n.id,n.nom])]],[theme,[['','Tous les thèmes'],...themes.map(t=>[t,t])]]]){
        for(const [v,t] of values){const o=el('option','',t);o.value=v;select.append(o)}select.value='';
      }
      const grid=el('div','grid section-head');
      function paint(){
        grid.replaceChildren();
        const matches=ressources.filter(r=>(!level.value||r.niveaux.includes(level.value))&&(!theme.value||r.themes.includes(theme.value)));
        for(const r of matches){
          const card=el('article','card resource-card');card.append(el('span','pill',r.categorie),el('h2','',r.titre),el('p','muted',r.usage),externalResource(r));grid.append(card);
        }
        if(!matches.length)grid.append(el('p','empty','Aucune ressource pour ces filtres.'));
      }
      level.onchange=theme.onchange=paint;app.append(level,theme,grid);paint();
    }
    function chapterResources(c){
      const ids=Array.isArray(c.ressources)?c.ressources:[];
      const found=ids.map(id=>ressources.find(r=>r.id===id)).filter(Boolean);
      if(!found.length)return null;
      const box=el('section','card section-head');box.append(el('h2','','Pour approfondir'));
      const links=el('div','resource-links');found.forEach(r=>links.append(externalResource(r)));box.append(links);return box;
    }
    function svgEl(tag,attrs={},text){
      const n=document.createElementNS('http://www.w3.org/2000/svg',tag);
      Object.entries(attrs).forEach(([k,v])=>n.setAttribute(k,String(v)));
      if(text!==undefined)n.textContent=text;return n;
    }
    function graphBase(xmin,xmax,ymin,ymax){
      const svg=svgEl('svg',{viewBox:'0 0 640 360',class:'graph',role:'img'});
      const X=x=>44+(x-xmin)/(xmax-xmin)*574,Y=y=>320-(y-ymin)/(ymax-ymin)*294;
      return {svg,X,Y,xmin,xmax,ymin,ymax};
    }
    function drawAxes(g,xticks,yticks,sequence=false){
      const {svg,X,Y,xmin,xmax,ymin,ymax}=g;
      for(const x of xticks){
        svg.append(svgEl('line',{x1:X(x),x2:X(x),y1:26,y2:320,class:'gridline'}));
        svg.append(svgEl('text',{x:X(x),y:339,'text-anchor':'middle'},String(x)));
      }
      for(const y of yticks){
        svg.append(svgEl('line',{x1:44,x2:618,y1:Y(y),y2:Y(y),class:'gridline'}));
        svg.append(svgEl('text',{x:38,y:Y(y)+4,'text-anchor':'end'},String(Number(y.toPrecision(4)))));
      }
      if(xmin<=0&&xmax>=0)svg.append(svgEl('line',{x1:X(0),x2:X(0),y1:26,y2:320,class:'axis'}));
      if(ymin<=0&&ymax>=0)svg.append(svgEl('line',{x1:44,x2:618,y1:Y(0),y2:Y(0),class:'axis'}));
      svg.append(svgEl('text',{x:618,y:355,'text-anchor':'end'},sequence?'n':'x'));
      svg.append(svgEl('text',{x:44,y:16},sequence?'uₙ':'y'));
    }
    function slider(label,min,max,step,value,change){
      const box=el('div'),lab=el('label','',label),out=el('output','',String(value));
      const input=el('input');input.type='range';input.min=min;input.max=max;input.step=step;input.value=value;
      lab.append(document.createTextNode(' '),out);lab.append(input);box.append(lab);
      input.oninput=()=>{out.textContent=input.value;change(Number(input.value))};return box;
    }
    function atelierPage(initial){
      app.append(title('Laboratoire','Atelier graphique','Manipulez les paramètres et observez les points et les courbes.'));
      const panel=el('section','card atelier'),mode=el('select');mode.setAttribute('aria-label','Choisir une exploration');
      [['fonctions','Fonctions de référence'],['suites','Suites numériques']].forEach(([v,t])=>{const o=el('option','',t);o.value=v;mode.append(o)});
      mode.value=initial==='suites'?'suites':'fonctions';const body=el('div');panel.append(mode,body);app.append(panel);
      function mount(){
        body.replaceChildren();
        const controls=el('div','atelier-controls'),visual=el('div'),readout=el('div','section-head');body.append(controls,readout,visual);
        if(mode.value==='fonctions'){
          const models={carre:{nom:'Carré',f:x=>x*x,tex:'x^2'},inverse:{nom:'Inverse',f:x=>x===0?NaN:1/x,tex:'\\frac{1}{x}'},racine:{nom:'Racine carrée',f:x=>x<0?NaN:Math.sqrt(x),tex:'\\sqrt{x}'},cube:{nom:'Cube',f:x=>x**3,tex:'x^3'},absolue:{nom:'Valeur absolue',f:Math.abs,tex:'|x|'},identite:{nom:'Identité',f:x=>x,tex:'x'}};
          let selected='carre',a=1,b=0,x=1;
          const select=el('select');select.setAttribute('aria-label','Fonction de référence');
          Object.entries(models).forEach(([k,m])=>{const o=el('option','',m.nom);o.value=k;select.append(o)});select.value=selected;
          controls.append(select,slider('Coefficient a',-3,3,.1,a,v=>{a=v;draw()}),slider('Décalage b',-4,4,.1,b,v=>{b=v;draw()}),slider('Abscisse du point',-5,5,.1,x,v=>{x=v;draw()}));
          select.onchange=()=>{selected=select.value;draw()};
          function draw(){
            const m=models[selected],g=graphBase(-5,5,-5,5);drawAxes(g,[-5,-4,-3,-2,-1,0,1,2,3,4,5],[-5,-4,-3,-2,-1,0,1,2,3,4,5]);
            let d='',pen=false;
            for(let i=0;i<=500;i++){
              const t=-5+i/50,y=a*m.f(t)+b;
              if(!Number.isFinite(y)||y< -5||y>5||(selected==='inverse'&&Math.abs(t)<.03)){pen=false;continue}
              d+=(pen?'L':'M')+g.X(t).toFixed(2)+' '+g.Y(y).toFixed(2)+' ';pen=true;
            }
            g.svg.append(svgEl('path',{d,class:'curve'}));
            const y=a*m.f(x)+b;
            if(Number.isFinite(y)&&y>=-5&&y<=5)g.svg.append(svgEl('circle',{cx:g.X(x),cy:g.Y(y),r:5,class:'point'}));
            const formula=window.AtlasMaths.functionTex(a,m.tex,b),fmt=window.AtlasMaths.value;
            const description=Number.isFinite(y)?'f('+fmt(x)+') = '+fmt(y):'f('+fmt(x)+') est indéfinie : abscisse hors du domaine.';
            g.svg.setAttribute('aria-label',m.nom+', a = '+fmt(a)+', b = '+fmt(b)+'. '+description);
            readout.replaceChildren(mathText('$$'+formula+'$$'),el('p','muted',description));
            visual.replaceChildren(g.svg);
          }
          draw();
        }else{
          let kind='arithmetique',u0=2,r=1;
          const select=el('select');select.setAttribute('aria-label','Type de suite');
          [['arithmetique','Arithmétique'],['geometrique','Géométrique']].forEach(([v,t])=>{const o=el('option','',t);o.value=v;select.append(o)});select.value=kind;
          const sliders=el('div','atelier-controls');sliders.style.gridColumn='1 / -1';
          function inputs(){
            sliders.replaceChildren(slider('Terme initial',-10,10,1,u0,v=>{u0=v;draw()}),slider('Raison',-3,3,.1,r,v=>{r=v;draw()}));
          }
          controls.append(select,sliders);select.onchange=()=>{kind=select.value;draw()};
          function draw(){
            const values=Array.from({length:11},(_,n)=>kind==='arithmetique'?u0+n*r:u0*Math.pow(r,n));
            const lo=Math.min(0,...values),hi=Math.max(0,...values),pad=(hi-lo||1)*.1;
            const g=graphBase(0,10,lo-pad,hi+pad);
            drawAxes(g,[0,1,2,3,4,5,6,7,8,9,10],[lo,(lo+hi)/2,hi].filter((v,i,a)=>a.indexOf(v)===i),true);
            values.forEach((v,n)=>g.svg.append(svgEl('circle',{cx:g.X(n),cy:g.Y(v),r:4.5,class:'point'})));
            const formula=window.AtlasMaths.sequenceTex(kind,u0,r),fmt=window.AtlasMaths.value;
            const description='u(0) = '+fmt(values[0])+', u(1) = '+fmt(values[1])+'.';
            g.svg.setAttribute('aria-label',(kind==='arithmetique'?'Suite arithmétique':'Suite géométrique')+', terme initial '+fmt(u0)+', raison '+fmt(r)+'. '+description);
            readout.replaceChildren(mathText('$$'+formula+'$$'),el('p','muted','u₀ = '+fmt(values[0])+' ; u₁ = '+fmt(values[1])+'. Les onze premiers termes sont représentés par des points.'));
            visual.replaceChildren(g.svg);
          }
          inputs();draw();
        }
      }
      mode.onchange=mount;mount();
    }
    function trainingPage(initial){
      const bank=window.AtlasEntrainement;
      app.append(title('Pratique','Entraînement aléatoire','Choisissez un niveau et une famille de problèmes. Chaque question est générée avec de nouvelles valeurs.'));
      app.append(link('Automatismes du lycée','automatismes/'+(['seconde','premiere','terminale'].includes(initial)?initial:'premiere'),'button'));
      const panel=el('section','card'),controls=el('div','atelier-controls');
      const level=el('select'),family=el('select'),difficulty=el('select');
      level.setAttribute('aria-label','Niveau');family.setAttribute('aria-label','Famille de problèmes');difficulty.setAttribute('aria-label','Difficulté');
      function options(select,values){select.replaceChildren();for(const [v,t] of values){const o=el('option','',t);o.value=v;select.append(o)}if(values.length)select.value=values[0][0]}
      options(level,niveaux.map(n=>[n.id,n.nom]));
      if(niveauDe(initial))level.value=initial;
      options(difficulty,[['1','★ Facile'],['2','★★ Moyen'],['3','★★★ Difficile']]);
      const body=el('div','section-head'),score=el('p','muted');score.setAttribute('role','status');
      let total=0,correct=0;
      function updateScore(){score.textContent=correct+' réponse(s) correcte(s) sur '+total+'. Score de cette séance.'}
      function families(){
        options(family,bank.families.filter(f=>f.niveau===level.value).map(f=>[f.id,f.titre]));question();
      }
      function question(){
        body.replaceChildren();if(!family.value)return;
        const q=bank.generate(family.value,Number(difficulty.value));
        body.append(mathText(q.question));
        const form=el('form'),label=el('label','','Réponse numérique, arrondie à quatre décimales si besoin '),input=el('input');
        input.type='text';input.inputMode='decimal';input.required=true;label.append(input);
        const submit=el('button','primary','Vérifier');submit.type='submit';form.append(label,submit);
        const feedback=el('p');feedback.setAttribute('role','status');let answered=false;
        form.onsubmit=e=>{
          e.preventDefault();if(answered)return;
          const raw=input.value.trim().replace(',','.'),value=Number(raw);
          if(!raw||!Number.isFinite(value)){feedback.textContent='Saisissez un nombre valide.';return}
          answered=true;total++;
          const ok=Math.abs(value-q.reponse)<=Math.max(0.00005,1e-8*Math.abs(q.reponse));if(ok)correct++;
          feedback.textContent=ok?'Réponse correcte.':'Réponse incorrecte. Consultez la correction.';
          submit.disabled=true;input.disabled=true;solution.hidden=false;updateScore();
        };
        const solution=el('div','solution');solution.hidden=true;
        solution.append(el('strong','','Correction'),mathText(q.solution),el('p','', 'Résultat approché : '+window.AtlasMaths.value(q.reponse)));
        const reveal=button('Voir la correction',()=>{solution.hidden=!solution.hidden;reveal.textContent=solution.hidden?'Voir la correction':'Masquer la correction'});
        const next=button('Question suivante',()=>{question();body.querySelector('input')?.focus()},'bottom');
        body.append(form,feedback,reveal,solution,next);
      }
      level.onchange=families;family.onchange=question;difficulty.onchange=question;
      controls.append(level,family,difficulty);panel.append(controls,score,body);app.append(panel);updateScore();families();
    }
    function infoPage(page){
      const info=window.ATLAS_INFOS||{};
      if(page==='apropos'){
        app.append(title('Informations','À propos','Atlas des mathématiques est un espace de cours, d’exercices et de révision.'));
        app.append(el('p','','Les chapitres sont organisés par niveau et par thème. Votre progression reste dans votre navigateur.'),link('Gérer ma progression','progression','button'));
      }else if(page==='mentions'){
        app.append(title('Informations','Mentions légales'));
        const box=el('section','card');
        for(const [label,value] of [['Éditeur',info.responsable],['Coordonnées de l’éditeur',info.coordonneesEditeur],['Hébergeur',info.hebergeur],['Coordonnées de l’hébergeur',info.coordonneesHebergeur]]){
          box.append(el('h2','',label),el('p','muted',value||'Information à compléter avant publication.'));
        }
        app.append(box);
      }else if(page==='contact'){
        app.append(title('Informations','Contact'));
        if(info.courrielContact && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(info.courrielContact)){
          const a=el('a','button','Écrire par courriel');a.href='mailto:'+info.courrielContact;app.append(a);
        }else app.append(el('p','empty','Aucune adresse de contact n’a encore été renseignée.'));
      }else if(page==='progression')progressPage();
    }
    const etude=window.AtlasEtude;
    function aideMethode(id){
      app.append(link('← Guide du site','aide','crumb'),title('Comprendre','Explication pas à pas','Choisissez un chapitre ou décrivez ce qui vous bloque. Ouvrez ensuite les explications au rythme qui vous convient.'));
      const card=el('section','card'),form=el('form','answer-form'),label=el('label','','Ce que je ne comprends pas '),input=el('input');
      input.type='text';input.placeholder='Exemple · pourquoi dériver une fonction ?';label.append(input);
      const submit=el('button','primary','Chercher une explication');submit.type='submit';form.append(label,submit);
      const results=el('div','guide-steps');results.setAttribute('role','status');
      const chapterLabel=el('label','','Chapitre à expliquer '),select=el('select');
      const none=el('option','','Choisir un chapitre');none.value='';select.append(none);
      for(const c of chapitres){const o=el('option','',niveauDe(c.niveau).nom+' · '+c.titre);o.value=c.id;select.append(o)}
      select.value=chapitres.some(c=>c.id===id)?id:'';chapterLabel.append(select);
      let focusIndex=null;
      card.append(form,results,chapterLabel);app.append(card);
      const panel=el('section','card section-head');app.append(panel);
      function paint(){
        panel.replaceChildren();
        const c=chapitres.find(x=>x.id===select.value);if(!c){panel.append(el('p','muted','Choisissez un chapitre pour afficher les étapes.'));return}
        const kindLabel=el('label','','Ce qui me bloque '),kind=el('select');
        for(const [value,name] of [['definition','Une définition'],['methode','Une méthode'],['demonstration','Une démonstration'],['exemple','Un calcul ou un exemple']]){
          const o=el('option','',name);o.value=value;kind.append(o);
        }
        const focus=focusIndex===null?null:c.sections[focusIndex];
        kind.value=focus&&['definition','methode','demonstration','exemple'].includes(focus.type)?focus.type:'definition';kindLabel.append(kind);
        const details=el('div','guide-steps');panel.append(el('h2','',c.titre),kindLabel,details,link('Ouvrir le chapitre','chapitre/'+c.id,'button'));
        function explain(){
          details.replaceChildren();
          const type=kind.value,sections=c.sections.filter(s=>s.type===type);
          const chosen=(focus&&focus.type===type?focus:null)||sections[0]||c.sections.find(s=>s.type==='cours')||c.sections[0];
          const rep=etude.repere(c.titre),intro=c.sections.find(s=>s.type==='cours');
          const first=el('section','explanation-step');first.append(el('h3','','1. L’idée simplement'),rep?el('p','',rep[0]):mathText(intro?.contenu||chosen.contenu));details.append(first);
          const second=el('details','explanation-step');second.append(el('summary','','2. Expliquer plus en détail'));
          if(rep)second.append(el('p','',rep[1]));
          second.append(el('h3','',chosen.titre),mathText(chosen.contenu));
          if(chosen.solution)second.append(mathText(chosen.solution));
          details.append(second);
          const third=el('details','explanation-step');third.append(el('summary','','3. Voir un exemple expliqué'));
          if(rep)third.append(el('p','',rep[2]));
          const example=c.sections.find(s=>s.type==='exemple');
          if(example){third.append(el('h3','',example.titre),mathText(example.contenu));if(example.solution)third.append(mathText(example.solution))}
          else third.append(el('p','muted','Consultez les exercices corrigés du chapitre.'));
          details.append(third);
          const fourth=el('details','explanation-step');fourth.append(el('summary','','4. Essayer à mon tour'));
          const exercise=c.sections.find(s=>s.type==='exercice');
          if(exercise){fourth.append(mathText(exercise.contenu));if(exercise.solution){const sol=el('details');sol.append(el('summary','','Afficher la correction'),mathText(exercise.solution));fourth.append(sol)}}
          else fourth.append(link('Retour au chapitre','chapitre/'+c.id,'button'));
          details.append(fourth);
        }
        kind.onchange=explain;explain();
      }
      form.onsubmit=e=>{
        e.preventDefault();results.replaceChildren();const found=etude.chercherAide(chapitres,input.value);
        if(!found.length){results.append(el('p','muted','Aucun chapitre trouvé. Essayez un mot comme « dérivée » ou choisissez un chapitre.'));return}
        results.append(el('p','muted','Chapitres possibles · choisissez celui qui correspond.'));
        for(const r of found){const c=chapitres.find(x=>x.id===r.id);results.append(button(c.titre,()=>{select.value=c.id;focusIndex=r.section;paint()},'button'))}
      };
      select.onchange=()=>{focusIndex=null;paint()};paint();
    }
    const notesKey='atlas-evaluations';
    const notesLocales=()=>etude.notesValides(storage.read(notesKey,[]));
    const formatNote=n=>n.toLocaleString('fr-FR',{maximumFractionDigits:2});
    function controlesConseilles(){
      const suggestions=etude.proposerControles(chapitres,notesLocales(),storage.read('atlas-dernier',''),[...compris]);
      const box=el('section','card suggested-controls');box.append(el('h2','','Contrôles proposés'),
        el('p','muted','Suggestions selon les derniers chapitres consultés, compris et évalués.'));
      const grid=el('div','start-choices');
      for(const s of suggestions){
        const titles=s.ids.map(id=>chapitres.find(c=>c.id===id)?.titre).filter(Boolean);
        const card=el('article','card');card.append(el('p','eyebrow',niveauDe(s.niveau).nom),el('h3','',titles[0]),
          el('p','muted small',s.raison),el('p','small',titles.join(' · ')),
          link('Préparer ce contrôle','evaluations/'+s.niveau+'/'+s.ids.join(','),'button'));
        grid.append(card);
      }
      box.append(grid,link('Choisir mes chapitres','evaluations','button'));return box;
    }
    function evaluationsPage(initial,scope){
      app.append(title('Suivi des acquis','Contrôles et moyenne','Choisissez un à trois chapitres ou utilisez un contrôle proposé. Les corrections sont auto-évaluées à partir des solutions.'));
      const history=el('section','card section-head'),setup=el('section','card'),session=el('section','card section-head');session.hidden=true;
      function historyPaint(){
        const notes=notesLocales(),mean=etude.moyenne(notes);
        history.replaceChildren(el('h2','',mean===null?'Aucune note enregistrée':'Moyenne · '+formatNote(mean)+' / 20'),
          el('p','muted','Moyenne pondérée de toutes les évaluations enregistrées sur ce navigateur.'));
        notes.forEach((n,i)=>{
          const row=el('div','row note-row');row.append(el('span','',n.titre+' · '+formatNote(n.note)+' / 20 · coef. '+formatNote(n.coefficient)),
            button('Supprimer',()=>{if(window.confirm('Supprimer cette note ?')){notes.splice(i,1);storage.write(notesKey,notes);historyPaint()}},'button'));history.append(row);
        });
      }
      const level=niveauDe(initial)?.id||niveauDe(profil())?.id||'seconde';
      const selected=new Set((scope||'').split(',').filter(id=>chapitres.some(c=>c.id===id&&c.niveau===level)));
      const limited=new Set([...selected].slice(0,3));
      const form=el('form','control-setup'),levelLabel=el('label','','Niveau '),levelSelect=el('select');
      for(const n of niveaux){const o=el('option','',n.nom);o.value=n.id;levelSelect.append(o)}levelSelect.value=level;levelLabel.append(levelSelect);
      const themeLabel=el('label','','Filtrer par thème '),theme=el('select');themeLabel.append(theme);
      const choices=el('div','chapter-choices'),status=el('p','muted');status.setAttribute('role','status');
      const countLabel=el('label','','Nombre d’exercices '),count=el('select');
      for(const n of [3,6,9]){const o=el('option','',String(n));o.value=String(n);count.append(o)}count.value='3';countLabel.append(count);
      const coeffLabel=el('label','','Coefficient '),coef=el('input');coef.type='number';coef.min='0.1';coef.max='20';coef.step='0.1';coef.value='1';coeffLabel.append(coef);
      const submit=el('button','primary','Commencer le contrôle');submit.type='submit';
      function selectionStatus(){
        status.textContent=limited.size+' chapitre(s) sélectionné(s) sur 3.';
        const available=[...limited].reduce((sum,id)=>sum+chapitres.find(c=>c.id===id).sections.filter(s=>s.type==='exercice'&&s.solution).length,0);
        submit.disabled=!limited.size||Number(count.value)>available;
        if(limited.size&&Number(count.value)>available)status.textContent+=' Choisissez moins d’exercices ou ajoutez un chapitre.';
      }
      function drawChoices(){
        choices.replaceChildren();
        const list=parNiveau(levelSelect.value).filter(c=>!theme.value||c.theme===theme.value);
        for(const c of list){
          const label=el('label','chapter-choice'),check=el('input');check.type='checkbox';check.checked=limited.has(c.id);
          check.disabled=!check.checked&&limited.size>=3;
          check.onchange=()=>{check.checked?limited.add(c.id):limited.delete(c.id);drawChoices()};
          label.append(check,el('span','',c.titre));choices.append(label);
        }
        selectionStatus();
      }
      function drawThemes(){
        theme.replaceChildren();const all=el('option','','Tous les thèmes');all.value='';theme.append(all);
        for(const t of themes){const o=el('option','',t);o.value=t;theme.append(o)}theme.value='';drawChoices();
      }
      levelSelect.onchange=()=>{limited.clear();drawThemes()};theme.onchange=drawChoices;count.onchange=selectionStatus;
      form.append(levelLabel,themeLabel,el('h3','','Chapitres à évaluer'),choices,status,countLabel,coeffLabel,submit);
      setup.append(el('h2','','Préparer mon contrôle'),el('p','muted','Cochez jusqu’à trois chapitres. Les exercices sont tirés dans les chapitres choisis.'),form);
      form.onsubmit=e=>{
        e.preventDefault();const weight=Number(coef.value);
        if(!limited.size||!Number.isFinite(weight)||weight<0.1||weight>20)return;
        const selectedChapters=[...limited].map(id=>chapitres.find(c=>c.id===id));
        const questions=etude.composerControle(selectedChapters,Number(count.value));if(!questions.length)return;
        start(questions,selectedChapters,weight);
      };
      function start(questions,selectedChapters,coefficient){
        setup.hidden=true;session.hidden=false;let index=0,finished=false;const points=[];
        function paint(){
          session.replaceChildren();
          if(index>=questions.length){
            if(finished)return;finished=true;
            const note=etude.noteControle(points),ids=selectedChapters.map(c=>c.id),notes=notesLocales();
            notes.push({titre:('Contrôle · '+selectedChapters[0].titre+(ids.length>1?' et '+(ids.length-1)+' autre(s)':'')).slice(0,120),note,coefficient,date:Date.now(),chapitres:ids});
            storage.write(notesKey,notes.slice(-200));historyPaint();
            session.append(el('h2','','Résultat · '+formatNote(note)+' / 20'),el('p','muted','Note calculée à partir de votre auto-évaluation.'));
            questions.forEach((q,i)=>session.append(el('p','',q.s.titre+' · '+formatNote(points[i])+' / 1')));
            session.append(button('Préparer un autre contrôle',()=>{session.hidden=true;setup.hidden=false},'primary'));return;
          }
          const q=questions[index];
          session.append(el('p','eyebrow','Exercice '+(index+1)+' / '+questions.length),el('p','muted',chapitres.find(c=>c.id===q.chapitre).titre),
            el('h2','',q.s.titre),mathText(q.s.contenu));
          const correction=el('div','solution');correction.hidden=true;
          const reveal=button('Afficher la correction',()=>{correction.hidden=false;reveal.hidden=true},'button');
          correction.append(el('strong','','Correction'),mathText(q.s.solution),el('p','muted','Comparez votre réponse puis attribuez les points.'));
          for(const [label,p] of [['Incorrect · 0',0],['Partiel · 0,5',0.5],['Correct · 1',1]])
            correction.append(button(label,()=>{points.push(p);index++;paint()},'button'));
          session.append(reveal,correction,button('Abandonner',()=>{if(window.confirm('Abandonner sans enregistrer de note ?')){session.hidden=true;setup.hidden=false}},'button'));
        }
        paint();
      }
      drawThemes();historyPaint();
      app.append(controlesConseilles(),history,setup,session,link('Automatismes numériques par niveau','evaluations-numeriques','button'));
    }
    function evaluationsNumeriques(){
      app.append(title('Suivi des acquis','Évaluations et moyenne','Passez une évaluation numérique, puis retrouvez vos notes et votre moyenne pondérée sur 20.'));
      const history=el('section','card section-head'),setup=el('section','card'),session=el('section','card section-head');session.hidden=true;
      app.append(history,setup,session);
      function historyPaint(){
        const notes=notesLocales(),mean=etude.moyenne(notes);
        history.replaceChildren(el('h2','',mean===null?'Aucune note enregistrée':'Moyenne · '+formatNote(mean)+' / 20'));
        history.append(el('p','muted','La moyenne tient compte des coefficients. Les notes sont conservées dans ce navigateur.'));
        for(const [i,n] of notes.entries()){
          const row=el('div','row note-row');row.append(el('span','',n.titre+' · '+formatNote(n.note)+' / 20 · coef. '+formatNote(n.coefficient)),
            button('Supprimer',()=>{if(window.confirm('Supprimer cette note ?')){notes.splice(i,1);storage.write(notesKey,notes);historyPaint()}},'button'));history.append(row);
        }
      }
      function setupPaint(){
        setup.replaceChildren(el('h2','','Préparer une évaluation'));
        const form=el('form','evaluation-setup');
        function field(label,values,selected){
          const l=el('label','',label),s=el('select');for(const [v,t] of values){const o=el('option','',t);o.value=String(v);s.append(o)}s.value=String(selected);l.append(s);form.append(l);return s;
        }
        const level=field('Niveau',niveaux.map(n=>[n.id,n.nom]),profil()||'seconde');
        const count=field('Nombre de questions',[[4,'4'],[8,'8'],[12,'12']],8);
        const difficulty=field('Difficulté',[[1,'Découverte'],[2,'Intermédiaire'],[3,'Approfondissement']],2);
        const l=el('label','','Coefficient '),coef=el('input');coef.type='number';coef.min='0.1';coef.max='20';coef.step='0.1';coef.value='1';l.append(coef);form.append(l);
        const b=el('button','primary','Commencer l’évaluation');b.type='submit';form.append(b);setup.append(form);
        form.onsubmit=e=>{
          e.preventDefault();const weight=Number(coef.value);if(!Number.isFinite(weight)||weight<0.1||weight>20)return;
          start(level.value,Number(count.value),Number(difficulty.value),weight);
        };
      }
      function start(level,count,difficulty,coefficient){
        const questions=etude.composer(window.AtlasEntrainement,level,count,difficulty),answers=[];
        if(!questions.length)return;
        setup.hidden=true;session.hidden=false;let index=0,finished=false;
        function finish(){
          if(finished)return;finished=true;
          const result=etude.noter(questions,answers,apprentissage.correct);
          const notes=notesLocales();notes.push({titre:niveauDe(level).nom+' · '+count+' questions',note:result.note,coefficient,date:Date.now()});
          storage.write(notesKey,notes.slice(-200));historyPaint();
          session.replaceChildren(el('h2','','Résultat · '+formatNote(result.note)+' / 20'),el('p','muted',result.justes+' bonne(s) réponse(s) sur '+count+'. Chaque question vaut le même nombre de points.'));
          questions.forEach((q,i)=>{
            const box=el('article','block');box.append(el('h3','','Question '+(i+1)+' · '+(result.details[i]?'Correct':'À revoir')),
              mathText(q.question),el('p','muted','Votre réponse · '+(answers[i]||'Sans réponse')),mathText(q.solution),
              el('p','','Résultat attendu · '+window.AtlasMaths.value(q.reponse)));session.append(box);
          });
          session.append(button('Préparer une autre évaluation',()=>{session.hidden=true;setup.hidden=false},'primary'));
        }
        function paint(){
          if(index>=questions.length){finish();return}
          session.replaceChildren(el('p','eyebrow','Question '+(index+1)+' / '+count),mathText(questions[index].question));
          const form=el('form','answer-form'),label=el('label','','Votre réponse '),input=el('input');input.type='text';label.append(input);
          const next=el('button','primary','Valider et continuer');next.type='submit';form.append(label,next);
          const error=el('p','muted');error.setAttribute('role','status');
          form.onsubmit=e=>{e.preventDefault();if(apprentissage.nombre(input.value)===null){error.textContent='Saisissez un nombre, une fraction ou un pourcentage.';return}answers.push(input.value.trim());index++;paint()};
          session.append(form,error,button('Passer',()=>{answers.push('');index++;paint()}),
            button('Abandonner',()=>{if(window.confirm('Abandonner cette évaluation sans enregistrer de note ?')){session.hidden=true;setup.hidden=false}}));
        }
        paint();
      }
      historyPaint();setupPaint();
    }
    function progressPage(){
      app.append(title('Préférences','Ma progression','Exportez vos données pour les retrouver sur un autre navigateur.'));
      const profile=el('section','card section-head'),records=Object.values(reviewRecords());
      profile.append(el('h2','','Compétences déclarées'),el('p','muted','Nombre de cartes ou exercices auto-évalués, selon la dernière compétence choisie.'));
      for(const name of apprentissage.competences){
        const count=records.filter(r=>r.competence===name).length,row=el('div','row');
        row.append(el('span','',name),el('span','muted',String(count)));profile.append(row);
        const track=el('div','track'),fill=el('div','fill');fill.style.width=(records.length?100*count/records.length:0)+'%';
        track.setAttribute('role','progressbar');track.setAttribute('aria-label',name);track.setAttribute('aria-valuenow',String(count));
        track.setAttribute('aria-valuemin','0');track.setAttribute('aria-valuemax',String(Math.max(1,records.length)));track.append(fill);profile.append(track);
      }
      app.append(profile,link('Révisions du jour','revisions-du-jour','button'));
      const status=el('p','muted');status.setAttribute('role','status');
      const exportButton=button('Exporter en JSON',()=>{
        const data={version:3,chapitres:[...compris],fiches:storage.read('atlas-fiches-su',[]),revisions:reviewRecords(),profil:profil(),evaluations:notesLocales()};
        const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));
        const a=el('a');a.href=url;a.download='progression-atlas.json';a.click();URL.revokeObjectURL(url);
        status.textContent='Export préparé.';
      });
      const label=el('label','button','Importer un fichier JSON '),file=el('input');file.type='file';file.accept='.json,application/json';label.append(file);
      file.onchange=async()=>{
        try{
          const selected=file.files[0];if(!selected)return;
          if(selected.size>100000)throw Error();
          const data=JSON.parse(await selected.text());
          if(![1,2,3].includes(data.version)||!Array.isArray(data.chapitres)||!Array.isArray(data.fiches)||!data.chapitres.every(x=>typeof x==='string')||!data.fiches.every(x=>typeof x==='string'))throw Error();
          const ids=new Set(chapitres.map(c=>c.id)),keys=new Set(chapitres.flatMap(c=>c.sections.map((s,i)=>c.id+'/'+i)));
          if(!window.confirm('Remplacer la progression actuelle par celle du fichier ?'))return;
          compris.clear();data.chapitres.filter(x=>ids.has(x)).forEach(x=>compris.add(x));
          storage.write('atlas-progression',[...compris]);storage.write('atlas-fiches-su',[...new Set(data.fiches.filter(x=>keys.has(x)))]);
          storage.write(revisionKey,data.version>=2?apprentissage.records(data.revisions,reviewKeys):{});
          storage.write(notesKey,data.version===3?etude.notesValides(data.evaluations):[]);
          if(data.version>=2&&niveauDe(data.profil))storage.write('atlas-profil',data.profil);
          status.textContent='Progression importée.';
        }catch{status.textContent='Fichier de progression invalide.'}finally{file.value=''}
      };
      const reset=button('Réinitialiser ma progression',()=>{
        if(!window.confirm('Effacer la progression et les fiches marquées comme sues ?'))return;
        compris.clear();storage.write('atlas-progression',[]);storage.write('atlas-fiches-su',[]);storage.write(revisionKey,{});storage.write(notesKey,[]);status.textContent='Progression réinitialisée.';
      });
      const actions=el('div','info-links');actions.append(link('Évaluations et moyenne','evaluations','button'),exportButton,label,reset);app.append(actions,status);
    }
    let entryKey=null;
    const positions=new Map();
    function historyKey(){
      if(!window.history)return null;
      let key=history.state?.atlasKey;
      if(!key){key=Date.now().toString(36)+'-'+Math.random().toString(36).slice(2);history.replaceState({...history.state,atlasKey:key},'')}
      return key;
    }
    if(window.history){history.scrollRestoration='manual';entryKey=historyKey()}
    window.addEventListener('scroll',()=>{if(entryKey)positions.set(entryKey,window.scrollY||0)},{passive:true});
    function route(initial=false){
      const toolsMenu=document.getElementById('toolsMenu');if(toolsMenu)toolsMenu.open=false;
      stopSession();stopSession=()=>{};
      const nextKey=historyKey(),restore=!initial && nextKey && positions.has(nextKey);
      entryKey=nextKey;
      app.replaceChildren();
      let parts;
      try{parts=location.hash.replace(/^#\/?/,'').split('/').map(decodeURIComponent)}catch{parts=['invalide']}
      const [page,id,section]=parts;
      if(page!=='recherche')input.value='';
      if(!page)home();else if(page==='niveaux')levelsPage();else if(page==='aide')helpPage();else if(page==='niveau')levelPage(id);else if(page==='chapitre')chapterPage(id);
      else if(page==='revision')revision(id);else if(page==='recherche'){input.value=id||'';search(id||'')}
      else if(page==='ressources')resourcePage();else if(page==='atelier')atelierPage(id);else if(page==='entrainement')trainingPage(id);
      else if(page==='programme')programmePage(id);
      else if(page==='diagnostic')diagnosticPage(id);
      else if(page==='diagnostic-theme')diagnosticThemePage(id,section);
      else if(page==='automatismes')automatismesPage(id);
      else if(page==='feuille')feuillePage(id,section);
      else if(page==='revisions-du-jour')revisionJour();
      else if(page==='aide-methode')aideMethode(id);
      else if(page==='evaluations')evaluationsPage(id,section);
      else if(page==='evaluations-numeriques')evaluationsNumeriques();
      else if(page==='couverture')couverturePage();
      else if(['apropos','mentions','contact','progression'].includes(page))infoPage(page);else missing();
      const heading=app.querySelector('h1'),name=heading?.textContent||'Page introuvable';
      document.title=page?name+' · Atlas des mathématiques':'Atlas des mathématiques';
      const desc=page?name+' · Cours et exercices sur Atlas des mathématiques.':'Cours, exercices corrigés et ateliers de mathématiques, de la Seconde à la recherche.';
      const meta=document.querySelector('meta[name="description"]');if(meta)meta.content=desc;
      const ogTitle=document.querySelector('meta[property="og:title"]');if(ogTitle)ogTitle.content=document.title;
      const ogDesc=document.querySelector('meta[property="og:description"]');if(ogDesc)ogDesc.content=desc;
      const status=document.getElementById('routeStatus');if(status)status.textContent=document.title;
      if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true})}
      if(page==='recherche'&&!id)input.focus();
      if(restore)window.scrollTo(0,positions.get(nextKey));
      else if(page==='chapitre' && /^\d+$/.test(section||'')){
        const block=document.getElementById('section-'+section);
        if(block){block.querySelector('h2')?.focus({preventScroll:true});block.scrollIntoView()}
        else window.scrollTo(0,0);
      }else window.scrollTo(0,0);
    }
    const input=document.getElementById('searchInput');
    const headerSearch=document.getElementById('searchForm');
    attachSuggestions(headerSearch,input);
    headerSearch.onsubmit=e=>{e.preventDefault();goSearch(input.value)};
    document.addEventListener('keydown',e=>{
      if(e.key==='Escape'){const menu=document.getElementById('toolsMenu');if(menu?.open){menu.open=false;menu.querySelector('summary')?.focus();return}}
      if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!['INPUT','TEXTAREA','SELECT'].includes(e.target?.tagName)&&!e.target?.isContentEditable){
        e.preventDefault();input.focus();
      }
    });
    window.addEventListener('hashchange',()=>route());route(true);
  })();
