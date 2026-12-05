import { Link } from "react-router-dom";
import { LuArrowRight, LuMapPin } from "react-icons/lu";
import { tourDetailPath, type TourCard } from "../../../../services/tours";

interface ExperienceCardProps {
  experience: TourCard;
}

// One shared, soft easing + duration so every layer moves together.
const EASE = "duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]";

/**
 * Micro-interactions on hover/focus: card lifts, photo zooms, the dark fade deepens,
 * the gold arrow button grows and its arrow slides through.
 * Smoothness: only transform + opacity are animated (GPU-composited). The hover shadow and
 * darker fade are separate layers that fade in, instead of animating box-shadow/gradients.
 */
const ExperienceCard = ({ experience: e }: ExperienceCardProps) => (
  <Link
    to={tourDetailPath(e.id)}
    className={`group relative block aspect-[37/44] rounded-[20px] outline-none transition-transform ${EASE} hover:-translate-y-1.5 focus-visible:-translate-y-1.5 focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 motion-reduce:transform-none`}
  >
    {/* resting + hover shadows; the hover one fades in */}
    <span className="absolute inset-0 rounded-[20px] shadow-[0_14px_30px_-14px_rgba(20,25,60,0.55)]" aria-hidden />
    <span
      className={`absolute inset-0 rounded-[20px] opacity-0 shadow-[0_26px_44px_-16px_rgba(20,25,60,0.6)] transition-opacity ${EASE} group-hover:opacity-100 group-focus-visible:opacity-100`}
      aria-hidden
    />

    <div className="relative isolate h-full overflow-hidden rounded-[20px] [transform:translateZ(0)]">
      <img
        src={e.card_image}
        alt=""
        loading="lazy"
        className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07] motion-reduce:transform-none"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0d1b3d]/95 via-[#0d1b3d]/35 via-55% to-transparent" aria-hidden />
      <div
        className={`absolute inset-0 -z-10 bg-gradient-to-t from-[#0d1b3d]/60 via-[#0d1b3d]/20 to-transparent opacity-0 transition-opacity ${EASE} group-hover:opacity-100`}
        aria-hidden
      />

      {e.location && <span className="absolute left-4 top-4 inline-flex items-center gap-1 rounded-full border border-white/70 bg-black/20 px-2.5 py-0.5 text-[11.5px] capitalize text-white">
        <LuMapPin className="text-[12px]" aria-hidden />
        {[e.city, e.location].filter(Boolean).join(", ")}
      </span>}

      <div className="absolute inset-x-0 bottom-0 flex items-end gap-2 p-4 pr-3 text-white">
        <div className="min-w-0 flex-1">
          <h3 className="font-heading text-[23px] leading-[1.08]">{e.title}</h3>
          {/* Description slides open on hover/focus (0fr→1fr grid row animates height smoothly).
              Touch screens can't hover, so it stays open there. */}
          {e.summary && <div
            className={`grid grid-rows-[0fr] opacity-0 transition-[grid-template-rows,opacity] ${EASE} group-hover:grid-rows-[1fr] group-hover:opacity-100 group-focus-visible:grid-rows-[1fr] group-focus-visible:opacity-100 [@media(hover:none)]:grid-rows-[1fr] [@media(hover:none)]:opacity-100`}
          >
            <p className="line-clamp-3 overflow-hidden pt-2 text-[11.5px] leading-[1.5] text-white/90">{e.summary}</p>
          </div>}
        </div>
        <div className="shrink-0">
          <span
            className={`grid h-8 w-8 shrink-0 place-items-center overflow-hidden rounded-full bg-gold text-ink shadow-[0_6px_14px_-4px_rgba(242,166,52,0.7)] transition-transform ${EASE} group-hover:scale-110`}
            aria-hidden
          >
            {/* arrow exits right while a twin enters from the left */}
            <span className="relative block h-4 w-4">
              <LuArrowRight className={`absolute inset-0 transition-transform ${EASE} group-hover:translate-x-5`} />
              <LuArrowRight className={`absolute inset-0 -translate-x-5 transition-transform ${EASE} group-hover:translate-x-0`} />
            </span>
          </span>
        </div>
      </div>
    </div>
  </Link>
);

export default ExperienceCard;
