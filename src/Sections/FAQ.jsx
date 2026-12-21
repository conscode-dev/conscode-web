import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import AnimatedSection from "../components/AnimatedSection";
import SplitReveal from "../components/motion/SplitReveal";

const faqs = [
  {
    question: "Apa saja layanan yang ditawarkan ConsCode?",
    answer:
      "ConsCode menawarkan pengembangan website responsif, aplikasi web full-stack, e-commerce, UI/UX design, maintenance website, AI automation, chatbot, dan integrasi data berbasis AI.",
  },
  {
    question: "Berapa lama waktu yang dibutuhkan untuk menyelesaikan proyek?",
    answer:
      "Waktu pengerjaan bervariasi tergantung kompleksitas proyek. Landing page sederhana bisa selesai dalam 1-2 minggu, website company profile 2-4 minggu, sedangkan aplikasi web kompleks bisa memakan waktu 2-6 bulan. Kami akan memberikan timeline yang jelas di awal proyek.",
  },
  {
    question: "Teknologi apa saja yang digunakan ConsCode?",
    answer:
      "Kami menggunakan teknologi modern seperti React.js, Node.js, Laravel, MongoDB, PostgreSQL, Tailwind CSS, Python, OpenAI, LangChain, FastAPI, Pandas, dan vector database sesuai kebutuhan proyek.",
  },
  {
    question: "Apakah website yang dibuat mobile-friendly?",
    answer:
      "Tentu saja! Semua website yang kami buat menggunakan responsive design yang memastikan tampilan optimal di semua perangkat - desktop, tablet, dan smartphone. Kami juga memperhatikan performance dan user experience di mobile.",
  },
  {
    question: "Bagaimana sistem pembayaran dan harga untuk proyek?",
    answer:
      "Sistem pembayaran biasanya dibagi menjadi beberapa tahap: 30% di awal, 40% saat development selesai, dan 30% saat website live. Harga mulai dari Rp 1,5 juta untuk website company profile, Rp 5 juta untuk paket Bisnis, dan Rp 7 juta untuk web custom, tergantung kompleksitas fitur. Konsultasi gratis untuk estimasi harga!",
  },
  {
    question: "Apakah ada garansi dan maintenance setelah website selesai?",
    answer:
      "Ya! Kami memberikan garansi 3 bulan untuk bug fixing dan maintenance gratis. Setelah itu, tersedia paket maintenance bulanan yang mencakup backup, security updates, dan minor modifications. Kami juga menyediakan hosting dan domain management.",
  },
  {
    question: "Bisakah client ikut terlibat dalam proses development?",
    answer:
      "Sangat bisa! Kami menerapkan agile development dimana client dapat melihat progress secara real-time, memberikan feedback, dan request perubahan di setiap milestone. Communication is key untuk hasil yang memuaskan.",
  },
  {
    question: "Apakah ConsCode bisa handle proyek skala besar?",
    answer:
      "Absolutely! Tim kami berpengalaman menangani proyek dari startup hingga enterprise. Kami memiliki sistem project management yang solid, tim developer yang scalable, dan partnership dengan berbagai technology providers.",
  },
];

const FAQ = ({ index = "06" }) => {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFAQ = (index) => {
    setOpenIndex((current) => (current === index ? null : index));
  };

  useEffect(() => {
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    });
    document.head.appendChild(script);
    return () => document.head.removeChild(script);
  }, []);

  return (
    <section className="section-shell section-alt py-28 md:py-36">
      <div className="container-x relative z-10">
        <div className="mb-10 flex items-center gap-4">
          <span className="section-index">{index} — FAQ</span>
          <span className="h-px flex-1 bg-gradient-to-r from-white/15 to-transparent" />
        </div>

        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SplitReveal className="section-title">
              Pertanyaan yang <span className="gradient-text">sering muncul.</span>
            </SplitReveal>
            <p className="section-subtitle mt-5 text-base md:text-lg">
              Temukan jawaban seputar layanan dan proses kerja ConsCode.
            </p>

            <div className="glass-card mt-8 p-6">
              <h3 className="text-lg font-semibold text-white">Masih ada pertanyaan lain?</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#8B95A8]">
                Tim ConsCode siap membantu menjawab pertanyaan dan kebutuhan proyek Anda.
              </p>
              <a
                href="https://wa.me/6285189339423?text=Halo%20Admin,%20saya%20ingin%20bertanya%20tentang%20jasa%20pembuatan%20website%20ConsCode."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary mt-5 text-sm"
              >
                <FaWhatsapp size={17} /> Tanya via WhatsApp
              </a>
            </div>
          </div>

          <AnimatedSection animation="slide-in-bottom" className="space-y-3 stagger-child" threshold={0.05}>
            {faqs.map((faq, i) => {
              const open = openIndex === i;
              const panelId = `faq-panel-${i}`;
              const buttonId = `faq-button-${i}`;
              return (
                <div
                  key={faq.question}
                  className={`overflow-hidden rounded-2xl border transition-[border-color,background-color] duration-300 ${
                    open ? "border-cyan-300/30 bg-white/[0.05]" : "border-white/10 bg-white/[0.02] hover:border-white/20"
                  }`}
                >
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      onClick={() => toggleFAQ(i)}
                      aria-expanded={open}
                      aria-controls={panelId}
                      className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left"
                    >
                      <span className="font-sans text-base font-semibold text-white md:text-[1.05rem]">
                        {faq.question}
                      </span>
                      <span
                        className={`grid h-8 w-8 flex-none place-items-center rounded-full transition-[transform,background-color,color] duration-300 ${
                          open ? "rotate-45 bg-cyan-300 text-[#04050A]" : "bg-white/10 text-white"
                        }`}
                        aria-hidden="true"
                      >
                        <Plus size={16} strokeWidth={2.6} />
                      </span>
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden" inert={open ? undefined : true}>
                      <p className="px-6 pb-6 text-sm leading-relaxed text-[#8B95A8] md:text-[0.95rem]">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
