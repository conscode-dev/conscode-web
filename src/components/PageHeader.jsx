import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import SplitReveal from "./motion/SplitReveal";

/** Shared hero banner for inner pages. */
const PageHeader = ({ eyebrow, title, description, crumb, children }) => (
  <section className="section-shell relative overflow-hidden pt-36 pb-20 md:pt-44 md:pb-28">
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid" />
    <div
      aria-hidden="true"
      className="glow -right-40 -top-40 h-[36rem] w-[36rem] bg-[radial-gradient(closest-side,rgba(139,92,246,0.22),transparent)]"
    />
    <div
      aria-hidden="true"
      className="glow -left-40 top-20 h-[30rem] w-[30rem] bg-[radial-gradient(closest-side,rgba(34,211,238,0.14),transparent)]"
    />
    {/* Decorative orbit rings */}
    <div aria-hidden="true" className="pointer-events-none absolute right-[-8rem] top-1/2 hidden h-[36rem] w-[36rem] -translate-y-1/2 lg:block">
      <div className="absolute inset-0 animate-[spin_40s_linear_infinite] rounded-full border border-dashed border-white/10" />
      <div className="absolute inset-16 animate-[spin_28s_linear_infinite_reverse] rounded-full border border-cyan-300/15" />
      <div className="absolute inset-32 rounded-full bg-[radial-gradient(circle_at_35%_30%,rgba(125,211,252,0.35),rgba(59,130,246,0.12)_45%,transparent_70%)]" />
    </div>

    <div className="container-x relative z-10">
      <nav aria-label="Breadcrumb" className="hero-in hero-in-1 mb-8 flex items-center gap-1.5 text-sm text-[#8B95A8]">
        <Link to="/" className="transition-colors hover:text-white">
          Beranda
        </Link>
        <ChevronRight size={14} />
        <span className="text-white">{crumb}</span>
      </nav>
      <span className="pill hero-in hero-in-1">{eyebrow}</span>
      <SplitReveal
        as="h1"
        immediate
        delay={0.15}
        className="mt-6 max-w-4xl text-[2.6rem] font-bold leading-[1] tracking-[-0.045em] sm:text-6xl md:text-7xl"
      >
        {title}
      </SplitReveal>
      {description && (
        <p className="hero-in hero-in-3 mt-7 max-w-2xl text-base leading-relaxed text-[#8B95A8] md:text-lg">
          {description}
        </p>
      )}
      {children}
    </div>
  </section>
);

export default PageHeader;
