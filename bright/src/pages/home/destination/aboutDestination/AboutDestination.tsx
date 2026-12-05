import { motion, useReducedMotion } from "motion/react";

import PalmLeaf from "../../../../components/common/PalmLeaf";
import Reveal from "../../../../components/common/Reveal";
import type { DestinationAbout } from "../../../../data/destination";
import QuickEnquiry from "./QuickEnquiry";

const ease = [0.22, 1, 0.36, 1] as const;

/** Tilted photo pair + intro copy + Quick Enquiry card. */
const AboutDestination = ({ about, destination }: { about: DestinationAbout; destination: string }) => {
  const reduce = useReducedMotion();
  const { eyebrow, titleLine1, titleLine2, description, features, photos } = about;
  const enter = (delay: number, x: number, rotate: number) => ({
    initial: reduce ? false : { opacity: 0, x, rotate: rotate * 2 },
    whileInView: { opacity: 1, x: 0, rotate },
    viewport: { once: true, amount: 0.3 },
    transition: { duration: 0.9, delay, ease },
  });
  // white polaroid frame; hover straightens + lifts the card above its neighbour
  const card =
    "group absolute overflow-hidden border-[6px] border-white bg-white shadow-[0_22px_40px_-16px_rgba(11,31,58,0.45)] transition-[translate,rotate,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:z-20 hover:!rotate-0 hover:-translate-y-1.5";

  return (
    <section className="relative overflow-x-clip bg-cream pb-16 pt-6 sm:pb-20">
      <PalmLeaf className="pointer-events-none absolute -left-12 top-2 w-28 rotate-[24deg] origin-top-left motion-safe:animate-sway sm:w-36" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.15fr_0.95fr] lg:gap-8 lg:px-8">
        {/* Photo collage */}
        <div className="relative mx-auto aspect-[300/250] w-full max-w-[380px]">
          <span
            className="absolute left-[-2%] top-[4%] aspect-square w-[72%] rounded-full border-[3px] border-transparent border-l-[#f2b84b] rotate-12"
            aria-hidden
          />
          <motion.figure {...enter(0, -30, -6)} className={`${card} left-[8%] top-[2%] h-[78%] w-[52%]`}>
            <img
              src={photos[0].src}
              alt={photos[0].alt}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </motion.figure>
          <motion.figure {...enter(0.15, 30, 4)} className={`${card} right-0 top-[24%] h-[76%] w-[50%]`}>
            <img
              src={photos[1].src}
              alt={photos[1].alt}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </motion.figure>
        </div>

        {/* Copy */}
        <Reveal delay={0.1}>
          <p className="flex items-center gap-3 text-[13px] font-bold uppercase tracking-[0.12em] text-[#e9962a]">
            {eyebrow}
            <span className="h-[2px] w-8 rounded-full bg-[#f0b85a]" aria-hidden />
          </p>
          <h2 className="mt-2 font-display text-[32px] font-bold leading-[1.12] tracking-[-0.01em] text-ink sm:text-[40px]">
            {titleLine1}
            <br />
            {titleLine2}
          </h2>
          <p className="mt-4 max-w-[470px] text-[15px] leading-[1.6] text-[#3f4150]">{description}</p>

          <ul className="mt-6 grid grid-cols-4 gap-2">
            {features.map(({ label, icon: Icon }) => (
              <li key={label} className="group flex cursor-default flex-col items-center text-center">
                <span className="relative grid h-11 w-11 place-items-center">
                  <span
                    className="absolute inset-0 scale-50 rounded-full bg-gold/15 opacity-0 transition-all duration-500 group-hover:scale-100 group-hover:opacity-100"
                    aria-hidden
                  />
                  <Icon className="relative text-[30px] text-[#ef9a2a] group-hover:animate-wiggle" strokeWidth={1.5} aria-hidden />
                </span>
                <span className="mt-1.5 text-[12.5px] font-semibold leading-tight text-ink sm:text-[13.5px]">{label}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.2} className="lg:-mt-16">
          <QuickEnquiry key={destination} destination={destination} />
        </Reveal>
      </div>
    </section>
  );
};

export default AboutDestination;
