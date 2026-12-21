import { Check, MessageCircle } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import AnimatedSection from "../components/AnimatedSection";
import SplitReveal from "../components/motion/SplitReveal";

const waLink = (text) => `https://wa.me/6285189339423?text=${encodeURIComponent(text)}`;

const packages = [
  {
    name: "Company Profile",
    price: "Rp 1,5 Juta",
    description: "Website profil perusahaan yang profesional untuk membangun kredibilitas dan kepercayaan calon pelanggan.",
    features: [
      "Desain modern & responsif di semua perangkat",
      "Halaman beranda, tentang, layanan & kontak",
      "Tombol WhatsApp & form kontak",
      "Integrasi Google Maps lokasi bisnis",
      "Tautan media sosial",
      "Optimasi SEO dasar",
      "Revisi hingga 3 kali",
      "Support 2 minggu setelah live",
    ],
    highlight: false,
    cta: "Mulai Sekarang",
  },
  {
    name: "Bisnis",
    price: "Rp 5 Juta",
    description: "Website lengkap yang bisa Anda kelola sendiri, cocok untuk bisnis yang ingin tumbuh lewat online.",
    features: [
      "Semua fitur paket Company Profile",
      "Desain UI/UX custom sesuai identitas brand",
      "Dashboard admin untuk kelola konten",
      "Blog / artikel & galeri",
      "Katalog produk atau layanan",
      "Optimasi SEO & kecepatan website",
      "Integrasi Google Analytics",
      "Revisi hingga 5 kali",
      "Support 1 bulan setelah live",
    ],
    highlight: true,
    cta: "Pilih Paket Ini",
  },
  {
    name: "Web Custom",
    price: "Rp 7 Juta",
    description: "Sistem atau aplikasi web yang dibangun khusus mengikuti alur kerja bisnis Anda.",
    features: [
      "Analisis kebutuhan & perancangan alur sistem",
      "Fitur custom sesuai kebutuhan",
      "Dashboard dengan multi-role user",
      "Database & integrasi API pihak ketiga",
      "Laporan & export PDF / Excel",
      "Opsi integrasi AI (chatbot, automation)",
      "Training penggunaan untuk tim Anda",
      "Support 2 bulan setelah live",
    ],
    highlight: false,
    cta: "Konsultasi Gratis",
  },
];

const included = [
  "Desain & development lengkap",
  "Tampilan responsif (mobile-friendly)",
  "Optimasi SEO dasar",
  "Konsultasi gratis sebelum mulai",
];

const FeatureList = ({ items, featured }) => (
  <ul className="space-y-2.5">
    {items.map((feature) => (
      <li key={feature} className="flex items-start gap-2.5">
        <span
          className={`mt-0.5 grid h-[1.1rem] w-[1.1rem] flex-none place-items-center rounded-full ${
            featured ? "bg-cyan-300 text-[#04050A]" : "bg-white/10 text-cyan-300"
          }`}
        >
          <Check size={11} strokeWidth={3} />
        </span>
        <span className="text-sm text-[#B8C1D1]">{feature}</span>
      </li>
    ))}
  </ul>
);

const Packages = ({ index = "05" }) => {
  return (
    <section className="section-shell py-28 md:py-36">
      <div
        aria-hidden="true"
        className="glow left-1/2 top-1/3 h-[40rem] w-[60rem] -translate-x-1/2 bg-[radial-gradient(closest-side,rgba(59,130,246,0.12),transparent)]"
      />
      <div className="container-x relative z-10">
        <div className="mb-10 flex items-center gap-4">
          <span className="section-index">{index} — Paket & Harga</span>
          <span className="h-px flex-1 bg-gradient-to-r from-white/15 to-transparent" />
        </div>

        <div className="mb-14 grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <SplitReveal className="section-title">
            Investasi yang <span className="gradient-text">jelas & transparan.</span>
          </SplitReveal>
          <p className="section-subtitle text-base md:text-lg">
            Pilih paket berdasarkan fitur yang Anda butuhkan. Semua paket bisa dikustomisasi,
            termasuk integrasi AI.
          </p>
        </div>

        <AnimatedSection
          animation="slide-in-bottom"
          className="mb-16 grid items-stretch gap-5 lg:grid-cols-3 stagger-child"
          threshold={0.05}
        >
          {packages.map((pkg) => {
            const featured = pkg.highlight;
            return (
              <article
                key={pkg.name}
                className={`glass-card spotlight flex h-full flex-col p-7 md:p-8 ${
                  featured
                    ? "beam-border bg-gradient-to-b from-blue-500/[0.12] to-violet-500/[0.06] shadow-[0_40px_100px_-40px_rgba(59,130,246,0.6)] lg:-my-4 lg:py-12"
                    : ""
                }`}
              >
                <div className="relative flex h-full flex-col">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-lg font-semibold text-white">{pkg.name}</h3>
                    {featured && (
                      <span className="rounded-full bg-gradient-to-r from-cyan-300 to-violet-400 px-3 py-1 text-[0.68rem] font-bold uppercase tracking-wider text-[#04050A]">
                        Paling populer
                      </span>
                    )}
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#8B95A8]">{pkg.description}</p>

                  <span className="mt-7 text-xs font-semibold uppercase tracking-[0.14em] text-[#8B95A8]">Mulai dari</span>
                  <div className="mt-1 flex items-baseline gap-2">
                    <span className={`font-display text-4xl font-bold tracking-tight md:text-5xl ${featured ? "gradient-text" : "text-white"}`}>
                      {pkg.price}
                    </span>
                  </div>
                  <span className="mt-1 text-sm text-[#8B95A8]">harga final menyesuaikan kebutuhan</span>

                  <a
                    href={waLink(`Halo Admin, saya tertarik dengan paket ${pkg.name} (mulai ${pkg.price}) dari ConsCode.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mt-7 w-full text-sm ${featured ? "btn-primary" : "btn-ghost"}`}
                  >
                    <FaWhatsapp size={17} />
                    {pkg.cta}
                  </a>

                  <div className="my-7 h-px bg-white/10" />

                  <p className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#8B95A8]">
                    Yang Anda dapatkan
                  </p>
                  <FeatureList items={pkg.features} featured={featured} />

                </div>
              </article>
            );
          })}
        </AnimatedSection>

        <AnimatedSection animation="slide-in-bottom">
          <div className="glass-card grid gap-8 p-8 md:grid-cols-2 md:p-10">
            <div>
              <h4 className="mb-4 text-lg font-semibold text-white">Sudah termasuk di semua paket</h4>
              <ul className="grid gap-2.5 sm:grid-cols-2">
                {included.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-[#B8C1D1]">
                    <Check size={16} strokeWidth={2.5} className="flex-none text-cyan-300" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:border-l md:border-white/10 md:pl-8">
              <h4 className="mb-3 text-lg font-semibold text-white">Butuh paket custom?</h4>
              <p className="mb-5 text-sm leading-relaxed text-[#8B95A8]">
                Setiap paket bisa disesuaikan dengan kebutuhan spesifik Anda, termasuk integrasi AI.
                Konsultasi awal gratis.
              </p>
              <a
                href={waLink("Halo Admin, saya ingin konsultasi tentang paket website ConsCode.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-sm"
              >
                <MessageCircle size={17} />
                Chat Dengan Tim
              </a>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default Packages;
