import { useEffect } from "react";

/**
 * One delegated pointer listener for every `.spotlight` element on the page:
 * writes the pointer position into --x / --y so the CSS glow follows it.
 */
export default function useSpotlight() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover)").matches) return undefined;

    let frame = 0;
    let lastEvent = null;

    const update = () => {
      frame = 0;
      const target = lastEvent?.target;
      const card = target instanceof Element ? target.closest(".spotlight") : null;
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--x", `${lastEvent.clientX - rect.left}px`);
      card.style.setProperty("--y", `${lastEvent.clientY - rect.top}px`);
    };

    const onMove = (event) => {
      lastEvent = event;
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      document.removeEventListener("pointermove", onMove);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);
}
