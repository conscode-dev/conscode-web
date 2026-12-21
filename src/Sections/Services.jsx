import {
  ArrowUpRight,
  Bot,
  Database,
  LayoutTemplate,
  MonitorSmartphone,
  Settings2,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";
import AnimatedSection from "../components/AnimatedSection";
import SplitReveal from "../components/motion/SplitReveal";
import TechMarquee from "../components/ui/IconMarquee";

const featured = {
  title: "AI Automation & Chatbot",
  description:
    "Otomatisasi workflow bisnis dengan chatbot, AI assistant, dan respons pintar 24/7. Layani pelanggan lebih cepat tanpa menambah tim.",
  features: ["AI chatbot", "WhatsApp automation", "Lead qualification", "Knowledge base"],
};

const services = [
  {
    title: "Website Company Profile",
    description: "Profil perusahaan yang kredibel, informatif, dan mudah dipahami calon pelanggan.",
    features: ["Desain modern", "SEO friendly", "CMS mudah"],
    icon: LayoutTemplate,
    span: "lg:col-span-2",
  },
  {
    title: "E-Commerce Website",
    description: "Toko online yang nyaman digunakan, cepat diakses, dan siap dikembangkan.",
    features: ["Pembayaran", "Manajemen produk", "Tracking order"],
    icon: ShoppingBag,
    span: "lg:col-span-2",
  },
  {
    title: "Custom Web Application",
    description: "Dashboard, sistem internal, dan workflow bisnis yang dibuat khusus untuk Anda.",
    features: ["Integrasi API", "Database scalable", "Keamanan"],
    icon: MonitorSmartphone,
    span: "lg:col-span-2",
  },
  {
    title: "Data & AI Integration",
    description: "Integrasi AI ke aplikasi untuk analisis data, rekomendasi, dan workflow cerdas.",
    features: ["AI API", "Data processing", "Recommendation"],
    icon: Database,
    span: "lg:col-span-2",
  },
  {
    title: "Website Maintenance",
    description: "Perawatan berkala agar website tetap aman, stabil, dan performanya terjaga.",
    features: ["Update rutin", "Backup", "Monitoring"],
    icon: Settings2,
    span: "lg:col-span-2",
  },
];

const ChatMock = () => (
  <div className="relative mt-8 space-y-3 rounded-2xl border border-white/10 bg-[#04050A]/60 p-4 text-sm backdrop-blur" aria-hidden="true">
    <div className="flex items-center gap-2 border-b border-white/5 pb-3 text-xs text-[#8B95A8]">
      <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px] shadow-emerald-400" />
      ConsCode AI Assistant
    </div>
    <div className="ml-auto w-fit max-w-[80%] rounded-2xl rounded-br-md bg-white/10 px-4 py-2.5 text-[#EEF2F8]">
      Halo, apakah produk ini masih tersedia?
    </div>
    <div className="w-fit max-w-[85%] rounded-2xl rounded-bl-md bg-gradient-to-r from-blue-500/25 to-violet-500/25 px-4 py-2.5 text-[#EEF2F8] ring-1 ring-white/10">
      Masih tersedia! Stok 12 unit, bisa dikirim hari ini. Mau saya buatkan pesanan sekarang? ✨
    </div>
    <div className="flex w-fit items-center gap-1 rounded-2xl bg-white/5 px-4 py-3">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="h-1.5 w-1.5 animate-bounce rounded-full bg-cyan-300"
          style={{ animationDelay: `${i * 0.15}s` }}
        />
      ))}
    </div>
  </div>
);

const Services = ({ index = "02", showStack = true, showLink = false }) => {
  return (
    <section className="section-shell section-alt py-28 md:py-36">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid opacity-40" />
      <div className="container-x relative z-10">
        <div className="mb-10 flex items-center gap-4">
          <span className="section-index">{index} — Layanan</span>
          <span className="h-px flex-1 bg-gradient-to-r from-white/15 to-transparent" />
        </div>

        <div className="mb-14 grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <SplitReveal className="section-title">
            Solusi digital dari <span className="gradient-text">awal hingga live.</span>
          </SplitReveal>
          <p className="section-subtitle text-base md:text-lg">
            Setiap layanan dirancang agar bisnis Anda tampil profesional, dipercaya, dan siap
            bertumbuh dengan bantuan teknologi web serta AI.
          </p>
        </div>

        <AnimatedSection
          animation="slide-in-bottom"
          className="grid gap-4 md:grid-cols-2 lg:grid-cols-6 lg:grid-rows-[auto_auto] stagger-child"
          threshold={0.05}
        >
          {/* Featured: AI */}
          <article className="glass-card spotlight beam-border group relative overflow-hidden p-7 md:col-span-2 md:p-9 lg:col-span-4 lg:row-span-2">
            <div
              aria-hidden="true"
              className="glow -right-24 -top-24 h-72 w-72 bg-[radial-gradient(closest-side,rgba(139,92,246,0.35),transparent)]"
            />
            <div className="relative flex h-full flex-col">
              <div className="flex items-center justify-between">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-cyan-400 to-violet-500 text-white shadow-[0_10px_40px_-8px_rgba(139,92,246,0.7)]">
                  <Bot size={26} />
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-300/30 bg-cyan-300/10 px-3 py-1 text-xs font-semibold text-cyan-200">
                  <Sparkles size={13} /> Unggulan
                </span>
              </div>
              <h3 className="mt-8 text-3xl font-semibold text-white md:text-4xl">{featured.title}</h3>
              <p className="mt-4 max-w-xl leading-relaxed text-[#8B95A8]">{featured.description}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {featured.features.map((f) => (
                  <li key={f} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-[#B8C1D1]">
                    {f}
                  </li>
                ))}
              </ul>
              <div className="mt-auto">
                <ChatMock />
              </div>
            </div>
          </article>

          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <article
                key={service.title}
                className={`glass-card spotlight group flex flex-col p-7 ${service.span}`}
              >
                <div className="mb-8 flex items-start justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-white/5 text-cyan-300 ring-1 ring-white/10 transition-colors duration-300 group-hover:bg-cyan-300 group-hover:text-[#04050A]">
                    <Icon size={20} />
                  </span>
                  <ArrowUpRight
                    size={18}
                    className="text-white/20 transition-[color,transform] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
                  />
                </div>
                <p className="font-display text-xs text-white/30">0{index + 2}</p>
                <h3 className="mt-1 text-lg font-semibold text-white">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#8B95A8]">{service.description}</p>
                <ul className="mt-5 flex flex-wrap gap-1.5 pt-1 lg:mt-auto">
                  {service.features.map((f) => (
                    <li key={f} className="rounded-full bg-white/5 px-2.5 py-1 text-[0.7rem] font-medium text-[#B8C1D1]">
                      {f}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </AnimatedSection>

        {showLink && (
          <div className="mt-10 flex justify-center">
            <Link to="/layanan" className="btn-ghost text-sm">
              Detail semua layanan
              <ArrowUpRight size={16} />
            </Link>
          </div>
        )}

        {showStack && (
        <div className="mt-24">
          <p className="mb-8 text-center text-sm font-medium uppercase tracking-[0.2em] text-[#8B95A8]">
            Tech stack yang kami kuasai
          </p>
          <TechMarquee />
        </div>
        )}
      </div>
    </section>
  );
};

export default Services;
