// Analyse du format de cours. Les fragments restent des données, jamais du HTML.
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.AtlasFormat = api;
})(typeof window === 'object' ? window : globalThis, () => {
  function inline(text, bold = true) {
    const out = [];
    let plain = '';
    const flush = () => { if (plain) { out.push({type:'text', text:plain}); plain = ''; } };
    for (let i=0; i<text.length;) {
      if (text[i] === '\\' && text[i+1] === '$') { plain += '$'; i+=2; continue; }
      if (text[i] === '`') {
        const end=text.indexOf('`',i+1);
        if(end>i+1){flush();out.push({type:'code',text:text.slice(i+1,end)});i=end+1;continue;}
      }
      if (bold && text.startsWith('**',i)) {
        const end=text.indexOf('**',i+2);
        if (end>i+2) { flush(); out.push({type:'strong', children:inline(text.slice(i+2,end),false)}); i=end+2; continue; }
      }
      if (text[i] === '$') {
        const delimiter=text.startsWith('$$',i)?'$$':'$';
        let end=i+delimiter.length;
        while ((end=text.indexOf(delimiter,end))!==-1) {
          if (text[end-1] !== '\\') break;
          end+=delimiter.length;
        }
        if (end>i+delimiter.length && (delimiter==='$$' || !text.slice(i,end).includes('\n'))) {
          flush(); out.push({type:'math', text:text.slice(i+delimiter.length,end), display:delimiter==='$$'});
          i=end+delimiter.length; continue;
        }
      }
      plain+=text[i++];
    }
    flush(); return out;
  }
  function blocks(value) {
    const lines=String(value??'').replace(/\r\n?/g,'\n').split('\n'), out=[];
    const listMatch=line=>line.match(/^\s*(?:([-*])\s+|(\d+)[.)]\s+)(.+)$/);
    const cells=line=>line.trim().replace(/^\||\|$/g,'').split('|').map(s=>s.trim());
    const divider=line=>line && /^\s*\|?\s*:?-{3,}:?\s*(?:\|\s*:?-{3,}:?\s*)+\|?\s*$/.test(line);
    for(let i=0;i<lines.length;) {
      if(!lines[i].trim()){i++;continue;}
      if(lines[i].includes('|') && divider(lines[i+1])) {
        const head=cells(lines[i]); i+=2; const rows=[];
        while(i<lines.length && lines[i].trim().startsWith('|')) rows.push(cells(lines[i++]));
        out.push({type:'table',head,rows});continue;
      }
      const m=listMatch(lines[i]);
      if(m) {
        const ordered=!!m[2], items=[];
        while(i<lines.length){const match=listMatch(lines[i]);if(!match || !!match[2]!==ordered)break;items.push(inline(match[3]));i++;}
        out.push({type:ordered?'ol':'ul',items,start:ordered?Number(m[2]):undefined});continue;
      }
      const paragraph=[];
      while(i<lines.length && lines[i].trim() && !listMatch(lines[i]) &&
        !(lines[i].includes('|') && divider(lines[i+1]))) paragraph.push(lines[i++]);
      if(paragraph.length)out.push({type:'paragraph',children:inline(paragraph.join('\n'))});
    }
    return out;
  }
  return {inline,blocks};
});
