import { motion, useReducedMotion } from "motion/react";
import { packagesHighlights } from "../../../../data/packages";

/** White promise bar that overlaps the bottom of the packages hero. */
const PackagesHighlights = () => {
  const reduce = useReducedMotion();
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      <ul className="grid grid-cols-2 gap-y-5 max-[380px]:grid-cols-1 rounded-2xl border border-[#efe4d2] bg-white px-4 py-5 shadow-[0_18px_40px_-22px_rgba(11,31,58,0.4)] lg:grid-cols-4 lg:px-2">
        {packagesHighlights.map(({ title, subtitle, icon: Icon }, i) => (
          <motion.li
            key={title}
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.55 + 0.08 * i, ease: [0.22, 1, 0.36, 1] }}
            className="group flex min-w-0 cursor-default items-center gap-3 px-3 lg:justify-center lg:[&:not(:first-child)]:border-l lg:[&:not(:first-child)]:border-[#eadfcd]"
          >
            <span className="relative grid h-11 w-11 shrink-0 place-items-center">
              <span
                className="absolute inset-0 scale-50 rounded-full bg-gold/15 opacity-0 transition-all duration-500 group-hover:scale-100 group-hover:opacity-100"
                aria-hidden
              />
              <Icon className="relative text-[26px] text-[#ef9a2a] group-hover:animate-wiggle" strokeWidth={1.6} aria-hidden />
            </span>
            <span className="min-w-0">
              <span className="block text-[13.5px] font-bold leading-tight text-ink sm:text-[14.5px]">{title}</span>
              <span className="mt-0.5 block text-[12px] leading-tight text-[#4d4d57] sm:text-[12.5px]">{subtitle}</span>
            </span>
          </motion.li>
        ))}
      </ul>
    </div>
  );
};

export default PackagesHighlights;
