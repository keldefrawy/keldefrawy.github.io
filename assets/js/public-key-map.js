// The static table is the source for the map, detail panel and comparisons.
(() => {
  const root = document.querySelector('.routes');
  const $ = s => root.querySelector(s);
  const graph = $('#route-graph');
  const panel = $('#route-detail');
  const stacked = window.matchMedia('(max-width: 900px)');
  const table = $('#route-table');
  const controls = $('#route-controls');
  const query = $('#route-search');
  const family = $('#route-family');
  const linkType = $('#route-link');
  const dialog = $('#route-dialog');
  const compareWith = $('#compare-with');
  const tip = $('.route-tip');
  const num = id => String(id).padStart(3, '0');
  const normalize = s => s.toLowerCase().replace(/[-–\s]+/g, ' ').trim();
  const element = (tag, text, cls) => {
    const node = document.createElement(tag);
    if (text != null) node.textContent = text;
    if (cls) node.className = cls;
    return node;
  };
  const path = (target, d, color) => {
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    line.setAttribute('d', d);
    line.setAttribute('stroke', color);
    target.append(line);
    return line;
  };
  const types = {
    'uses-result':'Result Reference', 'variant-of':'Variant',
    'lean-needs':'Lean Project Dependency', 'bibliography':'Bibliography',
    'readme-link':'README Link', 'reading-order':'Reading Order'
  };
  const groups = [
    ['Goldreich & Obfuscation','#ff9967'], ['Secret Keys','#76dbff'],
    ['Equations & Noise','#ffcf72'], ['Codes & Algebra','#71e2c3'],
    ['Learning & Complexity','#b8a2ff'], ['Other Goals & Models','#ff99c5']
  ].map(([label,color], i) => ({label,color,title:family.options[i+1].text, members:[]}));
  const notes = new Map();
  for (const row of table.tBodies[0].rows) {
    const {id,group} = row.dataset;
    const link = row.querySelector('a');
    const note = {
      id:Number(id), group, row, link, original:link.href, title:link.querySelector('b').textContent,
      premise:row.cells[1].textContent, result:row.cells[2].textContent
    };
    note.index = normalize([note.title,groups[group].title,note.premise,note.result].join(' '));
    notes.set(note.id,note);
    groups[group].members.push(note);
  }
  const all = [...notes.values()].sort((a,b)=>a.id-b.id);
  const byHash = () => notes.get(Number(location.hash.match(/^#note-(\d+)$/)?.[1]));
  let chosen = byHash() || notes.get(18);
  let results = all;
  let edges = [];
  let inTable = false;
  let linked = new Map();
  const curves = [];

  // Leave a half-slot gap at each group boundary. Positions stay fixed while filtering.
  function makeWheel() {
    const offset = (angle,r=211) => [256+r*Math.sin(angle),256-r*Math.cos(angle)];
    const unit = 2*Math.PI/(notes.size+groups.length*.5);
    let pos = .25;
    for (const g of [0,1,4,5,3,2]) {
      const group = groups[g];
      const start = pos*unit;
      const end = (pos+group.members.length)*unit;
      const arc = path($('#route-arcs'),'M'+offset(start,242)+' A242 242 0 0 1 '+offset(end,242),group.color);
      const toggle = element('button', group.label);
      toggle.type = 'button';
      toggle.title = group.title;
      toggle.style.setProperty('--tone',group.color);
      toggle.addEventListener('click',()=>{
        family.value = family.value === String(g) ? '' : String(g);
        update();
      });
      $('.route-names').append(toggle);
      Object.assign(group,{arc,toggle});
      for (const n of group.members) {
        n.xy = offset((pos+.5)*unit);
        pos++;
        const node = element('button',num(n.id),'route-node');
        node.type = 'button';
        node.dataset.id = n.id;
        node.setAttribute('aria-label', 'Note '+num(n.id)+' · '+n.title);
        node.style.left = n.xy[0]/5.12+'%';
        node.style.top = n.xy[1]/5.12+'%';
        node.style.setProperty('--tone',group.color);
        // Keyboard activation on a stacked map scrolls the selected node out of view.
        node.addEventListener('click',event=>choose(n,stacked.matches && event.detail===0));
        const preview = () => {
          tip.textContent = num(n.id)+' · '+n.title;
          tip.hidden = false;
        };
        node.addEventListener('pointerenter', e=>{if(e.pointerType==='mouse') preview();});
        node.addEventListener('focus',()=>{ if(node.matches(':focus-visible')) preview(); });
        node.addEventListener('pointerleave',()=>tip.hidden=true);
        node.addEventListener('blur',()=>tip.hidden=true);
        graph.append(node);
        n.node = node;
      }
      pos+=.5;
    }
    // Reciprocal links share one chord. Keep reading suggestions on a separate curve.
    const pairs = new Map();
    for (const edge of edges) {
      const a = Math.min(edge.source,edge.target), b = Math.max(edge.source,edge.target);
      const order = edge.type==='reading-order';
      const key = [a,b,order].join('-');
      if (!pairs.has(key)) {
        const p=notes.get(a).xy, q=notes.get(b).xy;
        const bend=order ? .60 : .34;
        const mid = p.map((x,i)=>256+((x+q[i])/2-256)*bend);
        const line=path($('#route-lines'),'M'+p+' Q'+mid+' '+q,order?'#ffd582':'#83c5fa');
        if(order) line.classList.add('order');
        pairs.set(key,{a,b,line,kinds:new Set()});
      }
      pairs.get(key).kinds.add(edge.type);
    }
    curves.push(...pairs.values());
  }

  function connections(note,links) {
    const out = new Map();
    for (const link of links) {
      const id = link.source === note.id ? link.target : link.target === note.id ? link.source : null;
      if (id===null) continue;
      if (!out.has(id)) out.set(id,[]);
      out.get(id).push(link);
    }
    return out;
  }

  // Explicit directions in text avoid overlapping arrowheads on reciprocal edges.
  function describe(parent,a,b,links) {
    for (const [from,to] of [[a,b],[b,a]]) {
      const labels=Object.keys(types).filter(t=>links.some(e=>e.source===from && e.type===t));
      if (!labels.length) continue;
      const line=element('span',null,'route-direction');
      line.append(element('b',num(from)+' → '+num(to)),labels.map(t=>types[t]).join(' · '));
      parent.append(line);
    }
  }

  function paintDetail() {
    const n=chosen;
    $('#route-number').textContent='Note '+num(n.id)+'  /  '+groups[n.group].label;
    panel.querySelector('h2').textContent=n.title;
    $('#route-premise').textContent=n.id===89?'Model Restriction':'Assumption';
    const [first,second]=panel.querySelectorAll('dd');
    first.textContent=n.premise;
    second.textContent=n.result;
    $('#route-original').href=n.original;
    $('#route-copy').textContent='Copy Link';
    $('#previous-note').disabled=$('#next-note').disabled=results.length<2;
    const related=$('#related-notes');
    related.replaceChildren();
    $('#related-title').textContent='Related Notes ('+linked.size+')';
    if (!linked.size) {
      related.append(element('p',linkType.value?'No links of this type for this note.':'No recorded links to the other 28 notes.','route-none'));
    }
    // Surface explicit result references and variants before general citations.
    const priority = links=>links.some(e=>e.type==='uses-result') ? 0 : links.some(e=>e.type==='variant-of') ? 1 : 2;
    const sorted=[...linked].sort(([a,x],[b,y])=>priority(x)-priority(y) || a-b);
    for (const [id,links] of sorted) {
      const next=notes.get(id);
      const button=element('button',null,'route-related');
      button.type='button';
      const label=element('strong',num(id)+' · '+next.title);
      label.append(element('span','→'));
      button.append(label);
      describe(button,n.id,id,links);
      button.addEventListener('click',()=>choose(next,true));
      related.append(button);
    }
    related.scrollTop=0;
  }

  function showView(tableView) {
    inTable=tableView;
    $('#show-map').setAttribute('aria-pressed',String(!tableView));
    $('#show-table').setAttribute('aria-pressed',String(tableView));
    $('#route-map').hidden=tableView || !results.length;
    table.hidden=!tableView || !results.length;
  }

  function update() {
    tip.hidden=true;
    const q=normalize(query.value);
    const number=/^#?\d+$/.test(q)?Number(q.replace('#','')):null;
    const type=linkType.value;
    const filtered=type ? edges.filter(e=>e.type===type) : edges;
    const endpoints=new Set(filtered.flatMap(e=>[e.source,e.target]));
    results=all.filter(n=>(!family.value || n.group===family.value) &&
      (number===null ? n.index.includes(q) : n.id===number) && (!type || endpoints.has(n.id)));
    if (!results.includes(chosen)) chosen=results[0];
    const matches=new Set(results.map(n=>n.id));
    const status=$('#route-status');
    status.textContent=!results.length?'No notes match these filters. Try another search or reset the map.':
      results.length!==notes.size ? results.length+' of '+notes.size+' notes match. Selecting a related note outside the results clears the filters.' : '';
    showView(inTable);
    linked=chosen ? connections(chosen,filtered) : new Map();
    for (const n of all) {
      n.row.hidden=!matches.has(n.id);
      n.node.disabled=n.row.hidden;
      n.node.setAttribute('aria-pressed',String(chosen===n));
      n.node.classList.toggle('connected',linked.has(n.id));
    }
    groups.forEach((group,i)=>{
      group.toggle.setAttribute('aria-pressed',String(family.value===String(i)));
      group.arc.classList.toggle('dim',!group.members.some(n=>matches.has(n.id)));
    });
    if (!chosen) return;
    for (const {a,b,kinds,line} of curves) {
      const active=a===chosen.id||b===chosen.id;
      const show=(!type||kinds.has(type))&&(active||(matches.has(a)&&matches.has(b)));
      line.style.display=show?'':'none';
      line.classList.toggle('active',active);
      if (show && active) line.parentNode.append(line);
    }
    $('#route-count').textContent=results.length===notes.size ?
      notes.size+' notes · '+edges.length+' links' : results.length+' of '+notes.size+' notes';
    paintDetail();
    if (byHash() && byHash()!==chosen) history.replaceState(null,'','#note-'+chosen.id);
  }

  function choose(note,focus=false) {
    if (!results.includes(note)) controls.reset();
    chosen=note;
    const wasTable=inTable;
    inTable=false;
    history.replaceState(null,'','#note-'+chosen.id);
    update();
    if (focus||wasTable) panel.querySelector('h2').focus({preventScroll:true});
    if (stacked.matches) {
      $('.route-overview').scrollIntoView({block:'nearest'});
    } else if (wasTable || focus) {
      $('#route-map').scrollIntoView({block:'nearest'});
    }
  }
  function comparison() {
    const other=notes.get(Number(compareWith.value));
    const pair=$('#compare-pair');
    pair.replaceChildren();
    for (const n of [chosen,other]) {
      const col=element('section');
      col.append(element('h3',num(n.id)+' · '+n.title));
      const dl=element('dl');
      dl.append(element('dt',n.id===89?'Model Restriction':'Assumption'),element('dd',n.premise),
        element('dt','Reported Construction'),element('dd',n.result));
      col.append(dl);
      pair.append(col);
    }
    const links=connections(chosen,edges).get(other.id);
    const block=$('#compare-links');
    block.replaceChildren();
    if(links) describe(block,chosen.id,other.id,links);
    else block.append(element('p','No direct link is recorded for this pair.'));
    block.append(element('p',chosen.group===other.group?'Shared editorial group · '+groups[chosen.group].title:'These notes are in different editorial groups.'));
  }
  function start(data) {
    edges=data.edges.filter(e=>notes.has(e.source)&&notes.has(e.target));
    for (const [key,name] of Object.entries(types)) linkType.add(new Option(name,key));
    for (const n of all) {
      n.index+=' '+normalize([data.notes[n.id].title,...data.notes[n.id].tags].join(' '));
      n.link.href='#note-'+n.id;
      n.link.addEventListener('click',e=>{
        if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        choose(n,true);
      });
    }
    makeWheel();
    controls.hidden=false;
    controls.addEventListener('submit',e=>e.preventDefault());
    query.addEventListener('input',update);
    family.addEventListener('change',update);
    linkType.addEventListener('change',update);
    $('#route-reset').addEventListener('click',()=>{ controls.reset(); chosen=notes.get(18); update(); });
    $('#show-map').addEventListener('click',()=>showView(false));
    $('#route-up').addEventListener('click',()=>{
      chosen.node.focus({preventScroll:true});
      $('.route-visual').scrollIntoView({block:'start'});
    });
    $('#show-table').addEventListener('click',()=>showView(true));
    const step=delta=>choose(results[(results.indexOf(chosen)+delta+results.length)%results.length]);
    $('#previous-note').addEventListener('click',()=>step(-1));
    $('#next-note').addEventListener('click',()=>step(1));
    $('#route-compare').addEventListener('click',()=>{
      compareWith.replaceChildren();
      for (const n of all) if (n!==chosen) compareWith.add(new Option(num(n.id)+' · '+n.title,n.id));
      compareWith.value=String(chosen.id===18 ? 33 : linked.keys().next().value || 18);
      comparison();
      dialog.showModal();
      dialog.scrollTop=0;
    });
    compareWith.addEventListener('change',comparison);
    $('#route-copy').addEventListener('click',async e=>{
      const button=e.currentTarget;
      const href=location.origin+location.pathname+'#note-'+chosen.id;
      try {
        await navigator.clipboard.writeText(href);
        button.textContent='Link Copied';
      } catch {
        window.prompt('Copy this link to the note',href);
      }
    });
    window.addEventListener('hashchange',()=>{ if(byHash()) choose(byHash()); });
    update();
  }
  fetch(root.dataset.catalog).then(r=>{
    if (!r.ok) throw new Error('Catalog unavailable');
    return r.json();
  }).then(start).catch(error=>{
    controls.hidden=true;
    $('#route-map').hidden=true;
    $('#route-status').textContent='The connection map could not load. All 29 notes are available in the table below.';
    for (const n of all) { n.row.hidden=false; n.link.href=n.original; }
    table.hidden=false;
    console.error(error);
  });
})();
