import { Link } from "react-router-dom";
import { LuArrowRight, LuChevronLeft, LuChevronRight } from "react-icons/lu";

import Eyebrow from "../../../../components/common/Eyebrow";
import Reveal from "../../../../components/common/Reveal";
import PalmLeaf from "../../../../components/common/PalmLeaf";
import { useHorizontalScroll } from "../../../../hooks/useHorizontalScroll";
import { useStoriesApi } from "../../../../services/common/stories";
import type { TravellerStoryCard } from "../../../../types/story";
import { images } from "../../../../assets/images";
import StoryReelCard from "./StoryReelCard";
import RatingPills from "./RatingPills";

const CARD_W = "w-[70%] sm:w-[calc((100%-1rem)/2)] md:w-[calc((100%-2rem)/3)] lg:w-[calc((100%-3rem)/4)] xl:w-[calc((100%-4rem)/5)]";
const ARROW =
  "absolute top-1/2 z-20 grid h-12 w-12 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white text-xl text-ink shadow-[0_8px_20px_-6px_rgba(20,25,60,0.35)] transition-transform duration-300 hover:scale-110";

/** Gold hand-drawn heart after the heading. */
const Heart = () => (
  <svg viewBox="0 0 80 70" className="ml-1 inline-block h-[0.95em] w-auto -translate-y-2 text-gold" aria-hidden>
    <path
      d="M40 62C22 50 6 38 8 22 10 10 24 6 34 16l6 7 5-8c9-12 26-9 28 4 3 15-14 30-37 45-10 6-22 9-30 6"
      fill="none"
      stroke="currentColor"
      strokeWidth="3.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const TravellersStories = () => {
  const { data: stories } = useStoriesApi<TravellerStoryCard[]>("?home=true&limit=12");
  const { ref, edges, onScroll, scroll } = useHorizontalScroll<HTMLDivElement>(stories);

  if (!stories?.length) return null;

  return (
    <section id="stories" className="relative isolate scroll-mt-20 overflow-hidden bg-[#fcf8f2] pb-20 pt-12 sm:pt-14">
      {/* decor: palms grow in from the corners; gold Dubai skyline (left) and Thai temple (right)
          stand on a soft ground line and fade only toward the page centre; dunes along the bottom. */}
      <PalmLeaf className="pointer-events-none absolute -left-14 top-4 -z-16 w-42 rotate-[25deg] opacity-80 motion-safe:animate-sway" />
      <img
        src={images.decor.storiesDubai}
        alt=""
        aria-hidden
        className="pointer-events-none absolute left-0 top-[150px] -z-10 hidden w-[300px] mix-blend-multiply [filter:brightness(1.06)_contrast(1.15)] [mask-image:linear-gradient(to_left,transparent,black_35%),linear-gradient(to_bottom,transparent_5%,black_30%,black_70%,transparent_95%)] [mask-composite:intersect] lg:block"
      />
      <img
        src={images.decor.storiesThailand}
        alt=""
        aria-hidden
        className="pointer-events-none absolute right-0 top-[140px] -z-10 hidden w-[330px] mix-blend-multiply [filter:brightness(1.06)_contrast(1.15)] [mask-image:linear-gradient(to_right,transparent,black_35%),linear-gradient(to_bottom,transparent_5%,black_30%,black_70%,transparent_95%)] [mask-composite:intersect] lg:block"
      />
      <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[100px] w-full [mask-image:linear-gradient(to_bottom,black_45%,transparent)]" aria-hidden>
        <path d="M0 120V80C240 50 480 60 720 84S1160 100 1440 64V120z" fill="#f6ead3" />
        <path d="M0 120V100C300 86 600 92 860 104S1240 106 1440 96V120z" fill="#f1dfbd" />
      </svg>
      <PalmLeaf className="pointer-events-none absolute -right-24 bottom-8 -z-10 w-48 rotate-[150deg] opacity-90 motion-safe:animate-sway [animation-delay:-3s]" />

      <div className="mx-auto max-w-[1320px] px-4 sm:px-6">
        <Reveal className="text-center">
          <Eyebrow className="text-[14px]! tracking-[0.08em]!">Traveller Stories</Eyebrow>
          <h2 className="mt-2 font-heading text-[32px] leading-tight text-ink sm:text-[42px] lg:text-[48px]">
            Stories of Our Travellers
            <Heart />
          </h2>
          <p className="mx-auto mt-3 max-w-[840px] text-[14.5px] leading-[1.6] text-[#55555c] sm:text-[15.5px]">
            Real journeys. Real experiences. Read about the places our travellers explored with Bright Wings.
          </p>
          <div className="mt-6">
            <RatingPills />
          </div>
        </Reveal>

        <div className="relative mt-8">
          <div
            ref={ref}
            onScroll={onScroll}
            className="scrollbar-hide -mx-4 -mb-6 -mt-3 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-4 pb-10 pt-4 sm:-mx-6 sm:px-6"
          >
            {stories.map((story, i) => (
              <Reveal key={story.id} delay={Math.min(i, 5) * 0.06} className={`${CARD_W} shrink-0 snap-start`}>
                <StoryReelCard story={story} />
              </Reveal>
            ))}
          </div>
          {!edges.start && (
            <button type="button" onClick={() => scroll(-1)} aria-label="Previous stories" className={`${ARROW} -left-3 lg:-left-6`}>
              <LuChevronLeft />
            </button>
          )}
          {!edges.end && (
            <button type="button" onClick={() => scroll(1)} aria-label="Next stories" className={`${ARROW} -right-3 lg:-right-6`}>
              <LuChevronRight />
            </button>
          )}
        </div>

        <div className="mt-8 flex justify-center">
          <Link
            to="/stories?home=true"
            className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#f7c04f] via-gold to-[#f0a52e] px-10 py-3.5 text-[13.5px] font-semibold uppercase tracking-[0.06em] text-ink shadow-[0_12px_24px_-10px_rgba(242,166,52,0.8)] transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_28px_-10px_rgba(242,166,52,0.95)]"
          >
            Explore Traveller Stories
            <LuArrowRight className="text-base transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default TravellersStories;
