import { useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, Images } from "lucide-react";
import { webProjects } from "../data/projects";
import SplitReveal from "../components/motion/SplitReveal";
import useSeo from "../lib/useSeo";

const ProjectDetail = () => {
  const { slug } = useParams();
  const project = webProjects.find((item) => item.slug === slug);

  useSeo({
    title: project ? `${project.title} — Portofolio` : "Portofolio",
    description: project?.description,
  });

  if (!project) return <Navigate to="/portfolio" replace />;

  // Keyed by slug so the gallery resets when moving to another project.
  return <ProjectView key={project.slug} project={project} />;
};

const ProjectView = ({ project }) => {
  const slides = project.slides ?? [];
  const [activeIndex, setActiveIndex] = useState(0);
  const total = slides.length;
  const current = slides[activeIndex] ?? slides[0];
  const go = (delta) => setActiveIndex((i) => (i + delta + total) % total);

  const projectIndex = webProjects.findIndex((item) => item.slug === project.slug);
  const nextProject = webProjects[(projectIndex + 1) % webProjects.length];

  return (
    <section className="section-shell min-h-screen pt-32 pb-28 md:pt-40">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid" />
      <div
        aria-hidden="true"
        className="glow -right-40 -top-40 h-[36rem] w-[36rem] bg-[radial-gradient(closest-side,rgba(139,92,246,0.2),transparent)]"
      />

      <div className="container-x relative z-10">
        <Link
          to="/portfolio"
          className="hero-in hero-in-1 mb-10 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm font-medium text-[#B8C1D1] transition-colors hover:border-white/25 hover:text-white"
        >
          <ArrowLeft size={16} />
          Semua Portofolio
        </Link>

        <div className="mb-12 grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <span className="pill hero-in hero-in-1">
              Project {String(projectIndex + 1).padStart(2, "0")} / {String(webProjects.length).padStart(2, "0")}
            </span>
            <SplitReveal as="h1" immediate delay={0.1} className="section-title mt-6">
              {project.title}
            </SplitReveal>
          </div>
          <p className="hero-in hero-in-3 section-subtitle text-base md:text-lg lg:justify-self-end">
            {project.description}
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.4fr_0.6fr]">
          <div className="min-w-0">
            <div className="hero-in hero-in-3 glass-card group relative overflow-hidden p-2">
              <img
                key={current?.full}
                src={current?.full || project.image}
                alt={`${project.title} – gambar ${activeIndex + 1}`}
                width={1600}
                height={1000}
                fetchPriority="high"
                decoding="async"
                className="fade-in aspect-[16/10] w-full rounded-[1.1rem] bg-[#0D1018] object-cover object-top"
              />

              {total > 1 && (
                <>
                  {[
                    { delta: -1, label: "Gambar sebelumnya", Icon: ChevronLeft, side: "left-5" },
                    { delta: 1, label: "Gambar berikutnya", Icon: ChevronRight, side: "right-5" },
                  ].map(({ delta, label, Icon, side }) => (
                    <button
                      key={label}
                      type="button"
                      onClick={() => go(delta)}
                      aria-label={label}
                      className={`absolute ${side} top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-[#04050A]/70 text-white backdrop-blur transition-[opacity,transform] hover:scale-105 focus-visible:opacity-100 md:opacity-0 md:group-hover:opacity-100`}
                    >
                      <Icon size={20} />
                    </button>
                  ))}
                  <span className="absolute bottom-5 right-5 rounded-full bg-[#04050A]/75 px-3 py-1 font-display text-xs font-semibold text-white backdrop-blur">
                    {activeIndex + 1} / {total}
                  </span>
                </>
              )}
            </div>

            <div className="glass-card mt-4 p-4">
              <div className="mb-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Images size={17} className="text-cyan-300" />
                  <h2 className="text-base font-semibold text-white">Gallery</h2>
                </div>
                <span className="text-sm text-[#8B95A8]">{total} gambar</span>
              </div>

              <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 lg:grid-cols-5">
                {slides.map((slide, index) => (
                  <button
                    key={`${project.slug}-${index}`}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-label={`Tampilkan gambar ${index + 1}`}
                    aria-pressed={activeIndex === index}
                    className={`overflow-hidden rounded-xl border transition-[border-color,opacity] ${
                      activeIndex === index
                        ? "border-cyan-300 opacity-100"
                        : "border-white/10 opacity-50 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={slide.thumb || slide.full}
                      alt=""
                      width={720}
                      height={450}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[16/10] w-full object-cover object-top"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>

          <aside className="space-y-4 lg:sticky lg:top-28 lg:self-start">
            <div className="glass-card p-6">
              <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8B95A8]">Teknologi</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                  <span key={technology} className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-[#D5DBE6]">
                    {technology}
                  </span>
                ))}
              </div>
            </div>

            <div className="glass-card p-6">
              <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8B95A8]">Fitur Utama</h2>
              <ul className="mt-4 space-y-3">
                {project.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm text-[#D5DBE6]">
                    <span className="mt-1.5 h-1.5 w-1.5 flex-none rounded-full bg-cyan-300 shadow-[0_0_8px] shadow-cyan-300" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass-card beam-border relative overflow-hidden p-6">
              <h2 className="text-lg font-semibold text-white">Butuh sistem serupa?</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#8B95A8]">
                Ceritakan kebutuhan Anda, kami bantu rancang solusi yang pas.
              </p>
              <a
                href={`https://wa.me/6285189339423?text=${encodeURIComponent(
                  `Halo Admin, saya tertarik membuat project seperti "${project.title}".`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary relative z-[2] mt-5 w-full text-sm"
              >
                Diskusikan Project
                <ArrowRight size={16} />
              </a>
            </div>
          </aside>
        </div>

        {nextProject && nextProject.slug !== project.slug && (
          <Link
            to={`/portfolio/${nextProject.slug}`}
            className="glass-card spotlight group mt-16 flex items-center justify-between gap-6 p-6 md:p-10"
          >
            <div>
              <p className="section-index">Project berikutnya</p>
              <p className="mt-3 font-display text-2xl font-bold tracking-tight text-white md:text-5xl">
                {nextProject.title}
              </p>
            </div>
            <span className="grid h-14 w-14 flex-none place-items-center rounded-full bg-white text-[#04050A] transition-transform duration-500 group-hover:translate-x-2 md:h-20 md:w-20">
              <ArrowRight size={24} />
            </span>
          </Link>
        )}
      </div>
    </section>
  );
};

export default ProjectDetail;
