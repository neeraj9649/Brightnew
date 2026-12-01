import { Link } from "react-router-dom";
import { LuArrowRight, LuMapPin } from "react-icons/lu";
import type { DestinationItem } from "../../../../data/home";

interface DestinationCardProps {
  destination: DestinationItem;
}

const DestinationCard = ({ destination: d }: DestinationCardProps) => (
  <article className="group relative isolate flex min-h-[350px] min-w-0 flex-1 overflow-hidden rounded-[22px] shadow-[0_18px_40px_-18px_rgba(20,25,60,0.55)]">
    <img
      src={d.image}
      alt=""
      loading="lazy"
      className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105 motion-reduce:group-hover:scale-100"
    />
    {/* left-weighted scrim keeps text readable while the right side stays vivid */}
    <div className="absolute inset-0 -z-10 bg-linear-to-r from-[#0d1b3d]/85 via-[#0d1b3d]/45 to-transparent" aria-hidden />
    <div className="absolute inset-0 -z-10 bg-linear-to-t from-[#0d1b3d]/60 via-transparent to-transparent" aria-hidden />

    <div className="flex w-full min-w-0 flex-col px-6 py-7 text-white sm:px-8">
      <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-white/60 bg-white/5 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] backdrop-blur-sm">
        <LuMapPin className="text-[13px]" aria-hidden />
        {d.label}
      </span>

      <h3 className="mt-3 font-heading text-[30px] leading-[1.05] drop-shadow-sm lg:text-[35px]">
        {d.title.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </h3>

      <p className="mt-3 max-w-[250px] text-[13px] leading-[1.55] text-white/90">{d.description}</p>

      <ul className="mt-5 grid grid-cols-4 gap-2">
        {d.highlights.map(({ label, icon: Icon }) => (
          <li key={label} className="flex min-w-0 flex-col items-center gap-1.5 text-center text-[11.5px] font-medium">
            <Icon className="text-[23px] text-gold" strokeWidth={1.6} aria-hidden />
            {label}
          </li>
        ))}
      </ul>

      <div className="mt-auto flex flex-wrap gap-3 pt-6 lg:flex-col lg:items-start">
        <Link
          to={d.primaryCta.to}
          className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-[12.5px] font-semibold text-ink shadow-[0_8px_18px_-6px_rgba(242,166,52,0.7)] transition-colors hover:bg-[#f7b54e]"
        >
          {d.primaryCta.label}
          <LuArrowRight className="transition-transform group-hover:translate-x-0.5" aria-hidden />
        </Link>
        <Link
          to={d.secondaryCta.to}
          className="inline-flex items-center rounded-full border-[1.5px] border-white/80 px-5 py-2.5 text-[12.5px] font-semibold text-white transition-colors hover:bg-white hover:text-ink"
        >
          {d.secondaryCta.label}
        </Link>
      </div>
    </div>
  </article>
);

export default DestinationCard;
