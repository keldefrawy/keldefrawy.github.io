document.querySelectorAll(".frontier-cube").forEach((figure) => {
  const controls = figure.querySelector("fieldset");
  const diagram = figure.querySelector("svg");
  const status = figure.querySelector(".cube-status");
  const planes = {
    diagonal: (x, y) => x === y,
    base: (x, y, z) => z === 0,
    slice: (x, y, z) => x + y + z === 2,
  };

  function update() {
    const visible = [];
    for (const { name, checked } of controls.elements) {
      diagram.querySelector(`.cube-${name}`).style.display = checked ? "" : "none";
      if (checked) visible.push(planes[name]);
    }

    const missed = [];
    for (const corner of diagram.querySelectorAll(".cube-corners g")) {
      const label = corner.querySelector("text").textContent;
      const coordinates = label.slice(1, -1).split(",").map(Number);
      const covered = visible.some(test => test(...coordinates));
      corner.classList.toggle("uncovered", !covered);
      if (!covered) missed.push(label);
    }
    const summary = `${8 - missed.length} of 8 corners covered.`;
    status.textContent = summary;
    status.classList.toggle("uncovered", missed.length > 0);
    diagram.setAttribute("aria-label", missed.length
      ? `${summary} Uncovered corners include ${missed.join(", ")}.`
      : summary);
  }

  controls.addEventListener("change", update);
  controls.disabled = false;
  update();
});
