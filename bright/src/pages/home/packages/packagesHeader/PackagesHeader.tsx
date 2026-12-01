import { motion, useReducedMotion } from "motion/react";

import { packagesHero } from "../../../../data/packages";
import PackagesHighlights from "./PackagesHighlights";

const ease = [0.22, 1, 0.36, 1] as const;

/** Centered hero over a Dubai→Thailand panorama, with the highlights bar overlapping the wave. */
const PackagesHeader = ({ experiences = false }: { experiences?: boolean }) => {
  const reduce = useReducedMotion();
  const fadeUp = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 22 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.75, delay, ease },
  });
  const { eyebrow, title, description, image } = experiences ? {
    ...packagesHero,
    eyebrow: "Experiences",
    title: "Find Your Next Experience.",
    description: "Browse individual tours, excursions and activities.",
  } : packagesHero;

  return (
    <section className="relative bg-cream">
      <div className="relative isolate overflow-hidden bg-[#0d2350]">
        <motion.img
          src={image}
          alt=""
          aria-hidden
          fetchPriority="high"
          className="absolute inset-0 -z-20 h-full w-full object-cover"
          initial={reduce ? false : { scale: 1.08, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 2.2, ease: "easeOut" }}
        />
        {/* navy pool behind the centered copy; photos stay vivid at both edges */}
        <div
          className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_45%_75%_at_50%_50%,rgba(11,31,74,0.92),rgba(13,36,82,0.6)_55%,rgba(13,36,82,0.1)_100%)] max-md:bg-navy/70"
          aria-hidden
        />
        <div className="absolute inset-x-0 top-0 -z-10 h-32 bg-gradient-to-b from-black/35 to-transparent" aria-hidden />

        <div className="mx-auto max-w-7xl px-4 pb-32 pt-24 sm:px-6 sm:pb-36 lg:px-8 lg:pt-28">
          <div className="mx-auto mt-6 max-w-[760px] text-center">
            <motion.p
              {...fadeUp(0.1)}
              className="flex items-center justify-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#f2b84b] sm:text-sm"
            >
              <span className="h-px w-8 bg-[#f2b84b]" aria-hidden />
              {eyebrow}
              <span className="h-px w-8 bg-[#f2b84b]" aria-hidden />
            </motion.p>
            <motion.h1
              {...fadeUp(0.22)}
              className="mt-3 font-display text-[36px] font-bold leading-[1.1] tracking-[-0.01em] text-white sm:text-5xl lg:text-[56px]"
            >
              {title}
            </motion.h1>
            <motion.p {...fadeUp(0.36)} className="mx-auto mt-4 max-w-[520px] text-[15px] leading-[1.6] text-white/90 sm:text-base">
              {description}
            </motion.p>
          </div>
        </div>

        <svg
          viewBox="0 0 1440 100"
          preserveAspectRatio="none"
          className="absolute inset-x-0 bottom-[-1px] h-[60px] w-full sm:h-[90px]"
          aria-hidden
        >
          <path d="M0 60 C 360 10, 1080 10, 1440 60 L1440 100 L0 100 Z" fill="#fbf5ec" />
        </svg>
      </div>

      <div className="relative -mt-14 sm:-mt-16">
        <PackagesHighlights />
      </div>
    </section>
  );
};

export default PackagesHeader;
