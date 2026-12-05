import { motion, useReducedMotion } from "motion/react";
import { LuArrowRight, LuClock3, LuMapPin } from "react-icons/lu";

import LinkButton from "../../../../components/common/LinkButton";
import { tourDetailPath, type TourCard } from "../../../../services/tours";

interface PackageCardProps {
  pkg: TourCard;
  index: number;
  /** Show the destination pin badge (used on the mixed /packages list). */
  showBadge?: boolean;
}

const pill = "absolute left-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-semibold shadow-sm";

/** Package card: photo with duration pill, title, blurb, View Details + Enquire Now. Shared by destination pages and /packages. */
const PackageCard = ({ pkg: { id, duration, title, summary, card_image, location, city, activity_type }, index, showBadge }: PackageCardProps) => {
  const reduce = useReducedMotion();

  return (
    <motion.li
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6, delay: 0.1 * (index % 3), ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-[#efe4d2] bg-white shadow-[0_16px_36px_-22px_rgba(11,31,58,0.45)] will-change-transform transition-[translate,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:shadow-[0_26px_44px_-22px_rgba(11,31,58,0.55)]"
    >
      <div className="relative aspect-[16/7.2] overflow-hidden">
        <img
          src={card_image}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        {showBadge && location && (
          <span className={`${pill} top-3 bg-navy/80 text-white backdrop-blur-sm`}>
            <LuMapPin className="text-[13px] text-[#f2b84b]" aria-hidden />
            {[city, location].filter(Boolean).join(", ")}
          </span>
        )}
        {duration && <span className={`${pill} ${showBadge && location ? "bottom-3" : "top-3"} bg-white/95 text-ink`}>
          <LuClock3 className="text-[13px] text-[#ef9a2a]" aria-hidden />
          {duration}
        </span>}
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <h3 className="text-[17px] font-bold tracking-[-0.01em] text-ink sm:text-[18px]">{title}</h3>
        {!showBadge && city && <p className="mt-1 text-xs text-ink/70">{city}</p>}
        {activity_type && <p className="mt-1 text-xs font-semibold text-[#775008]">{activity_type}</p>}
        {summary && <p className="mt-1.5 text-[14px] leading-[1.5] text-[#3f4150]">{summary}</p>}
        <div className="mt-auto grid grid-cols-2 gap-3 pt-4">
          <LinkButton
            to={tourDetailPath(id)}
            variant="glass"
            className="group/btn whitespace-nowrap !border-ink/70 !bg-transparent px-3 py-2.5 text-[13.5px] font-semibold !text-ink hover:!bg-ink/5 sm:text-sm"
          >
            View Details
            <LuArrowRight className="transition-transform duration-200 group-hover/btn:translate-x-1" aria-hidden />
          </LinkButton>
          <LinkButton
            to={`/enquiry?${new URLSearchParams({ ...(location ? { destination: location } : {}), package: title })}`}
            className="whitespace-nowrap bg-gradient-to-b from-[#fbd06a] to-[#f2a634] px-3 py-2.5 text-[13.5px] font-semibold sm:text-sm"
          >
            Enquire Now
          </LinkButton>
        </div>
      </div>
    </motion.li>
  );
};

export default PackageCard;
