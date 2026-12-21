import PageHeader from "../components/PageHeader";
import Packages from "../Sections/Packages";
import FAQ from "../Sections/FAQ";
import Contact from "../Sections/Contact";
import useSeo from "../lib/useSeo";

const PricingPage = () => {
  useSeo({
    title: "Paket & Harga",
    description:
      "Paket pembuatan website ConsCode: Company Profile mulai Rp 1,5 juta, Bisnis mulai Rp 5 juta, dan Web Custom mulai Rp 7 juta.",
  });

  return (
    <>
      <PageHeader
        crumb="Paket & Harga"
        eyebrow="Harga transparan"
        title={
          <>
            Pilih paket, <span className="gradient-text">kami yang eksekusi.</span>
          </>
        }
        description="Mulai dari Rp 1,5 juta. Semua paket sudah termasuk desain, development, tampilan responsif, dan optimasi SEO dasar."
      />
      <Packages index="01" />
      <FAQ index="02" />
      <Contact />
    </>
  );
};

export default PricingPage;
