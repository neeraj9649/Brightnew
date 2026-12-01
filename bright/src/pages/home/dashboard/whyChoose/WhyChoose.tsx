import { Link } from "react-router-dom";
import { LuArrowRight } from "react-icons/lu";

import Eyebrow from "../../../../components/common/Eyebrow";
import Reveal from "../../../../components/common/Reveal";
import SkylineStrip from "../../../../components/common/SkylineStrip";
import { whyChooseContent, whyChooseFeatures } from "../../../../data/home";
import { images } from "../../../../assets/images";

// Organic blob shape shared by the photo and its gold arc.
const BLOB = "rounded-[46%_54%_52%_48%/52%_44%_56%_48%]";

const WhyChoose = () => {
  const { eyebrow, title, description, cta, image } = whyChooseContent;
  return (
    <section className="relative overflow-hidden bg-cream pb-28 pt-8">
      {images.decor.skyline ? (
        <img src={images.decor.skyline} alt="" aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 w-full" />
      ) : (
        <SkylineStrip />
      )}

      <div className="relative mx-auto grid max-w-7xl items-center gap-7 px-4 sm:px-6 lg:grid-cols-[0.82fr_1.05fr_1.33fr] lg:gap-6">
        <Reveal className="relative mx-auto w-full max-w-[280px]">
          {/* gold arc: only top + left borders of the same blob are visible */}
          <div className={`absolute -left-3 -top-3 h-full w-full ${BLOB} -rotate-6 border-l-[2.5px] border-t-[2.5px] border-[#f0bf6a]`} aria-hidden />
          <img
            src={image}
            alt="Traveller enjoying the Dubai skyline"
            loading="lazy"
            className={`relative aspect-[29/25] w-full ${BLOB} object-cover shadow-[0_18px_36px_-14px_rgba(120,85,30,0.4)]`}
          />
        </Reveal>

        <Reveal delay={0.1}>
          <Eyebrow align="left" className="text-[14px]! tracking-[0.06em]!">
            {eyebrow}
          </Eyebrow>
          <h2 className="mt-3 font-heading text-4xl leading-[1.15] text-ink">
            {title[0]}
            <br />
            {title[1]}
          </h2>
          <p className="mt-3 max-w-[290px] text-[13px] leading-[1.6] text-[#55555c]">{description}</p>
        </Reveal>

        <Reveal delay={0.2} className="grid gap-x-5 gap-y-7 sm:grid-cols-2 lg:border-l lg:border-[#e6dccb] lg:py-2 lg:pl-6">
          {whyChooseFeatures.map(({ title: t, description: d, icon: Icon }) => (
            <div key={t} className="flex gap-3">
              <Icon className="mt-px shrink-0 text-[23px] text-[#e9a23b]" strokeWidth={1.7} aria-hidden />
              <div>
                <h3 className="whitespace-nowrap text-sm sm:text-[16px] font-semibold text-ink">{t}</h3>
                <p className="mt-1.5 max-w-[220px] text-xs sm:text-sm leading-[1.6] text-[#5f5f66]">{d}</p>
              </div>
            </div>
          ))}
        </Reveal>
      </div>

      <div className="relative mt-6 flex justify-center">
        <Link
          to={cta.to}
          className="inline-flex items-center gap-2.5 rounded-full border-[1.5px] border-ink bg-white/70 px-5 py-2 text-[12.5px] font-semibold text-ink transition-colors hover:bg-ink hover:text-white"
        >
          {cta.label}
          <LuArrowRight aria-hidden />
        </Link>
      </div>
    </section>
  );
};

export default WhyChoose;
