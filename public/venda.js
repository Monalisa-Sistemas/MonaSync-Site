// A finite illustration. Sale timing and amounts belong to this example only.
(() => {
  const stage = document.querySelector(".sculpture");
  const demo = stage.querySelector(".sale-demo");
  const origin = demo.querySelector(".sale-pos");
  const hub = demo.querySelector(".sale-hub");
  const track = demo.querySelector(".sale-track");
  const trail = demo.querySelector(".sale-trail");
  const packet = demo.querySelector(".sale-packet");
  const replay = stage.querySelector(".sale-replay");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const item = demo.querySelector(".sale-item");
  const amount = demo.querySelector(".sale-amount");
  const originState = demo.querySelector(".sale-pos-state");
  const hubState = demo.querySelector(".sale-hub-state");
  const phases = [
    {
      at: 0,
      id: "register",
      item: "1º item · Café",
      amount: "R$ 9,90",
      origin: "Registrando",
      hub: "Aguardando venda",
    },
    {
      at: 540,
      id: "total",
      item: "2º item · Sanduíche",
      amount: "R$ 24,90",
      origin: "Total da venda",
      hub: "Aguardando venda",
    },
    {
      at: 1120,
      id: "closed",
      item: "Venda #1042",
      amount: "R$ 24,90",
      origin: "Venda concluída",
      hub: "Aguardando venda",
    },
    {
      at: 1440,
      id: "sending",
      item: "Venda #1042",
      amount: "R$ 24,90",
      origin: "Enviando cupom",
      hub: "Recebendo…",
    },
    {
      at: 2240,
      id: "received",
      item: "Venda #1042",
      amount: "R$ 24,90",
      origin: "Venda concluída",
      hub: "Venda recebida ✓",
    },
  ];
  const end = phases[phases.length - 1].at;
  let elapsed = reduced.matches ? end : 0;
  let visible = false,
    paused = stage.querySelector(".motion").dataset.paused === "true";
  let frame = 0,
    previous = 0,
    length = 0;
  function paint() {
    const phase = phases.findLast((entry) => elapsed >= entry.at);
    if (demo.dataset.phase !== phase.id || hubState.textContent !== phase.hub) {
      demo.dataset.phase = phase.id;
      item.textContent = phase.item;
      amount.textContent = phase.amount;
      originState.textContent = phase.origin;
      hubState.textContent = phase.hub;
    }
    const progress = Math.min(
      1,
      Math.max(0, (elapsed - phases[3].at) / (end - phases[3].at)),
    );
    trail.style.strokeDashoffset = String(1 - progress);
    packet.style.opacity = phase.id === "sending" ? "1" : "0";
    if (phase.id === "sending" && length) {
      const point = track.getPointAtLength(length * progress);
      packet.setAttribute(
        "transform",
        "translate(" + point.x + " " + point.y + ")",
      );
    }
  }
  function layout() {
    const box = demo.getBoundingClientRect(),
      start = origin.getBoundingClientRect(),
      stop = hub.getBoundingClientRect();
    const x1 = start.right - box.left,
      y1 = start.top + start.height / 2 - box.top;
    const x2 = stop.left - box.left,
      y2 = stop.top + stop.height / 2 - box.top;
    const bend = (x2 - x1) * 0.48;
    const route =
      "M" +
      x1 +
      " " +
      y1 +
      " C" +
      (x1 + bend) +
      " " +
      y1 +
      " " +
      (x2 - bend) +
      " " +
      y2 +
      " " +
      x2 +
      " " +
      y2;
    track.setAttribute("d", route);
    trail.setAttribute("d", route);
    length = track.getTotalLength();
    paint();
  }
  function tick(now) {
    elapsed = Math.min(
      end,
      elapsed + (previous ? Math.min(now - previous, 100) : 0),
    );
    previous = now;
    paint();
    frame = elapsed < end ? requestAnimationFrame(tick) : 0;
  }
  function sync() {
    cancelAnimationFrame(frame);
    frame = 0;
    previous = 0;
    replay.hidden = reduced.matches;
    replay.disabled = paused;
    if (
      !paused &&
      !reduced.matches &&
      visible &&
      !document.hidden &&
      elapsed < end
    )
      frame = requestAnimationFrame(tick);
  }
  function restart() {
    if (reduced.matches) return;
    elapsed = 0;
    paint();
    sync();
  }
  replay.addEventListener("click", restart);
  document.querySelector(".sale-jump").addEventListener("click", restart);
  stage.addEventListener("scenepause", (event) => {
    paused = event.detail;
    sync();
  });
  reduced.addEventListener("change", () => {
    elapsed = reduced.matches ? end : 0;
    paint();
    sync();
  });
  document.addEventListener("visibilitychange", sync);
  const sizes = new ResizeObserver(layout);
  for (const element of [demo, origin, hub]) sizes.observe(element);
  window.addEventListener("resize", layout, { passive: true });
  new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting;
      sync();
    },
    { threshold: 0.25 },
  ).observe(demo);
  layout();
  sync();
})();
