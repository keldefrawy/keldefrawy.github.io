document.querySelectorAll(".frontier-triangle").forEach((figure) => {
  const form = figure.querySelector("form");
  const status = figure.querySelector(".triangle-status");
  const diagram = figure.querySelector("svg");

  function update() {
    const weights = new FormData(form);
    const sums = { A: 0, B: 0, C: 0 };
    for (const [edge, weight] of weights) {
      figure.querySelector(`[data-weight="${edge}"]`).textContent = weight;
      for (const vertex of edge) sums[vertex] += Number(weight);
    }

    const tied = new Set();
    for (const line of diagram.querySelectorAll("[data-side]")) {
      const [a, b] = line.dataset.side;
      const equal = sums[a] === sums[b];
      if (equal) tied.add(a).add(b);
      line.classList.toggle("is-tied", equal);
    }
    for (const label of diagram.querySelectorAll("[data-sum]")) {
      label.textContent = sums[label.dataset.sum];
      label.parentElement.classList.toggle("is-tied", tied.has(label.dataset.sum));
    }

    const summary = Array.from(weights, ([edge, weight]) => `${edge} ${weight}`).join(", ");
    diagram.setAttribute("aria-label", `Weights ${summary}. Vertex sums A ${sums.A}, B ${sums.B}, C ${sums.C}.`);
    status.classList.toggle("is-tied", tied.size > 0);
    const [a, b] = tied;
    status.textContent = tied.size === 3 ? `All three sums equal ${sums.A}.`
      : tied.size ? `${a} and ${b} both sum to ${sums[a]}.`
      : "All three vertex sums differ.";
  }

  form.addEventListener("change", update);
  form.hidden = false;
  update();
});
