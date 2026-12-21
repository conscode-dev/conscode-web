import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Mail, MapPin, Phone, Send } from "lucide-react";
import { FaInstagram, FaTelegram, FaTiktok, FaXTwitter } from "react-icons/fa6";
import PageHeader from "../components/PageHeader";
import useSeo from "../lib/useSeo";

const contactItems = [
  { label: "Email", value: "conscode2023@gmail.com", href: "mailto:conscode2023@gmail.com", icon: Mail },
  { label: "Telepon / WhatsApp", value: "(+62) 851-8933-9423", href: "tel:+6285189339423", icon: Phone },
  { label: "Lokasi", value: "Surabaya, Indonesia", icon: MapPin },
];

const socials = [
  { label: "Instagram", href: "https://instagram.com/conscod3", icon: FaInstagram },
  { label: "X (Twitter)", href: "https://x.com/conscod33", icon: FaXTwitter },
  { label: "TikTok", href: "https://tiktok.com/@conscod3", icon: FaTiktok },
  { label: "Telegram", href: "https://t.me/conscode", icon: FaTelegram },
];

const serviceOptions = [
  "Paket Company Profile",
  "Paket Bisnis",
  "Paket Web Custom",
  "E-Commerce",
  "AI Automation / Chatbot",
  "Integrasi Data & AI",
  "Maintenance",
  "Lainnya",
];

const budgetOptions = ["Rp 1,5–5 juta", "Rp 5–7 juta", "Rp 7–15 juta", "> Rp 15 juta", "Belum tahu"];

const fieldClass =
  "w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none transition-[border-color,background-color] focus:border-cyan-300/60 focus:bg-white/[0.06]";

const ContactPage = () => {
  useSeo({
    title: "Kontak",
    description:
      "Hubungi ConsCode untuk konsultasi gratis pembuatan website dan sistem AI. WhatsApp (+62) 851-8933-9423 atau email conscode2023@gmail.com.",
  });

  const [form, setForm] = useState({ name: "", company: "", service: serviceOptions[0], budget: budgetOptions[4], message: "" });
  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  // No backend: the form composes a WhatsApp message the visitor sends themselves.
  const onSubmit = (e) => {
    e.preventDefault();
    const text = [
      "Halo ConsCode, saya ingin konsultasi project.",
      "",
      `Nama: ${form.name}`,
      form.company && `Perusahaan: ${form.company}`,
      `Layanan: ${form.service}`,
      `Budget: ${form.budget}`,
      "",
      form.message,
    ]
      .filter((line) => line !== false && line !== undefined)
      .join("\n");
    window.open(`https://wa.me/6285189339423?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
  };

  return (
    <>
      <PageHeader
        crumb="Kontak"
        eyebrow="Konsultasi gratis"
        title={
          <>
            Mari bicara tentang <span className="gradient-text">project Anda.</span>
          </>
        }
        description="Isi form singkat di bawah — pesan Anda langsung tersusun di WhatsApp kami. Atau hubungi lewat kanal yang paling nyaman."
      />

      <section className="section-shell pb-28 md:pb-36">
        <div className="container-x relative z-10 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <form onSubmit={onSubmit} className="glass-card hero-in hero-in-3 p-6 md:p-10">
            <h2 className="text-2xl font-semibold text-white">Ceritakan kebutuhan Anda</h2>
            <p className="mt-2 text-sm text-[#8B95A8]">Butuh kurang dari 1 menit.</p>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <label className="space-y-2">
                <span className="text-sm font-medium text-[#B8C1D1]">Nama *</span>
                <input required value={form.name} onChange={update("name")} placeholder="Nama Anda" className={fieldClass} autoComplete="name" />
              </label>
              <label className="space-y-2">
                <span className="text-sm font-medium text-[#B8C1D1]">Perusahaan / Instansi</span>
                <input value={form.company} onChange={update("company")} placeholder="Opsional" className={fieldClass} autoComplete="organization" />
              </label>
              <label className="space-y-2">
                <span className="text-sm font-medium text-[#B8C1D1]">Layanan</span>
                <select value={form.service} onChange={update("service")} className={`${fieldClass} [&>option]:bg-[#0A0C14]`}>
                  {serviceOptions.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              </label>
              <label className="space-y-2">
                <span className="text-sm font-medium text-[#B8C1D1]">Perkiraan budget</span>
                <select value={form.budget} onChange={update("budget")} className={`${fieldClass} [&>option]:bg-[#0A0C14]`}>
                  {budgetOptions.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              </label>
              <label className="space-y-2 sm:col-span-2">
                <span className="text-sm font-medium text-[#B8C1D1]">Pesan *</span>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={update("message")}
                  placeholder="Ceritakan singkat tentang project yang ingin Anda bangun…"
                  className={`${fieldClass} resize-none`}
                />
              </label>
            </div>

            <button type="submit" className="btn-primary mt-8 w-full sm:w-auto">
              <Send size={17} />
              Kirim via WhatsApp
            </button>
          </form>

          <aside className="space-y-4">
            {contactItems.map((item) => {
              const Icon = item.icon;
              const body = (
                <>
                  <span className="grid h-12 w-12 flex-none place-items-center rounded-xl bg-white/5 text-cyan-300 ring-1 ring-white/10 transition-colors group-hover:bg-cyan-300 group-hover:text-[#04050A]">
                    <Icon size={20} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#8B95A8]">{item.label}</span>
                    <span className="mt-0.5 block truncate font-medium text-white">{item.value}</span>
                  </span>
                </>
              );
              return item.href ? (
                <a key={item.label} href={item.href} className="glass-card spotlight group flex items-center gap-4 p-5">
                  {body}
                </a>
              ) : (
                <div key={item.label} className="glass-card group flex items-center gap-4 p-5">
                  {body}
                </div>
              );
            })}

            <div className="glass-card p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8B95A8]">Ikuti kami</p>
              <div className="mt-4 flex gap-2">
                {socials.map(({ label, href, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="grid h-11 w-11 place-items-center rounded-full border border-white/10 text-[#B8C1D1] transition-colors hover:border-cyan-300 hover:bg-cyan-300 hover:text-[#04050A]"
                  >
                    <Icon size={17} />
                  </a>
                ))}
              </div>
            </div>

            <Link to="/harga" className="glass-card spotlight group flex items-center justify-between p-5">
              <span>
                <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#8B95A8]">Belum yakin?</span>
                <span className="mt-0.5 block font-medium text-white">Lihat paket & FAQ</span>
              </span>
              <ArrowUpRight size={20} className="text-white/40 transition-colors group-hover:text-cyan-300" />
            </Link>
          </aside>
        </div>
      </section>
    </>
  );
};

export default ContactPage;
