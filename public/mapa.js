// The native radios and CSS keep every route usable before JavaScript loads.
(() => {
  const section = document.querySelector(".integration-atlas");
  if (!section) return;

  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let visible = false;
  let entered = false;
  let animations = [];
  let replayFrame;

  function stop() {
    cancelAnimationFrame(replayFrame);
    animations.forEach((animation) => animation.cancel());
    animations = [];
  }

  function traceSelectedRoute() {
    stop();
    if (document.hidden || !visible || reduced.matches) return;
    const selected = section.querySelector("input:checked").value;
    const travelTime = selected === "pdv" ? 460 : 760;
    const signals = section.querySelectorAll(
      `[data-atlas-route="${selected}"] .atlas-packet`,
    );
    for (const [i, signal] of signals.entries()) {
      if (!signal.animate) continue;
      animations.push(
        signal.animate(
          [
            { strokeDashoffset: 13, opacity: 0 },
            { opacity: 1, offset: 0.15 },
            { opacity: 1, offset: 0.8 },
            { strokeDashoffset: -100, opacity: 0 },
          ],
          { duration: travelTime, delay: i * 560, easing: "ease-in-out" },
        ),
      );
    }
    if (selected === "pdv") {
      const receiver = section.querySelector('[data-atlas-ports="pdv"] circle:last-child');
      if (receiver.animate) animations.push(receiver.animate([
        {stroke: "#ffe9a7", strokeWidth: 4.5}, {stroke: "#b19f7a", strokeWidth: 1.3}
      ], {duration: 180, delay: travelTime - 30, easing: "ease-out"}));
    }
  }

  function replay(event) {
    if (!event.target.matches('input[name="atlas-rota"]')) return;
    cancelAnimationFrame(replayFrame);
    replayFrame = requestAnimationFrame(traceSelectedRoute);
  }
  section.addEventListener("change", replay);
  section.addEventListener("click", replay);
  reduced.addEventListener("change", stop);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stop();
  });
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (!visible) stop();
        if (visible && !entered) {
          entered = true;
          traceSelectedRoute();
        }
      },
      { threshold: 0.16 },
    ).observe(section);
  } else {
    visible = true;
  }
})();
