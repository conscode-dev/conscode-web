import { useRef } from "react";
import { gsap, SplitText, useGSAP, prefersReducedMotion } from "../../lib/motion";

/**
 * Masked word-by-word reveal powered by GSAP SplitText.
 * - `immediate`: play on mount (hero) instead of on scroll.
 * Words inside a `.gradient-text` span keep their gradient after splitting.
 */
const SplitReveal = ({
  as: Tag = "h2",
  className = "",
  children,
  delay = 0,
  immediate = false,
  stagger = 0.06,
}) => {
  const ref = useRef(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;

      if (prefersReducedMotion()) {
        el.classList.remove("split-pending");
        return;
      }

      SplitText.create(el, {
        type: "lines,words",
        mask: "lines",
        linesClass: "split-line",
        autoSplit: true,
        onSplit(self) {
          self.words.forEach((word) => {
            if (word.parentElement?.closest(".gradient-text")) word.classList.add("gradient-text");
          });
          el.classList.remove("split-pending");

          return gsap.from(self.words, {
            yPercent: 115,
            rotate: 4,
            opacity: 0,
            duration: 1.1,
            ease: "expo.out",
            stagger,
            // Immediate reveals wait for the route curtain to lift.
            delay: immediate ? delay + 0.6 : delay,
            scrollTrigger: immediate
              ? undefined
              : { trigger: el, start: "top 88%", once: true },
          });
        },
      });
    },
    { scope: ref }
  );

  return (
    <Tag ref={ref} className={`split-pending ${className}`}>
      {children}
    </Tag>
  );
};

export default SplitReveal;
