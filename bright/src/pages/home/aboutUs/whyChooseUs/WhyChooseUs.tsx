import { motion, useReducedMotion } from "motion/react";

import PalmLeaf from "../../../../components/common/PalmLeaf";
import Reveal from "../../../../components/common/Reveal";
import { aboutWhyChoose } from "../../../../data/about";

const WhyChooseUs = () => {
  const reduce = useReducedMotion();
  const { title, items } = aboutWhyChoose;

  return (
    <section className="relative isolate overflow-hidden bg-cream pb-28 pt-16 sm:pb-32">
      {/* Same corner-frond + sand-wave treatment as Home's Travellers Stories */}
      <PalmLeaf className="pointer-events-none absolute -left-14 top-20 -z-10 w-36 rotate-[25deg] opacity-80 motion-safe:animate-sway sm:w-42" />
      <PalmLeaf className="pointer-events-none absolute -right-20 -top-6 -z-10 w-36 rotate-[150deg] opacity-45 motion-safe:animate-sway [animation-delay:-3s] sm:w-44" />
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[100px] w-full [mask-image:linear-gradient(to_bottom,black_45%,transparent)]"
        aria-hidden
      >
        <path d="M0 120V70C220 34 460 40 700 72S1140 108 1440 56V120z" fill="#f6ead3" />
        <path d="M0 120V98C280 82 560 90 820 102S1220 104 1440 92V120z" fill="#f1dfbd" />
      </svg>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <h2 className="text-center font-display text-[30px] font-bold tracking-[-0.01em] text-ink sm:text-[42px]">{title}</h2>
        </Reveal>

        <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6 lg:gap-5">
          {items.map(({ label, icon: Icon }, i) => (
            <motion.li
              key={label}
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: 0.06 * i, ease: [0.22, 1, 0.36, 1] }}
              className="group flex cursor-default flex-col items-center rounded-[20px] border border-[#f0e6d6] bg-white/70 px-3 pb-6 pt-7 text-center shadow-[0_10px_28px_-18px_rgba(120,85,30,0.35)] transition-[translate,box-shadow,border-color] duration-300 hover:-translate-y-1.5 hover:border-[#f0c987] hover:shadow-[0_20px_36px_-20px_rgba(120,85,30,0.5)]"
            >
              <Icon
                className="text-[40px] text-[#ef9a2a] transition-transform duration-300 group-hover:animate-wiggle"
                strokeWidth={1.6}
                aria-hidden
              />
              <p className="mt-4 text-[14px] font-medium leading-[1.45] text-ink sm:text-[15px]">{label}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default WhyChooseUs;
