// Keep all interface text on a stationary plane while the scene changes.
(() => {
  const exhibit = document.querySelector(".routine-exhibit");
  if (!exhibit) return;

  const dialog = exhibit.querySelector(".routine-dialog");
  if (typeof dialog?.showModal === "function") {
    const content = dialog.querySelector(".routine-dialog-content");
    const title = dialog.querySelector("#routine-dialog-title");
    const reference = dialog.querySelector(".routine-reference");
    let opener;
    exhibit.querySelectorAll(".routine-open").forEach(link => {
      link.setAttribute("aria-haspopup", "dialog");
      link.addEventListener("click", event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        opener = link;
        const panel = link.closest(".routine-panel");
        title.textContent = panel.querySelector("h3").textContent;
        reference.href = link.href;
        content.replaceChildren(panel.querySelector(".routine-screen").cloneNode(true));
        dialog.showModal();
      });
    });
    dialog.querySelector("button").addEventListener("click", () => dialog.close());
    dialog.addEventListener("close", () => {
      if (dialog.open) return;
      content.replaceChildren();
      opener?.focus({preventScroll:true});
    });
  }
  if (!CSS.supports("selector(:has(*))")) return;

  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const moves = {
    venda: {
      photo: "scale(1.07) translateX(-2%)",
      frame: "perspective(850px) translate3d(-5%,3%,-60px) rotateY(-13deg)",
    },
    delivery: {
      photo: "scale(1.07) translateX(2%)",
      frame: "perspective(850px) translate3d(7%,0,-60px) rotateY(12deg)",
    },
    backup: {
      photo: "scale(1.07) translateY(2%)",
      frame: "perspective(850px) translate3d(0,8%,-60px) rotateX(13deg)",
    },
  };
  let animations = [];
  let visible = false;
  let needsEntrance = true;

  function stop() {
    animations.forEach(animation => animation.cancel());
    animations = [];
  }

  function reveal() {
    stop();
    if (!visible || document.hidden || reduced.matches || !needsEntrance) return;
    const value = exhibit.querySelector("input:checked").value;
    const panel = document.getElementById("routine-panel-" + value);
    const photo = panel.querySelector(".routine-context");
    if (!photo.animate) return;
    const frame = panel.querySelector(".routine-plane");
    const move = moves[value];
    const ease = "cubic-bezier(.18,.7,.24,1)";
    function enter(element, start, duration) {
      animations.push(element.animate(
        [{transform:start}, {transform:"none"}],
        {duration, easing:ease}
      ));
    }
    enter(photo, move.photo, 760);
    enter(frame, move.frame, 620);
    needsEntrance = false;
  }

  exhibit.addEventListener("change", () => {
    needsEntrance = true;
    reveal();
  });
  reduced.addEventListener("change", stop);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stop();
    else reveal();
  });
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) reveal();
      else stop();
    }, {threshold: .12}).observe(exhibit.querySelector(".routine-presentation"));
  }
})();
