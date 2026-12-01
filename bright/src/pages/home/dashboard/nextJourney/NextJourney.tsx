import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { LuArrowRight } from "react-icons/lu";
import Reveal from "../../../../components/common/Reveal";
import NextJourneyImg from "../../../../assets/images/home/dubai_market.avif";

/** Full-bleed closing CTA over a night skyline. Background slowly zooms out as it scrolls into view. */
const NextJourney = () => {
  const reduce = useReducedMotion();
  return (
    <section id="plan" className="relative isolate overflow-hidden bg-navy">
      <motion.img
        src={NextJourneyImg}
        alt=""
        aria-hidden
        loading="lazy"
        className="absolute inset-0 -z-20 h-full w-full object-cover"
        initial={reduce ? false : { scale: 1.12 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1] }}
      />
      {/* navy wash keeps the photo moody and the white type readable */}
      <div className="absolute inset-0 -z-10 bg-[#141a3d]/55" aria-hidden />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(20,26,61,0.35)_0%,transparent_70%)]" aria-hidden />

      <Reveal className="mx-auto flex min-h-[460px] max-w-4xl flex-col items-center justify-center px-4 py-24 text-center sm:min-h-[560px] xl:min-h-[660px]">
        <p className="text-[12px] font-semibold uppercase tracking-[0.22em] text-gold sm:text-[14px]">Your Next Journey</p>
        <h2 className="mt-5 font-jakarta text-[40px] font-extrabold leading-[1.05] tracking-[-0.035em] text-white sm:text-[60px] lg:text-[76px]">
          Let&apos;s plan a trip that
          <br />
          feels like yours.
        </h2>
        <p className="mt-6 text-[15px] text-white/80 sm:text-[17px]">Share the outline. We&apos;ll help shape the experience.</p>
        <Link
          to="/enquiry"
          className="group mt-9 inline-flex items-center gap-3 rounded-full bg-gold px-8 py-4 text-[13px] font-semibold uppercase tracking-[0.1em] text-ink shadow-[0_14px_30px_-12px_rgba(242,166,52,0.7)] transition-[transform,box-shadow,background-color] duration-300 hover:-translate-y-0.5 hover:bg-[#f7b54e] hover:shadow-[0_18px_36px_-12px_rgba(242,166,52,0.85)]"
        >
          Plan Your Journey
          <LuArrowRight className="text-base transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
        </Link>
      </Reveal>
    </section>
  );
};

export default NextJourney;
