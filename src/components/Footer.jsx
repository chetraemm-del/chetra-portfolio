import {
  FaFacebookF,
  FaGithub,
  FaTelegramPlane,
} from "react-icons/fa";
import {
  FiArrowUpRight,
  FiAnchor,
  FiCompass,
  FiHeart,
} from "react-icons/fi";

const socialLinks = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/share/1DyhY3Mpx5/",
    icon: FaFacebookF,
  },
  {
    label: "Telegram",
    href: "https://t.me/chhuychhuychhuychhuychhuychhuych",
    icon: FaTelegramPlane,
  },
  {
    label: "GitHub",
    href: "https://github.com/chetraemm-del",
    icon: FaGithub,
  },
];

const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skill" },
  { label: "Projects", href: "#project" },
  { label: "Contact", href: "#contact" },
];

function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-[#c8a96b]/25 bg-[#071522] px-6 pb-6 pt-12 text-white sm:px-10 sm:pt-14 md:px-16">
      {/* Subtle Grand Line chart texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(227,199,131,.35) 1px, transparent 1px), linear-gradient(90deg, rgba(227,199,131,.35) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage: "linear-gradient(to bottom, black, transparent 85%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-28 h-72 w-72 rounded-full bg-[#c9343c]/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl">
        <div className="grid gap-10 border-b border-[#c8a96b]/20 pb-10 md:grid-cols-[1.3fr_0.8fr_0.9fr] md:items-start md:gap-12">
          <div className="max-w-sm">
            <a
              href="#home"
              aria-label="Back to top"
              className="group inline-flex items-center gap-3"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#c8a96b]/60 bg-[#c8a96b]/10 text-[#e3c783] transition-all duration-300 group-hover:rotate-[-12deg] group-hover:bg-[#c8a96b]/20">
                <FiAnchor size={19} />
              </span>
              <span className="bungee-tint-regular text-2xl tracking-wide text-[#f1d69a]">
                CHETRA
              </span>
            </a>
            <p className="momo-trust-display-regular mt-4 text-xs leading-7 text-white/55 sm:text-sm">
              Building clean and meaningful digital experiences, one project
              and one adventure at a time.
            </p>
            <p className="mt-5 flex items-center gap-2 text-[9px] font-semibold tracking-[0.2em] text-[#e3c783]/75">
              <FiCompass size={13} />
              FOLLOW THE LOG POSE
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <h2 className="mb-4 text-[9px] font-bold tracking-[0.22em] text-[#e3c783]">
              EXPLORE
            </h2>
            <ul className="grid grid-cols-2 gap-x-5 gap-y-3">
              {footerLinks.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="group inline-flex items-center gap-1.5 text-xs text-white/60 transition-colors duration-200 hover:text-[#f1d69a]"
                  >
                    <span>{label}</span>
                    <FiArrowUpRight
                      size={11}
                      className="opacity-0 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="mb-4 text-[9px] font-bold tracking-[0.22em] text-[#e3c783]">
              FIND ME
            </h2>
            <p className="mb-4 text-xs leading-6 text-white/55">
              Have an idea, an opportunity, or just want to connect? The
              message line is always open.
            </p>
            <div className="flex items-center gap-2.5">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  title={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#c8a96b]/35 bg-white/[0.03] text-[#e3c783] transition-all duration-300 hover:-translate-y-1 hover:border-[#e3c783] hover:bg-[#e3c783] hover:text-[#071522]"
                >
                  <Icon aria-hidden="true" size={15} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 pt-5 text-center sm:flex-row sm:text-left">
          <p className="text-[9px] tracking-wide text-white/40 sm:text-[10px]">
            © {new Date().getFullYear()} Chetra. All rights reserved.
          </p>
          <p className="flex items-center gap-1.5 text-[9px] tracking-wide text-white/45 sm:text-[10px]">
            Made with <FiHeart className="text-[#c9343c]" size={11} /> and a
            little spirit of adventure.
          </p>
          <a
            href="#home"
            className="text-[9px] font-semibold tracking-[0.16em] text-[#e3c783]/75 transition-colors hover:text-[#f1d69a] sm:text-[10px]"
          >
            BACK TO TOP ↑
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
