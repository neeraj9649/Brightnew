import { Link } from "react-router-dom";
import { LuArrowRight, LuHeart } from "react-icons/lu";
import { useStoriesApi } from "../../../../services/common/stories";
import type { TravellerStoryCard } from "../../../../types/story";

export default function LocationStories({ location, compact = false }: { location: string; compact?: boolean }) {
  const query = new URLSearchParams({ location });
  const { data } = useStoriesApi<TravellerStoryCard[]>(`?${query}&limit=3`);
  if (!location.trim() || !data?.length) return null;

  return (
    <section className={compact ? "pd-stories" : "mx-auto max-w-4xl px-4 py-10 sm:px-6"}>
      <h2 className={compact ? undefined : "mb-4 flex items-center gap-2 font-heading text-2xl text-ink sm:text-4xl"}>
        Traveller Stories from {location} <LuHeart className="shrink-0 text-gold" aria-hidden />
      </h2>
      <div className={compact ? undefined : "grid grid-cols-3 gap-2 sm:gap-5"}>
        {data.map((story) => (
          <Link key={story.id} to={`/stories/${story.id}`} className="group min-w-0 text-ink hover:underline">
            <img src={story.thumbnail} alt="" loading="lazy" decoding="async"
              className="aspect-[4/5] w-full rounded-lg object-cover" />
            <h3 className="mt-2 text-sm font-semibold [overflow-wrap:anywhere] sm:text-base">{story.title}</h3>
          </Link>
        ))}
      </div>
      <Link to={`/stories?${query}`} className={compact ? "pd-button" : "mt-5 inline-flex items-center gap-2 rounded-full border border-gold px-4 py-2 font-semibold text-ink hover:bg-gold/15"}>
        More Traveller Stories <LuArrowRight aria-hidden />
      </Link>
    </section>
  );
}
