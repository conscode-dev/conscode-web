import { useRef } from "react";
import { MessagesSquare, PenTool, Rocket, Code2 } from "lucide-react";
import SplitReveal from "../components/motion/SplitReveal";
import { gsap, useGSAP, prefersReducedMotion } from "../lib/motion";

const steps = [
  {
    title: "Discovery",
    desc: "Kami gali tujuan bisnis, target pengguna, dan kebutuhan teknis Anda. Output: scope & timeline yang jelas.",
    icon: MessagesSquare,
    time: "Kickoff",
  },
  {
    title: "Design",
    desc: "Wireframe, UI design, dan prototype interaktif. Anda review dan revisi sebelum satu baris kode ditulis.",
    icon: PenTool,
    time: "Review & revisi",
  },
  {
    title: "Development",
    desc: "Build dengan stack modern, integrasi AI bila perlu, dan progress yang bisa Anda pantau setiap milestone.",
    icon: Code2,
    time: "Sprint per milestone",
  },
  {
    title: "Launch & Support",
    desc: "Testing, deploy, SEO dasar, lalu pendampingan & maintenance agar sistem terus berjalan optimal.",
    icon: Rocket,
    time: "Go live",
  },
];

/** Vertical timeline whose glowing line draws itself as you scroll. */
const Process = ({ index = "02" }) => {
  const root = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.fromTo(
        "[data-line]",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: { trigger: "[data-steps]", start: "top 70%", end: "bottom 60%", scrub: true },
        }
      );
      gsap.utils.toArray("[data-step]").forEach((step) => {
        gsap.from(step, {
          opacity: 0,
          x: 40,
          duration: 1,
          scrollTrigger: { trigger: step, start: "top 82%", once: true },
        });
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className="section-shell section-alt py-28 md:py-36">
      <div className="container-x relative z-10">
        <div className="mb-10 flex items-center gap-4">
          <span className="section-index">{index} — Proses Kerja</span>
          <span className="h-px flex-1 bg-gradient-to-r from-white/15 to-transparent" />
        </div>

        <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SplitReveal className="section-title">
              Dari ide ke produk, <span className="gradient-text">tanpa drama.</span>
            </SplitReveal>
            <p className="section-subtitle mt-5 text-base md:text-lg">
              Proses yang transparan dan terukur. Anda selalu tahu apa yang sedang dikerjakan dan
              apa langkah berikutnya.
            </p>
          </div>

          <ol data-steps className="relative space-y-6 pl-10 md:pl-14">
            <span aria-hidden="true" className="absolute bottom-2 left-[0.9rem] top-2 w-px bg-white/10 md:left-[1.4rem]" />
            <span
              data-line
              aria-hidden="true"
              className="absolute bottom-2 left-[0.9rem] top-2 w-px origin-top bg-gradient-to-b from-cyan-300 via-blue-400 to-violet-400 shadow-[0_0_12px_rgba(34,211,238,0.8)] md:left-[1.4rem]"
            />
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <li key={step.title} data-step className="relative">
                  <span className="absolute -left-10 top-6 grid h-7 w-7 place-items-center rounded-full border border-cyan-300/40 bg-[#080A12] font-display text-xs font-bold text-cyan-300 md:-left-14 md:h-11 md:w-11 md:text-sm">
                    {i + 1}
                  </span>
                  <div className="glass-card spotlight p-6 md:p-8">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="flex items-center gap-3">
                        <Icon size={20} className="text-cyan-300" />
                        <h3 className="text-xl font-semibold text-white md:text-2xl">{step.title}</h3>
                      </span>
                      <span className="rounded-full bg-white/5 px-3 py-1 text-xs font-medium text-[#8B95A8]">
                        {step.time}
                      </span>
                    </div>
                    <p className="mt-3 leading-relaxed text-[#8B95A8]">{step.desc}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default Process;
