import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, Cpu, Zap } from "lucide-react";
import SplitReveal from "../components/motion/SplitReveal";
import CountUp from "../components/motion/CountUp";
import Marquee from "../components/motion/Marquee";
import { gsap, useGSAP, prefersReducedMotion } from "../lib/motion";

const HeroScene = lazy(() => import("../components/three/HeroScene"));

const WHATSAPP_URL =
  "https://wa.me/6285189339423?text=Halo%20Admin,%20saya%20ingin%20bertanya%20tentang%20jasa%20pembuatan%20website%20ConsCode.";

const ticker = [
  "Web Development",
  "AI Automation",
  "UI/UX Design",
  "E-Commerce",
  "AI Chatbot",
  "Data Integration",
  "Custom Web App",
];

/** Static CSS orb: shown while the 3D chunk loads, without WebGL, or with reduced motion. */
const OrbFallback = () => (
  <div className="absolute inset-0 grid place-items-center" aria-hidden="true">
    <div className="relative h-[22rem] w-[22rem] sm:h-[28rem] sm:w-[28rem]">
      <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_35%_30%,rgba(125,211,252,0.55),rgba(59,130,246,0.25)_35%,rgba(139,92,246,0.18)_60%,transparent_72%)] blur-md" />
      <div className="absolute inset-[18%] rounded-full border border-cyan-300/20" />
      <div className="absolute -inset-[12%] rounded-full border border-violet-400/10 [transform:rotateX(70deg)]" />
    </div>
  </div>
);

const useDeferredScene = () => {
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const start = () => setShow(true);
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(start, { timeout: 1200 });
      return () => window.cancelIdleCallback(id);
    }
    const id = window.setTimeout(start, 400);
    return () => window.clearTimeout(id);
  }, []);
  return show;
};

