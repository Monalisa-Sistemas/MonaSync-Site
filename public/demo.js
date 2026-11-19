(() => {
  const section = document.querySelector(".walkthrough");
  if (!section) return;
  const chapters = [...section.querySelectorAll(".walk-chapter")];
  const panels = [...section.querySelectorAll(".walk-panel")];
  const buttons = [...section.querySelectorAll("[data-scene]")];
  const grid = section.querySelector(".walk-grid");
  const cinematic = matchMedia("(min-width: 900px) and (min-height: 650px)");
  let active = -1;
  let visible = false;
  let frame = 0;

  function chooseScene(index) {
    if (active === index) return;
    active = index;
    section.dataset.currentScene = String(index);
    updateTargets();
    section.style.setProperty("--walk-progress", (index + 1) / panels.length);
    panels.forEach((panel, i) => {
      panel.hidden = i !== index;
      chapters[i].toggleAttribute("data-active", i === index);
      buttons[i].setAttribute("aria-pressed", String(i === index));
    });
  }

  function updateTargets() {
    const individual =
      section.querySelector("[name=walk-scope]:checked").value === "one";
    section.toggleAttribute("data-single-target", individual);
    for (const terminal of section.querySelectorAll("[data-terminal]")) {
      const excluded = individual && terminal.dataset.terminal !== "2";
      terminal.toggleAttribute("data-excluded", excluded);
      const label = ["Selecionado", "Destinatário", "Aplicada"][active];
      terminal.querySelector("small").textContent = excluded
        ? "Fora do envio"
        : label;
    }
    for (const item of section.querySelectorAll("[data-history]")) {
      item.hidden = individual && item.dataset.history !== "2";
    }
    section.querySelector("[data-diorama-count]").textContent = individual
      ? "1 destinatário"
      : "3 destinatários";
    section.querySelector("[data-scope-text]").textContent = individual
      ? "PDV 02 selecionado"
      : "3 caixas selecionados";
    section.querySelector("[data-send-text]").textContent = individual
      ? "Envio para o PDV 02"
      : "Envio para 3 caixas compatíveis";
    section.querySelector("[data-confirm-text]").textContent = individual
      ? "PDV 02 confirmado"
      : "3 caixas confirmados";
  }

  function chapterCenter(chapter) {
    const bounds = chapter.getBoundingClientRect();
    return bounds.top + bounds.height / 2;
  }

  function followScroll() {
    frame = 0;
    if (!visible || !cinematic.matches) return;
    const line = innerHeight * 0.5;
    const distances = chapters.map((chapter) =>
      Math.abs(chapterCenter(chapter) - line),
    );
    chooseScene(distances.indexOf(Math.min(...distances)));
  }

  function schedule() {
    if (!document.hidden && visible && cinematic.matches && !frame)
      frame = requestAnimationFrame(followScroll);
  }

  buttons.forEach((button, index) => {
    button.addEventListener("click", () => {
      chooseScene(index);
      if (cinematic.matches) {
        window.scrollBy({
          top: chapterCenter(chapters[index]) - innerHeight * 0.5,
          behavior: "instant",
        });
      }
    });
  });
  section
    .querySelector(".walk-scope")
    .addEventListener("change", updateTargets);
  chooseScene(0);
  section.dataset.enhanced = "";
  section.querySelector(".walk-controls").hidden = false;
  section.querySelector(".walk-scope").hidden = false;

  function updateVisibility() {
    section.toggleAttribute("data-rendering", visible && !document.hidden);
    if (visible && !document.hidden) schedule();
    else {
      cancelAnimationFrame(frame);
      frame = 0;
    }
  }
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    updateVisibility();
  }).observe(grid);
  document.addEventListener("visibilitychange", updateVisibility);
  addEventListener("scroll", schedule, { passive: true });
  addEventListener("resize", schedule, { passive: true });
  cinematic.addEventListener("change", schedule);
})();
