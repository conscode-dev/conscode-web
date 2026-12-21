import { lazy, Suspense } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";

import { ScrollTrigger } from "./lib/motion";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import SmoothScroll from "./components/SmoothScroll";
import useSpotlight from "./lib/useSpotlight";
import HomePage from "./pages/HomePage";

const AboutPage = lazy(() => import("./pages/AboutPage"));
const ServicesPage = lazy(() => import("./pages/ServicesPage"));
const PortfolioPage = lazy(() => import("./pages/PortfolioPage"));
const ProjectDetail = lazy(() => import("./Sections/ProjectDetail"));
const PricingPage = lazy(() => import("./pages/PricingPage"));
const ContactPage = lazy(() => import("./pages/ContactPage"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage"));

/** Keyed by path: each navigation replays the curtain sweep and page entrance. */
const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <>
      <div key={`curtain-${location.pathname}`} className="route-curtain" aria-hidden="true">
        <span className="font-display text-2xl font-bold tracking-tight text-white">
          Cons<span className="gradient-text">Code</span>
        </span>
      </div>

      <div
        key={location.pathname}
        className="page-enter"
        // Re-measure pins/triggers once the entrance transform is gone.
        onAnimationEnd={(e) => e.target === e.currentTarget && ScrollTrigger.refresh()}
      >
        <Suspense fallback={<div className="min-h-screen" />}>
          <Routes location={location}>
            <Route path="/" element={<HomePage />} />
            <Route path="/tentang" element={<AboutPage />} />
            <Route path="/layanan" element={<ServicesPage />} />
            <Route path="/portfolio" element={<PortfolioPage />} />
            <Route path="/portfolio/:slug" element={<ProjectDetail />} />
            <Route path="/harga" element={<PricingPage />} />
            <Route path="/kontak" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </div>
    </>
  );
};

function App() {
  useSpotlight();

  return (
    <div className="relative min-h-screen text-[#EEF2F8]">
      <Router>
        <SmoothScroll>
          <Navbar />
          <main>
            <AnimatedRoutes />
          </main>
          <Footer />
        </SmoothScroll>
      </Router>
    </div>
  );
}

export default App;
