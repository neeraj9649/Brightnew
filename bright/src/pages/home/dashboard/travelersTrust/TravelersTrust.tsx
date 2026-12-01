import { Link } from "react-router-dom";
import { FaStar } from "react-icons/fa";
import { LuArrowRight, LuCirclePlay, LuPlane } from "react-icons/lu";

import Eyebrow from "../../../../components/common/Eyebrow";
import Reveal from "../../../../components/common/Reveal";
import { GoogleG, StoryCard } from "../../../../modules/home";
import { reviewSummary, stories, trustContent } from "../../../../data/home";
import { images } from "../../../../assets/images";

const ReviewsCard = () => (
  <div className="rounded-[18px] border border-[#f1e7d6] bg-white px-5 py-5 shadow-[0_1px_2px_rgba(120,85,30,0.05),0_14px_30px_-10px_rgba(120,85,30,0.22)]">
    <div className="flex items-center gap-2">
      <GoogleG className="h-5 w-5" />
      <span className="text-[13px] font-medium text-ink">Google Reviews</span>
    </div>
    <p className="mt-3 flex items-center gap-1.5 whitespace-nowrap">
      <span className="text-[24px] font-semibold leading-none text-ink">{reviewSummary.rating}</span>
      <FaStar className="text-[17px] text-[#f5b301]" aria-hidden />
      <span className="ml-2 text-[11.5px] text-[#55555c]">From {reviewSummary.count} reviews</span>
    </p>
    <hr className="my-4 border-[#eee6da]" />
    <Link to={trustContent.reviewsLink.to} className="group flex items-center gap-2.5 whitespace-nowrap text-[12px] font-semibold text-ink">
      <span className="flex -space-x-2">
        {images.avatars.map((src) => (
          <img key={src} src={src} alt="" className="h-[26px] w-[26px] rounded-full object-cover ring-2 ring-white" />
        ))}
      </span>
      {trustContent.reviewsLink.label}
      <LuArrowRight className="transition-transform group-hover:translate-x-0.5" aria-hidden />
    </Link>
  </div>
);

const TravelersTrust = () => {
  const { eyebrow, title, description, cta } = trustContent;
  return (
    <section className="bg-cream pb-6 pt-8 sm:pt-10">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-[1.15fr_2fr_0.85fr] lg:gap-8 lg:items-start">
        <Reveal className="relative pt-2">
          <Eyebrow align="left" className="text-[15px]! tracking-[0.06em]!">
            {eyebrow}
          </Eyebrow>
          <h2 className="mt-3 font-heading text-4xl leading-[1.12] text-ink">
            {title[0]}
            <br />
            {title[1]}
          </h2>
          <p className="mt-3 max-w-[275px] text-[12.5px] leading-[1.55] text-[#55555c]">{description}</p>

          <div className="relative mt-5 inline-flex">
            <Link
              to={cta.to}
              className="inline-flex items-center gap-2 rounded-full bg-gold px-4 py-2 text-[12.5px] font-semibold text-ink shadow-[0_6px_14px_-4px_rgba(242,166,52,0.6)] transition-colors hover:bg-[#f7b54e]"
            >
              <LuCirclePlay className="text-[15px]" aria-hidden />
              {cta.label}
              <LuArrowRight aria-hidden />
            </Link>
            {/* dotted flight path flourish */}
            <svg viewBox="0 0 70 34" className="absolute -right-[60px] top-3 hidden h-[34px] w-[70px] text-[#e9b664] lg:block" aria-hidden>
              <path d="M2 32 C 25 34, 45 24, 58 10" fill="none" stroke="currentColor" strokeWidth="1.3" strokeDasharray="2 3.5" />
            </svg>
            <LuPlane className="absolute -right-[70px] -top-0.5 hidden text-[18px] text-gold lg:block" aria-hidden />
          </div>
        </Reveal>

        <div className="grid gap-3 sm:grid-cols-2">
          {stories.map((s, i) => (
            <Reveal key={s.id} delay={0.1 * (i + 1)}>
              <StoryCard story={s} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.3} className="sm:max-w-xs lg:max-w-none">
          <ReviewsCard />
        </Reveal>
      </div>
    </section>
  );
};

export default TravelersTrust;
