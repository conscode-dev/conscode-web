import { lazy } from "react";
import Hero from "../Sections/Hero";
import LazySection from "../components/LazySection";
import useSeo from "../lib/useSeo";

const About = lazy(() => import("../Sections/About"));
const Services = lazy(() => import("../Sections/Services"));
const Portfolio = lazy(() => import("../Sections/Portfolio"));
const Reviews = lazy(() => import("../Sections/Reviews"));
const Contact = lazy(() => import("../Sections/Contact"));

const HomePage = () => {
  useSeo({
    description:
      "ConsCode membangun website, aplikasi web, dan sistem berbasis AI (chatbot, automation, integrasi AI) yang modern, cepat, dan siap membantu bisnis Anda tampil profesional.",
    path: "/",
  });

  return (
    <>
      <section id="home">
        <Hero />
      </section>
      <LazySection id="about" minHeight="60rem">
        <About index="01" showTeam={false} showLink />
      </LazySection>
      <LazySection id="services" minHeight="70rem">
        <Services index="02" showStack={false} showLink />
      </LazySection>
      <LazySection id="portfolio" minHeight="100vh">
        <Portfolio index="03" />
      </LazySection>
      <LazySection id="reviews" minHeight="40rem">
        <Reviews index="04" />
      </LazySection>
      <LazySection id="contact" minHeight="44rem">
        <Contact />
      </LazySection>
    </>
  );
};

export default HomePage;
