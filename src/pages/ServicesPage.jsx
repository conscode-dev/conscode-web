import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import PageHeader from "../components/PageHeader";
import Services from "../Sections/Services";
import Process from "../Sections/Process";
import Contact from "../Sections/Contact";
import useSeo from "../lib/useSeo";

const ServicesPage = () => {
  useSeo({
    title: "Layanan",
    description:
      "Layanan ConsCode: website company profile, e-commerce, aplikasi web custom, AI automation & chatbot, integrasi data & AI, serta maintenance website.",
  });

  return (
    <>
      <PageHeader
        crumb="Layanan"
        eyebrow="Apa yang kami bangun"
        title={
          <>
            Web & AI untuk bisnis <span className="gradient-text">yang ingin melesat.</span>
          </>
        }
        description="Dari landing page hingga chatbot AI yang melayani pelanggan 24/7 — semua dikerjakan satu tim, end-to-end."
      >
        <div className="hero-in hero-in-4 mt-9 flex flex-wrap gap-3">
          <Link to="/harga" className="btn-primary">
            Lihat Paket & Harga
            <ArrowUpRight size={18} />
          </Link>
          <Link to="/portfolio" className="btn-ghost">
            Contoh Project
          </Link>
        </div>
      </PageHeader>
      <Services index="01" />
      <Process index="02" />
      <Contact />
    </>
  );
};

export default ServicesPage;
