import { useEffect, useLayoutEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { gsap, ScrollTrigger, prefersReducedMotion } from "../lib/motion";
import { LenisContext } from "../lib/lenisContext";

export const NAV_OFFSET = 84;

/**
 * Lenis smooth scrolling driven by GSAP's ticker, so ScrollTrigger animations
 * and the smooth scroll share a single rAF loop and never drift apart.
 */
const SmoothScroll = ({ children }) => {
  const [lenis, setLenis] = useState(null);
  const { pathname } = useLocation();

  // New page: start at the top (hash links on the same page are left to Lenis).
  useLayoutEffect(() => {
    if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    lenis?.scrollTo(0, { immediate: true, force: true });
    const id = window.requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => window.cancelAnimationFrame(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;

    const instance = new Lenis({
      lerp: 0.09,
      wheelMultiplier: 1,
      anchors: { offset: -NAV_OFFSET },
      autoRaf: false,
    });

    instance.on("scroll", ScrollTrigger.update);
    const tick = (time) => instance.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    setLenis(instance);

    return () => {
      gsap.ticker.remove(tick);
      instance.destroy();
      setLenis(null);
    };
  }, []);

  // Lazy sections change the page height after load; keep trigger positions accurate.
  useEffect(() => {
    let timeout;
    const observer = new ResizeObserver(() => {
      window.clearTimeout(timeout);
      timeout = window.setTimeout(() => ScrollTrigger.refresh(), 200);
    });
    observer.observe(document.body);
    return () => {
      observer.disconnect();
      window.clearTimeout(timeout);
    };
  }, []);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
};

export default SmoothScroll;
