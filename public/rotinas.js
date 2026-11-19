(() => {
  const cards = document.querySelectorAll(".field-card");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  if (reduced.matches || !("IntersectionObserver" in window)) return;
  const observer = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        target.classList.add("field-arrived");
        observer.unobserve(target);
      }
    },
    { threshold: 0.12 },
  );
  cards.forEach((card) => observer.observe(card));
})();
