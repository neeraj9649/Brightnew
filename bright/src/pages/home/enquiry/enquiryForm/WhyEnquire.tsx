import { motion, useReducedMotion } from "motion/react";
import { LuPlane } from "react-icons/lu";

import Reveal from "../../../../components/common/Reveal";
import { whyEnquire } from "../../../../data/enquiry";

const ease = [0.22, 1, 0.36, 1] as const;

/** Left column: four reasons to enquire + a tilted Dubai/Thailand photo pair with a dashed flight path. */
const WhyEnquire = () => {
  const reduce = useReducedMotion();
  const { title, items, photos } = whyEnquire;
  const card =
    "group absolute overflow-hidden rounded-2xl border-[5px] border-white bg-white shadow-[0_20px_36px_-16px_rgba(11,31,58,0.45)] transition-[translate,rotate,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:z-10 hover:-translate-y-1.5";

  return (
    <div>
      <Reveal>
        <h2 className="font-display text-[30px] font-bold leading-[1.15] text-ink sm:text-[36px]">{title}</h2>
      </Reveal>

      <ul className="mt-7 space-y-6">
        {items.map(({ title: itemTitle, text, icon: Icon }, i) => (
          <motion.li
            key={itemTitle}
            initial={reduce ? false : { opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.5, delay: 0.08 * i, ease }}
            className="group flex cursor-default gap-4"
          >
            <span className="relative grid h-12 w-12 shrink-0 place-items-center">
              <span
                className="absolute inset-0 scale-50 rounded-full bg-gold/15 opacity-0 transition-all duration-500 group-hover:scale-100 group-hover:opacity-100"
                aria-hidden
              />
              <Icon className="relative text-[32px] text-[#ef9a2a] group-hover:animate-wiggle" strokeWidth={1.6} aria-hidden />
            </span>
            <span>
              <span className="block text-[17px] font-bold text-ink">{itemTitle}</span>
              <span className="mt-0.5 block text-[15px] leading-[1.5] text-[#4d4d57]">{text}</span>
            </span>
          </motion.li>
        ))}
      </ul>

      {/* photo pair; hidden on small screens where the form matters more */}
      <div className="relative mx-auto mt-10 hidden aspect-[300/260] w-full max-w-[340px] md:block">
        <svg viewBox="0 0 300 260" className="absolute inset-0 h-full w-full" aria-hidden>
          <path d="M70 60 C 130 0, 210 10, 250 50" fill="none" stroke="#f0b85a" strokeWidth="2" strokeDasharray="5 6" />
        </svg>
        <LuPlane className="absolute right-[10%] top-[10%] rotate-12 text-[26px] text-ink motion-safe:animate-sway" aria-hidden />
        <motion.figure
          initial={reduce ? false : { opacity: 0, y: 24, rotate: -8 }}
          whileInView={{ opacity: 1, y: 0, rotate: -4 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease }}
          className={`${card} bottom-0 left-0 h-[80%] w-[48%]`}
        >
          <img src={photos[0].src} alt={photos[0].alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
        </motion.figure>
        <motion.figure
          initial={reduce ? false : { opacity: 0, y: 24, rotate: 10 }}
          whileInView={{ opacity: 1, y: 0, rotate: 5 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, delay: 0.15, ease }}
          className={`${card} bottom-[4%] right-[2%] h-[58%] w-[52%]`}
        >
          <img src={photos[1].src} alt={photos[1].alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
        </motion.figure>
      </div>
    </div>
  );
};

export default WhyEnquire;
