import { motion, useReducedMotion } from "motion/react";
import { aboutHighlights } from "../../../../data/about";

/** Four promise tiles on the cream band under the About hero. */
const AboutHighlights = () => {
  const reduce = useReducedMotion();
  return (
    <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-y-8 px-4 sm:px-6 lg:grid-cols-4 lg:gap-y-0">
      {aboutHighlights.map(({ title, subtitle, icon: Icon }, i) => (
        <motion.li
          key={title}
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.65 + 0.08 * i, ease: [0.22, 1, 0.36, 1] }}
          className="group relative flex cursor-default flex-col items-center px-3 text-center lg:[&:not(:first-child)]:before:absolute lg:[&:not(:first-child)]:before:inset-y-2 lg:[&:not(:first-child)]:before:left-0 lg:[&:not(:first-child)]:before:w-px lg:[&:not(:first-child)]:before:bg-[#eadfcd]"
        >
          <span className="relative grid h-14 w-14 place-items-center">
            {/* soft halo that blooms in on hover */}
            <span className="absolute inset-0 scale-50 rounded-full bg-gold/12 opacity-0 transition-all duration-500 ease-out group-hover:scale-100 group-hover:opacity-100" aria-hidden />
            <Icon className="relative text-[38px] text-[#ef9a2a] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:animate-wiggle" strokeWidth={1.5} aria-hidden />
          </span>
          <h3 className="mt-2.5 text-[15px] font-semibold tracking-[-0.01em] text-ink sm:text-[17px]">{title}</h3>
          <p className="mt-1 text-[13px] text-[#4d4d57] sm:text-[15px]">{subtitle}</p>
          <span className="mt-2 h-0.5 w-0 rounded-full bg-gold transition-all duration-300 group-hover:w-8" aria-hidden />
        </motion.li>
      ))}
    </ul>
  );
};

export default AboutHighlights;
