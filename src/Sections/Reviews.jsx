import { Quote, Star } from "lucide-react";
import AnimatedSection from "../components/AnimatedSection";
import SplitReveal from "../components/motion/SplitReveal";
import photo1 from "../assets/images/cewe1.jpeg?w=96&h=96&fit=cover&format=webp";
import photo2 from "../assets/images/cowo1.jpeg?w=96&h=96&fit=cover&format=webp";
import photo3 from "../assets/images/cowo2.jpeg?w=96&h=96&fit=cover&format=webp";

const reviews = [
  {
    name: "Ina Zohana",
    role: "CEO TechStart",
    image: photo1,
    text: "Tim ConsCode sangat rapi dalam komunikasi dan hasil website-nya benar-benar membantu brand kami terlihat lebih profesional.",
  },
  {
    name: "David Nur",
    role: "Founder Fashion Store",
    image: photo2,
    text: "Proses pengerjaannya jelas, cepat, dan setiap revisi ditangani dengan baik. Hasil akhirnya sesuai ekspektasi.",
  },
  {
    name: "Afif Bagus",
    role: "Marketing Director",
    image: photo3,
    text: "Desainnya clean, performanya ringan, dan timnya mudah diajak diskusi. Sangat recommended untuk project bisnis.",
  },
];

const Reviews = ({ index = "04" }) => {
  return (
    <section className="section-shell section-alt py-28 md:py-36">
      <div
        aria-hidden="true"
        className="glow left-[-12rem] top-20 h-[30rem] w-[30rem] bg-[radial-gradient(closest-side,rgba(139,92,246,0.14),transparent)]"
      />
      <div className="container-x relative z-10">
        <div className="mb-10 flex items-center gap-4">
          <span className="section-index">{index} — Testimoni</span>
          <span className="h-px flex-1 bg-gradient-to-r from-white/15 to-transparent" />
        </div>

        <SplitReveal className="section-title mb-14 max-w-3xl">
          Dipercaya oleh mereka yang <span className="gradient-text">berani bertumbuh.</span>
        </SplitReveal>

        <AnimatedSection animation="slide-in-bottom" className="grid gap-4 md:grid-cols-3 stagger-child" threshold={0.05}>
          {reviews.map((review) => (
            <article key={review.name} className="glass-card spotlight flex flex-col p-7">
              <div className="flex items-center justify-between">
                <div className="flex gap-1 text-amber-300">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={15} fill="currentColor" strokeWidth={0} />
                  ))}
                </div>
                <Quote aria-hidden="true" size={30} className="text-white/10" fill="currentColor" strokeWidth={0} />
              </div>
              <p className="mt-6 flex-1 text-[1.02rem] leading-relaxed text-[#D5DBE6]">“{review.text}”</p>
              <div className="mt-8 flex items-center gap-3 border-t border-white/10 pt-5">
                <img
                  src={review.image}
                  alt={review.name}
                  width={44}
                  height={44}
                  loading="lazy"
                  decoding="async"
                  className="h-11 w-11 rounded-full object-cover ring-2 ring-white/10"
                />
                <div>
                  <h3 className="text-sm font-semibold text-white">{review.name}</h3>
                  <p className="text-xs text-[#8B95A8]">{review.role}</p>
                </div>
              </div>
            </article>
          ))}
        </AnimatedSection>
      </div>
    </section>
  );
};

export default Reviews;
