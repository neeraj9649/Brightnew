import { LuArrowUpRight, LuMapPin, LuMapPinned } from "react-icons/lu";

import Reveal from "../../../../components/common/Reveal";
import { offices } from "../../../../data/contact";

/** Two Google Maps embeds (no API key needed) with Get Directions links. */
const FindUsMap = () => (
  <section className="bg-cream pb-14 sm:pb-16">
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      <Reveal>
        <h2 className="flex items-center gap-3 font-display text-[26px] font-bold text-ink sm:text-[30px]">
          <LuMapPinned className="text-[28px] text-[#ef9a2a]" aria-hidden />
          Find Us on Map
        </h2>
      </Reveal>

      <div className="mt-5 grid gap-6 md:grid-cols-2">
        {offices.map(({ name, city, links }, i) => (
          <Reveal
            key={name}
            delay={0.08 * i}
            className="group overflow-hidden rounded-2xl border border-[#efe4d2] bg-white shadow-[0_18px_40px_-26px_rgba(11,31,58,0.45)] transition-[translate,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-[0_24px_44px_-24px_rgba(11,31,58,0.5)]"
          >
            <h3 className="flex items-center gap-2 px-5 py-3.5 text-[15px] font-bold text-ink">
              <LuMapPin className="text-[#ef9a2a] transition-transform duration-300 group-hover:-translate-y-0.5" aria-hidden />
              {name} – {city}
            </h3>
            <iframe
              title={`Map: Bright Wings ${name}, ${city}`}
              src={links.embed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block h-56 w-full border-0 grayscale-[30%] transition-[filter] duration-500 group-hover:grayscale-0 sm:h-64"
            />
            <a
              href={links.directions}
              target="_blank"
              rel="noreferrer"
              className="group/dir flex items-center justify-center gap-1.5 py-3.5 text-[14px] font-semibold text-ink transition-colors hover:bg-cream hover:text-[#e9962a]"
            >
              Get Directions
              <LuArrowUpRight className="transition-transform duration-200 group-hover/dir:-translate-y-0.5 group-hover/dir:translate-x-0.5" aria-hidden />
            </a>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default FindUsMap;
