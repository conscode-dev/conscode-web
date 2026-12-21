import { Link } from "react-router-dom";
import { ArrowRight, Brush, Code2, Compass } from "lucide-react";
import AnimatedSection from "../components/AnimatedSection";
import SplitReveal from "../components/motion/SplitReveal";
import ScrollHighlight from "../components/motion/ScrollHighlight";
import TeamCard from "../components/ui/TimCard";
import img1 from "../assets/images/marquee/haqul.jpeg?w=480&h=600&fit=cover&position=top&format=webp&quality=76";
import img2 from "../assets/images/marquee/syahril.jpeg?w=480&h=600&fit=cover&position=top&format=webp&quality=76";
import img3 from "../assets/images/marquee/iffo.jpeg?flop=true&w=480&h=600&fit=cover&position=top&format=webp&quality=76";
import img4 from "../assets/images/marquee/ibad.jpeg?flop=true&w=480&h=600&fit=cover&position=top&format=webp&quality=76";
import img5 from "../assets/images/marquee/hakiky.jpeg?w=480&h=600&fit=cover&position=top&format=webp&quality=76";

const features = [
  {
    title: "Product Strategy",
    desc: "Mengubah ide menjadi produk digital yang selaras dengan tujuan bisnis dan terukur hasilnya.",
    icon: Compass,
    tone: "from-cyan-400/20 text-cyan-300",
  },
  {
    title: "UI/UX & Design Systems",
    desc: "Merancang interface yang konsisten, mudah dipakai, dan siap berkembang bersama bisnis Anda.",
    icon: Brush,
    tone: "from-violet-400/20 text-violet-300",
  },
  {
    title: "Dev-Ready Delivery",
    desc: "Solusi siap dikembangkan dengan struktur kode yang efisien, aman, dan stabil.",
    icon: Code2,
    tone: "from-blue-400/20 text-blue-300",
  },
];

const teamData = [
  { name: "Haqqul Amal", role: "AI Engineer", photo: img1 },
  { name: "Syahril Caesa", role: "DevOps Engineer", photo: img2 },
  { name: "Iffo Elsande", role: "AI Engineer", photo: img3 },
  { name: "Choirul Ibad", role: "Backend Engineer", photo: img4 },
  { name: "Khusai Hakiky", role: "Frontend Engineer", photo: img5 },
];

const About = ({ index = "01", showTeam = true, showLink = false }) => {
  return (
    <section className="section-shell py-28 md:py-36">
      <div
        aria-hidden="true"
        className="glow left-1/2 top-40 h-[30rem] w-[50rem] -translate-x-1/2 bg-[radial-gradient(closest-side,rgba(59,130,246,0.12),transparent)]"
      />

      <div className="container-x relative z-10">
        <div className="mb-10 flex items-center gap-4">
          <span className="section-index">{index} — Tentang Kami</span>
          <span className="h-px flex-1 bg-gradient-to-r from-white/15 to-transparent" />
        </div>

        <ScrollHighlight className="max-w-5xl font-display text-[1.75rem] font-semibold leading-[1.25] tracking-[-0.025em] text-white sm:text-4xl md:text-5xl md:leading-[1.15]">
          Berdiri sejak 2023, ConsCode menggabungkan strategi, desain, dan engineering untuk
          membangun website dan sistem AI yang tidak hanya terlihat modern, tetapi benar-benar
          bekerja untuk bisnis Anda.
        </ScrollHighlight>

        <AnimatedSection
          animation="slide-in-bottom"
          className="mt-20 grid gap-5 md:grid-cols-3 stagger-child"
          threshold={0.1}
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <article key={feature.title} className="glass-card spotlight group p-7 md:p-8">
                <div className="mb-10 flex items-center justify-between">
                  <span
                    className={`grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br to-transparent ring-1 ring-white/10 ${feature.tone}`}
                  >
                    <Icon size={22} strokeWidth={2} />
                  </span>
                  <span className="font-display text-sm text-white/25">0{index + 1}</span>
                </div>
                <h3 className="text-xl font-semibold text-white md:text-2xl">{feature.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#8B95A8]">{feature.desc}</p>
              </article>
            );
          })}
        </AnimatedSection>

        {showLink && (
          <Link to="/tentang" className="btn-ghost mt-10 text-sm">
            Kenali kami lebih dalam
            <ArrowRight size={16} />
          </Link>
        )}

        {showTeam && (
          <>
        <div className="mt-32 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SplitReveal className="section-title max-w-xl">
            Orang-orang di balik <span className="gradient-text">karya terbaik.</span>
          </SplitReveal>
          <p className="max-w-sm text-[#8B95A8]">
            Tim kecil yang lincah: AI, frontend, backend, dan DevOps engineer yang bekerja langsung
            dengan Anda, tanpa perantara.
          </p>
        </div>

        <AnimatedSection
          animation="slide-in-bottom"
          className="mt-12 grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 xl:grid-cols-5 stagger-child"
          threshold={0.05}
        >
          {teamData.map((member) => (
            <TeamCard key={member.name} name={member.name} role={member.role} photo={member.photo} />
          ))}
        </AnimatedSection>
          </>
        )}
      </div>
    </section>
  );
};

export default About;
