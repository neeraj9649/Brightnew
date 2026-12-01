import { motion, useReducedMotion } from "motion/react";
import { LuArrowRight } from "react-icons/lu";

import LinkButton from "../../../../components/common/LinkButton";
import { aboutHero } from "../../../../data/about";
import AboutHighlights from "./AboutHighlights";

const ease = [0.22, 1, 0.36, 1] as const;

const AboutHeader = () => {
  const reduce = useReducedMotion();
  const fadeUp = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 22 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.75, delay, ease },
  });
  const { eyebrow, titleLine1, titleLine2, description, primaryCta, secondaryCta, image } = aboutHero;

  return (
    <section className="relative bg-cream">
      <div className="relative isolate overflow-hidden bg-[#0d2350]">
        {/* One pre-blended Dubai→Thailand photo, so both halves animate as a single image (no seam mid-animation) */}
        <motion.img
          src={image}
          alt=""
          aria-hidden
          className="absolute inset-y-0 right-0 -z-20 h-full w-full object-cover object-[25%_center] lg:w-[60%] lg:object-center lg:[mask-image:linear-gradient(to_right,transparent,black_19%)]"
          initial={reduce ? false : { scale: 1.08, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 2.2, ease: "easeOut" }}
        />
        {/* deep blue wash on the left so the copy reads cleanly */}
        <div
          className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#0b1f4a_0%,#0d2452_34%,rgba(13,36,82,0.6)_50%,rgba(13,36,82,0.1)_66%,transparent_76%)] max-lg:bg-navy/70"
          aria-hidden
        />
        <div className="absolute inset-x-0 top-0 -z-10 h-32 bg-gradient-to-b from-black/30 to-transparent" aria-hidden />

        <div className="mx-auto max-w-7xl px-4 pb-40 pt-32 sm:px-6 sm:pb-44 lg:px-8 lg:pt-36">
          <div className="max-w-[560px]">
            <motion.p
              {...fadeUp(0.1)}
              className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#f2b84b] sm:text-[15px]"
            >
              <span className="h-px w-6 bg-[#f2b84b]" aria-hidden />
              {eyebrow}
              <span className="h-px w-6 bg-[#f2b84b]" aria-hidden />
            </motion.p>

            <motion.h1
              {...fadeUp(0.22)}
              className="mt-4 font-display text-[34px] font-semibold leading-[1.12] tracking-[-0.01em] text-white sm:text-5xl lg:text-[54px]"
            >
              {titleLine1}
              <br />
              {titleLine2}
            </motion.h1>

            <motion.p {...fadeUp(0.36)} className="mt-5 max-w-[490px] text-[15px] leading-[1.6] text-white/90 sm:text-base">
              {description}
            </motion.p>

            <motion.div {...fadeUp(0.5)} className="mt-8 flex flex-col gap-4 sm:flex-row">
              <LinkButton
                to={primaryCta.to}
                className="group bg-gradient-to-b from-[#fbd06a] to-[#f2a634] px-9 font-semibold sm:w-auto"
              >
                {primaryCta.label}
                <LuArrowRight className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden />
              </LinkButton>
              <LinkButton to={secondaryCta.to} variant="glass" className="border-white/80 bg-transparent px-8 font-semibold sm:w-auto">
                {secondaryCta.label}
              </LinkButton>
            </motion.div>
          </div>
        </div>

        {/* Cream wave with a gold hairline that thins out toward the right */}
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="absolute inset-x-0 bottom-[-1px] h-[70px] w-full sm:h-[100px]"
          aria-hidden
        >
          <defs>
            <linearGradient id="aboutWaveGold" x1="0" x2="1">
              <stop offset="0" stopColor="#f2b84b" />
              <stop offset="0.55" stopColor="#f2b84b" stopOpacity="0.9" />
              <stop offset="0.85" stopColor="#f2b84b" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M0 58 C 300 8, 640 8, 900 46 S 1260 96, 1440 70 L1440 120 L0 120 Z" fill="#fbf5ec" />
          <path d="M0 58 C 300 8, 640 8, 900 46 S 1260 96, 1440 70" fill="none" stroke="url(#aboutWaveGold)" strokeWidth="3" />
        </svg>
      </div>

      <div className="relative -mt-6 pb-14 sm:-mt-8">
        <AboutHighlights />
      </div>
    </section>
  );
};

export default AboutHeader;
