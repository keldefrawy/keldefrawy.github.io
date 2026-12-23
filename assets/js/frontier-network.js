// The adjacent list provides keyboard access to every note and filter.
window.FrontierNetwork = function (container, {areas, notes, edges, onSelect, onArea}) {
  const element = (parent, tag, attrs = {}, text) => {
    const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [key, value] of Object.entries(attrs)) el.setAttribute(key, value);
    if (text !== undefined) el.textContent = text;
    parent.append(el);
    return el;
  };
  const number = id => String(id).padStart(3, '0');
  const tip = document.createElement('div');
  tip.className = 'network-tip';
  tip.hidden = true;
  const svg = element(container, 'svg', {viewBox: '0 0 720 560', role: 'img'});
  const name = element(svg, 'title');
  const lines = element(svg, 'g', {class: 'links'});
  const points = element(svg, 'g');
  const labels = element(svg, 'g');
  container.append(tip);

  // Fixed editorial anchors keep the overview stable as filters change.
  const anchors = [
    [73,82],[186,68],[316,37],[476,46],[289,140],[435,140],[605,91],
    [365,262],[202,221],[530,222],[364,400],[477,355],[245,361],
    [645,193],[620,325],[575,450],[438,482],[268,482],[145,450],[92,323],[80,193]
  ];
  const groups = areas.map((area, index) => ({
    ...area, anchor: anchors[index],
    members: notes.filter(n => n.area === area.id)
  }));

  // Parallel references share a curve. Their individual types still filter independently.
  const pairs = new Map();
  for (const {source, target, type} of edges) {
    const key = [Math.min(source, target), Math.max(source, target)].join('-');
    if (!pairs.has(key)) pairs.set(key, {source, target, types: []});
    // Retain labels in both directions even when they have the same type.
    pairs.get(key).types.push(type);
  }
  const nodes = new Map();
  let links = [];
  let current;

  function interactive(el, label, action) {
    el.setAttribute('aria-label', label);
    el.addEventListener('click', () => { tip.hidden = true; action(); });
    el.addEventListener('pointerleave', () => { tip.hidden = true; });
    el.addEventListener('pointerenter', event => {
      if (event.pointerType === 'touch') return;
      tip.textContent = label;
      tip.hidden = false;
      const box = el.getBoundingClientRect();
      const bounds = container.getBoundingClientRect();
      const half = tip.offsetWidth / 2;
      const x = box.left - bounds.left + box.width / 2;
      tip.style.left = Math.min(bounds.width - half, Math.max(half, x)) + 'px';
      tip.style.top = (box.top - bounds.top > tip.offsetHeight + 6
        ? box.top - bounds.top - tip.offsetHeight - 6 : box.bottom - bounds.top + 6) + 'px';
    });
  }

  function layout(area) {
    current = area;
    nodes.clear();
    links = [];
    for (const layer of [points, labels, lines]) layer.replaceChildren();
    tip.hidden = true;
    svg.classList.toggle('expanded', !!area);
    name.textContent = area ? groups.find(g => g.id === area).label : 'Research Areas and Note Connections';
    for (const group of groups) {
      if (area && group.id !== area) continue;
      const [cx, cy] = area ? [360, 300] : group.anchor;
      const count = group.members.length;
      const layer = element(points, 'g', {fill: group.color});
      // A golden-angle spiral separates neighbors without fabricating any connections.
      group.members.forEach(({id, title}, i) => {
        const angle = i * 2.39996 + (area ? 0 : cx);
        const r = Math.sqrt(i + 0.48);
        const radius = area ? r / Math.sqrt(count) : r * (10 + Math.sin(id * 3.9) * 1.4);
        const x = Math.round(cx + Math.cos(angle) * radius * (area ? 321 : 1.22));
        const y = Math.round(cy + Math.sin(angle) * radius * (area ? 217 : 0.91));
        const el = element(layer, 'g', {class: 'node', transform: 'translate('+x+' '+y+')'});
        element(el, 'circle', {'data-id': id, r: area ? 24 : 4});
        if (area) element(el, 'text', {dy: '.34em'}, number(id));
        interactive(el, number(id) + ' · ' + title, () => onSelect(id));
        nodes.set(id, {el, x, y, group});
      });
      const label = element(labels, 'text', {
        x: cx, y: area ? 40 : cy + Math.round(Math.sqrt(count) * 9.5) + 21,
        class: 'area-label' + (!area && count < 8 ? ' compact-hide' : ''),
        fill: group.color, 'data-area': group.id
      }, area ? '← All Areas  /  ' + group.short : group.short);
      interactive(label, area ? 'Show All Areas' : group.label + ' · ' + count + ' entries',
        () => onArea(area ? '' : group.id));
      group.labelElement = label;
    }
    for (const pair of pairs.values()) {
      const a = nodes.get(pair.source), b = nodes.get(pair.target);
      if (!a || !b || a === b) continue;
      const local = a.group === b.group;
      const bend = local ? 0.12 : 0.22;
      const x = Math.round((a.x + b.x) / 2 + bend * (a.y - b.y));
      const y = Math.round((a.y + b.y) / 2 + bend * (b.x - a.x));
      const el = element(lines, 'path', {
        d: 'M'+a.x+' '+a.y+'Q'+x+' '+y+' '+b.x+' '+b.y,
        class: local ? 'local' : 'cross', stroke: a.group.color
      });
      links.push({...pair, el});
    }
  }

  function update({visible, selected = null, area = '', relation = ''}) {
    if (area !== current) layout(area);
    const focus = nodes.has(selected);
    const neighbors = new Set();
    let linkCount = 0;
    const matches = id => !visible || visible.has(id);
    for (const {source, target, types, el} of links) {
      const labels = relation ? types.filter(t => t === relation).length : types.length;
      const touches = focus && (source === selected || target === selected);
      if (labels && touches) neighbors.add(source === selected ? target : source);
      const show = labels > 0 && (focus ? touches : matches(source) && matches(target));
      if (show) linkCount += labels;
      el.classList.toggle('highlight', show && (focus || !!relation));
      el.style.display = show ? '' : 'none';
    }
    const active = new Set();
    for (const [id, {el, group}] of nodes) {
      const bright = focus ? selected === id || neighbors.has(id) : matches(id);
      if (bright) active.add(group.id);
      el.classList.toggle('faded', !bright);
      el.classList.toggle('chosen', selected === id);
    }
    if (!area) {
      for (const g of groups) g.labelElement.classList.toggle('faded', !active.has(g.id));
    }
    return {linkCount, neighborCount: neighbors.size};
  }
  update({});
  return {update};
};
