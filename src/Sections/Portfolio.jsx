import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { webProjects } from "../data/projects";
import ProjectCard from "../components/ui/ProjectCard";
import SplitReveal from "../components/motion/SplitReveal";
import { gsap, useGSAP } from "../lib/motion";

const Portfolio = ({ index = "03" }) => {
  const pinRef = useRef(null);
  const trackRef = useRef(null);

  // Desktop: pin the section and translate the track horizontally while scrolling.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const track = trackRef.current;
        const distance = () => Math.max(0, track.scrollWidth - window.innerWidth + 80);

        gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: pinRef.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        });

        gsap.to("[data-progress]", {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: pinRef.current,
            start: "top top",
            end: () => `+=${distance()}`,
            scrub: true,
          },
        });
      });
      return () => mm.revert();
    },
    { scope: pinRef }
  );

  return (
    <section className="section-shell">
      <div ref={pinRef} className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden py-28 lg:py-0">
        <div
          aria-hidden="true"
          className="glow right-[-10rem] top-10 h-[34rem] w-[34rem] bg-[radial-gradient(closest-side,rgba(34,211,238,0.12),transparent)]"
        />

        <div className="container-x relative z-10">
          <div className="mb-8 flex items-center gap-4">
            <span className="section-index">{index} — Portofolio</span>
            <span className="relative h-px flex-1 overflow-hidden bg-white/10">
              <span
                data-progress
                className="absolute inset-0 origin-left scale-x-0 bg-gradient-to-r from-cyan-300 to-violet-400"
              />
            </span>
          </div>

          <div className="mb-12 grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <SplitReveal className="section-title">
              Karya yang <span className="gradient-text">berbicara.</span>
            </SplitReveal>
            <p className="section-subtitle text-base md:text-lg">
              Project pilihan yang kami bangun dari nol. Klik untuk melihat gallery, teknologi,
              dan fitur utamanya.
            </p>
          </div>
        </div>

        <div className="relative z-10 lg:pl-[max(var(--gutter),calc((100%-var(--content-max))/2+var(--gutter)))]">
          <div ref={trackRef} className="container-x flex flex-col gap-6 lg:!m-0 lg:w-max lg:max-w-none lg:flex-row lg:!px-0">
            {webProjects.map((project, index) => (
              <ProjectCard
                key={project.slug}
                project={project}
                index={index}
                className="lg:w-[min(40rem,46vw)]"
              />
            ))}

            <div className="glass-card flex w-full flex-none flex-col justify-between p-8 lg:w-[22rem]">
              <div>
                <p className="section-index">Explore</p>
                <p className="mt-4 font-display text-3xl font-semibold leading-tight text-white">
                  Lihat semua project & AI Lab kami.
                </p>
              </div>
              <Link to="/portfolio" className="btn-primary mt-8 text-sm">
                Semua Portofolio
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </div>

    </section>
  );
};

export default Portfolio;
