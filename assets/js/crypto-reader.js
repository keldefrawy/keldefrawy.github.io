// Keep the article, map selection and interactive examples mounted while reading.
(() => {
  const example = document.querySelector('.word-example');
  if (example) {
    const inputs = example.querySelector('fieldset');
    inputs.hidden = false;
    inputs.addEventListener('change', event => {
      const x = event.target.value;
      const match = 'ab'+x === x+'ab';
      for (const word of example.querySelectorAll('b')) word.textContent = x;
      example.querySelector('.word-relation').textContent = match ? '=' : '≠';
      const result = match ? 'The words match.' : 'The words differ.';
      example.querySelector('[role=status]').textContent =
        result+' X has length '+x.length+', which is '+(x.length%2 ? 'odd.' : 'even.');
    });
  }
  const dialog = document.querySelector('#note-reader');
  if (!dialog?.showModal) return;
  const readings = document.querySelector('#readings');
  const back = dialog.querySelector('.reader-back');
  const close = dialog.querySelector('.reader-close');
  const pages = new Map([...readings.children].map(page => ['#' + page.id, page]));
  const positions = new Map();
  let current;
  let opener;
  const depth = () => history.state?.readingDepth || 0;

  dialog.append(readings);
  for (const page of pages.values()) page.hidden = true;
  for (const link of document.querySelectorAll('a[href^="#read-"]')) {
    if (!dialog.contains(link)) link.setAttribute('aria-haspopup','dialog');
  }

  function render() {
    const next = pages.get(location.hash);
    if (!next) {
      if (dialog.open) {
        dialog.close();
        opener?.focus({preventScroll:true});
        opener = null;
      }
      return;
    }
    // A fragment pasted over the open article also creates a history entry.
    if (!depth()) history.replaceState({readingDepth:1}, '', location.href);
    if (current) current.hidden = true;
    current = next;
    current.hidden = false;
    dialog.setAttribute('aria-labelledby', current.getAttribute('aria-labelledby'));
    back.textContent = depth() > 1 ? '← Previous Note' : '← Back to Article';
    if (!dialog.open) dialog.showModal();
    const heading = current.querySelector('h2');
    heading.tabIndex = -1;
    const saved = positions.get(depth());
    const target = current.contains(saved?.link || null) ? saved.link : heading;
    target.focus({preventScroll:true});
    dialog.scrollTop = saved?.top || 0;
  }

  function leave(all) {
    history.go(all ? -depth() : -1);
  }
  document.addEventListener('click', event => {
    if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest('a[href^="#read-"]');
    if (!link || !pages.has(link.hash)) return;
    event.preventDefault();
    if (!dialog.open) {
      opener = link;
      positions.clear();
    }
    if (dialog.contains(link)) positions.set(depth(), {link, top: dialog.scrollTop});
    positions.delete(depth()+1);
    history.pushState({readingDepth:depth()+1},'',link.hash);
    render();
  });
  back.addEventListener('click', () => leave(false));
  close.addEventListener('click', () => leave(true));
  dialog.addEventListener('cancel', event => {
    event.preventDefault();
    leave(true);
  });
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) leave(true);
  });
  // A direct link needs its own return destination, including after following
  // related notes. Preserve a prior reading history on reload.
  if (pages.has(location.hash) && !depth()) {
    const hash = location.hash;
    history.replaceState(null, '', location.pathname + location.search);
    history.pushState({readingDepth:1}, '', hash);
  }
  window.addEventListener('hashchange', render);
  render();
})();
