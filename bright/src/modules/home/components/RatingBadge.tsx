import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";

interface RatingBadgeProps {
  source: string;
  rating: number;
  outOf: number;
  count: string;
}

export const GoogleG = ({ className = "h-8 w-8" }: { className?: string }) => (
  <svg viewBox="0 0 48 48" className={`${className} shrink-0`} aria-hidden>
    <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
    <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
    <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
    <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
  </svg>
);

const Stars = ({ rating, outOf }: { rating: number; outOf: number }) => (
  <div className="flex gap-0.5 text-gold" aria-hidden>
    {Array.from({ length: outOf }, (_, i) => {
      const diff = rating - i;
      if (diff >= 0.75) return <FaStar key={i} />;
      if (diff >= 0.25) return <FaStarHalfAlt key={i} />;
      return <FaRegStar key={i} />;
    })}
  </div>
);

const RatingBadge = ({ source, rating, outOf, count }: RatingBadgeProps) => (
  <div
    className="inline-flex items-center gap-4 rounded-2xl border border-white/25 bg-white/10 px-5 py-3 text-white shadow-xl backdrop-blur-md sm:gap-5 sm:px-6"
    aria-label={`Rated ${rating} out of ${outOf} on ${source} from ${count} verified reviews`}
  >
    <div className="flex items-center gap-2">
      <GoogleG />
      <div className="text-left leading-tight">
        <p className="text-lg font-semibold">{source}</p>
        <p className="text-sm text-white/80">Reviews</p>
      </div>
    </div>
    <span className="h-10 w-px bg-white/30" aria-hidden />
    <p className="font-display text-3xl font-bold sm:text-4xl">
      {rating}
      <span className="font-sans text-base font-normal text-white/80">/{outOf}</span>
    </p>
    <div className="text-left">
      <Stars rating={rating} outOf={outOf} />
      <p className="mt-1 text-xs text-white/80">{count} Verified Reviews</p>
    </div>
  </div>
);

export default RatingBadge;
