// The data file is a local, public metadata export. Render all labels as text.
(() => {
  const root = document.querySelector('#map');
  const $ = selector => root.querySelector(selector);
  const el = (tag, text, cls) => {
    const out = document.createElement(tag);
    if (text != null) out.textContent = text;
    if (cls) out.className = cls;
    return out;
  };
  const button = (text, action, cls) => {
    const out = el('button', text, cls);
    out.type = 'button';
    out.addEventListener('click', action);
    return out;
  };
  const pad = id => String(id).padStart(3,'0');
  // Capitalize ordinary words only. Preserve identifiers, notation and mixed-case names.
  const connectors = new Set('a an the and but or nor as at by for from in into of on over per to under with'.split(' '));
  const titleCase = text => text.replace(/(^|[\s–-])([a-z]+)(?=$|[\s,–-])/g, (match,sep,word,i) => {
    if (sep && i + match.length < text.length && connectors.has(word)) return match;
    return sep + word[0].toUpperCase() + word.slice(1);
  });
  const display = text => titleCase(text.replace(/-/g,' '));
  // Tags use lowercase slugs for search and filtering. Restore named forms in the UI.
  const tagNames = new Map((
    'ML DSA MPC NIST PQC AArch64 ECC ECDH ECDSA RFC KEM SHA3 SHAKE FrodoKEM LWE OPRF PRF VOPRF AES ' +
    'FAEST VOLE MQOM SDitH PPSS BLS MAC RSA VRF AEAD CMAC HKDF HMAC KDF SLH ISA CCA iO OWF PKE ' +
    'ShannonKEM LPN EKEX XOR FHE PRG SPN CBC MinRank LWR BDD DNF SAT MCSP 3SUM APSP PRP 2PC OT SFE ' +
    'SZK TDF VBB GGM NIKE CSP VCVio'
  ).split(' ').map(name=>[name.toLowerCase(),name]));
  const tagLabel = slug => titleCase(slug.split('-').map(part=>tagNames.get(part)||part).join('-'));
  const normalize = text => text.toLowerCase().replace(/[-–]/g,' ').replace(/\s+/g,' ').trim();
  const count = n => n.toLocaleString('en-US');
  const model = {B:'Classical and Quantum', C:'Classical', Q:'Quantum', H:'Quantum Premise', N:'Not Model-Specific', U:'Unassigned or Varies'};
  const scope = {scoped:'Parameter-Specific', varies:'Varies by Claim', restricted:'Restricted Resources',
    asymptotic:'Asymptotic', structural:'Structural', unassigned:'Unassigned', na:'Not Applicable'};
  const proof = {none:'Orientation Only', library:'Shared Library', manifest:'Manifest Indexed',
    'checker-notes':'Checker Documentation', 'replay-reported':'Scoped Replay Reported'};
  const standard = {guide:'Guide', specified:'Specified Primitive', draft:'Draft', catalog:'Document Catalog',
    model:'Formal Model', experimental:'Experimental', research:'Research', na:'Not Applicable'};
  const relations = {'readme-link':'README Link',bibliography:'Bibliography','lean-needs':'Lean Project Dependency',
    'reading-order':'Suggested Reading Order','uses-model':'Model Reference','uses-result':'Result Reference',
    'compares-games':'Game Comparison','variant-of':'Variant',incorporates:'Component',compares:'Comparison'};
  const domain = {mpc:'MPC','formal-methods':'Formal Methods'};
  const artifact = {'code-dir':'Code','vectors-dir':'Test Vectors','benchmark-dir':'Benchmarks',
    'lean-guide':'Lean Guide',lean:'Lean Files',paper:'Paper',manifest:'Manifest',soundness:'Soundness Documentation'};

  function start({areas, notes, edges, trails, details}) {
    const catalog = $('.catalog');
    const form = $('.catalog-tools');
    const fields = form.elements;
    const search = $('input[type="search"]');
    const more = $('.more-filters');
    const meta = $('.directory-meta');
    const list = $('.directory');
    const panel = $('.record');
    const tray = $('.compare-tray');
    const dialog = $('.comparison-dialog');
    areas = areas.map(a => ({...a, label:titleCase(a.label)}));
    const areaOf = new Map(areas.map(a => [a.id,a]));
    const publicKey = $('.pke-filter');
    const constructionGroups = new Map();
    for (const link of document.querySelectorAll('.construction-links a[data-note]')) {
      constructionGroups.set(Number(link.dataset.note),link.closest('details'));
    }
    publicKey.querySelector('span').textContent = constructionGroups.size;
    publicKey.hidden = !constructionGroups.size;
    const onlyConstructions = () => publicKey.getAttribute('aria-pressed') === 'true';
    form.addEventListener('reset',()=>publicKey.setAttribute('aria-pressed','false'));
    const pins = new Set();
    let selected = null;
    let visible = new Set();
    let map;
    const children = notes.map(() => []);
    const outgoing = notes.map(() => new Map());
    const incoming = notes.map(() => new Map());
    for (const d of details) children[d.parent].push(d);
    function connect(index,id,other,type) {
      if (!index[id].has(other)) index[id].set(other,[]);
      index[id].get(other).push(type);
    }
    for (const {source,target,type} of edges) {
      connect(outgoing,source,target,type);
      connect(incoming,target,source,type);
    }
    const textIndex = notes.map(n => normalize([n.title, areaOf.get(n.area).label, n.kind, ...n.tags,
      ...n.domains, ...n.standards, ...children[n.id].map(d=>d.name)].join(' ')));
    notes = notes.map(n => ({...n, title:titleCase(n.title)}));

    // A single set of filters drives the list, the clickable graph and the link count.
    const facets = [
      ['tags','Topic or Primitive'], ['kind','Research Type'], ['domains','Domain',domain],
      ['model','Model',model], ['level','Claim Scope',scope], ['standard','Standards Role',standard],
      ['proof','Verification Evidence',proof], ['flags','Artifact',artifact], ['relation','Link Type',relations]
    ];
    for (const a of areas) fields.area.add(new Option(a.label,a.id));
    for (const t of trails) fields.trail.add(new Option(titleCase(t.title),t.id));
    for (const [key,label,labels={}] of facets) {
      const control = el('select');
      control.name = key;
      control.add(new Option('All',''));
      const values = key === 'relation' ? Object.keys(relations) : [...new Set(notes.flatMap(n=>n[key]))].sort();
      for (const value of values) control.add(new Option(labels[value] || (key==='tags' ? tagLabel(value) : display(value)),value));
      const wrap = el('label',label);
      wrap.append(control);
      $('#catalog-filters').append(wrap);
    }
    function getResults() {
      const q = normalize(search.value);
      const id = /^#?\d+$/.test(q) ? Number(q.replace('#','')) : null;
      const trail = trails.find(t=>t.id===fields.trail.value);
      const ordered = trail ? trail.members.map(i=>notes[i]) : notes;
      const active = facets.filter(([key])=>fields[key].value);
      const flagged = onlyConstructions();
      const results = ordered.filter(n => {
        if (flagged && !constructionGroups.has(n.id)) return false;
        if (fields.area.value && n.area!==fields.area.value) return false;
        if (id === null ? !textIndex[n.id].includes(q) : id !== n.id) return false;
        return active.every(([key]) => {
          const val = fields[key].value;
          if (key==='relation') return [outgoing,incoming].some(index =>
            Array.from(index[n.id].values()).some(types=>types.includes(val)));
          return Array.isArray(n[key]) ? n[key].includes(val) : n[key]===val;
        });
      });
      more.querySelector('span').textContent = active.length ? 'Filters ('+active.length+')' : 'Filters';
      $('.reset').hidden = !active.length && !q && !fields.area.value && !trail && !flagged;
      visible = new Set(results.map(n=>n.id));
      return results;
    }

    function plot() {
      const area = fields.area.value;
      const relation = fields.relation.value;
      const {linkCount,neighborCount} = map.update({visible,selected,area,relation});
      const subject = selected === null ? visible.size+' of '+notes.length+' entries'
        : pad(selected)+' · '+neighborCount+(neighborCount===1?' neighbor':' neighbors');
      $('.link-total').textContent = subject+' · '+linkCount+(linkCount===1?' link':' links')+(area?' in area':'');
      $('.map-key span:last-child').textContent = area ? 'Area expanded' : 'Select an area to expand it';
    }

    const subtitle = n => [...new Set([areaOf.get(n.area).short,display(n.kind)])].join(' · ');

    function paintList() {
      const results = getResults();
      meta.querySelector('[role=status]').textContent = results.length+(results.length===1?' entry':' entries');
      list.replaceChildren();
      if (!results.length) list.append(el('p','No matches. Clear the filters or try another title.','no-results'));
      for (const n of results) {
        const area = areaOf.get(n.area);
        const row = el('div',null,'catalog-row');
        const entry = button(null,()=>openEntry(n.id),'entry');
        entry.dataset.id = n.id;
        entry.style.setProperty('--area-color',area.color);
        entry.append(el('span',pad(n.id),'entry-number'));
        const name = el('span',n.title);
        const description=el('small',subtitle(n));
        if (constructionGroups.has(n.id)) {
          const badge=el('span','PKE','pke-badge');
          badge.title='Public-Key Construction';
          description.append(' ',badge);
        }
        name.append(description);
        entry.append(name);
        row.append(entry,pinButton(n.id));
        list.append(row);
      }
      list.scrollTop = 0;
      plot();
    }

    function showList(restoreFocus=false) {
      const previous = selected;
      selected = null;
      if (location.hash.startsWith('#note-') || location.hash==='#public-key-map') {
        history.replaceState(null,'',onlyConstructions()?'#public-key-map':'#map');
      }
      panel.hidden = true;
      list.hidden = false;
      meta.hidden = false;
      paintList();
      if (restoreFocus && previous !== null) {
        const row = list.querySelector('[data-id="'+previous+'"]');
        if (row) {
          row.focus({preventScroll:true});
          row.scrollIntoView({block:'nearest'});
        }
      }
    }

    function filterBy(key, value) {
      form.reset();
      fields[key].value = value;
      showList();
      list.focus({preventScroll:true});
      list.scrollIntoView({block:'nearest'});
    }

    function pinButton(id) {
      const pin = button(null,()=>{
        if (pins.has(id)) pins.delete(id);
        else if (pins.size<2) pins.add(id);
        paintPins();
        if (pins.size===2) {
          $('.open-compare').focus({preventScroll:true});
          tray.scrollIntoView({block:'nearest'});
        }
      },'pin');
      pin.dataset.pin = id;
      updatePin(pin);
      return pin;
    }
    function updatePin(pin) {
      const id = Number(pin.dataset.pin);
      const added = pins.has(id);
      pin.textContent = added ? '✓' : '+';
      pin.disabled = !added && pins.size===2;
      pin.setAttribute('aria-pressed',String(added));
      pin.title = (added ? 'Remove from Comparison' : 'Add to Comparison')+' · '+notes[id].title;
      pin.setAttribute('aria-label',pin.title);
    }
    function paintPins() {
      tray.hidden = !pins.size;
      const chips = tray.querySelector('div');
      chips.replaceChildren();
      for (const id of pins) {
        const chip = button(pad(id)+' ×',()=>{pins.delete(id);paintPins();});
        chip.setAttribute('aria-label','Remove '+notes[id].title);
        chip.title = notes[id].title;
        chips.append(chip);
      }
      $('.open-compare').disabled = pins.size!==2;
      $('.open-compare').textContent = pins.size===2 ? 'Compare Entries' : 'Add a Second Entry';
      catalog.querySelectorAll('.pin').forEach(updatePin);
    }

    const facts = [
      ['Research Area',n=>areaOf.get(n.area).label], ['Type',n=>display(n.kind)],
      ['Domains',n=>n.domains.map(d=>domain[d]||display(d)).join(', ')], ['Model',n=>model[n.model]],
      ['Claim Scope',n=>scope[n.level]], ['Standards Role',n=>standard[n.standard]],
      ['Referenced Documents',n=>n.standards.join(', ') || 'None Indexed'],
      ['Evidence',n=>proof[n.proof]], ['Manifest Entries',n=>n.entries==null?'Not Indexed':count(n.entries)],
      ['Indexed Artifacts',n=>n.flags.map(f=>artifact[f]||display(f)).join(', ')||'Guide'],
      ['Git File Counts',n=>n.paths ? count(n.paths)+' total · '+count(n.lean)+' Lean · '+n.pdf+' PDF · '+n.svg+' SVG' : 'Introductory README']
    ];
    function compare() {
      if (pins.size!==2) return;
      const pair = [...pins].map(id=>notes[id]);
      const table = el('table');
      const heads = table.createTHead().insertRow();
      heads.append(el('th','Entry'));
      for (const n of pair) {
        const th = el('th');
        th.scope='col';
        th.append(button(pad(n.id)+' · '+n.title,()=>{dialog.close();openEntry(n.id);}));
        heads.append(th);
      }
      const body=table.createTBody();
      const rows = [...facts,['Tags',n=>n.tags.map(tagLabel).join(', ')]];
      if (pair.every(n=>n.summary)) rows.unshift(['Focus',n=>n.summary]);
      for (const [label,read] of rows) {
        const row=body.insertRow();
        const th=el('th',label);
        th.scope='row';
        row.append(th,...pair.map(n=>el('td',read(n))));
      }
      const content = $('.comparison-content');
      content.replaceChildren(table);
      for (const [a,b] of [pair,[pair[1],pair[0]]]) {
        const types=outgoing[a.id].get(b.id);
        if (types) content.append(el('p',pad(a.id)+' → '+pad(b.id)+' · '+types.map(t=>relations[t]).join(', ')));
      }
      content.append(el('p','Evidence labels describe repository reports. Manifest entries count declarations. No proofs were rerun here.'));
      dialog.showModal();
      dialog.scrollTop=0;
    }

    function fold(name, open=false) {
      const details=el('details');
      details.append(el('summary',name));
      details.open=open;
      return details;
    }

    function subentries(n) {
      const items=children[n.id];
      const hits=items.filter(d=>search.value && normalize(d.name).includes(normalize(search.value)));
      const block=fold((n.id===14?'Standards Documents':'Subentries')+' ('+items.length+')',hits.length>0);
      const ordered = [...hits, ...items.filter(d=>!hits.includes(d))];
      for (const item of ordered) {
        const line=el('p',item.id.slice(3)+' · '+titleCase(item.name),'subentry');
        if (item.body) line.append(el('small',[item.body,item.clauses+' clauses',item.theorems+' named theorems'].join(' · ')));
        block.append(line);
      }
      return block;
    }

    function linksFor(n,index,label) {
      const type=fields.relation.value;
      const neighbors=[...index[n.id]].filter(([,types])=> !type || types.includes(type));
      if (!neighbors.length) return;
      const block=fold(label+' ('+neighbors.length+')',true);
      for (const [id,types] of neighbors) {
        const link=button(pad(id)+' · '+notes[id].title,()=>openEntry(id),'neighbor-link');
        link.append(el('small',types.filter(t=>!type || type===t).map(t=>relations[t]).join(' · ')));
        block.append(link);
      }
      panel.append(block);
    }

    function openEntry(id,focus=true) {
      const n=notes[id];
      if (!n) return;
      if (!visible.has(id)) { form.reset(); getResults(); }
      selected=id;
      meta.hidden=list.hidden=true;
      panel.hidden=false;
      const nav=el('div',null,'record-nav');
      nav.append(button('← Entries',()=>showList(true)),pinButton(id));
      const headline=el('h3',n.title);
      const body=el('div',null,'record-body');
      body.append(el('span',pad(id)+' · '+subtitle(n),'record-label'),headline);
      const intro=n.summary || (id===0 && 'Start here for the repository introduction and licensing information.');
      if (intro) body.append(el('p',intro));
      if (document.getElementById('read-'+id)) {
        const essay=el('a',id===18?'Why Note 018 Caught My Attention →':'Read My Notes →','group-link');
        essay.href='#read-'+id;
        essay.setAttribute('aria-haspopup','dialog');
        body.append(essay);
      }
      if (constructionGroups.has(id)) {
        const dedicated=el('a','View on the 29-Note Map ↗','route-link');
        dedicated.href=$('.dedicated-map').href+'#note-'+id;
        body.append(dedicated);
      }
      const source=el('a',n.folder ? 'Original Folder ↗' : 'Source Index · '+String(id).padStart(6,'0')+' ↗');
      source.href = root.dataset.snapshot+'/notes'+(n.folder?'/'+n.folder:'');
      const actions=el('div',null,'record-actions');
      const permalink=location.origin+location.pathname+'#note-'+id;
      const copy=button('Copy Link',async()=>{
        try {
          await navigator.clipboard.writeText(permalink);
          copy.textContent='Link copied';
        } catch {
          const url=el('input');
          url.readOnly=true;
          url.value=permalink;
          url.setAttribute('aria-label','Link to This Entry');
          copy.replaceWith(url);
          url.select();
        }
      });
      copy.setAttribute('aria-live','polite');
      actions.append(source,copy);
      body.append(actions);
      const tags=el('div',null,'tag-buttons');
      for (const t of n.tags) tags.append(button(tagLabel(t),()=>filterBy('tags',t)));
      body.append(tags);
      const factsBlock=fold('Classification and Evidence');
      const dl=el('dl');
      for (const [label,read] of facts) dl.append(el('dt',label),el('dd',read(n)));
      factsBlock.append(dl,el('p','I’m reporting the authors’ checks. I haven’t rerun them.'));
      panel.replaceChildren(nav,body);
      if (children[id].length) panel.append(subentries(n));
      panel.append(factsBlock);
      linksFor(n,outgoing,'Links from '+pad(id));
      linksFor(n,incoming,'Links to '+pad(id));
      if (!outgoing[id].size && !incoming[id].size) panel.append(el('p','No labeled connections in this catalog.','no-results'));
      panel.scrollTop=0;
      plot();
      history.replaceState(null,'','#note-'+id);
      if (focus) {
        panel.focus({preventScroll:true});
        panel.scrollIntoView({block:'nearest'});
      }
    }

    function showConstructions() {
      form.reset();
      publicKey.setAttribute('aria-pressed','true');
      showList();
      $('.explorer-heading').scrollIntoView();
    }
    let readingMapLink;
    function fromHash(event) {
      const requested = readingMapLink === location.hash;
      readingMapLink = null;
      // Closing an essay preserves the record. An explicit map link scrolls to it.
      if (!requested && event?.oldURL.includes('#read-') && (
        location.hash === '#note-'+selected ||
        (location.hash === '#public-key-map' && onlyConstructions())
      )) return;
      const match=location.hash.match(/^#note-(\d+)$/);
      if (match && notes[Number(match[1])]) {
        openEntry(Number(match[1]),false);
        $('.explorer-heading').scrollIntoView();
        // In the stacked layout, keep as much of the graph visible as possible
        // while bringing the selected entry into view.
        if (panel.getBoundingClientRect().bottom > innerHeight) {
          panel.scrollIntoView({block:panel.offsetHeight < innerHeight ? 'nearest' : 'start'});
        }
        if (requested) panel.focus({preventScroll:true});
      } else if (location.hash==='#public-key-map') {
        showConstructions();
      } else if (location.hash==='#map' && (selected!==null || onlyConstructions())) {
        form.reset();
        showList();
      } else if (location.hash) {
        const target = document.getElementById(location.hash.slice(1));
        if (target?.matches('details')) {
          target.open=true;
          target.scrollIntoView();
        }
      }
    }
    catalog.hidden=false;
    $('.catalog-status').hidden=true;
    map=window.FrontierNetwork($('#note-network'),{
      areas,notes,edges,onSelect:openEntry,
      onArea:val=>{ fields.area.value=val; showList(); }
    });
    form.addEventListener('submit',e=>e.preventDefault());
    form.addEventListener('change',e=>{ if (e.target.tagName==='SELECT') showList(); });
    search.addEventListener('input',()=>showList());
    publicKey.addEventListener('click',()=>{
      const active = !onlyConstructions();
      publicKey.setAttribute('aria-pressed',String(active));
      showList();
      history.replaceState(null,'',active?'#public-key-map':'#map');
    });
    $('.reset').addEventListener('click',()=>{form.reset();showList();search.focus({preventScroll:true});});
    more.addEventListener('click',()=>{
      const panel=$('#catalog-filters');
      panel.hidden=!panel.hidden;
      more.setAttribute('aria-expanded',String(!panel.hidden));
    });
    $('.open-compare').addEventListener('click',compare);
    document.addEventListener('click',e=>{
      const link=e.target.closest('a[href^="#"]');
      if (link?.closest('#note-reader') && link.hash.startsWith('#note-') &&
          !e.ctrlKey && !e.metaKey && !e.altKey && !e.shiftKey) readingMapLink=link.hash;
      if (link && link.hash===location.hash) fromHash();
    });
    window.addEventListener('hashchange',fromHash);
    paintList();
    fromHash();
    // Loading the data changes the height above article anchors.
    if (location.hash && !location.hash.startsWith('#read-')) {
      document.getElementById(location.hash.slice(1))?.scrollIntoView();
    }
  }

  fetch(root.dataset.catalog).then(response=>{
    if (!response.ok) throw new Error('Could not load the research catalog');
    return response.json();
  }).then(start).catch(error=>{
    $('.catalog').hidden=true;
    $('.catalog-status').hidden=false;
    $('.catalog-status').prepend('The interactive map is unavailable. ');
    console.error(error);
  });
})();
