import { useEffect, useRef } from "react";

/**
 * Reveals its content once when it scrolls into view.
 * One-shot on purpose: re-hiding on exit made content flicker while scrolling
 * and kept the observer busy for the whole session.
 */
const AnimatedSection = ({
  children,
  animation = "slide-in-bottom",
  className = "",
  threshold = 0.15,
  as: Tag = "div",
}) => {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    const reveal = () => {
      node.classList.add("show");
      if (node.classList.contains("stagger-child")) {
        node.classList.add("stagger-show");
        // Drop the stagger delays after the entrance so hover effects are instant.
        window.setTimeout(() => node.classList.add("stagger-done"), 1100);
      }
    };

    if (typeof IntersectionObserver === "undefined") {
      reveal();
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          reveal();
          observer.disconnect();
        }
      },
      { threshold, rootMargin: "0px 0px -8% 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  return (
    <Tag ref={ref} className={`${animation} ${className}`}>
      {children}
    </Tag>
  );
};

export default AnimatedSection;
