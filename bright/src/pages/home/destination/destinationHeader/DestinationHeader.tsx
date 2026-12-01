import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { LuArrowRight, LuCalendarDays } from "react-icons/lu";

import LinkButton from "../../../../components/common/LinkButton";
import type { DestinationHero } from "../../../../data/destination";

const ease = [0.22, 1, 0.36, 1] as const;
const photoClass = "absolute inset-y-0 right-0 h-full w-full object-cover object-[60%_center] lg:w-[72%]";

/** Destination hero: photo on the right, copy over a navy wash, cream wave at the bottom. */
const DestinationHeader = ({ hero }: { hero: DestinationHero }) => {
  const reduce = useReducedMotion();
  const fadeUp = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 22 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.75, delay, ease },
  });
  const { script, title, description, features, primaryCta, secondaryCta } = hero;
  const slides = [hero.image, ...hero.gallery];
  const [active, setActive] = useState(0);
  const [candidate, setCandidate] = useState<number | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [cursor, setCursor] = useState(0);

  useEffect(() => {
    if (reduce || candidate !== null || slides.length < 2) return;
    const timer = window.setTimeout(() => {
      const next = (cursor + 1) % slides.length;
      setCursor(next);
      if (next !== active) setCandidate(next);
    }, 3000);
    return () => window.clearTimeout(timer);
  }, [active, candidate, cursor, reduce, slides.length]);

  useEffect(() => {
    if (!reduce) return;
    setCandidate(null);
    setLoaded(false);
  }, [reduce]);

  return (
    <section className="relative isolate overflow-hidden bg-[#0d2350]">
      <div className="pointer-events-none absolute inset-0 -z-20" aria-hidden>
        <motion.img
          key={active}
          src={slides[active]}
          alt=""
          {...(active === 0 ? { fetchpriority: "high" } : {})}
          initial={false}
          animate={{ opacity: 1 }}
          className={photoClass}
        />
        {candidate !== null && !reduce && (
          <motion.img
            key={candidate}
            src={slides[candidate]}
            alt=""
            initial={{ opacity: 0 }}
            animate={{ opacity: loaded ? 1 : 0 }}
            transition={{ duration: 0.85, ease: "easeInOut" }}
            onLoad={() => setLoaded(true)}
            onError={() => { setCandidate(null); setLoaded(false); }}
            onAnimationComplete={() => {
              if (!loaded) return;
              setActive(candidate);
              setCandidate(null);
              setLoaded(false);
            }}
            className={`${photoClass} z-10`}
          />
        )}
      </div>
      {/* navy wash on the left so the copy reads cleanly; soft dusk tint from the top */}
      <div
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#0b1f4a_0%,#0d2452_30%,rgba(13,36,82,0.75)_42%,rgba(13,36,82,0.15)_60%,transparent_75%)] max-lg:bg-navy/70"
        aria-hidden
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(60,40,120,0.25),transparent_45%)]" aria-hidden />
      <div className="absolute inset-x-0 top-0 -z-10 h-32 bg-gradient-to-b from-black/30 to-transparent" aria-hidden />

      <div className="relative mx-auto max-w-7xl px-4 pb-28 pt-28 sm:px-6 sm:pb-32 lg:px-8">
        <div className="max-w-[560px]">
          <motion.h1 {...fadeUp(0.12)} className="leading-none">
            <span className="block -rotate-3 pl-1 font-script text-[42px] text-[#f2b84b] sm:text-[52px]">{script}</span>
            <span className="-mt-3 block font-display text-[64px] font-bold tracking-[-0.01em] text-white sm:text-[84px]">
              {title}
            </span>
          </motion.h1>

          <motion.p {...fadeUp(0.26)} className="mt-3 max-w-[470px] text-[15px] leading-[1.55] text-white/90 sm:text-[17px]">
            {description}
          </motion.p>

          <ul className="mt-6 grid max-w-[440px] grid-cols-4 gap-2">
            {features.map(({ label, icon: Icon }, i) => (
              <motion.li
                key={label}
                initial={reduce ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 + 0.07 * i, ease }}
                className="group flex cursor-default flex-col items-center text-center"
              >
                <Icon
                  className="text-[28px] text-[#f2b84b] transition-transform duration-300 group-hover:-translate-y-1 group-hover:animate-wiggle"
                  strokeWidth={1.5}
                  aria-hidden
                />
                <span className="mt-1.5 text-[12px] leading-tight text-white/90 sm:text-[13px]">{label}</span>
              </motion.li>
            ))}
          </ul>

          <motion.div {...fadeUp(0.6)} className="mt-7 flex flex-col gap-3 sm:flex-row sm:gap-4">
            <LinkButton
              to={primaryCta.to}
              className="group whitespace-nowrap bg-gradient-to-b from-[#fbd06a] to-[#f2a634] px-7 font-semibold sm:w-auto"
            >
              {primaryCta.label}
              <LuArrowRight className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden />
            </LinkButton>
            <LinkButton to={secondaryCta.to} variant="glass" className="group whitespace-nowrap border-white/80 bg-transparent px-7 font-semibold sm:w-auto">
              <LuCalendarDays className="transition-transform duration-300 group-hover:rotate-[-8deg]" aria-hidden />
              {secondaryCta.label}
            </LinkButton>
          </motion.div>
        </div>


      </div>

      {/* cream wave into the About section */}
      <svg
        viewBox="0 0 1440 100"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-[-1px] h-[60px] w-full sm:h-[90px]"
        aria-hidden
      >
        <path d="M0 30 C 160 20, 300 70, 560 72 S 1100 60, 1440 78 L1440 100 L0 100 Z" fill="#fbf5ec" />
      </svg>
    </section>
  );
};

export default DestinationHeader;
