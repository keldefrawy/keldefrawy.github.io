(() => {
  const figure = document.querySelector('.automata-example');
  if (!figure) return;

  const button = figure.querySelector('button');
  const status = figure.querySelector('[role="status"]');
  const description = figure.querySelector('title');
  const original = {
    button: button.textContent,
    description: description.textContent,
    status: [...status.childNodes]
  };

  button.addEventListener('click', () => {
    const disconnected = figure.classList.toggle('disconnected');
    figure.querySelector('[data-letter]').textContent = disconnected ? 'C' : 'B';
    button.textContent = disconnected ? 'Restore middle diagonal' : original.button;
    description.textContent = disconnected
      ? 'Each A goes from the top dot to the bottom dot. C keeps you on the same row.'
      : original.description;
    if (disconnected) {
      const result = document.createElement('strong');
      result.textContent = 'ACA has no path.';
      status.replaceChildren(result, ' C keeps you at the bottom. The last A starts at the top.');
    } else {
      status.replaceChildren(...original.status);
    }
  });
  button.hidden = false;
})();
