import { motion, useReducedMotion } from "motion/react";


const ease = [0.22, 1, 0.36, 1] as const;

interface PageHeroProps {
  hero: { eyebrow: string; title: string; description: string; image: string };
  /** extra bottom padding when something overlaps the wave (e.g. contact cards) */
  className?: string;
}

/** Compact page hero: copy on a navy wash (left), photo (right), cream wave. Used by Enquiry and Contact. */
const PageHero = ({ hero, className = "pb-28 sm:pb-32" }: PageHeroProps) => {
  const reduce = useReducedMotion();
  const fadeUp = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 22 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.75, delay, ease },
  });
  const { eyebrow, title, description, image } = hero;

  return (
    <section className="relative isolate overflow-hidden bg-[#0d2350]">
      <motion.img
        src={image}
        alt=""
        aria-hidden
        fetchPriority="high"
        className="absolute inset-y-0 right-0 -z-20 h-full w-full object-cover object-[60%_center] lg:w-[75%]"
        initial={reduce ? false : { scale: 1.08, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 2.2, ease: "easeOut" }}
      />
      <div
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#0b1f4a_0%,#0d2452_28%,rgba(13,36,82,0.7)_42%,rgba(13,36,82,0.1)_62%,transparent_80%)] max-lg:bg-navy/70"
        aria-hidden
      />
      <div className="absolute inset-x-0 top-0 -z-10 h-32 bg-gradient-to-b from-black/35 to-transparent" aria-hidden />

      <div className={`mx-auto max-w-7xl px-4 pt-24 sm:px-6 lg:px-8 lg:pt-28 ${className}`}>
        <div className="mt-6 max-w-[620px]">
          <motion.p
            {...fadeUp(0.1)}
            className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#f2b84b] sm:text-sm"
          >
            <span className="h-px w-8 bg-[#f2b84b]" aria-hidden />
            {eyebrow}
            <span className="h-px w-8 bg-[#f2b84b]" aria-hidden />
          </motion.p>
          <motion.h1
            {...fadeUp(0.22)}
            className="mt-3 font-display text-[38px] font-bold leading-[1.1] tracking-[-0.01em] text-white sm:text-5xl lg:text-[58px]"
          >
            {title}
          </motion.h1>
          <motion.p {...fadeUp(0.36)} className="mt-4 max-w-[470px] text-[15px] leading-[1.6] text-white/90 sm:text-base">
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
        <path d="M0 30 C 160 20, 300 70, 560 72 S 1100 60, 1440 78 L1440 100 L0 100 Z" fill="#fbf5ec" />
      </svg>
    </section>
  );
};

export default PageHero;
