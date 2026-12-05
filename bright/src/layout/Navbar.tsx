import { useEffect, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { LuMenu, LuUser, LuX } from "react-icons/lu";
import classNames from "classnames";

import Logo from "../components/common/Logo";
import { navLinks } from "../data/home";
import { useScrolled } from "../hooks/useScrolled";

const linkClass = ({ isActive }: { isActive: boolean }) =>
  classNames(
    "relative whitespace-nowrap py-1 text-sm transition-colors after:absolute after:-bottom-0.5 after:left-0 after:h-0.5 after:bg-gold after:transition-all",
    isActive ? "text-gold after:w-full" : "text-white/90 hover:text-white after:w-0 hover:after:w-full",
  );

const Navbar = () => {
  const { pathname } = useLocation();
  const isServiceDetail = /^\/services\/[^/]+\/?$/.test(pathname);
  const headerRef = useRef<HTMLElement>(null);
  const scrolled = useScrolled(headerRef, isServiceDetail ? 0 : undefined);
  const [menuOpen, setMenuOpen] = useState(false);

  // Pages whose hero sits under a transparent header.
  const overlaysHero = isServiceDetail || ["/", "/about", "/dubai", "/thailand", "/rajasthan", "/packages", "/experiences", "/enquiry", "/contact"].includes(pathname);
  const solid = !overlaysHero || scrolled || menuOpen;

  useEffect(() => setMenuOpen(false), [pathname]);

  // "/#services"-style links: smooth-scroll to the section instead of a route change.
  const onNavClick = (to: string) => (e: React.MouseEvent) => {
    setMenuOpen(false);
    const [path, hash] = to.split("#");
    if (!hash || (path || "/") !== pathname) return;
    e.preventDefault();
    document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" });
  };
  const isHashLink = (to: string) => to.includes("#");

  const account = (
    <a
      href="https://portal.brightwingstravel.com/auth"
      className="inline-flex items-center gap-2 rounded-full border border-white/40 px-4 py-2 text-sm text-white transition-colors hover:border-gold hover:text-gold"
    >
      <LuUser aria-hidden /> Member Sign In
    </a>
  );

  return (
    <header ref={headerRef} className={classNames("sticky top-0 z-50", overlaysHero && "h-0")}>
      <div
        className={classNames(
          "transition-all duration-300",
          solid ? "bg-navy/95 shadow-lg backdrop-blur-md" : !isServiceDetail && "bg-gradient-to-b from-black/40 to-transparent",
        )}
      >
        <nav
          className={classNames(
            "mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 transition-all duration-300 sm:px-6 lg:px-8",
            solid ? "h-20 sm:h-22" : "h-25",
          )}
          aria-label="Main"
        >
          <Logo />

          <ul className="hidden items-center gap-6 xl:flex">
            {navLinks.map((l) => (
              <li key={l.label}>
                <NavLink
                  to={l.to}
                  end
                  onClick={onNavClick(l.to)}
                  className={({ isActive }) => linkClass({ isActive: isActive && !isHashLink(l.to) })}
                >
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="hidden xl:block">{account}</div>

          <button
            type="button"
            className="cursor-pointer rounded-md p-2 text-2xl text-white xl:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? <LuX /> : <LuMenu />}
          </button>
        </nav>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden border-t border-white/10 xl:hidden"
            >
              <ul className="flex flex-col gap-1 px-4 py-4 sm:px-6">
                {navLinks.map((l) => (
                  <li key={l.label}>
                    <NavLink
                      to={l.to}
                      end
                      onClick={onNavClick(l.to)}
                      className={({ isActive }) =>
                        classNames(
                          "block rounded-lg px-3 py-2.5 text-base",
                          isActive && !isHashLink(l.to) ? "bg-white/10 text-gold" : "text-white/90 hover:bg-white/5",
                        )
                      }
                    >
                      {l.label}
                    </NavLink>
                  </li>
                ))}
                <li className="mt-3 px-3">{account}</li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};

export default Navbar;
