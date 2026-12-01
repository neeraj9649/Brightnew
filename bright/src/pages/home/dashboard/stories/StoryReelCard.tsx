import { Link } from "react-router-dom";
import { LuArrowRight, LuMapPin } from "react-icons/lu";
import type { TravellerStoryCard } from "../../../../types/story";

export default function StoryReelCard({ story }: { story: TravellerStoryCard }) {
  return (
    <Link to={`/stories/${story.id}`} aria-label={`Explore ${story.title}`}
      className="group relative isolate flex aspect-[320/470] flex-col justify-end overflow-hidden rounded-[22px] bg-ink p-4 text-white shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold">
      <img src={story.thumbnail} alt="" loading="lazy" decoding="async"
        className="absolute inset-0 -z-20 h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105" />
      <span aria-hidden className="absolute inset-0 -z-10 bg-linear-to-t from-black/90 via-black/25 to-black/10" />
      <span className="mb-1 flex items-center gap-1 text-sm"><LuMapPin aria-hidden />{story.location}</span>
      <h3 className="line-clamp-3 font-heading text-xl leading-tight [overflow-wrap:anywhere]">{story.title}</h3>
      <span className="mt-2 flex items-center gap-2 text-sm font-semibold text-gold">Explore story <LuArrowRight aria-hidden /></span>
    </Link>
  );
}
