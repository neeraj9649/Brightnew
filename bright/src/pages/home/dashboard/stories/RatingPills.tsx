import { FaFacebook, FaStar } from "react-icons/fa";
import { GoogleG } from "../../../../modules/home";
import { storyRatings } from "../../../../services/common/stories";

/** Google + Facebook rating pills with a thin divider between them. */
const RatingPills = () => (
  <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6">
    {storyRatings.map((r, i) => (
      <div key={r.source} className="flex items-center gap-3 sm:gap-6">
        {i > 0 && <span className="hidden h-9 w-px bg-[#e6dccb] sm:block" aria-hidden />}
        <div className="flex items-center gap-2.5 rounded-full bg-white/70 px-4 py-2 shadow-[0_6px_16px_-10px_rgba(120,85,30,0.35)] transition-transform duration-300 hover:-translate-y-0.5">
          {r.source === "google" ? <GoogleG className="h-7 w-7" /> : <FaFacebook className="text-[26px] text-[#1877f2]" aria-hidden />}
          <span className="text-[22px] font-semibold text-ink">{r.rating}</span>
          <FaStar className="text-[16px] text-[#f5b301]" aria-hidden />
          <span className="text-[13px] font-medium text-ink">{r.count} reviews</span>
        </div>
      </div>
    ))}
  </div>
);

export default RatingPills;
