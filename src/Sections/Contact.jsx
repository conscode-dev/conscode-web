import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import SplitReveal from "../components/motion/SplitReveal";
import Marquee from "../components/motion/Marquee";

export const WHATSAPP_URL =
  "https://wa.me/6285189339423?text=Halo%20Admin,%20saya%20ingin%20konsultasi%20project%20dengan%20ConsCode.";

/** Closing call-to-action used at the bottom of every page. */
const Contact = () => {
  return (
    <section className="section-shell relative overflow-hidden pt-28 md:pt-36">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid opacity-60" />
      <div
        aria-hidden="true"
        className="glow left-1/2 top-1/2 h-[44rem] w-[70rem] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(closest-side,rgba(59,130,246,0.28),rgba(139,92,246,0.12)_50%,transparent)]"
      />

      <div className="container-x relative z-10 text-center">
        <span className="pill">Konsultasi gratis</span>
        <SplitReveal className="mx-auto mt-8 max-w-5xl text-[2.6rem] font-bold leading-[1] tracking-[-0.045em] sm:text-6xl md:text-7xl lg:text-[6rem]">
          Siap membangun sesuatu <span className="gradient-text">yang luar biasa?</span>
        </SplitReveal>
        <p className="mx-auto mt-8 max-w-xl text-base leading-relaxed text-[#8B95A8] md:text-lg">
          Ceritakan ide Anda, kami bantu ubah menjadi website atau sistem AI yang siap bekerja
          untuk bisnis Anda.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-primary">
            <FaWhatsapp size={18} />
            Chat via WhatsApp
          </a>
          <Link to="/kontak" className="btn-ghost">
            Halaman Kontak
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>

      <div className="relative z-10 mt-24 border-t border-white/[0.06] py-8" aria-hidden="true">
        <Marquee duration={30} gap="3rem">
          {["Let's build", "the future", "together"].map((word) => (
            <span
              key={word}
              className="flex items-center gap-12 whitespace-nowrap font-display text-6xl font-bold uppercase tracking-tight text-outline md:text-8xl"
            >
              {word}
              <span className="text-4xl text-cyan-300/60">✦</span>
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
};

export default Contact;
