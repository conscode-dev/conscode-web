import { Suspense, useEffect, useRef, useState } from "react";

const whenIdle = (cb) => {
  if ("requestIdleCallback" in window) {
    const id = window.requestIdleCallback(cb, { timeout: 2500 });
    return () => window.cancelIdleCallback(id);
  }
  const id = window.setTimeout(cb, 1200);
  return () => window.clearTimeout(id);
};

/**
 * Defers a below-the-fold section until it nears the viewport OR the browser is
 * idle after first load, whichever comes first. Rendering on idle means anchor
 * links (navbar, "Lihat Portofolio") land at the right offset instead of jumping
 * as placeholder heights get replaced mid-scroll.
 */
const LazySection = ({ id, children, minHeight = "24rem" }) => {
  const sectionRef = useRef(null);
  const [shouldRender, setShouldRender] = useState(false);

  useEffect(() => {
    if (shouldRender) return undefined;

    const render = () => setShouldRender(true);
    let cancelIdle = () => {};

    const startIdle = () => {
      cancelIdle = whenIdle(render);
    };

    if (document.readyState === "complete") {
      startIdle();
    } else {
      window.addEventListener("load", startIdle, { once: true });
    }

    let observer;
    const node = sectionRef.current;
    if (node && typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) render();
        },
        { rootMargin: "900px 0px" }
      );
      observer.observe(node);
    }

    return () => {
      window.removeEventListener("load", startIdle);
      cancelIdle();
      observer?.disconnect();
    };
  }, [shouldRender]);

  return (
    <section id={id} ref={sectionRef} style={!shouldRender ? { minHeight } : undefined}>
      {shouldRender && (
        <Suspense fallback={<div style={{ minHeight }} />}>{children}</Suspense>
      )}
    </section>
  );
};

export default LazySection;
