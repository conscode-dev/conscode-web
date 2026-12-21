import PageHeader from "../components/PageHeader";
import About from "../Sections/About";
import Process from "../Sections/Process";
import Contact from "../Sections/Contact";
import useSeo from "../lib/useSeo";

const AboutPage = () => {
  useSeo({
    title: "Tentang Kami",
    description:
      "Kenali ConsCode: tim engineer dan AI specialist asal Surabaya yang membangun website dan sistem AI sejak 2023.",
  });

  return (
    <>
      <PageHeader
        crumb="Tentang"
        eyebrow="Tentang ConsCode"
        title={
          <>
            Tim kecil. <span className="gradient-text">Dampak besar.</span>
          </>
        }
        description="Sejak 2023 kami membantu bisnis, sekolah, dan instansi membangun produk digital yang cepat, rapi, dan cerdas — dari website hingga sistem berbasis AI."
      />
      <About index="01" />
      <Process index="02" />
      <Contact />
    </>
  );
};

export default AboutPage;
