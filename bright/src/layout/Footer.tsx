import { Link } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaMapMarkerAlt, FaPlane } from "react-icons/fa";
import { LuChevronRight, LuClock, LuMail, LuPhoneCall } from "react-icons/lu";
import type { IconType } from "react-icons";

import Logo from "../components/common/Logo";
import footerSkyline from "../assets/images/footer-skyline.jpeg";
import FooterNewsletter from "./FooterNewsletter";

const CONTACTS: { icon: IconType; label: string; lines: { text: string; href: string }[] }[] = [
  { icon: LuMail, label: "Send Email", lines: [{ text: "info@brightwingstravel.com", href: "mailto:info@brightwingstravel.com" }] },
  {
    icon: LuPhoneCall,
    label: "Call Agent",
    lines: [
      { text: "+971 526099279", href: "tel:+971526099279" },
      { text: "+91 7732957732", href: "tel:+917732957732" },
    ],
  },
  { icon: LuClock, label: "Opening Time", lines: [{ text: "Hours: Mon–Sat: 8am – 9pm", href: "" }] },
];

const ADDRESSES = [
  "India: Office No G-2, Vinayak Residency, Shiv Vihar, AB Lalpura Gandhi Path West, Jaipur – 302021",
  "Dubai: Zak Holdings Building, First Floor, Office # 103, Al Quoz 3, Dubai, UAE",
];

const SOCIALS = [
  { icon: FaFacebookF, label: "Facebook", href: "https://facebook.com" },
  { icon: FaInstagram, label: "Instagram", href: "https://www.instagram.com/brightwingstours/?hl=en" },
];

const DESTINATIONS = [
  { label: "Dubai", to: "/dubai" },
  { label: "Thailand", to: "/thailand" },
  { label: "Rajasthan", to: "/rajasthan" },
];

const USEFUL_LINKS = [
  { label: "About Us", to: "/about" },
  { label: "Destination", to: "/#destinations" },
  { label: "News & blog", to: "/blog" },
  { label: "Meet the Guide", to: "/guides" },
  { label: "Contacts", to: "/contact" },
];

const LEGAL = [
  { label: "Terms & Conditions", to: "/terms" },
  { label: "Privacy Policy", to: "/privacy-policy" },
  { label: "Sitemap", to: "/sitemap" },
];

const Heading = ({ children }: { children: string }) => (
  <h3 className="text-base font-semibold text-white">
    {children}
    <span className="mt-2 block h-0.5 w-9 rounded-full bg-gold" aria-hidden />
  </h3>
);

const linkHover = "transition-colors duration-200 hover:text-gold";

const Footer = () => (
  <footer className="relative isolate shrink-0 overflow-hidden bg-gradient-to-b from-[#0f1c36] to-[#13233f] text-white">

    <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
      {/* top: logo + contact strip */}
      <div className="grid items-center gap-x-4 gap-y-3 pt-4 sm:grid-cols-2 md:grid-cols-[auto_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)] lg:gap-x-6">
        <Logo markClassName="h-16 sm:h-18" />
        {CONTACTS.map(({ icon: Icon, label, lines }) => (
          <div key={label} className="group flex min-w-0 items-center gap-2.5 lg:justify-center">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#fbf3e4] text-base text-ink transition-transform duration-300 group-hover:scale-105">
              <Icon aria-hidden />
            </span>
            <div className="min-w-0 leading-snug">
              <p className="text-[13px] font-semibold">{label}</p>
              {lines.map((l) =>
                l.href ? (
                  <a key={l.text} href={l.href} className={`block break-words text-[13px] text-white/90 ${linkHover}`}>
                    {l.text}
                  </a>
                ) : (
                  <p key={l.text} className="text-[13px] text-white/90">
                    {l.text}
                  </p>
                ),
              )}
            </div>
          </div>
        ))}
      </div>

      {/* main columns */}
      <div className="grid grid-cols-2 gap-x-5 gap-y-5 pb-4 pt-5 lg:grid-cols-[1.25fr_0.9fr_0.9fr_1.2fr] lg:gap-x-8">
        <div className="col-span-2 sm:col-span-1">
          <Heading>About BrightWings</Heading>
          <ul className="mt-3 space-y-2">
            {ADDRESSES.map((a) => (
              <li key={a} className="flex gap-2 text-[13px] leading-snug text-white/85">
                <FaMapMarkerAlt className="mt-1 shrink-0 text-gold" aria-hidden />
                {a}
              </li>
            ))}
          </ul>
          <div className="mt-3 flex gap-2">
            {SOCIALS.map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="grid h-8 w-8 place-items-center rounded-lg border-[1.5px] border-gold/80 text-[16px] transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold hover:text-ink"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>

        <div>
          <Heading>Destinations</Heading>
          <ul className="mt-3 space-y-1.5">
            {DESTINATIONS.map((d) => (
              <li key={d.label}>
                <Link to={d.to} className={`group flex items-center gap-2 text-[13px] text-white/90 ${linkHover}`}>
                  <FaPlane className="-rotate-45 text-[14px] text-gold transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
                  {d.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <Heading>Useful Links</Heading>
          <ul className="mt-3 space-y-1.5">
            {USEFUL_LINKS.map((l) => (
              <li key={l.label}>
                <Link to={l.to} className={`group flex items-center gap-2 text-[13px] text-white/90 ${linkHover}`}>
                  <LuChevronRight className="text-[17px] text-gold transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="col-span-2 sm:col-span-1">
          <Heading>Newsletter</Heading>
          <p className="mt-3 text-[13px] leading-snug text-white/85">Sign up to searing weekly newsletter to get the latest updates.</p>
          <FooterNewsletter />
        </div>
      </div>
    </div>

    <div className="relative isolate bg-[#13233f]">
      <img
        src={footerSkyline}
        alt=""
        loading="lazy"
        className="pointer-events-none absolute inset-0 -z-20 h-full w-full select-none object-cover object-bottom opacity-50"
      />
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-b from-[#13233f] to-[#0f1c36]/70" />
      <div className="mx-auto flex min-h-16 max-w-7xl flex-col items-center justify-center gap-2 px-4 py-3 text-center text-xs text-white/90 sm:flex-row sm:justify-between sm:px-6 sm:text-left">
        <p>© {new Date().getFullYear()} Bright Wings Travel &amp; Tourism. All Rights Reserved.</p>
        <nav className="flex flex-wrap justify-center gap-x-4 gap-y-1" aria-label="Legal">
          <a href="/hero-photo-credits.txt" className={linkHover}>Photo credits</a>
          {LEGAL.map((l) => (
            <Link key={l.label} to={l.to} className={linkHover}>
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  </footer>
);

export default Footer;
