import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { LuArrowRight, LuChevronLeft, LuChevronRight } from "react-icons/lu";

import Eyebrow from "../../../../components/common/Eyebrow";
import Reveal from "../../../../components/common/Reveal";
import PalmLeaf from "../../../../components/common/PalmLeaf";
import { SAND } from "../../../../components/common/SkylineStrip";
import { images } from "../../../../assets/images";
import { useTours } from "../../../../services/tours";
import TourListStatus from "../../destination/TourListStatus";
import ExperienceCard from "./ExperienceCard";
import ExperienceFilters, { type ExperienceFilter } from "./ExperienceFilters";

const CARD_W = "w-[78%] sm:w-[calc((100%-1rem)/2)] md:w-[calc((100%-2rem)/3)] lg:w-[calc((100%-3rem)/4)] xl:w-[calc((100%-4rem)/5)]";

const FeaturedExperiences = () => {
  const [filter, setFilter] = useState<ExperienceFilter>("all");
  const [edges, setEdges] = useState({ start: true, end: true });
  const trackRef = useRef<HTMLDivElement>(null);

  const { result, retry } = useTours("individual", { featured: true });
  const items = result.status === "ready" ? result.data : null;
  const visible = items?.filter((tour) => filter === "all" || tour.location.toLowerCase() === filter) ?? [];

  // Show/hide the arrows depending on scroll position.
  const updateEdges = () => {
    const t = trackRef.current;
    if (!t) return;
    setEdges({ start: t.scrollLeft <= 4, end: t.scrollLeft + t.clientWidth >= t.scrollWidth - 4 });
  };
  useEffect(() => {
    trackRef.current?.scrollTo({ left: 0 });
    updateEdges();
    window.addEventListener("resize", updateEdges);
    return () => window.removeEventListener("resize", updateEdges);
  }, [filter, items]);

  const scroll = (dir: 1 | -1) => {
    const t = trackRef.current;
    const card = t?.firstElementChild as HTMLElement | null;
    if (t && card) t.scrollBy({ left: dir * (card.offsetWidth + 16), behavior: "smooth" });
  };

  return (
    <section id="experiences" className="relative isolate overflow-hidden bg-[#fcf8f2] pb-20 pt-12 sm:pt-14">
      {/* decor: faint palm top-left, skyline top-right, dunes + palm bottom */}
      <PalmLeaf color={SAND} className="pointer-events-none absolute -left-16 top-6 -z-10 w-52 rotate-[25deg] opacity-50 motion-safe:animate-sway" />
      {/* Dubai skyline + Thai temple art. `multiply` drops its cream background into the page;
          left/top edges fade so it has no visible border. */}
      <img
        src={images.decor.experiencesHeader}
        alt=""
        aria-hidden
        className="pointer-events-none absolute right-0 top-4 -z-10 hidden w-[430px] mix-blend-multiply [mask-image:linear-gradient(to_right,transparent,black_30%),linear-gradient(to_top,transparent,black_35%),linear-gradient(to_bottom,transparent,black_12%)] [mask-composite:intersect] xl:block 2xl:w-[520px]"
      />
      <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[110px] w-full [mask-image:linear-gradient(to_bottom,black_45%,transparent)]" aria-hidden>
        <path d="M0 120V70C200 30 420 40 620 72S1060 110 1440 50V120z" fill="#f6ead3" />
        <path d="M0 120V96C260 76 520 86 760 100S1200 104 1440 88V120z" fill="#f1dfbd" />
      </svg>
      <PalmLeaf className="pointer-events-none absolute -right-24 bottom-8 -z-10 w-48 rotate-[150deg] opacity-90 motion-safe:animate-sway" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="grid gap-5 lg:grid-cols-[auto_auto_1fr] lg:items-center lg:gap-12">
          <div>
            <Eyebrow align="left" className="text-[14px]! tracking-[0.1em]!">
              Featured Experiences
            </Eyebrow>
            <h2 className="mt-3 font-heading text-[32px] leading-[1.08] text-ink sm:text-[40px] lg:text-[44px]">
              Make Every Moment of
              <br />
              Your Journey Count.
            </h2>
          </div>
          <span className="hidden h-20 w-px bg-[#e3c89a] lg:block" aria-hidden />
          <p className="max-w-[440px] text-[14.5px] leading-[1.65] text-[#55555c]">
            Handpicked experiences in Dubai, Thailand and Rajasthan that bring you closer to the culture, adventure and unique charm of each
            destination.
          </p>
        </Reveal>

        <div className="mt-9">
          <ExperienceFilters value={filter} onChange={setFilter} />
        </div>

        {result.status === "loading" || visible.length > 0 ? <div className="relative mt-7">
          <div
            ref={trackRef}
            onScroll={updateEdges}
            className="scrollbar-hide -mx-4 flex snap-x snap-mandatory gap-4 -mb-6 -mt-2 overflow-x-auto scroll-smooth px-4 pb-10 pt-4 sm:-mx-6 sm:px-6"
          >
            {result.status === "loading"
              ? Array.from({ length: 5 }, (_, i) => (
                  <div key={i} className={`${CARD_W} aspect-[37/44] shrink-0 animate-pulse rounded-[20px] bg-[#efe3cf]`} />
                ))
              : (
                  <AnimatePresence mode="popLayout" initial={false}>
                    {visible.map((e) => (
                      <motion.div
                        key={e.id}
                        layout
                        initial={{ opacity: 0, scale: 0.92 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.92 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                        className={`${CARD_W} shrink-0 snap-start`}
                      >
                        <ExperienceCard experience={e} />
                      </motion.div>
                    ))}
                  </AnimatePresence>
                )}
          </div>

          {!edges.start && (
            <button
              type="button"
              onClick={() => scroll(-1)}
              aria-label="Previous experiences"
              className="absolute -left-3 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white text-xl text-ink shadow-[0_8px_20px_-6px_rgba(20,25,60,0.35)] transition-transform hover:scale-110"
            >
              <LuChevronLeft />
            </button>
          )}
          {!edges.end && (
            <button
              type="button"
              onClick={() => scroll(1)}
              aria-label="Next experiences"
              className="absolute -right-3 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white text-xl text-ink shadow-[0_8px_20px_-6px_rgba(20,25,60,0.35)] transition-transform hover:scale-110"
            >
              <LuChevronRight />
            </button>
          )}
        </div> : <TourListStatus status={result.status} retry={retry} empty="No featured experiences are currently available." />}

        <div className="mt-8 flex justify-center">
          <Link
            to="/experiences"
            className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#f7c04f] via-gold to-[#f0a52e] px-12 py-3.5 text-[13.5px] font-semibold uppercase tracking-[0.12em] text-ink shadow-[0_12px_24px_-10px_rgba(242,166,52,0.8)] transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_28px_-10px_rgba(242,166,52,0.95)]"
          >
            Explore All Experiences
            <LuArrowRight className="text-base transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedExperiences;
