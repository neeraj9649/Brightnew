import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { LuArrowRight, LuCompass } from "react-icons/lu";

import Eyebrow from "../../../components/common/Eyebrow";
import LinkButton from "../../../components/common/LinkButton";
import RatingBadge from "./RatingBadge";
import ScrollIndicator from "./ScrollIndicator";
import { heroContent, reviewSummary } from "../../../data/home";

/** Hand-drawn gold swoosh under the highlighted word. */
const Underline = () => (
  <svg
    viewBox="0 0 300 20"
    preserveAspectRatio="none"
    className="absolute -bottom-2 left-0 h-3 w-full text-gold sm:h-4"
    aria-hidden
  >
    <path d="M3 14 C 80 4, 200 2, 297 9" stroke="currentColor" strokeWidth="4" fill="none" strokeLinecap="round" />
  </svg>
);

interface HeroSectionProps {
  nextSectionId: string;
}

const HeroSection = ({ nextSectionId }: HeroSectionProps) => {
  const reduce = useReducedMotion();
  const [playing, setPlaying] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  const showVideo = !reduce && !connection?.saveData && !videoFailed;
  const fadeUp = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  const { eyebrow, titleLine1, titleLine2Prefix, titleHighlight, description, primaryCta, secondaryCta, backgroundImage, backgroundVideo } =
    heroContent;

  return (
    <section className="relative isolate flex min-h-svh items-center overflow-hidden bg-navy">
      <img
        src={backgroundImage}
        alt=""
        aria-hidden
        {...{ fetchpriority: "high" }}
        className="absolute inset-0 -z-30 h-full w-full object-cover"
      />
      {showVideo && (
        <video
          src={backgroundVideo}
          preload="auto"
          autoPlay
          muted
          loop
          playsInline
          aria-hidden
          onPlaying={() => setPlaying(true)}
          onError={() => setVideoFailed(true)}
          className={`absolute inset-0 -z-20 h-full w-full object-cover transition-opacity duration-300 ${playing ? "opacity-100" : "opacity-0"}`}
        />
      )}
      <div className="absolute inset-0 -z-10 bg-linear-to-b from-navy/70 via-navy/35 to-navy/80" aria-hidden />
      <div
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(11,31,58,0.55)_0%,transparent_65%)]"
        aria-hidden
      />

      <div className="mx-auto w-full max-w-5xl px-4 pb-32 pt-32 text-center sm:px-6">
        <motion.div {...fadeUp(0.1)}>
          <Eyebrow tone="light">{eyebrow}</Eyebrow>
        </motion.div>

        <motion.h1
          {...fadeUp(0.25)}
          className="mt-6 font-display text-4xl font-semibold leading-[1.15] text-white drop-shadow-lg sm:text-5xl lg:text-6xl"
        >
          {titleLine1}
          <br />
          {titleLine2Prefix}
          <span className="relative inline-block">
            {titleHighlight}
            <Underline />
          </span>
        </motion.h1>

        <motion.p {...fadeUp(0.4)} className="mx-auto mt-6 max-w-xl text-base text-white/85 sm:text-lg">
          {description}
        </motion.p>

        <motion.div {...fadeUp(0.55)} className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <LinkButton to={secondaryCta.to} variant="glass" className="w-full sm:w-auto">
            <LuCompass className="text-lg" aria-hidden />
            {secondaryCta.label}
          </LinkButton>
          <LinkButton to={primaryCta.to} variant="gold" className="w-full sm:w-auto">
            {primaryCta.label}
            <LuArrowRight className="text-lg" aria-hidden />
          </LinkButton>
        </motion.div>

        <motion.div {...fadeUp(0.7)} className="mt-10 flex justify-center">
          <RatingBadge {...reviewSummary} />
        </motion.div>
      </div>

      <div className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 sm:block">
        <ScrollIndicator targetId={nextSectionId} />
      </div>
    </section>
  );
};

export default HeroSection;
