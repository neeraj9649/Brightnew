import { LuArrowRight, LuCalendarDays } from "react-icons/lu";

import LinkButton from "../../../../components/common/LinkButton";
import Reveal from "../../../../components/common/Reveal";
import type { DestinationCta } from "../../../../data/destination";

/** Navy banner over a destination photo closing out the page. */
const PlanTripCta = ({ data }: { data: DestinationCta }) => {
  const { title, text, cta, image } = data;

  return (
    <section className="bg-cream pb-16 sm:pb-20">
      <Reveal className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="group relative isolate overflow-hidden rounded-[22px] bg-[#0d2350] shadow-[0_22px_44px_-24px_rgba(11,31,58,0.6)]">
          <img
            src={image}
            alt=""
            aria-hidden
            loading="lazy"
            className="absolute inset-y-0 right-0 -z-20 h-full w-full object-cover object-[20%_60%] transition-transform duration-[1.6s] ease-out group-hover:scale-105 sm:w-[62%] sm:[mask-image:linear-gradient(to_right,transparent,black_22%)]"
          />
          {/* navy fade on the left for the copy, purple dusk tint over the sky */}
          <div
            className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#0d2350_0%,#0d2350_36%,rgba(13,35,80,0.55)_46%,rgba(13,35,80,0.05)_62%,rgba(13,35,80,0.35)_100%)] max-sm:bg-navy/75"
            aria-hidden
          />
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(76,45,130,0.45),transparent_60%)] mix-blend-multiply" aria-hidden />

          <div className="flex flex-col gap-5 px-6 py-7 sm:flex-row sm:items-center sm:justify-between sm:px-10 sm:py-9">
            <div className="flex items-start gap-4">
              <LuCalendarDays
                className="mt-1 shrink-0 text-[32px] text-[#f2b84b] transition-transform duration-500 group-hover:animate-wiggle"
                strokeWidth={1.5}
                aria-hidden
              />
              <div>
                <h2 className="font-display text-[24px] font-bold leading-tight text-white sm:text-[30px]">{title}</h2>
                <p className="mt-1.5 text-[14px] text-white/85 sm:text-[15px]">{text}</p>
              </div>
            </div>

            <LinkButton
              to={cta.to}
              className="group/btn shrink-0 self-start bg-gradient-to-b from-[#fbd06a] to-[#f2a634] px-7 font-semibold hover:shadow-gold/50 sm:self-auto"
            >
              {cta.label}
              <LuArrowRight className="transition-transform duration-200 group-hover/btn:translate-x-1" aria-hidden />
            </LinkButton>
          </div>
        </div>
      </Reveal>
    </section>
  );
};

export default PlanTripCta;
