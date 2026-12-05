import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { LuArrowRight, LuChevronLeft, LuChevronRight } from "react-icons/lu";

import type { DestinationListing } from "../../../../data/destination";
import { tourDetailPath, useTours } from "../../../../services/tours";
import SectionHead from "../SectionHead";

const arrowBtn =
  "absolute top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white text-ink shadow-[0_6px_18px_-6px_rgba(11,31,58,0.35)] transition-all duration-200 hover:scale-110 hover:bg-gold hover:text-navy focus-visible:outline-2 focus-visible:outline-gold sm:grid";

/** Scroll-snap carousel of experience cards; arrows nudge one card at a time. */
const TopExperiences = ({ data, destination }: { data: DestinationListing; destination: string }) => {
  const { result } = useTours("individual", { location: destination });
  const reduce = useReducedMotion();
  const track = useRef<HTMLUListElement>(null);
  if (result.status !== "ready" || !result.data.length) return null;

  const items = result.data;
  // ponytail: native scroll-snap does the carousel; arrows just scroll by one card width
  const nudge = (dir: 1 | -1) => {
    const el = track.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (el && card) el.scrollBy({ left: dir * (card.offsetWidth + 16), behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <section className="bg-cream pb-10 pt-4 sm:pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHead {...data} />

        <div className="relative mt-6 sm:px-6">
          <button type="button" aria-label="Previous experiences" onClick={() => nudge(-1)} className={`${arrowBtn} -left-1 lg:-left-3`}>
            <LuChevronLeft className="text-lg" aria-hidden />
          </button>
          <ul ref={track} className="scrollbar-hide -mb-6 -mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-8 pt-4">
            {items.map(({ id, title, activity_type, city, card_image }, i) => (
              <motion.li
                key={id}
                initial={reduce ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55, delay: 0.07 * i, ease: [0.22, 1, 0.36, 1] }}
                className="w-[72%] shrink-0 snap-start sm:w-[calc((100%-32px)/3)] lg:w-[calc((100%-64px)/5)]"
              >
                <Link
                  to={tourDetailPath(id)}
                  className="group relative block aspect-[4/3.1] overflow-hidden rounded-2xl shadow-[0_14px_30px_-16px_rgba(11,31,58,0.55)] transition-transform duration-300 hover:-translate-y-1.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                >
                  <img
                    src={card_image}
                    alt=""
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b1f3a]/85 via-[#0b1f3a]/15 to-transparent" aria-hidden />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3.5">
                    <p className="text-[15px] font-semibold leading-tight text-white sm:text-[16px]">
                      {title}
                      {(city || activity_type) && <span className="block font-normal text-white/90">{[city, activity_type].filter(Boolean).join(" · ")}</span>}
                    </p>
                    <LuArrowRight className="mb-0.5 shrink-0 text-[#f2b84b] transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
                  </div>
                </Link>
              </motion.li>
            ))}
          </ul>
          <button type="button" aria-label="Next experiences" onClick={() => nudge(1)} className={`${arrowBtn} -right-1 lg:-right-3`}>
            <LuChevronRight className="text-lg" aria-hidden />
          </button>
        </div>
      </div>
    </section>
  );
};

export default TopExperiences;
