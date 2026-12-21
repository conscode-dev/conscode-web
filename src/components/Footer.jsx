import { Link } from "react-router-dom";
import { ArrowUp, Mail, MapPin, Phone } from "lucide-react";
import { FaInstagram, FaTelegram, FaTiktok, FaXTwitter } from "react-icons/fa6";
import { useLenis } from "../lib/lenisContext";

const socials = [
  { label: "Instagram", href: "https://instagram.com/conscod3", icon: FaInstagram },
  { label: "X (Twitter)", href: "https://x.com/conscod33", icon: FaXTwitter },
  { label: "TikTok", href: "https://tiktok.com/@conscod3", icon: FaTiktok },
  { label: "Telegram", href: "https://t.me/conscode", icon: FaTelegram },
];

const pages = [
  { to: "/", label: "Beranda" },
  { to: "/tentang", label: "Tentang Kami" },
  { to: "/layanan", label: "Layanan" },
  { to: "/portfolio", label: "Portofolio" },
  { to: "/harga", label: "Paket & Harga" },
  { to: "/kontak", label: "Kontak" },
];

const services = [
  "Website Development",
  "E-Commerce Solutions",
  "Web Applications",
  "AI Automation",
  "Data & AI Integration",
  "UI/UX Design",
];

const contacts = [
  { value: "conscode2023@gmail.com", href: "mailto:conscode2023@gmail.com", icon: Mail },
  { value: "(+62) 851-8933-9423", href: "tel:+6285189339423", icon: Phone },
  { value: "Surabaya, Indonesia", icon: MapPin },
];

const heading = "mb-5 text-xs font-semibold uppercase tracking-[0.16em] text-[#8B95A8]";
const linkClass = "text-sm text-[#B8C1D1] transition-colors hover:text-white";

const Footer = () => {
  const lenis = useLenis();
  const scrollToTop = () => (lenis ? lenis.scrollTo(0, { duration: 1.6 }) : window.scrollTo({ top: 0, behavior: "smooth" }));

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.06] bg-[#04050A]">
      <div className="container-x relative z-10 py-20">
        <div className="grid grid-cols-2 gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div className="col-span-2 lg:col-span-1">
            <p className="font-display text-2xl font-bold tracking-tight text-white">
              Cons<span className="gradient-text">Code</span>
            </p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#8B95A8]">
              Web development & AI automation studio dari Surabaya. Clean design, workflow rapi,
              hasil terukur.
            </p>
            <div className="mt-6 flex gap-2">
              {socials.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-[#B8C1D1] transition-colors hover:border-cyan-300 hover:bg-cyan-300 hover:text-[#04050A]"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className={heading}>Halaman</h4>
            <ul className="space-y-3">
              {pages.map((page) => (
                <li key={page.to}>
                  <Link to={page.to} className={linkClass}>
                    {page.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className={heading}>Layanan</h4>
            <ul className="space-y-3">
              {services.map((item) => (
                <li key={item}>
                  <Link to="/layanan" className={linkClass}>
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 sm:col-span-1">
            <h4 className={heading}>Kontak</h4>
            <ul className="space-y-3">
              {contacts.map(({ value, href, icon: Icon }) => (
                <li key={value}>
                  {href ? (
                    <a href={href} className={`flex items-center gap-2.5 break-all ${linkClass}`}>
                      <Icon size={15} className="flex-none text-cyan-300" />
                      {value}
                    </a>
                  ) : (
                    <span className="flex items-center gap-2.5 text-sm text-[#B8C1D1]">
                      <Icon size={15} className="flex-none text-cyan-300" />
                      {value}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p
          aria-hidden="true"
          className="pointer-events-none mt-20 select-none text-center font-display text-[18vw] font-bold leading-[0.8] tracking-[-0.06em] text-outline lg:text-[13rem]"
        >
          CONSCODE
        </p>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] pt-6 sm:flex-row">
          <p className="text-sm text-[#8B95A8]">© {new Date().getFullYear()} ConsCode. All rights reserved.</p>
          <button
            type="button"
            onClick={scrollToTop}
            className="flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-sm font-medium text-[#B8C1D1] transition-colors hover:border-white/30 hover:text-white"
          >
            <ArrowUp size={16} /> Back to Top
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
