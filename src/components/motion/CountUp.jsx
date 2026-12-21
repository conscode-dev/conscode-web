import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "../../lib/motion";

/** Counts from 0 to `to` the first time it scrolls into view. */
const CountUp = ({ to, suffix = "", duration = 2, className = "" }) => {
  const ref = useRef(null);

  useGSAP(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const state = { value: 0 };
    gsap.to(state, {
      value: to,
      duration,
      ease: "power2.out",
      scrollTrigger: { trigger: el, start: "top 92%", once: true },
      onUpdate: () => {
        el.textContent = `${Math.round(state.value)}${suffix}`;
      },
    });
  });

  return (
    <span ref={ref} className={className}>
      {to}
      {suffix}
    </span>
  );
};

export default CountUp;
