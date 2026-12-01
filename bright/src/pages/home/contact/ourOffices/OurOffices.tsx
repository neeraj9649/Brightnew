import { LuArrowRight, LuClock, LuMapPin, LuPhone } from "react-icons/lu";

import PalmLeaf from "../../../../components/common/PalmLeaf";
import Reveal from "../../../../components/common/Reveal";
import { offices, openingHours } from "../../../../data/contact";

/** Left column: navy-headed office list + Opening Hours card. */
const OurOffices = () => (
  <div className="space-y-6">
    <Reveal className="overflow-hidden rounded-2xl border border-[#efe4d2] bg-white shadow-[0_18px_40px_-26px_rgba(11,31,58,0.45)]">
      <h2 className="flex items-center gap-3 bg-gradient-to-r from-[#0b1f4a] to-[#163068] px-5 py-4 font-display text-[22px] font-bold text-white">
        <LuMapPin className="text-[22px] text-[#f2b84b]" aria-hidden />
        Our Offices
      </h2>
      <ul className="divide-y divide-[#efe4d2]">
        {offices.map(({ name, flag, address, phone, links }) => (
          <li key={name} className="group p-5 transition-colors duration-300 hover:bg-cream/60">
            <h3 className="flex items-center gap-2.5 text-[17px] font-bold text-ink">
              <span className="text-[20px] leading-none transition-transform duration-300 group-hover:scale-110" aria-hidden>
                {flag}
              </span>
              {name}
            </h3>
            <address className="mt-2 text-[14px] not-italic leading-[1.6] text-[#3f4150]">
              {address.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <a href={links.tel} className="mt-2.5 inline-flex items-center gap-2 text-[14.5px] font-semibold text-ink transition-colors hover:text-[#e9962a]">
              <LuPhone className="text-[#ef9a2a]" aria-hidden />
              {phone}
            </a>
            <a
              href={links.directions}
              target="_blank"
              rel="noreferrer"
              className="group/dir mt-3 flex w-fit items-center gap-1.5 text-[14px] font-semibold text-[#1d4ed8] transition-colors hover:text-[#e9962a]"
            >
              Get Directions
              <LuArrowRight className="transition-transform duration-200 group-hover/dir:translate-x-1" aria-hidden />
            </a>
          </li>
        ))}
      </ul>
    </Reveal>

    <Reveal delay={0.1} className="group relative overflow-hidden rounded-2xl border border-[#efe4d2] bg-gradient-to-br from-[#fff7e8] to-[#f8e7c7] p-5 shadow-[0_18px_40px_-26px_rgba(120,85,30,0.45)]">
      <PalmLeaf
        color="#e9cf9f"
        className="pointer-events-none absolute -right-6 -top-4 w-32 origin-top-right opacity-70 motion-safe:animate-sway"
      />
      <h2 className="relative flex items-center gap-3 font-display text-[22px] font-bold text-ink">
        <span className="grid h-10 w-10 place-items-center rounded-full bg-gold text-navy transition-transform duration-500 group-hover:rotate-[360deg]">
          <LuClock className="text-[20px]" aria-hidden />
        </span>
        Opening Hours
      </h2>
      <p className="relative mt-3 text-[15px] font-semibold text-ink">{openingHours.days}</p>
      <p className="relative text-[20px] font-bold text-[#d98c1c]">{openingHours.time}</p>
      <p className="relative mt-1 text-[13.5px] text-[#4d4d57]">
        <span className="font-semibold text-ink">Sunday:</span> {openingHours.note}
      </p>
    </Reveal>
  </div>
);

export default OurOffices;
