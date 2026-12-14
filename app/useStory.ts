import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

export function useStory() {
  const progress = useRef(0);
  const draw = useRef(() => {});
  const [chapter, setChapter] = useState(0);
  const [reduced, setReduced] = useState(false);
  const lenis = useRef<Lenis | null>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    function change() {
      setReduced(media.matches);
    }
    change();
    media.addEventListener("change", change);
    return () => media.removeEventListener("change", change);
  }, []);
  useEffect(() => {
    const engine = reduced ? null : new Lenis({ autoRaf: true, lerp: 0.105 });
    lenis.current = engine;
    engine?.on("scroll", ScrollTrigger.update);
    const state = { shot: 0 };
    function paint() {
      const p = Math.min(5, Math.max(0, state.shot));
      const active = Math.round(p);
      progress.current = reduced ? [0.32, 1.36, 2.35, 3, 4, 5][active] : p;
      setChapter(active);
      const fade = reduced
        ? 0
        : gsap.utils.clamp(
            0,
            1,
            active === 0
              ? (p - 0.35) * 9
              : active === 1 && p >= 1
                ? (p - 1.36) * 10
                : active === 2 && p >= 2
                  ? (Math.abs(p - active) - 0.36) * 9
                  : active === 3 && p > 3
                    ? (p - 3.07) * 7
                    : (Math.abs(p - active) - 0.24) * 5.3,
          );
      document.documentElement.style.setProperty("--fade", String(fade));
      document.documentElement.style.setProperty("--progress", String(p / 5));
      draw.current();
    }
    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: "#story",
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        invalidateOnRefresh: true,
      },
      onUpdate: paint,
    });
    timeline.to(state, { shot: 5, duration: 5, ease: "none" });
    paint();
    return () => {
      timeline.scrollTrigger?.kill();
      timeline.kill();
      engine?.destroy();
      lenis.current = null;
    };
  }, [reduced]);
  function go(index: number) {
    const top = ((document.documentElement.scrollHeight - innerHeight) * index) / 5;
    if (lenis.current) lenis.current.scrollTo(top, { duration: 1.1, force: true });
    else window.scrollTo(0, top);
  }
  return { progress, chapter, go, draw, reduced, setReduced };
}
