import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import useSeo from "../lib/useSeo";

const NotFoundPage = () => {
  useSeo({ title: "Halaman tidak ditemukan" });

  return (
    <section className="section-shell grid min-h-[100svh] place-items-center px-5 text-center">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid" />
      <div
        aria-hidden="true"
        className="glow left-1/2 top-1/2 h-[36rem] w-[36rem] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(closest-side,rgba(139,92,246,0.25),transparent)]"
      />
      <div className="relative z-10">
        <p className="hero-in hero-in-1 font-display text-[9rem] font-bold leading-none tracking-[-0.06em] text-outline sm:text-[14rem]">
          404
        </p>
        <h1 className="hero-in hero-in-2 mt-2 text-3xl font-bold text-white md:text-4xl">
          Halaman ini hilang di <span className="gradient-text">ruang angkasa.</span>
        </h1>
        <p className="hero-in hero-in-3 mx-auto mt-4 max-w-md text-[#8B95A8]">
          Link yang Anda buka mungkin sudah dipindah atau tidak pernah ada.
        </p>
        <Link to="/" className="btn-primary hero-in hero-in-4 mt-8">
          <ArrowLeft size={18} />
          Kembali ke Beranda
        </Link>
      </div>
    </section>
  );
};

export default NotFoundPage;
