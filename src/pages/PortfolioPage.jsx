import { FlaskConical } from "lucide-react";
import PageHeader from "../components/PageHeader";
import AnimatedSection from "../components/AnimatedSection";
import ProjectCard from "../components/ui/ProjectCard";
import Contact from "../Sections/Contact";
import { aiProjects, webProjects } from "../data/projects";
import useSeo from "../lib/useSeo";

const PortfolioPage = () => {
  useSeo({
    title: "Portofolio",
    description:
      "Portofolio ConsCode: sistem informasi, game edukasi, company profile, platform literasi digital, sistem absensi, dan project AI yang sedang dikembangkan.",
  });

  return (
    <>
      <PageHeader
        crumb="Portofolio"
        eyebrow={`${webProjects.length} project terpilih`}
        title={
          <>
            Karya yang <span className="gradient-text">berbicara.</span>
          </>
        }
        description="Setiap project dibangun dari nol sesuai kebutuhan klien. Klik untuk melihat gallery, teknologi, dan fitur utamanya."
      />

      <section className="section-shell pb-28">
        <div className="container-x relative z-10">
          <AnimatedSection animation="slide-in-bottom" className="grid gap-6 md:grid-cols-2 2xl:grid-cols-3 stagger-child" threshold={0.02}>
            {webProjects.map((project, index) => (
              <ProjectCard key={project.slug} project={project} index={index} />
            ))}
          </AnimatedSection>
        </div>
      </section>

      <section className="section-shell section-alt py-28">
        <div className="container-x relative z-10">
          <div className="mb-10 flex items-center gap-4">
            <span className="section-index flex items-center gap-2">
              <FlaskConical size={15} className="text-violet-300" /> AI Lab
            </span>
            <span className="h-px flex-1 bg-gradient-to-r from-white/15 to-transparent" />
          </div>
          <h2 className="section-title mb-12 max-w-2xl">
            Sedang kami <span className="gradient-text">kembangkan.</span>
          </h2>
          <AnimatedSection animation="slide-in-bottom" className="grid gap-4 md:grid-cols-3 stagger-child" threshold={0.05}>
            {aiProjects.map((project) => (
              <article key={project.title} className="glass-card spotlight flex min-h-[14rem] flex-col p-6">
                <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-violet-300/30 bg-violet-400/10 px-3 py-1 text-xs font-semibold text-violet-200">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-violet-300" />
                  {project.status}
                </span>
                <h3 className="mt-5 text-lg font-semibold text-white">{project.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#8B95A8]">{project.description}</p>
              </article>
            ))}
          </AnimatedSection>
        </div>
      </section>

      <Contact />
    </>
  );
};

export default PortfolioPage;
