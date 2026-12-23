(() => {
  const figure = document.querySelector('.vp-example');
  if (!figure) return;

  const slider = figure.querySelector('#vp-squares');
  const chain = figure.querySelector('.vp-chain');
  const stages = chain.querySelectorAll('[data-square]');
  const polynomial = figure.querySelector('[role="img"]');

  function update() {
    const k = slider.valueAsNumber;
    const degree = 2 ** k;
    stages.forEach(stage => { stage.hidden = Number(stage.dataset.square) > k; });
    chain.classList.toggle('vp-dense', k >= 7);
    figure.querySelector('[data-squares]').textContent = k;
    polynomial.querySelector('sup').textContent = degree;
    polynomial.setAttribute('aria-label', `x plus y, raised to the power ${degree}`);
    figure.querySelector('[data-gates]').textContent = k + 1;
    figure.querySelector('[data-terms]').textContent = (degree + 1).toLocaleString('en-US');
  }

  slider.addEventListener('input', update);
  update();
  figure.querySelector('.vp-control').hidden = false;
})();
