/**
 * Infinite CSS marquee. Content is rendered twice so the loop is seamless;
 * the second copy is hidden from assistive tech.
 */
const Marquee = ({ children, duration = 40, gap = "3rem", reverse = false, className = "" }) => (
  <div
    className={`marquee ${reverse ? "marquee-reverse" : ""} ${className}`}
    style={{ "--duration": `${duration}s`, "--gap": gap }}
  >
    <div className="marquee-track">{children}</div>
    <div className="marquee-track" aria-hidden="true">
      {children}
    </div>
  </div>
);

export default Marquee;
