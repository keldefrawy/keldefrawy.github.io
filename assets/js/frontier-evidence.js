(() => {
  const filter = document.querySelector('.history-filter');
  if (filter) {
    const picker = filter.querySelector('select');
    const events = document.querySelectorAll('.event-log li');
    const showEvents = () => {
      let visible = 0;
      events.forEach(item => {
        item.hidden = Boolean(picker.value && picker.value !== item.dataset.entry);
        if (!item.hidden) visible++;
      });
      filter.querySelector('[role=status]').textContent = visible
        ? visible + (visible === 1 ? ' update' : ' updates')
        : 'No follow-up has been recorded for this drop yet.';
    };
    filter.hidden = false;
    picker.addEventListener('change', showEvents);
    window.addEventListener('pageshow', showEvents);
    showEvents();
  }

  // Leave the original table readable without scripts and when printing.
  for (const table of document.querySelectorAll('.prose > table')) {
    const labels = Array.from(table.tHead?.rows[0].cells || [], cell => cell.textContent);
    if (!labels.length || !table.tBodies.length || table.querySelector('[id]')) continue;
    const panel = document.createElement('div');
    panel.className = 'evidence';
    const cards = document.createElement('div');
    cards.className = 'row-cards';
    const control = document.createElement('button');
    control.type = 'button';
    const heading = document.createElement('div');
    heading.className = 'evidence-heading';
    const title = document.createElement('span');
    heading.append(title, control);
    for (const row of table.tBodies[0].rows) {
      const details = document.createElement('details');
      const name = document.createElement('summary');
      name.textContent = row.cells[0].textContent.trim();
      details.open = row.rowIndex === 1;
      const values = document.createElement('dl');
      for (const cell of row.cells) {
        if (!cell.cellIndex && !cell.querySelector('a')) continue;
        const term = document.createElement('dt');
        term.textContent = labels[cell.cellIndex];
        const value = document.createElement('dd');
        value.append(...Array.from(cell.childNodes, node => node.cloneNode(true)));
        values.append(term, value);
      }
      details.append(name, values);
      cards.append(details);
    }
    const showTable = visible => {
      table.hidden = !visible;
      cards.hidden = visible;
      title.textContent = visible ? 'Comparison' : 'Explore by Row';
      control.textContent = visible ? 'Explore by Row' : 'Show Table';
    };
    table.before(panel);
    panel.append(heading, table, cards);
    showTable(!window.matchMedia('(max-width: 540px)').matches);
    control.addEventListener('click', () => showTable(table.hidden));
  }

  const chart = document.querySelector('[data-proving-rates]');
  if (chart) {
    const buttons = chart.querySelectorAll('button');
    chart.querySelector('.rate-options').hidden = false;
    buttons.forEach(button => button.addEventListener('click', () => {
      buttons.forEach(option => option.setAttribute('aria-pressed', String(option === button)));
      chart.querySelectorAll('figure').forEach(figure => {
        figure.hidden = figure.id !== button.getAttribute('aria-controls');
      });
    }));
    buttons[0].click();
  }
})();
