import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useLenis } from "../lib/lenisContext";
import Logo from "../assets/images/logo-mark.png?w=72&format=webp";

const LINKS = [
  { to: "/", label: "Home" },
  { to: "/tentang", label: "Tentang" },
  { to: "/layanan", label: "Layanan" },
  { to: "/portfolio", label: "Portofolio" },
  { to: "/harga", label: "Harga" },
  { to: "/kontak", label: "Kontak" },
];


const WHATSAPP_URL =
  "https://wa.me/6285189339423?text=Halo%20Admin,%20saya%20ingin%20konsultasi%20project%20dengan%20ConsCode.";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const lenis = useLenis();

  // Freeze the page behind the open mobile menu.
  useEffect(() => {
    if (!isMenuOpen) return undefined;
    lenis?.stop();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      lenis?.start();
      document.body.style.overflow = previous;
    };
  }, [isMenuOpen, lenis]);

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
        className={`relative z-20 border-b transition-[background-color,border-color] duration-500 ${
          solid ? "border-white/[0.07] bg-[#04050A]/80 backdrop-blur-xl" : "border-transparent bg-transparent"
        }`}
      >
        <div className="container-x">
          {/* 3-column grid on desktop keeps the link pill truly centered. */}
          <div className="grid h-16 grid-cols-[1fr_auto] items-center gap-4 lg:h-[4.5rem] lg:grid-cols-[1fr_auto_1fr]">
            <Link
              to="/"
              className="flex shrink-0 items-center gap-2 justify-self-start whitespace-nowrap sm:gap-2.5"
              aria-label="ConsCode, ke beranda"
            >
              <img
                src={Logo}
                alt=""
                width={29}
                height={36}
                decoding="async"
                className="h-8 w-auto object-contain brightness-0 invert sm:h-9"
              />
              <span className="font-display text-base font-bold leading-none tracking-tight sm:text-lg">
                Cons<span className="gradient-text">Code</span>
              </span>
            </Link>

            <div className="hidden items-center gap-0.5 rounded-full border border-white/10 bg-white/[0.03] p-1 backdrop-blur lg:flex">
              {LINKS.map(({ to, label }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={to === "/"}
                  className={({ isActive }) =>
                    `whitespace-nowrap rounded-full px-3 py-2 text-[0.8125rem] font-medium transition-colors duration-300 xl:px-4 xl:text-sm ${
                      isActive ? "bg-white text-[#04050A]" : "text-[#8B95A8] hover:text-white"
                    }`
                  }
                >
                  {label}
                </NavLink>
              ))}
            </div>

            <div className="flex items-center gap-2 justify-self-end">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary hidden whitespace-nowrap !px-4 !py-2.5 text-sm lg:inline-flex xl:!px-5"
              >
                Konsultasi<span className="hidden xl:inline">&nbsp;Gratis</span>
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
        </div>
      </nav>

      {/* Backdrop: tap outside to close (mobile/tablet only). */}
      <div
        aria-hidden="true"
        onClick={() => setIsMenuOpen(false)}
        className={`fixed inset-0 z-0 bg-[#04050A]/60 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
          isMenuOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <div
        id="mobile-menu"
        data-lenis-prevent
        className={`absolute inset-x-0 top-full z-10 max-h-[calc(100svh-4rem)] overflow-y-auto border-b border-white/[0.07] bg-[#06070D]/95 backdrop-blur-xl transition-[opacity,transform] duration-300 lg:hidden ${
          isMenuOpen ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-3 opacity-0"
        }`}
        inert={isMenuOpen ? undefined : true}
      >
        <div className="container-x py-4">
          <ul className="grid gap-1 sm:grid-cols-2">
            {LINKS.map(({ to, label }, index) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={to === "/"}
                  className={({ isActive }) =>
                    `flex items-center justify-between rounded-2xl px-4 py-3.5 font-medium transition-colors duration-200 ${
                      isActive ? "bg-white/10 text-white" : "text-[#B8C1D1] hover:bg-white/5"
                    }`
                  }
                >
                  <span className="flex items-center gap-3">
                    <span className="font-display text-xs text-white/30">{String(index + 1).padStart(2, "0")}</span>
                    {label}
                  </span>
                  <ArrowUpRight size={16} className="text-white/30" />
                </NavLink>
              </li>
            ))}
          </ul>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-primary mt-4 w-full text-sm">
            Konsultasi Gratis via WhatsApp
            <ArrowUpRight size={16} strokeWidth={2.4} />
          </a>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
