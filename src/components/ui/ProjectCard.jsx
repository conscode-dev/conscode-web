import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

const ProjectCard = ({ project, index, className = "" }) => (
  <article className={`group relative w-full flex-none ${className}`}>
    <Link
      to={`/portfolio/${project.slug}`}
      className="glass-card spotlight block overflow-hidden p-2"
      aria-label={`Lihat detail ${project.title}`}
    >
      <div className="relative overflow-hidden rounded-[1.1rem] bg-[#0D1018]">
        <img
          src={project.thumb || project.image}
          alt=""
          width={720}
          height={450}
          loading="lazy"
          decoding="async"
          className="aspect-[16/10] w-full object-cover object-top transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#04050A]/80 via-transparent to-transparent opacity-80" />
        <span className="absolute right-4 top-4 grid h-12 w-12 translate-y-2 place-items-center rounded-full bg-white text-[#04050A] opacity-0 transition-[opacity,transform] duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowUpRight size={20} />
        </span>
        <span className="absolute bottom-4 left-4 font-display text-6xl font-bold leading-none text-outline md:text-7xl">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <div className="px-4 pb-4 pt-5 md:px-5">
        <h3 className="text-xl font-semibold text-white md:text-2xl">{project.title}</h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#8B95A8]">{project.description}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 4).map((technology) => (
            <span
              key={technology}
              className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[0.7rem] font-medium text-[#B8C1D1]"
            >
              {technology}
            </span>
          ))}
        </div>
      </div>
    </Link>
  </article>
);

export default ProjectCard;