const Hero = () => {
  const root = useRef(null);
  const showScene = useDeferredScene();

  // Scroll-driven exit: the orb zooms toward the viewer while the copy drifts up.
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const tl = gsap.timeline({
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: 0.6 },
        defaults: { ease: "none" },
      });
      tl.to("[data-hero-orb]", { scale: 1.35, opacity: 0.15, yPercent: 12 }, 0)
        .to("[data-hero-copy]", { yPercent: -18, opacity: 0 }, 0)
        .to("[data-hero-hud]", { yPercent: -60, opacity: 0 }, 0);
    },
    { scope: root }
  );

  return (
    <div ref={root} className="section-shell relative flex min-h-[100svh] flex-col">
      {/* Atmosphere */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid opacity-70" />
      <div
        aria-hidden="true"
        className="glow -left-40 top-[-10rem] h-[36rem] w-[36rem] bg-[radial-gradient(closest-side,rgba(59,130,246,0.22),transparent)]"
      />
      <div
        aria-hidden="true"
        className="glow -right-40 bottom-[-12rem] h-[40rem] w-[40rem] bg-[radial-gradient(closest-side,rgba(139,92,246,0.2),transparent)]"
      />

      {/* 3D orb */}
      <div
        data-hero-orb
        className="pointer-events-none absolute inset-0 opacity-60 lg:left-[38%] lg:opacity-100"
      >
        <OrbFallback />
        {showScene && (
          <Suspense fallback={null}>
            <HeroScene fallback={null} />
          </Suspense>
        )}
      </div>

      {/* Floating HUD chips */}
      <div data-hero-hud className="pointer-events-none absolute inset-0 hidden lg:block" aria-hidden="true">
        <div className="glass-card absolute right-[8%] top-[24%] flex items-center gap-3 !rounded-2xl px-4 py-3 animate-float">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-cyan-400/15 text-cyan-300">
            <Cpu size={18} />
          </span>
          <div>
            <p className="text-[0.7rem] uppercase tracking-[0.16em] text-[#8B95A8]">Neural Engine</p>
            <p className="flex items-center gap-1.5 text-sm font-semibold">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_10px] shadow-emerald-400" />
              Online
            </p>
          </div>
        </div>
        <div className="glass-card absolute bottom-[26%] right-[30%] flex items-center gap-3 !rounded-2xl px-4 py-3 animate-float-delayed">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-violet-400/15 text-violet-300">
            <Zap size={18} />
          </span>
          <div>
            <p className="text-[0.7rem] uppercase tracking-[0.16em] text-[#8B95A8]">Automation</p>
            <p className="text-sm font-semibold">Web × AI Workflow</p>
          </div>
        </div>
      </div>

      {/* Copy */}
      <div className="container-x relative z-10 flex flex-1 items-center pt-32 pb-16 lg:pt-28">
        <div data-hero-copy className="max-w-3xl">
          <span className="pill hero-in hero-in-1">AI-Powered Digital Studio</span>

          <SplitReveal
            as="h1"
            immediate
            delay={0.25}
            className="mt-7 text-[2.9rem] font-bold leading-[0.98] tracking-[-0.045em] sm:text-6xl md:text-7xl xl:text-[5.6rem]"
          >
            Website by Strategy. <span className="gradient-text">Innovation by Design.</span>
          </SplitReveal>

          <p className="hero-in hero-in-3 mt-7 max-w-xl text-base leading-relaxed text-[#8B95A8] md:text-lg">
            ConsCode membangun website, aplikasi web, dan sistem berbasis AI yang cepat,
            cerdas, dan siap membawa bisnis Anda ke level berikutnya.
          </p>

          <div className="hero-in hero-in-4 mt-9 flex flex-wrap gap-3">
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-primary">
              Mulai Project
              <ArrowRight size={18} strokeWidth={2.4} />
            </a>
            <a href="#portfolio" className="btn-ghost">
              Lihat Portofolio
              <ArrowUpRight size={18} />
            </a>
          </div>

          <dl className="hero-in hero-in-5 mt-14 grid max-w-lg grid-cols-3 gap-6 border-t border-white/10 pt-6">
            <div>
              <dd className="font-display text-3xl font-bold tracking-tight md:text-4xl">
                <CountUp to={6} suffix="+" />
              </dd>
              <dt className="mt-1 text-xs text-[#8B95A8] sm:text-sm">Project selesai</dt>
            </div>
            <div>
              <dd className="font-display text-3xl font-bold tracking-tight md:text-4xl">
                <CountUp to={5} />
              </dd>
              <dt className="mt-1 text-xs text-[#8B95A8] sm:text-sm">Talenta inti</dt>
            </div>
            <div>
              <dd className="font-display text-3xl font-bold tracking-tight md:text-4xl">2023</dd>
              <dt className="mt-1 text-xs text-[#8B95A8] sm:text-sm">Berdiri sejak</dt>
            </div>
          </dl>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="hero-in hero-in-5 absolute bottom-24 right-6 z-10 hidden flex-col items-center gap-3 md:flex lg:right-10">
        <span className="text-[0.65rem] uppercase tracking-[0.3em] text-[#8B95A8] [writing-mode:vertical-rl]">
          Scroll
        </span>
        <span className="relative h-14 w-px overflow-hidden bg-white/10">
          <span className="scroll-cue absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-transparent to-cyan-300" />
        </span>
      </div>

      {/* Capability ticker */}
      <div className="relative z-10 border-y border-white/[0.06] bg-white/[0.015] py-5 backdrop-blur-sm">
        <Marquee duration={35} gap="2.5rem">
          {ticker.map((item) => (
            <span
              key={item}
              className="flex items-center gap-10 whitespace-nowrap font-display text-lg font-semibold uppercase tracking-[0.12em] text-[#B8C1D1] md:text-xl"
            >
              {item}
              <span className="text-cyan-300/70">✦</span>
            </span>
          ))}
        </Marquee>
      </div>
    </div>
  );
};

export default Hero;
