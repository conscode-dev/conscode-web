import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Logo from "../assets/images/logo-mark.png?w=72&format=webp";

const LINKS = [
  { to: "/", label: "Home" },
  { to: "/tentang", label: "Tentang" },
  { to: "/layanan", label: "Layanan" },
  { to: "/portfolio", label: "Portofolio" },
  { to: "/harga", label: "Harga" },
  { to: "/kontak", label: "Kontak" },
];


const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        setScrolled(window.scrollY > 24);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  // Close the mobile menu on navigation, Escape, or when growing to desktop.
  useEffect(() => setIsMenuOpen(false), [pathname]);

  useEffect(() => {
    if (!isMenuOpen) return undefined;
    const onKey = (e) => e.key === "Escape" && setIsMenuOpen(false);
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = (e) => e.matches && setIsMenuOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onChange);
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onChange);
    };
  }, [isMenuOpen]);

  const solid = scrolled || isMenuOpen;

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <nav
        aria-label="Navigasi utama"
        className={`border-b transition-[background-color,border-color] duration-500 ${
          solid ? "border-white/[0.07] bg-[#04050A]/70 backdrop-blur-xl" : "border-transparent bg-transparent"
        }`}
      >
        <div className="container-x">
          <div className="flex h-[4.5rem] items-center justify-between gap-6">
            <Link to="/" className="flex items-center gap-2.5" aria-label="ConsCode, ke beranda">
              <img
                src={Logo}
                alt=""
                width={29}
                height={36}
                decoding="async"
                className="h-9 w-auto object-contain brightness-0 invert"
              />
              <span className="font-display text-lg font-bold leading-none tracking-tight">
                Cons<span className="gradient-text">Code</span>
              </span>
            </Link>

            <div className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] p-1 text-sm backdrop-blur lg:flex">
              {LINKS.map(({ to, label }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={to === "/"}
                  className={({ isActive }) =>
                    `rounded-full px-4 py-2 font-medium transition-colors duration-300 ${
                      isActive ? "bg-white text-[#04050A]" : "text-[#8B95A8] hover:text-white"
                    }`
                  }
                >
                  {label}
                </NavLink>
              ))}
            </div>

            <a
              href="https://wa.me/6285189339423?text=Halo%20Admin,%20saya%20ingin%20konsultasi%20project%20dengan%20ConsCode."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary hidden !px-5 !py-2.5 text-sm lg:inline-flex"
            >
              Konsultasi Gratis
              <ArrowUpRight size={16} strokeWidth={2.4} />
            </a>

            <button
              type="button"
              className="grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:bg-white/10 lg:hidden"
              onClick={() => setIsMenuOpen((open) => !open)}
              aria-label={isMenuOpen ? "Tutup menu" : "Buka menu"}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
            >
              {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </nav>

      <div
        id="mobile-menu"
        className={`absolute left-4 right-4 top-[calc(100%+0.5rem)] origin-top rounded-3xl border border-white/10 bg-[#0A0C14]/95 p-2 shadow-[0_30px_80px_rgba(0,0,0,0.6)] backdrop-blur-xl transition-[opacity,transform] duration-300 lg:hidden ${
          isMenuOpen ? "translate-y-0 scale-100 opacity-100" : "pointer-events-none -translate-y-2 scale-[0.98] opacity-0"
        }`}
        inert={isMenuOpen ? undefined : true}
      >
        <div className="grid grid-cols-2 gap-1">
          {LINKS.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              className={({ isActive }) =>
                `rounded-2xl px-4 py-3 text-sm font-medium transition-colors duration-200 ${
                  isActive ? "bg-white/10 text-white" : "text-[#B8C1D1] hover:bg-white/5"
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </div>
        <a
          href="https://wa.me/6285189339423?text=Halo%20Admin,%20saya%20ingin%20konsultasi%20project%20dengan%20ConsCode."
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary mt-2 w-full text-sm"
        >
          Konsultasi via WhatsApp
          <ArrowUpRight size={16} strokeWidth={2.4} />
        </a>
      </div>
    </header>
  );
};

export default Navbar;
