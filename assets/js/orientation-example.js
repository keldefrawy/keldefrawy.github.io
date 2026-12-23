(() => {
  const figure = document.querySelector('.orientation-example');
  if (!figure) return;

  const svg = figure.querySelector('svg');
  const background = svg.querySelector('.orientation-background');
  const spokes = svg.querySelector('.orientation-spokes');
  const slider = figure.querySelector('input');
  const degree = 9;

  function draw(parent, name, attrs) {
    const element = document.createElementNS(svg.namespaceURI, name);
    for (const [key, value] of Object.entries(attrs)) element.setAttribute(key, value);
    parent.append(element);
    return element;
  }

  // Join each pair of outer vertices once. Only the edges touching v matter here.
  const outer = [];
  const edges = [];
  for (let i = 0; i < degree; i++) {
    const angle = 360 * i / degree;
    const radians = angle * Math.PI / 180;
    const x = 96 * Math.sin(radians);
    const y = -96 * Math.cos(radians);
    for (const point of outer) {
      draw(background, 'line', { x1: point.x, y1: point.y, x2: x, y2: y });
    }
    outer.push({ x, y });

    const edge = draw(spokes, 'g', { transform: `rotate(${angle})` });
    draw(edge, 'line', { y2: -96, stroke: 'currentColor', 'stroke-width': 2.5 });
    draw(edge, 'circle', { cy: -96, r: 5, fill: 'white', stroke: 'currentColor', 'stroke-width': 2.5 });
    const arrow = draw(edge, 'path', { d: 'M0 -64 L6 -51 L0 -54 L-6 -51 Z', fill: 'currentColor' });
    edges.push({ edge, arrow });
  }

  function update() {
    const k = slider.valueAsNumber;
    const incoming = degree - k;
    edges.forEach(({ edge, arrow }, index) => {
      edge.classList.toggle('outgoing', index < k);
      arrow.setAttribute('transform', index < k ? 'rotate(0)' : 'rotate(180 0 -58)');
    });
    svg.setAttribute('aria-label', `Complete graph on ten vertices. Vertex v has ${k} outgoing and ${incoming} incoming edges.`);
    figure.querySelector('[data-outgoing]').textContent = k;
    figure.querySelector('[data-incoming]').textContent = incoming;
    figure.querySelector('[data-difference]').textContent = String(k - incoming).replace('-', '−');
  }

  slider.addEventListener('input', update);
  update();
})();
